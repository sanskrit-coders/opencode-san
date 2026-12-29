import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Plugin } from "@opencode/plugin";
import {
  SessionSearchRpc,
  type FindUnfinishedInput,
  type FindUnfinishedOutput,
  type RefreshIndexOutput,
  type SearchSessionsInput,
  type SearchSessionsOutput,
  type SessionPromptsInput,
  type SessionPromptsOutput,
  type UnfinishedSessionMatch,
} from "./rpc.js";
import { resolveVscodeOpenTarget, type ResolveVscodeWindowInput } from "./vscode.js";

const PLUGIN_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const RUST_BIN = path.join(
  PLUGIN_ROOT,
  "rust",
  "target",
  "release",
  process.platform === "win32" ? "opencode-san-core.exe" : "opencode-san-core",
);
const RUST_MANIFEST = path.join(PLUGIN_ROOT, "rust", "Cargo.toml");

interface CandidateSessionSummary {
  readonly sessionId: string;
  readonly title: string;
  readonly directory: string;
  readonly timeUpdated: number;
  readonly idleOutcome: string;
  readonly lastModel: string;
  readonly lastUserPrompt: string;
  readonly userAfterAssistant: boolean;
  readonly assistantFinish: string;
  readonly assistantError: string;
  readonly lastAssistantText: string;
}

let dirty = true;
let queue: Promise<unknown> = Promise.resolve();
let buildPromise: Promise<void> | null = null;

async function ensureCoreBuilt(): Promise<void> {
  if (fs.existsSync(RUST_BIN)) return;
  if (!buildPromise) {
    buildPromise = (async () => {
      const proc = Bun.spawn(
        ["cargo", "build", "--release", "-j2", "--manifest-path", RUST_MANIFEST],
        { stdout: "pipe", stderr: "pipe" },
      );
      const [stdout, stderr, code] = await Promise.all([
        new Response(proc.stdout).text(),
        new Response(proc.stderr).text(),
        proc.exited,
      ]);
      if (code !== 0 || !fs.existsSync(RUST_BIN)) {
        throw new Error(
          `Failed to build opencode-san-core (requires Rust/cargo): ${stderr.trim() || stdout.trim() || `exit ${code}`}`,
        );
      }
    })().finally(() => {
      buildPromise = null;
    });
  }
  return buildPromise;
}

async function runCore<T>(args: string[], stdinJson?: unknown, signal?: AbortSignal): Promise<T> {
  const exec = async (): Promise<T> => {
    await ensureCoreBuilt();
    const proc = Bun.spawn([RUST_BIN, ...args], {
      stdin: stdinJson !== undefined ? new TextEncoder().encode(JSON.stringify(stdinJson)) : "ignore",
      stdout: "pipe",
      stderr: "pipe",
    });

    const onAbort = () => {
      try {
        proc.kill();
      } catch {
        // Ignore if already exited.
      }
    };
    signal?.addEventListener("abort", onAbort, { once: true });

    try {
      const [stdout, stderr, code] = await Promise.all([
        new Response(proc.stdout).text(),
        new Response(proc.stderr).text(),
        proc.exited,
      ]);
      if (code !== 0) {
        throw new Error(`opencode-san-core exited with ${code}: ${stderr.trim() || stdout.trim()}`);
      }
      return JSON.parse(stdout) as T;
    } finally {
      signal?.removeEventListener("abort", onAbort);
    }
  };

  const next = queue.then(exec, exec);
  queue = next.catch(() => void 0);
  return next;
}

function extractJsonObject(raw: string): unknown {
  const trimmed = raw.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : trimmed;
  try {
    return JSON.parse(candidate);
  } catch {
    const start = candidate.indexOf("{");
    const end = candidate.lastIndexOf("}");
    if (start >= 0 && end > start) {
      return JSON.parse(candidate.slice(start, end + 1));
    }
    throw new Error("LLM did not return valid JSON");
  }
}

let initialWarmStarted = false;

export default Plugin.define({
  id: "opencode-san",
  async setup(ctx) {
    if (!initialWarmStarted) {
      initialWarmStarted = true;
      void runCore<RefreshIndexOutput>(["sync"])
        .then(() => {
          dirty = false;
        })
        .catch(() => void 0);
    }

    const pickClassifierModel = async (): Promise<{ providerID: string; id: string }> => {
      try {
        const modelsRes = await ctx.model.list();
        const models = modelsRes.data;
        const preferred = [
          { providerID: "google", id: "antigravity-gemini-3.5-flash-lite" },
          { providerID: "google", id: "antigravity-gemini-4-hydrogen-low" },
        ];
        for (const p of preferred) {
          if (models.some((m) => m.enabled && m.providerID === p.providerID && m.id === p.id)) {
            return p;
          }
        }
        const def = await ctx.model.default();
        if (def.data) {
          return { providerID: def.data.providerID, id: def.data.id };
        }
      } catch {
        // Fall through to default preference.
      }
      return { providerID: "google", id: "antigravity-gemini-3.5-flash-lite" };
    };

    const rpcReg = await ctx.rpc.register(SessionSearchRpc, {
      search: async (input, context) => {
        const req = input as SearchSessionsInput;
        if (dirty) {
          await runCore<RefreshIndexOutput>(["sync", "--force"], undefined, context.signal);
          dirty = false;
        }
        return runCore<SearchSessionsOutput>(["search"], req, context.signal);
      },
      prompts: async (input, context) => {
        const req = input as SessionPromptsInput;
        if (dirty) {
          await runCore<RefreshIndexOutput>(["sync", "--force"], undefined, context.signal);
          dirty = false;
        }
        return runCore<SessionPromptsOutput>(["prompts"], req, context.signal);
      },
      refresh: async (_input, context) => {
        const out = await runCore<RefreshIndexOutput>(["sync", "--force"], undefined, context.signal);
        dirty = false;
        return out;
      },
      findUnfinished: async (input, context): Promise<FindUnfinishedOutput> => {
        const req = (input || {}) as FindUnfinishedInput;
        if (dirty) {
          await runCore<RefreshIndexOutput>(["sync", "--force"], undefined, context.signal);
          dirty = false;
        }
        const candidates = await runCore<CandidateSessionSummary[]>(
          ["candidates"],
          {
            excludeSessionIds: req.excludeSessionIds,
            directory: req.directory,
            includeArchived: req.includeArchived ?? false,
            limit: Math.min(Math.max(req.limit ?? 120, 1), 200),
          },
          context.signal,
        );

        if (candidates.length === 0) {
          return { scanned: 0, model: "", matches: [] };
        }

        const model = await pickClassifierModel();
        const matches: UnfinishedSessionMatch[] = [];
        const batchSize = 40;

        for (let i = 0; i < candidates.length; i += batchSize) {
          if (context.signal.aborted) break;
          const batch = candidates.slice(i, i + batchSize);
          const validIds = new Set(batch.map((c) => c.sessionId));
          const prompt = [
            "You are classifying AI coding-agent sessions to find UNFINISHED / TO-BE-CONTINUED sessions that still need follow-up.",
            "Mark a session as unfinished ONLY if there is clear evidence it did NOT finish successfully, for example:",
            "1. userAfterAssistant is true (user's latest prompt has no assistant response after it, e.g. user said 'continue' or asked something and got no reply).",
            "2. idleOutcome is 'failed' or 'interrupted', or assistantFinish is 'error' or 'tool-calls' (not 'stop'), or assistantError is non-empty.",
            "3. lastUserPrompt is a continuation/retry ('continue', 'proceed', 'go on', 'do next') without a clear final completed assistant response.",
            "4. lastAssistantText explicitly indicates it stopped mid-task, hit quota/timeout/errors, or left requested steps unfinished.",
            "Do NOT include sessions where assistantFinish='stop' and idleOutcome='succeeded' and lastAssistantText shows the requested work completed normally.",
            "",
            'Return STRICT JSON only (no prose): {"unfinished":[{"id":"ses_...","reason":"concise 3-8 word reason"}]}',
            "",
            "Sessions JSON:",
            JSON.stringify(
              batch.map((c) => ({
                id: c.sessionId,
                title: c.title,
                idleOutcome: c.idleOutcome,
                userAfterAssistant: c.userAfterAssistant,
                assistantFinish: c.assistantFinish,
                assistantError: c.assistantError,
                lastUserPrompt: c.lastUserPrompt,
                lastAssistantText: c.lastAssistantText,
              })),
            ),
          ].join("\n");

          const resp = await ctx.experimental.generate.text(
            { model, prompt },
            { signal: context.signal },
          );
          const parsed = extractJsonObject(resp.text) as {
            unfinished?: Array<{ id?: string; reason?: string }>;
          };
          if (Array.isArray(parsed?.unfinished)) {
            for (const entry of parsed.unfinished) {
              if (
                typeof entry?.id === "string" &&
                validIds.has(entry.id) &&
                !matches.some((m) => m.sessionId === entry.id)
              ) {
                matches.push({
                  sessionId: entry.id,
                  reason:
                    typeof entry.reason === "string" && entry.reason.trim()
                      ? entry.reason.trim()
                      : "Needs follow-up",
                });
              }
            }
          }
        }

        return {
          scanned: candidates.length,
          model: `${model.providerID}/${model.id}`,
          matches,
        };
      },
      resolveVscodeWindow: async (input) => {
        const req = input as ResolveVscodeWindowInput;
        return resolveVscodeOpenTarget(req.targetPath);
      },
    });

    const controller = new AbortController();
    void (async () => {
      try {
        for await (const _event of ctx.event.subscribe({
          types: [
            "session.created",
            "session.renamed",
            "session.deleted",
            "session.archived",
            "session.unarchived",
            "session.execution.started",
            "session.model.selected",
          ],
          signal: controller.signal,
        })) {
          dirty = true;
        }
      } catch {
        // Aborted on plugin unload.
      }
    })();

    return async () => {
      controller.abort();
      await rpcReg.dispose();
    };
  },
});
