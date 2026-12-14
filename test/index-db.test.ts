import { Database } from "bun:sqlite";
import { afterEach, describe, expect, test } from "bun:test";
import fs from "node:fs";
import path from "node:path";
import { SessionSearchIndex } from "../src/index-db.js";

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
      idle_outcome TEXT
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

afterEach(() => {
  while (tmpRoots.length > 0) {
    const dir = tmpRoots.pop()!;
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

describe("SessionSearchIndex", () => {
  test("backfills, searches titles & prompts, filters, and syncs incrementally", async () => {
    const paths = makeTempPair();
    const src = new Database(paths.sourceDbPath);
    src.query(
      "INSERT INTO session_v2 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
    ).run("ses_alpha1", "p1", null, "alpha", "/work/repo-a", "Fix Sanskrit hyphenation", "2", 1000, 2000, null, "succeeded");
    src.query(
      "INSERT INTO session_v2 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
    ).run("ses_beta2", "p2", null, "beta", "/work/repo-b", "Budget spreadsheet check", "2", 1500, 3000, null, "failed");
    src.query(
      "INSERT INTO session_v2 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
    ).run("ses_child1", "p1", "ses_alpha1", "child", "/work/repo-a", "Subagent child", "2", 1600, 2500, null, "succeeded");
    src.query(
      "INSERT INTO session_v2 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
    ).run("ses_arch3", "p1", null, "arch", "/work/repo-a", "Archived old session", "2", 500, 900, 950, "succeeded");
    src.query(
      "INSERT INTO session_v2 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
    ).run("ses_probe4", "p3", null, "probe", "/tmp/github-san-opencode-e2e-Z11Gvp", "probe.md", "2", 1800, 3500, null, "succeeded");

    src.query(
      "INSERT INTO session_message VALUES (?, ?, ?, ?, ?, ?, ?)"
    ).run("msg_1", "ses_alpha1", "user", 1, 1100, 1100, JSON.stringify({ text: "Please proofread mahA-parakAla chapter 3" }));
    src.query(
      "INSERT INTO session_message VALUES (?, ?, ?, ?, ?, ?, ?)"
    ).run("msg_2", "ses_alpha1", "assistant", 2, 1200, 1200, JSON.stringify({ content: [{ type: "text", text: "assistant reply" }] }));
    src.query(
      "INSERT INTO session_message VALUES (?, ?, ?, ?, ?, ?, ?)"
    ).run("msg_3", "ses_beta2", "user", 1, 1600, 1600, JSON.stringify({ text: "Check Mesha mortgage deed and EC records" }));
    src.query(
      "INSERT INTO session_message VALUES (?, ?, ?, ?, ?, ?, ?)"
    ).run("msg_4", "ses_child1", "user", 1, 1700, 1700, JSON.stringify({ text: "Subagent internal prompt" }));
    src.close();

    const index = new SessionSearchIndex(paths);
    try {
      // Browse mode excludes child sessions, archived, and /tmp probe sessions by default.
      const browse = await index.search({ query: "" });
      expect(browse.total).toBe(2);
      expect(browse.indexedSessions).toBe(4);
      expect(browse.indexedPrompts).toBe(2);
      expect(browse.items.map((i) => i.sessionId)).toEqual(["ses_beta2", "ses_alpha1"]);

      const withTmp = await index.search({ query: "", includeEphemeral: true });
      expect(withTmp.total).toBe(3);
      expect(withTmp.items.some((i) => i.sessionId === "ses_probe4")).toBe(true);

      // Archived toggle reveals archived session.
      const withArch = await index.search({ query: "", includeArchived: true });
      expect(withArch.total).toBe(3);

      // Search inside user prompt text.
      const promptHit = await index.search({ query: "mortgage" });
      expect(promptHit.total).toBe(1);
      expect(promptHit.items[0]?.sessionId).toBe("ses_beta2");
      expect(promptHit.items[0]?.matchSource).toBe("prompt");
      expect(promptHit.items[0]?.snippet).toContain("mortgage");

      // Search by session ID substring.
      const idHit = await index.search({ query: "ses_alpha1" });
      expect(idHit.total).toBe(1);
      expect(idHit.items[0]?.sessionId).toBe("ses_alpha1");

      // Directory filter.
      const dirFiltered = await index.search({ query: "", directory: "/work/repo-a" });
      expect(dirFiltered.total).toBe(1);
      expect(dirFiltered.items[0]?.sessionId).toBe("ses_alpha1");

      // Incremental sync picks up a newly added user message and session.
      const src2 = new Database(paths.sourceDbPath);
      src2.query(
        "INSERT INTO session_v2 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
      ).run("ses_gamma4", "p1", null, "gamma", "/work/repo-a", "Vedic accent pipeline", "2", 4000, 5000, null, "succeeded");
      src2.query(
        "INSERT INTO session_message VALUES (?, ?, ?, ?, ?, ?, ?)"
      ).run("msg_5", "ses_gamma4", "user", 1, 4100, 4100, JSON.stringify({ text: "Verify svarita marks in Taittiriya" }));
      src2.close();

      await index.sync(true);
      const afterInc = await index.search({ query: "svarita" });
      expect(afterInc.total).toBe(1);
      expect(afterInc.items[0]?.sessionId).toBe("ses_gamma4");

      const prompts = await index.getSessionPrompts("ses_alpha1");
      expect(prompts.map((p) => p.text)).toEqual(["Please proofread mahA-parakAla chapter 3"]);
    } finally {
      index.close();
    }
  });
});
