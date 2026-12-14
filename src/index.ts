import path from "node:path";
import { fileURLToPath } from "node:url";
import { Plugin } from "@opencode/plugin";
import {
  SessionSearchRpc,
  type RefreshIndexOutput,
  type SearchSessionsInput,
  type SearchSessionsOutput,
  type SessionPromptsInput,
  type SessionPromptsOutput,
} from "./rpc.js";

const PLUGIN_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const RUST_BIN = path.join(PLUGIN_ROOT, "rust", "target", "release", "opencode-san-core");

let dirty = true;
let queue: Promise<unknown> = Promise.resolve();

async function runCore<T>(args: string[], stdinJson?: unknown, signal?: AbortSignal): Promise<T> {
  const exec = async (): Promise<T> => {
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

  // Serialize calls so SQLite WAL writes from concurrent OpenCode locations stay contention-free.
  const next = queue.then(exec, exec);
  queue = next.catch(() => void 0);
  return next;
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
