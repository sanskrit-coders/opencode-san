import { Database } from "bun:sqlite";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import type {
  RefreshIndexOutput,
  SearchSessionsInput,
  SearchSessionsOutput,
  SessionPromptEntry,
  SessionSearchItem,
} from "./rpc.js";

export interface SessionIndexPaths {
  readonly sourceDbPath: string;
  readonly cacheDbPath: string;
}

export function getDefaultPaths(): SessionIndexPaths {
  const dataHome = process.env.XDG_DATA_HOME || path.join(os.homedir(), ".local", "share");
  const cacheHome = process.env.XDG_CACHE_HOME || path.join(os.homedir(), ".cache");
  const sourceDbPath = process.env.OPENCODE_DB || path.join(dataHome, "opencode", "opencode.db");
  const cacheDbPath =
    process.env.OPENCODE_SAN_CACHE_DB || path.join(cacheHome, "opencode", "opencode-san-sessions.db");
  return { sourceDbPath, cacheDbPath };
}

interface SourceSessionRow {
  id: string;
  title: string | null;
  directory: string;
  time_created: number;
  time_updated: number;
  time_archived: number | null;
  idle_outcome: string | null;
}

interface SourceMessageRow {
  id: string;
  session_id: string;
  time_created: number;
  text: string | null;
}

interface CachedSessionRow {
  id: string;
  title: string;
  directory: string;
  time_created: number;
  time_updated: number;
  time_archived: number | null;
  idle_outcome: string | null;
  prompt_count: number;
  latest_prompt: string;
}

function buildFtsQuery(raw: string): string | null {
  const tokens = raw
    .trim()
    .split(/\s+/)
    .map((t) => t.replace(/["*]/g, "").trim())
    .filter((t) => t.length > 0);
  if (tokens.length === 0) return null;
  return tokens.map((t) => `"${t}"*`).join(" AND ");
}

function makeSnippet(text: string, query: string, maxLen = 180): string {
  const cleaned = text.replace(/\s+/g, " ").trim();
  if (!cleaned) return "";
  if (!query.trim()) {
    return cleaned.length <= maxLen ? cleaned : `${cleaned.slice(0, maxLen - 1)}…`;
  }
  const lower = cleaned.toLowerCase();
  const tokens = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter((t) => t.length > 0);
  let bestIdx = -1;
  for (const tok of tokens) {
    const idx = lower.indexOf(tok);
    if (idx !== -1 && (bestIdx === -1 || idx < bestIdx)) {
      bestIdx = idx;
    }
  }
  if (bestIdx === -1 || cleaned.length <= maxLen) {
    return cleaned.length <= maxLen ? cleaned : `${cleaned.slice(0, maxLen - 1)}…`;
  }
  const half = Math.floor(maxLen / 2);
  let start = Math.max(0, bestIdx - Math.floor(half * 0.6));
  let end = Math.min(cleaned.length, start + maxLen);
  if (end - start < maxLen && start > 0) {
    start = Math.max(0, end - maxLen);
  }
  const prefix = start > 0 ? "…" : "";
  const suffix = end < cleaned.length ? "…" : "";
  return `${prefix}${cleaned.slice(start, end).trim()}${suffix}`;
}

export class SessionSearchIndex {
  private readonly paths: SessionIndexPaths;
  private readonly cache: Database;
  private lastSyncAt = 0;
  private syncPromise: Promise<RefreshIndexOutput> | null = null;
  private dirty = true;

  constructor(paths: SessionIndexPaths = getDefaultPaths()) {
    this.paths = paths;
    fs.mkdirSync(path.dirname(this.paths.cacheDbPath), { recursive: true });
    this.cache = new Database(this.paths.cacheDbPath);
    this.cache.exec("PRAGMA busy_timeout = 5000;");
    this.cache.exec("PRAGMA journal_mode = WAL;");
    this.initSchema();
  }

  private initSchema(): void {
    this.cache.exec(`
      CREATE TABLE IF NOT EXISTS meta (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS sessions (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        directory TEXT NOT NULL,
        time_created INTEGER NOT NULL,
        time_updated INTEGER NOT NULL,
        time_archived INTEGER,
        idle_outcome TEXT,
        prompt_count INTEGER NOT NULL DEFAULT 0,
        latest_prompt TEXT NOT NULL DEFAULT ''
      );

      CREATE INDEX IF NOT EXISTS idx_sessions_updated ON sessions(time_updated DESC);
      CREATE INDEX IF NOT EXISTS idx_sessions_dir_updated ON sessions(directory, time_updated DESC);

      CREATE VIRTUAL TABLE IF NOT EXISTS sessions_fts USING fts5(
        session_id UNINDEXED,
        title,
        directory,
        tokenize = 'unicode61'
      );

      CREATE TABLE IF NOT EXISTS prompts (
        message_id TEXT PRIMARY KEY,
        session_id TEXT NOT NULL,
        time_created INTEGER NOT NULL,
        text TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_prompts_session ON prompts(session_id, time_created DESC);

      CREATE VIRTUAL TABLE IF NOT EXISTS prompts_fts USING fts5(
        session_id UNINDEXED,
        message_id UNINDEXED,
        text,
        tokenize = 'unicode61'
      );
    `);
  }

  markDirty(): void {
    this.dirty = true;
  }

  close(): void {
    this.cache.close();
  }

  private getMeta(key: string): string | null {
    const row = this.cache.query("SELECT value FROM meta WHERE key = ?").get(key) as { value: string } | null;
    return row ? row.value : null;
  }

  private setMeta(key: string, value: string): void {
    this.cache.query("INSERT OR REPLACE INTO meta (key, value) VALUES (?, ?)").run(key, value);
  }

  async sync(force = false): Promise<RefreshIndexOutput> {
    if (this.syncPromise) return this.syncPromise;
    const now = Date.now();
    if (!force && !this.dirty && now - this.lastSyncAt < 5000) {
      return this.getCounts(0);
    }
    this.syncPromise = Promise.resolve().then(() => this.runSync());
    try {
      return await this.syncPromise;
    } finally {
      this.syncPromise = null;
    }
  }

  private getCounts(syncedMs: number): RefreshIndexOutput {
    const s = this.cache.query("SELECT COUNT(*) AS c FROM sessions").get() as { c: number };
    const p = this.cache.query("SELECT COUNT(*) AS c FROM prompts").get() as { c: number };
    return {
      indexedSessions: s.c,
      indexedPrompts: p.c,
      syncedMs,
    };
  }

  private runSync(): RefreshIndexOutput {
    const t0 = Date.now();
    if (!fs.existsSync(this.paths.sourceDbPath)) {
      this.lastSyncAt = Date.now();
      this.dirty = false;
      return this.getCounts(0);
    }

    const src = new Database(this.paths.sourceDbPath, { readonly: true });
    src.exec("PRAGMA busy_timeout = 3000;");

    try {
      const srcSessions = src
        .query(
          `SELECT id, title, directory, time_created, time_updated, time_archived, idle_outcome
           FROM session_v2
           WHERE parent_id IS NULL`
        )
        .all() as SourceSessionRow[];

      const cachedExisting = new Map<string, { time_updated: number; title: string; time_archived: number | null; idle_outcome: string | null }>();
      for (const row of this.cache
        .query("SELECT id, time_updated, title, time_archived, idle_outcome FROM sessions")
        .all() as Array<{ id: string; time_updated: number; title: string; time_archived: number | null; idle_outcome: string | null }>) {
        cachedExisting.set(row.id, row);
      }

      const srcIds = new Set(srcSessions.map((s) => s.id));
      const newSessionIds: string[] = [];

      const upsertSession = this.cache.query(`
        INSERT INTO sessions (id, title, directory, time_created, time_updated, time_archived, idle_outcome)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE SET
          title = excluded.title,
          directory = excluded.directory,
          time_updated = excluded.time_updated,
          time_archived = excluded.time_archived,
          idle_outcome = excluded.idle_outcome
      `);
      const deleteSessionFts = this.cache.query("DELETE FROM sessions_fts WHERE session_id = ?");
      const insertSessionFts = this.cache.query(
        "INSERT INTO sessions_fts (session_id, title, directory) VALUES (?, ?, ?)"
      );
      const deleteSession = this.cache.query("DELETE FROM sessions WHERE id = ?");
      const deleteSessionPrompts = this.cache.query("DELETE FROM prompts WHERE session_id = ?");
      const deleteSessionPromptsFts = this.cache.query("DELETE FROM prompts_fts WHERE session_id = ?");

      this.cache.transaction(() => {
        for (const id of cachedExisting.keys()) {
          if (!srcIds.has(id)) {
            deleteSession.run(id);
            deleteSessionFts.run(id);
            deleteSessionPrompts.run(id);
            deleteSessionPromptsFts.run(id);
          }
        }

        for (const s of srcSessions) {
          const title = (s.title || "").trim() || "(untitled)";
          const prev = cachedExisting.get(s.id);
          if (!prev) {
            newSessionIds.push(s.id);
          }
          if (
            !prev ||
            prev.time_updated !== s.time_updated ||
            prev.title !== title ||
            prev.time_archived !== s.time_archived ||
            prev.idle_outcome !== s.idle_outcome
          ) {
            upsertSession.run(
              s.id,
              title,
              s.directory,
              s.time_created,
              s.time_updated,
              s.time_archived,
              s.idle_outcome
            );
            deleteSessionFts.run(s.id);
            insertSessionFts.run(s.id, title, s.directory);
          }
        }
      })();

      const backfillDone = this.getMeta("backfill_done") === "1";
      const lastMsgTime = Number(this.getMeta("last_msg_time_created") || "0");
      let maxMsgTime = lastMsgTime;
      const touchedSessions = new Set<string>();

      const upsertPrompt = this.cache.query(`
        INSERT INTO prompts (message_id, session_id, time_created, text)
        VALUES (?, ?, ?, ?)
        ON CONFLICT(message_id) DO UPDATE SET
          text = excluded.text,
          time_created = excluded.time_created
      `);
      const deletePromptFts = this.cache.query("DELETE FROM prompts_fts WHERE message_id = ?");
      const insertPromptFts = this.cache.query(
        "INSERT INTO prompts_fts (session_id, message_id, text) VALUES (?, ?, ?)"
      );

      const storeMessages = (rows: SourceMessageRow[]) => {
        for (const m of rows) {
          if (m.time_created > maxMsgTime) maxMsgTime = m.time_created;
          const txt = typeof m.text === "string" ? m.text.trim() : "";
          if (!txt) continue;
          upsertPrompt.run(m.id, m.session_id, m.time_created, txt);
          deletePromptFts.run(m.id);
          insertPromptFts.run(m.session_id, m.id, txt);
          touchedSessions.add(m.session_id);
        }
      };

      if (!backfillDone) {
        const stmt = src.query(
          "SELECT id, session_id, time_created, json_extract(data, '$.text') AS text FROM session_message WHERE session_id = ? AND type = 'user'"
        );
        this.cache.transaction(() => {
          for (const s of srcSessions) {
            const rows = stmt.all(s.id) as SourceMessageRow[];
            storeMessages(rows);
          }
          this.setMeta("backfill_done", "1");
          this.setMeta("last_msg_time_created", String(maxMsgTime));
        })();
      } else {
        const incRows = src
          .query(
            `SELECT id, session_id, time_created, json_extract(data, '$.text') AS text
             FROM session_message
             WHERE time_created > ? AND type = 'user'`
          )
          .all(lastMsgTime) as SourceMessageRow[];

        const filteredInc = incRows.filter((m) => srcIds.has(m.session_id));

        const perNewStmt = src.query(
          "SELECT id, session_id, time_created, json_extract(data, '$.text') AS text FROM session_message WHERE session_id = ? AND type = 'user'"
        );

        this.cache.transaction(() => {
          storeMessages(filteredInc);
          for (const sid of newSessionIds) {
            const rows = perNewStmt.all(sid) as SourceMessageRow[];
            storeMessages(rows);
          }
          if (maxMsgTime > lastMsgTime) {
            this.setMeta("last_msg_time_created", String(maxMsgTime));
          }
        })();
      }

      if (touchedSessions.size > 0) {
        const updateSummary = this.cache.query(`
          UPDATE sessions
          SET
            prompt_count = (SELECT COUNT(*) FROM prompts WHERE session_id = ?),
            latest_prompt = COALESCE(
              (SELECT text FROM prompts WHERE session_id = ? ORDER BY time_created DESC LIMIT 1),
              ''
            )
          WHERE id = ?
        `);
        this.cache.transaction(() => {
          for (const sid of touchedSessions) {
            updateSummary.run(sid, sid, sid);
          }
        })();
      }

      this.lastSyncAt = Date.now();
      this.dirty = false;
      return this.getCounts(this.lastSyncAt - t0);
    } finally {
      src.close();
    }
  }

  async search(input: SearchSessionsInput): Promise<SearchSessionsOutput> {
    const counts = await this.sync(false);
    const query = (input.query || "").trim();
    const includeArchived = input.includeArchived === true;
    const includeEphemeral = input.includeEphemeral === true;
    const directory = input.directory?.trim() || "";
    const limit = Math.min(Math.max(input.limit ?? 80, 1), 500);
    const offset = Math.max(input.offset ?? 0, 0);

    const whereParts: string[] = [];
    const filterArgs: Array<string | number> = [];
    if (!includeArchived) {
      whereParts.push("s.time_archived IS NULL");
    }
    if (!includeEphemeral && !directory.startsWith("/tmp")) {
      whereParts.push("s.directory != '/tmp' AND s.directory NOT LIKE '/tmp/%' AND s.directory != '/var/tmp' AND s.directory NOT LIKE '/var/tmp/%'");
    }
    if (directory) {
      whereParts.push("s.directory = ?");
      filterArgs.push(directory);
    }
    const whereSql = whereParts.length > 0 ? `WHERE ${whereParts.join(" AND ")}` : "";

    if (!query) {
      const totalRow = this.cache
        .query(`SELECT COUNT(*) AS c FROM sessions s ${whereSql}`)
        .get(...filterArgs) as { c: number };
      const rows = this.cache
        .query(
          `SELECT s.*
           FROM sessions s
           ${whereSql}
           ORDER BY s.time_updated DESC
           LIMIT ? OFFSET ?`
        )
        .all(...filterArgs, limit, offset) as CachedSessionRow[];

      const items: SessionSearchItem[] = rows.map((r) => ({
        sessionId: r.id,
        title: r.title,
        directory: r.directory,
        timeCreated: r.time_created,
        timeUpdated: r.time_updated,
        archived: r.time_archived !== null,
        outcome: r.idle_outcome || (r.time_archived !== null ? "archived" : "idle"),
        matchSource: "browse",
        snippet: makeSnippet(r.latest_prompt, ""),
        promptCount: r.prompt_count,
      }));

      return {
        total: totalRow.c,
        indexedSessions: counts.indexedSessions,
        indexedPrompts: counts.indexedPrompts,
        items,
      };
    }

    const ftsQuery = buildFtsQuery(query);
    const titleMatched = new Set<string>();
    const promptMatched = new Map<string, string>();

    if (ftsQuery) {
      try {
        const sMatches = this.cache
          .query(`SELECT session_id FROM sessions_fts WHERE sessions_fts MATCH ? LIMIT 1000`)
          .all(ftsQuery) as Array<{ session_id: string }>;
        for (const r of sMatches) titleMatched.add(r.session_id);

        const pMatches = this.cache
          .query(
            `SELECT p.session_id, p.text
             FROM prompts_fts pf
             JOIN prompts p ON p.message_id = pf.message_id
             WHERE prompts_fts MATCH ?
             ORDER BY p.time_created DESC
             LIMIT 2000`
          )
          .all(ftsQuery) as Array<{ session_id: string; text: string }>;
        for (const r of pMatches) {
          if (!promptMatched.has(r.session_id)) {
            promptMatched.set(r.session_id, r.text);
          }
        }
      } catch {
        // Fall through to LIKE substring matching below.
      }
    }

    // Substring fallback for session IDs, underscores, punctuation, or multi-token queries spanning title + prompt.
    const tokens = query
      .toLowerCase()
      .split(/\s+/)
      .filter((t) => t.length > 0);
    if (tokens.length > 0 && titleMatched.size + promptMatched.size < limit) {
      const likeFirst = `%${tokens[0].replace(/[%_]/g, "\\$&")}%`;
      const sSub = this.cache
        .query(
          `SELECT id, title, directory FROM sessions
           WHERE id LIKE ? ESCAPE '\\' OR title LIKE ? ESCAPE '\\' OR directory LIKE ? ESCAPE '\\'
           ORDER BY time_updated DESC LIMIT 500`
        )
        .all(likeFirst, likeFirst, likeFirst) as Array<{ id: string; title: string; directory: string }>;
      for (const s of sSub) {
        const hay = `${s.id} ${s.title} ${s.directory}`.toLowerCase();
        if (tokens.every((t) => hay.includes(t))) {
          titleMatched.add(s.id);
        }
      }

      const pSub = this.cache
        .query(
          `SELECT session_id, text FROM prompts
           WHERE text LIKE ? ESCAPE '\\'
           ORDER BY time_created DESC LIMIT 500`
        )
        .all(likeFirst) as Array<{ session_id: string; text: string }>;
      for (const p of pSub) {
        const lower = p.text.toLowerCase();
        if (tokens.every((t) => lower.includes(t)) && !promptMatched.has(p.session_id)) {
          promptMatched.set(p.session_id, p.text);
        }
      }
    }

    const allIds = new Set<string>([...titleMatched, ...promptMatched.keys()]);
    if (allIds.size === 0) {
      return {
        total: 0,
        indexedSessions: counts.indexedSessions,
        indexedPrompts: counts.indexedPrompts,
        items: [],
      };
    }

    const idList = [...allIds];
    const placeholders = idList.map(() => "?").join(",");
    const extraFilters = whereParts.length > 0 ? `AND ${whereParts.join(" AND ")}` : "";
    const matchedRows = this.cache
      .query(
        `SELECT s.*
         FROM sessions s
         WHERE s.id IN (${placeholders}) ${extraFilters}
         ORDER BY s.time_updated DESC`
      )
      .all(...idList, ...filterArgs) as CachedSessionRow[];

    // Rank: both title+prompt matches first, then title matches, then prompt matches; within tier, newest first.
    matchedRows.sort((a, b) => {
      const aScore = (titleMatched.has(a.id) ? 2 : 0) + (promptMatched.has(a.id) ? 1 : 0);
      const bScore = (titleMatched.has(b.id) ? 2 : 0) + (promptMatched.has(b.id) ? 1 : 0);
      if (bScore !== aScore) return bScore - aScore;
      return b.time_updated - a.time_updated;
    });

    const page = matchedRows.slice(offset, offset + limit);
    const items: SessionSearchItem[] = page.map((r) => {
      const inTitle = titleMatched.has(r.id);
      const matchedPrompt = promptMatched.get(r.id);
      const matchSource: SessionSearchItem["matchSource"] =
        inTitle && matchedPrompt ? "both" : inTitle ? "title" : "prompt";
      const snippetSource = matchedPrompt ?? r.latest_prompt;
      return {
        sessionId: r.id,
        title: r.title,
        directory: r.directory,
        timeCreated: r.time_created,
        timeUpdated: r.time_updated,
        archived: r.time_archived !== null,
        outcome: r.idle_outcome || (r.time_archived !== null ? "archived" : "idle"),
        matchSource,
        snippet: makeSnippet(snippetSource, query),
        promptCount: r.prompt_count,
      };
    });

    return {
      total: matchedRows.length,
      indexedSessions: counts.indexedSessions,
      indexedPrompts: counts.indexedPrompts,
      items,
    };
  }

  async getSessionPrompts(sessionId: string): Promise<SessionPromptEntry[]> {
    await this.sync(false);
    const rows = this.cache
      .query(
        `SELECT message_id, time_created, text
         FROM prompts
         WHERE session_id = ?
         ORDER BY time_created ASC`
      )
      .all(sessionId) as Array<{ message_id: string; time_created: number; text: string }>;
    return rows.map((r) => ({
      messageId: r.message_id,
      timeCreated: r.time_created,
      text: r.text,
    }));
  }
}
