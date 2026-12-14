import { Database } from "bun:sqlite";
import { afterEach, describe, expect, test } from "bun:test";
import fs from "node:fs";
import path from "node:path";

const RUST_BIN = path.resolve(import.meta.dir, "..", "rust", "target", "release", "opencode-san-core");
const tmpRoots: string[] = [];

function makeTempPair() {
  const dir = fs.mkdtempSync("/tmp/opencode/opencode-san-test-");
  tmpRoots.push(dir);
  const sourceDbPath = path.join(dir, "source.db");
  const cacheDbPath = path.join(dir, "cache.db");

  const src = new Database(sourceDbPath);
  src.exec(`
    CREATE TABLE session_v2 (
      id TEXT PRIMARY KEY,
      project_id TEXT NOT NULL,
      parent_id TEXT,
      slug TEXT NOT NULL,
      directory TEXT NOT NULL,
      title TEXT,
      version TEXT NOT NULL,
      time_created INTEGER NOT NULL,
      time_updated INTEGER NOT NULL,
      time_archived INTEGER,
      idle_outcome TEXT,
      model TEXT
    );
    CREATE TABLE session_message (
      id TEXT PRIMARY KEY,
      session_id TEXT NOT NULL,
      type TEXT NOT NULL,
      seq INTEGER NOT NULL,
      time_created INTEGER NOT NULL,
      time_updated INTEGER NOT NULL,
      data TEXT NOT NULL
    );
  `);
  src.close();
  return { sourceDbPath, cacheDbPath };
}

async function callRust<T>(
  paths: { sourceDbPath: string; cacheDbPath: string },
  args: string[],
  stdinJson?: unknown,
): Promise<T> {
  const proc = Bun.spawn([RUST_BIN, ...args], {
    env: {
      ...process.env,
      OPENCODE_DB: paths.sourceDbPath,
      OPENCODE_SAN_CACHE_DB: paths.cacheDbPath,
    },
    stdin: stdinJson !== undefined ? new TextEncoder().encode(JSON.stringify(stdinJson)) : "ignore",
    stdout: "pipe",
    stderr: "pipe",
  });
  const [stdout, stderr, code] = await Promise.all([
    new Response(proc.stdout).text(),
    new Response(proc.stderr).text(),
    proc.exited,
  ]);
  if (code !== 0) {
    throw new Error(`Rust binary failed (${code}): ${stderr}`);
  }
  return JSON.parse(stdout) as T;
}

afterEach(() => {
  while (tmpRoots.length > 0) {
    const dir = tmpRoots.pop()!;
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

describe("opencode-san-core Rust FTS5 engine", () => {
  test("backfills, searches titles/prompts/models, and hides /tmp probe sessions", async () => {
    const paths = makeTempPair();
    const src = new Database(paths.sourceDbPath);
    src.query(
      "INSERT INTO session_v2 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
    ).run(
      "ses_alpha1",
      "p1",
      null,
      "alpha",
      "/work/repo-a",
      "Fix Sanskrit hyphenation",
      "2",
      1000,
      2000,
      null,
      "succeeded",
      JSON.stringify({ id: "antigravity-gemini-4-hydrogen-xhigh", providerID: "google" }),
    );
    src.query(
      "INSERT INTO session_v2 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
    ).run("ses_beta2", "p2", null, "beta", "/work/repo-b", "Budget check", "2", 1500, 3000, null, "failed", null);
    src.query(
      "INSERT INTO session_v2 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
    ).run("ses_probe4", "p3", null, "probe", "/tmp/github-san-opencode-e2e-Z11Gvp", "probe.md", "2", 1800, 3500, null, "succeeded", null);

    src.query(
      "INSERT INTO session_message VALUES (?, ?, ?, ?, ?, ?, ?)"
    ).run("msg_1", "ses_alpha1", "user", 1, 1100, 1100, JSON.stringify({ text: "Please proofread mahA-parakAla chapter 3" }));
    src.query(
      "INSERT INTO session_message VALUES (?, ?, ?, ?, ?, ?, ?)"
    ).run("msg_2", "ses_beta2", "user", 1, 1600, 1600, JSON.stringify({ text: "Check Mesha mortgage deed" }));
    src.query(
      "INSERT INTO session_message VALUES (?, ?, ?, ?, ?, ?, ?)"
    ).run("msg_3", "ses_beta2", "assistant", 2, 1700, 1700, JSON.stringify({ model: { id: "muse-ember-1.1-free", providerID: "opencode", variant: "max" } }));
    src.close();

    const browse = await callRust<{ total: number; items: Array<{ sessionId: string; lastModel: string }> }>(
      paths,
      ["search"],
      { query: "" },
    );
    expect(browse.total).toBe(2);
    expect(browse.items.map((i) => i.sessionId)).toEqual(["ses_beta2", "ses_alpha1"]);
    expect(browse.items[0]?.lastModel).toBe("opencode/muse-ember-1.1-free#max");
    expect(browse.items[1]?.lastModel).toBe("google/antigravity-gemini-4-hydrogen-xhigh");

    const hit = await callRust<{ total: number; items: Array<{ sessionId: string; snippet: string }> }>(
      paths,
      ["search"],
      { query: "mortgage" },
    );
    expect(hit.total).toBe(1);
    expect(hit.items[0]?.sessionId).toBe("ses_beta2");
    expect(hit.items[0]?.snippet).toContain("mortgage");
  });
});
