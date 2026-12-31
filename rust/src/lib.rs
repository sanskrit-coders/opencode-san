use rusqlite::{params, Connection, OpenFlags};
use serde::{Deserialize, Serialize};
use serde_json::Value;
use std::collections::{HashMap, HashSet};
use std::env;
use std::fs;
use std::path::{Path, PathBuf};
use std::time::{Duration, SystemTime, UNIX_EPOCH};

#[derive(Debug, Clone)]
pub struct SessionIndexPaths {
    pub source_db_path: PathBuf,
    pub cache_db_path: PathBuf,
}

pub fn get_default_paths() -> SessionIndexPaths {
    let home = env::var_os("HOME")
        .map(PathBuf::from)
        .unwrap_or_else(|| PathBuf::from("."));
    let data_home = env::var_os("XDG_DATA_HOME")
        .filter(|v| !v.is_empty())
        .map(PathBuf::from)
        .unwrap_or_else(|| home.join(".local").join("share"));
    let cache_home = env::var_os("XDG_CACHE_HOME")
        .filter(|v| !v.is_empty())
        .map(PathBuf::from)
        .unwrap_or_else(|| home.join(".cache"));

    let source_db_path = env::var_os("OPENCODE_DB")
        .filter(|v| !v.is_empty())
        .map(PathBuf::from)
        .unwrap_or_else(|| data_home.join("opencode").join("opencode.db"));
    let cache_db_path = env::var_os("OPENCODE_SAN_CACHE_DB")
        .filter(|v| !v.is_empty())
        .map(PathBuf::from)
        .unwrap_or_else(|| cache_home.join("opencode").join("opencode-san-sessions.db"));

    SessionIndexPaths {
        source_db_path,
        cache_db_path,
    }
}

#[derive(Debug, Deserialize, Default)]
#[serde(rename_all = "camelCase")]
pub struct SearchSessionsInput {
    #[serde(default)]
    pub query: String,
    pub directory: Option<String>,
    #[serde(default)]
    pub include_archived: bool,
    #[serde(default)]
    pub include_ephemeral: bool,
    pub only_session_ids: Option<Vec<String>>,
    pub exclude_session_ids: Option<Vec<String>>,
    pub limit: Option<usize>,
    pub offset: Option<usize>,
}

#[derive(Debug, Deserialize, Default)]
#[serde(rename_all = "camelCase")]
pub struct CandidatesInput {
    pub exclude_session_ids: Option<Vec<String>>,
    pub directory: Option<String>,
    #[serde(default)]
    pub include_archived: bool,
    pub limit: Option<usize>,
}

#[derive(Debug, Serialize, Clone, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub struct CandidateSessionSummary {
    pub session_id: String,
    pub title: String,
    pub directory: String,
    pub time_updated: i64,
    pub idle_outcome: String,
    pub last_model: String,
    pub last_user_prompt: String,
    pub user_after_assistant: bool,
    pub assistant_finish: String,
    pub assistant_error: String,
    pub last_assistant_text: String,
}

#[derive(Debug, Serialize, Clone, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub struct SessionSearchItem {
    pub session_id: String,
    pub title: String,
    pub directory: String,
    pub time_created: i64,
    pub time_updated: i64,
    pub archived: bool,
    pub outcome: String,
    pub last_model: String,
    pub match_source: String,
    pub snippet: String,
    pub prompt_count: i64,
}

#[derive(Debug, Serialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub struct SearchSessionsOutput {
    pub total: usize,
    pub indexed_sessions: i64,
    pub indexed_prompts: i64,
    pub items: Vec<SessionSearchItem>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SessionPromptsInput {
    pub session_id: String,
}

#[derive(Debug, Serialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub struct SessionPromptEntry {
    pub message_id: String,
    pub time_created: i64,
    pub text: String,
}

#[derive(Debug, Serialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub struct SessionPromptsOutput {
    pub session_id: String,
    pub prompts: Vec<SessionPromptEntry>,
}

#[derive(Debug, Serialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub struct RefreshIndexOutput {
    pub indexed_sessions: i64,
    pub indexed_prompts: i64,
    pub synced_ms: u64,
}

#[derive(Debug, Clone)]
struct SourceSessionRow {
    id: String,
    title: Option<String>,
    directory: String,
    time_created: i64,
    time_updated: i64,
    time_archived: Option<i64>,
    idle_outcome: Option<String>,
    model: Option<String>,
}

#[derive(Debug, Clone)]
struct CachedSessionMeta {
    time_updated: i64,
    title: String,
    time_archived: Option<i64>,
    idle_outcome: Option<String>,
    last_model: String,
}

#[derive(Debug, Clone)]
struct CachedSessionRow {
    id: String,
    title: String,
    directory: String,
    time_created: i64,
    time_updated: i64,
    time_archived: Option<i64>,
    idle_outcome: Option<String>,
    last_model: String,
    prompt_count: i64,
    latest_prompt: String,
}

fn now_ms() -> i64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap_or_default()
        .as_millis() as i64
}

pub fn format_model_json(raw: Option<&str>) -> String {
    let Some(s) = raw.map(str::trim).filter(|s| !s.is_empty()) else {
        return String::new();
    };
    let Ok(val) = serde_json::from_str::<Value>(s) else {
        return s.to_string();
    };
    let Some(obj) = val.as_object() else {
        return String::new();
    };
    let id = obj
        .get("id")
        .or_else(|| obj.get("modelID"))
        .and_then(|v| v.as_str())
        .unwrap_or("")
        .trim();
    if id.is_empty() {
        return String::new();
    }
    let provider = obj
        .get("providerID")
        .and_then(|v| v.as_str())
        .unwrap_or("")
        .trim();
    let variant = obj
        .get("variant")
        .and_then(|v| v.as_str())
        .unwrap_or("")
        .trim();

    let mut out = if provider.is_empty() {
        id.to_string()
    } else {
        format!("{provider}/{id}")
    };
    if !variant.is_empty() && variant != "default" {
        out.push('#');
        out.push_str(variant);
    }
    out
}

fn build_fts_query(raw: &str) -> Option<String> {
    let tokens: Vec<String> = raw
        .split_whitespace()
        .map(|t| t.replace(['"', '*'], "").trim().to_string())
        .filter(|t| !t.is_empty())
        .collect();
    if tokens.is_empty() {
        return None;
    }
    Some(
        tokens
            .into_iter()
            .map(|t| format!("\"{t}\"*"))
            .collect::<Vec<_>>()
            .join(" AND "),
    )
}

fn make_snippet(text: &str, query: &str, max_chars: usize) -> String {
    let cleaned = text.split_whitespace().collect::<Vec<_>>().join(" ");
    if cleaned.is_empty() {
        return String::new();
    }
    let chars: Vec<char> = cleaned.chars().collect();
    if query.trim().is_empty() || chars.len() <= max_chars {
        if chars.len() <= max_chars {
            return cleaned;
        }
        let truncated: String = chars[..max_chars.saturating_sub(1)].iter().collect();
        return format!("{truncated}…");
    }

    let cleaned_lower = cleaned.to_lowercase();
    let mut best_byte_idx: Option<usize> = None;
    for tok in query.split_whitespace() {
        let tok_lower = tok.to_lowercase();
        if tok_lower.is_empty() {
            continue;
        }
        if let Some(idx) = cleaned_lower.find(&tok_lower) {
            best_byte_idx = Some(match best_byte_idx {
                Some(cur) => cur.min(idx),
                None => idx,
            });
        }
    }

    let Some(byte_idx) = best_byte_idx else {
        let truncated: String = chars[..max_chars.saturating_sub(1)].iter().collect();
        return format!("{truncated}…");
    };

    let best_char_idx = cleaned[..byte_idx].chars().count();
    let lead = (max_chars / 2) * 6 / 10;
    let mut start = best_char_idx.saturating_sub(lead);
    let end = (start + max_chars).min(chars.len());
    if end - start < max_chars && start > 0 {
        start = end.saturating_sub(max_chars);
    }

    let slice: String = chars[start..end].iter().collect();
    let trimmed = slice.trim();
    let prefix = if start > 0 { "…" } else { "" };
    let suffix = if end < chars.len() { "…" } else { "" };
    format!("{prefix}{trimmed}{suffix}")
}

fn escape_like(token: &str) -> String {
    let mut out = String::with_capacity(token.len());
    for ch in token.chars() {
        match ch {
            '\\' | '%' | '_' => {
                out.push('\\');
                out.push(ch);
            }
            _ => out.push(ch),
        }
    }
    out
}

pub struct SessionSearchIndex {
    paths: SessionIndexPaths,
    cache: Connection,
}

impl SessionSearchIndex {
    pub fn open(paths: SessionIndexPaths) -> rusqlite::Result<Self> {
        if let Some(parent) = paths.cache_db_path.parent() {
            let _ = fs::create_dir_all(parent);
        }
        let cache = Connection::open(&paths.cache_db_path)?;
        cache.busy_timeout(Duration::from_millis(5000))?;
        cache.execute_batch(
            "
            PRAGMA journal_mode = WAL;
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
                last_model TEXT NOT NULL DEFAULT '',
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
            ",
        )?;
        // Safe migration if upgrading an older cache DB created before last_model existed.
        let has_last_model: bool = {
            let mut stmt = cache.prepare("PRAGMA table_info(sessions)")?;
            let cols = stmt
                .query_map([], |r| r.get::<_, String>(1))?
                .collect::<Result<Vec<_>, _>>()?;
            cols.iter().any(|c| c == "last_model")
        };
        if !has_last_model {
            cache.execute(
                "ALTER TABLE sessions ADD COLUMN last_model TEXT NOT NULL DEFAULT ''",
                [],
            )?;
            let _ = cache.execute("DELETE FROM meta WHERE key = 'backfill_done'", []);
        }

        Ok(Self { paths, cache })
    }

    fn get_meta(&self, key: &str) -> rusqlite::Result<Option<String>> {
        let mut stmt = self.cache.prepare("SELECT value FROM meta WHERE key = ?")?;
        let mut rows = stmt.query([key])?;
        if let Some(row) = rows.next()? {
            Ok(Some(row.get(0)?))
        } else {
            Ok(None)
        }
    }

    fn set_meta(&self, key: &str, value: &str) -> rusqlite::Result<()> {
        self.cache.execute(
            "INSERT OR REPLACE INTO meta (key, value) VALUES (?, ?)",
            params![key, value],
        )?;
        Ok(())
    }

    fn counts(&self, synced_ms: u64) -> rusqlite::Result<RefreshIndexOutput> {
        let indexed_sessions: i64 =
            self.cache
                .query_row("SELECT COUNT(*) FROM sessions", [], |r| r.get(0))?;
        let indexed_prompts: i64 =
            self.cache
                .query_row("SELECT COUNT(*) FROM prompts", [], |r| r.get(0))?;
        Ok(RefreshIndexOutput {
            indexed_sessions,
            indexed_prompts,
            synced_ms,
        })
    }

    fn source_db_stamp(&self) -> String {
        use std::time::UNIX_EPOCH;
        let file_sig = |p: &Path| -> String {
            match fs::metadata(p) {
                Ok(m) => {
                    let mtime = m
                        .modified()
                        .ok()
                        .and_then(|t| t.duration_since(UNIX_EPOCH).ok())
                        .map(|d| d.as_nanos())
                        .unwrap_or(0);
                    format!("{}:{}", m.len(), mtime)
                }
                Err(_) => "missing".to_string(),
            }
        };
        let main_p = self.paths.source_db_path.as_path();
        let mut wal_os = main_p.as_os_str().to_os_string();
        wal_os.push("-wal");
        let wal_p = PathBuf::from(wal_os);
        format!("{}|{}", file_sig(main_p), file_sig(&wal_p))
    }

    pub fn sync(&mut self, force: bool) -> rusqlite::Result<RefreshIndexOutput> {
        let last_sync_at: i64 = self
            .get_meta("last_sync_at")?
            .and_then(|v| v.parse().ok())
            .unwrap_or(0);
        let now = now_ms();
        if !force && now - last_sync_at < 5000 {
            return self.counts(0);
        }
        let stamp = self.source_db_stamp();
        if !force && self.get_meta("last_source_stamp")?.as_deref() == Some(stamp.as_str()) {
            return self.counts(0);
        }

        let t0 = now;
        if !Path::new(&self.paths.source_db_path).exists() {
            self.set_meta("last_sync_at", &now.to_string())?;
            return self.counts(0);
        }

        let src = Connection::open_with_flags(
            &self.paths.source_db_path,
            OpenFlags::SQLITE_OPEN_READ_ONLY | OpenFlags::SQLITE_OPEN_NO_MUTEX,
        )?;
        src.busy_timeout(Duration::from_millis(3000))?;

        let src_sessions: Vec<SourceSessionRow> = {
            let mut stmt = src.prepare(
                "SELECT id, title, directory, time_created, time_updated, time_archived, idle_outcome, model
                 FROM session_v2
                 WHERE parent_id IS NULL",
            )?;
            let rows = stmt.query_map([], |r| {
                Ok(SourceSessionRow {
                    id: r.get(0)?,
                    title: r.get(1)?,
                    directory: r.get(2)?,
                    time_created: r.get(3)?,
                    time_updated: r.get(4)?,
                    time_archived: r.get(5)?,
                    idle_outcome: r.get(6)?,
                    model: r.get(7)?,
                })
            })?;
            rows.collect::<Result<Vec<_>, _>>()?
        };

        let mut fallback_model_stmt = src.prepare(
            "SELECT COALESCE(
                json_extract(data, '$.model'),
                CASE
                    WHEN json_extract(data, '$.modelID') IS NOT NULL
                    THEN json_object('id', json_extract(data, '$.modelID'), 'providerID', json_extract(data, '$.providerID'))
                    ELSE NULL
                END
             )
             FROM session_message
             WHERE session_id = ? AND type IN ('assistant', 'user')
             ORDER BY seq DESC
             LIMIT 1",
        )?;

        let mut cached_existing: HashMap<String, CachedSessionMeta> = HashMap::new();
        {
            let mut stmt = self.cache.prepare(
                "SELECT id, time_updated, title, time_archived, idle_outcome, last_model FROM sessions",
            )?;
            let mut rows = stmt.query([])?;
            while let Some(r) = rows.next()? {
                cached_existing.insert(
                    r.get(0)?,
                    CachedSessionMeta {
                        time_updated: r.get(1)?,
                        title: r.get(2)?,
                        time_archived: r.get(3)?,
                        idle_outcome: r.get(4)?,
                        last_model: r.get(5)?,
                    },
                );
            }
        }

        let src_ids: HashSet<String> = src_sessions.iter().map(|s| s.id.clone()).collect();
        let mut new_session_ids: Vec<String> = Vec::new();
        let backfill_done = self.get_meta("backfill_done")?.as_deref() == Some("1");
        let last_msg_time: i64 = self
            .get_meta("last_msg_time_created")?
            .and_then(|v| v.parse().ok())
            .unwrap_or(0);
        let mut max_msg_time = last_msg_time;
        let mut touched_sessions: HashSet<String> = HashSet::new();

        {
            let tx = self.cache.transaction()?;
            {
                let mut del_sess = tx.prepare("DELETE FROM sessions WHERE id = ?")?;
                let mut del_sess_fts = tx.prepare("DELETE FROM sessions_fts WHERE session_id = ?")?;
                let mut del_prompts = tx.prepare("DELETE FROM prompts WHERE session_id = ?")?;
                let mut del_prompts_fts =
                    tx.prepare("DELETE FROM prompts_fts WHERE session_id = ?")?;

                for id in cached_existing.keys() {
                    if !src_ids.contains(id) {
                        del_sess.execute([id])?;
                        del_sess_fts.execute([id])?;
                        del_prompts.execute([id])?;
                        del_prompts_fts.execute([id])?;
                    }
                }
            }

            {
                let mut upsert_sess = tx.prepare(
                    "INSERT INTO sessions (id, title, directory, time_created, time_updated, time_archived, idle_outcome, last_model)
                     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                     ON CONFLICT(id) DO UPDATE SET
                       title = excluded.title,
                       directory = excluded.directory,
                       time_updated = excluded.time_updated,
                       time_archived = excluded.time_archived,
                       idle_outcome = excluded.idle_outcome,
                       last_model = excluded.last_model",
                )?;
                let mut del_sess_fts = tx.prepare("DELETE FROM sessions_fts WHERE session_id = ?")?;
                let mut ins_sess_fts = tx.prepare(
                    "INSERT INTO sessions_fts (session_id, title, directory) VALUES (?, ?, ?)",
                )?;

                for s in &src_sessions {
                    let title = s
                        .title
                        .as_deref()
                        .map(str::trim)
                        .filter(|t| !t.is_empty())
                        .unwrap_or("(untitled)");
                    let prev = cached_existing.get(&s.id);
                    if prev.is_none() {
                        new_session_ids.push(s.id.clone());
                    }

                    let mut last_model = format_model_json(s.model.as_deref());
                    if last_model.is_empty()
                        && (!backfill_done
                            || prev
                                .map(|p| p.time_updated != s.time_updated || p.last_model.is_empty())
                                .unwrap_or(true))
                    {
                        let fallback: Option<String> = fallback_model_stmt
                            .query_row([&s.id], |r| r.get(0))
                            .ok()
                            .flatten();
                        last_model = format_model_json(fallback.as_deref());
                    } else if last_model.is_empty() {
                        if let Some(p) = prev {
                            last_model = p.last_model.clone();
                        }
                    }

                    let changed = match prev {
                        None => true,
                        Some(p) => {
                            p.time_updated != s.time_updated
                                || p.title != title
                                || p.time_archived != s.time_archived
                                || p.idle_outcome != s.idle_outcome
                                || p.last_model != last_model
                        }
                    };

                    if changed {
                        upsert_sess.execute(params![
                            s.id,
                            title,
                            s.directory,
                            s.time_created,
                            s.time_updated,
                            s.time_archived,
                            s.idle_outcome,
                            last_model
                        ])?;
                        del_sess_fts.execute([&s.id])?;
                        ins_sess_fts.execute(params![s.id, title, s.directory])?;
                    }
                }
            }

            {
                let mut upsert_prompt = tx.prepare(
                    "INSERT INTO prompts (message_id, session_id, time_created, text)
                     VALUES (?, ?, ?, ?)
                     ON CONFLICT(message_id) DO UPDATE SET
                       text = excluded.text,
                       time_created = excluded.time_created",
                )?;
                let mut del_prompt_fts =
                    tx.prepare("DELETE FROM prompts_fts WHERE message_id = ?")?;
                let mut ins_prompt_fts = tx.prepare(
                    "INSERT INTO prompts_fts (session_id, message_id, text) VALUES (?, ?, ?)",
                )?;

                let mut store_row = |msg_id: &str,
                                     sess_id: &str,
                                     t_created: i64,
                                     raw_text: Option<&str>|
                 -> rusqlite::Result<()> {
                    if t_created > max_msg_time {
                        max_msg_time = t_created;
                    }
                    let txt = raw_text.map(str::trim).unwrap_or("");
                    if txt.is_empty() {
                        return Ok(());
                    }
                    upsert_prompt.execute(params![msg_id, sess_id, t_created, txt])?;
                    del_prompt_fts.execute([msg_id])?;
                    ins_prompt_fts.execute(params![sess_id, msg_id, txt])?;
                    touched_sessions.insert(sess_id.to_string());
                    Ok(())
                };

                if !backfill_done {
                    let mut stmt = src.prepare(
                        "SELECT id, session_id, time_created, json_extract(data, '$.text')
                         FROM session_message
                         WHERE session_id = ? AND type = 'user'",
                    )?;
                    for s in &src_sessions {
                        let mut rows = stmt.query([&s.id])?;
                        while let Some(r) = rows.next()? {
                            let msg_id: String = r.get(0)?;
                            let sess_id: String = r.get(1)?;
                            let t_created: i64 = r.get(2)?;
                            let text: Option<String> = r.get(3)?;
                            store_row(&msg_id, &sess_id, t_created, text.as_deref())?;
                        }
                    }
                    tx.execute(
                        "INSERT OR REPLACE INTO meta (key, value) VALUES ('backfill_done', '1')",
                        [],
                    )?;
                    tx.execute(
                        "INSERT OR REPLACE INTO meta (key, value) VALUES ('last_msg_time_created', ?)",
                        [max_msg_time.to_string()],
                    )?;
                } else {
                    let mut inc_stmt = src.prepare(
                        "SELECT id, session_id, time_created, json_extract(data, '$.text')
                         FROM session_message
                         WHERE time_created > ? AND type = 'user'",
                    )?;
                    let mut inc_rows = inc_stmt.query([last_msg_time])?;
                    while let Some(r) = inc_rows.next()? {
                        let msg_id: String = r.get(0)?;
                        let sess_id: String = r.get(1)?;
                        if !src_ids.contains(&sess_id) {
                            continue;
                        }
                        let t_created: i64 = r.get(2)?;
                        let text: Option<String> = r.get(3)?;
                        store_row(&msg_id, &sess_id, t_created, text.as_deref())?;
                    }

                    let mut per_new_stmt = src.prepare(
                        "SELECT id, session_id, time_created, json_extract(data, '$.text')
                         FROM session_message
                         WHERE session_id = ? AND type = 'user'",
                    )?;
                    for sid in &new_session_ids {
                        let mut rows = per_new_stmt.query([sid])?;
                        while let Some(r) = rows.next()? {
                            let msg_id: String = r.get(0)?;
                            let sess_id: String = r.get(1)?;
                            let t_created: i64 = r.get(2)?;
                            let text: Option<String> = r.get(3)?;
                            store_row(&msg_id, &sess_id, t_created, text.as_deref())?;
                        }
                    }

                    if max_msg_time > last_msg_time {
                        tx.execute(
                            "INSERT OR REPLACE INTO meta (key, value) VALUES ('last_msg_time_created', ?)",
                            [max_msg_time.to_string()],
                        )?;
                    }
                }
            }

            if !touched_sessions.is_empty() {
                let mut update_summary = tx.prepare(
                    "UPDATE sessions
                     SET
                       prompt_count = (SELECT COUNT(*) FROM prompts WHERE session_id = ?),
                       latest_prompt = COALESCE(
                         (SELECT text FROM prompts WHERE session_id = ? ORDER BY time_created DESC LIMIT 1),
                         ''
                       )
                     WHERE id = ?",
                )?;
                for sid in &touched_sessions {
                    update_summary.execute(params![sid, sid, sid])?;
                }
            }

            let finished_at = now_ms();
            tx.execute(
                "INSERT OR REPLACE INTO meta (key, value) VALUES ('last_sync_at', ?)",
                [finished_at.to_string()],
            )?;
            tx.execute(
                "INSERT OR REPLACE INTO meta (key, value) VALUES ('last_source_stamp', ?)",
                [stamp],
            )?;
            tx.commit()?;
        }

        let elapsed = (now_ms() - t0).max(0) as u64;
        self.counts(elapsed)
    }

    pub fn search(&mut self, input: &SearchSessionsInput) -> rusqlite::Result<SearchSessionsOutput> {
        let counts = self.sync(false)?;
        let query = input.query.trim();
        let include_archived = input.include_archived;
        let include_ephemeral = input.include_ephemeral;
        let directory = input.directory.as_deref().map(str::trim).unwrap_or("");
        let limit = input.limit.unwrap_or(80).clamp(1, 500);
        let offset = input.offset.unwrap_or(0);

        let mut where_parts: Vec<&str> = Vec::new();
        let mut filter_args: Vec<String> = Vec::new();
        if !include_archived {
            where_parts.push("s.time_archived IS NULL");
        }
        if !include_ephemeral && !directory.starts_with("/tmp") && !directory.starts_with("/var/tmp")
        {
            where_parts.push(
                "s.directory != '/tmp' AND s.directory NOT LIKE '/tmp/%' AND s.directory != '/var/tmp' AND s.directory NOT LIKE '/var/tmp/%'",
            );
        }
        if !directory.is_empty() {
            where_parts.push("s.directory = ?");
            filter_args.push(directory.to_string());
        }
        let mut id_clauses: Vec<String> = Vec::new();
        if let Some(only) = &input.only_session_ids {
            if only.is_empty() {
                return Ok(SearchSessionsOutput {
                    total: 0,
                    indexed_sessions: counts.indexed_sessions,
                    indexed_prompts: counts.indexed_prompts,
                    items: Vec::new(),
                });
            }
            let ph = vec!["?"; only.len()].join(",");
            id_clauses.push(format!("s.id IN ({ph})"));
            for id in only {
                filter_args.push(id.clone());
            }
        }
        if let Some(excl) = &input.exclude_session_ids {
            if !excl.is_empty() {
                let ph = vec!["?"; excl.len()].join(",");
                id_clauses.push(format!("s.id NOT IN ({ph})"));
                for id in excl {
                    filter_args.push(id.clone());
                }
            }
        }
        let owned_where_parts: Vec<String> = where_parts
            .iter()
            .map(|s| (*s).to_string())
            .chain(id_clauses.into_iter())
            .collect();
        let where_sql = if owned_where_parts.is_empty() {
            String::new()
        } else {
            format!("WHERE {}", owned_where_parts.join(" AND "))
        };

        if query.is_empty() {
            let count_sql = format!("SELECT COUNT(*) FROM sessions s {where_sql}");
            let total: usize = self.cache.query_row(
                &count_sql,
                rusqlite::params_from_iter(filter_args.iter()),
                |r| r.get::<_, i64>(0),
            )? as usize;

            let list_sql = format!(
                "SELECT s.id, s.title, s.directory, s.time_created, s.time_updated, s.time_archived, s.idle_outcome, s.last_model, s.prompt_count, s.latest_prompt
                 FROM sessions s
                 {where_sql}
                 ORDER BY s.time_updated DESC
                 LIMIT ? OFFSET ?"
            );
            let mut all_params: Vec<rusqlite::types::Value> = filter_args
                .iter()
                .map(|v| rusqlite::types::Value::Text(v.clone()))
                .collect();
            all_params.push(rusqlite::types::Value::Integer(limit as i64));
            all_params.push(rusqlite::types::Value::Integer(offset as i64));

            let mut stmt = self.cache.prepare(&list_sql)?;
            let rows = stmt
                .query_map(rusqlite::params_from_iter(all_params.iter()), |r| {
                    Ok(CachedSessionRow {
                        id: r.get(0)?,
                        title: r.get(1)?,
                        directory: r.get(2)?,
                        time_created: r.get(3)?,
                        time_updated: r.get(4)?,
                        time_archived: r.get(5)?,
                        idle_outcome: r.get(6)?,
                        last_model: r.get(7)?,
                        prompt_count: r.get(8)?,
                        latest_prompt: r.get(9)?,
                    })
                })?
                .collect::<Result<Vec<_>, _>>()?;

            let items = rows
                .into_iter()
                .map(|r| {
                    let archived = r.time_archived.is_some();
                    let outcome = r
                        .idle_outcome
                        .unwrap_or_else(|| if archived { "archived" } else { "idle" }.to_string());
                    SessionSearchItem {
                        session_id: r.id,
                        title: r.title,
                        directory: r.directory,
                        time_created: r.time_created,
                        time_updated: r.time_updated,
                        archived,
                        outcome,
                        last_model: r.last_model,
                        match_source: "browse".to_string(),
                        snippet: make_snippet(&r.latest_prompt, "", 180),
                        prompt_count: r.prompt_count,
                    }
                })
                .collect();

            return Ok(SearchSessionsOutput {
                total,
                indexed_sessions: counts.indexed_sessions,
                indexed_prompts: counts.indexed_prompts,
                items,
            });
        }

        let mut title_matched: HashSet<String> = HashSet::new();
        let mut prompt_matched: HashMap<String, String> = HashMap::new();

        if let Some(fts_query) = build_fts_query(query) {
            if let Ok(mut stmt) = self
                .cache
                .prepare("SELECT session_id FROM sessions_fts WHERE sessions_fts MATCH ? LIMIT 1000")
            {
                if let Ok(rows) = stmt.query_map([&fts_query], |r| r.get::<_, String>(0)) {
                    for sid in rows.flatten() {
                        title_matched.insert(sid);
                    }
                }
            }
            if let Ok(mut stmt) = self.cache.prepare(
                "SELECT p.session_id, p.text
                 FROM prompts_fts pf
                 JOIN prompts p ON p.message_id = pf.message_id
                 WHERE prompts_fts MATCH ?
                 ORDER BY p.time_created DESC
                 LIMIT 2000",
            ) {
                if let Ok(rows) = stmt.query_map([&fts_query], |r| {
                    Ok((r.get::<_, String>(0)?, r.get::<_, String>(1)?))
                }) {
                    for (sid, text) in rows.flatten() {
                        prompt_matched.entry(sid).or_insert(text);
                    }
                }
            }
        }

        let tokens: Vec<String> = query
            .to_lowercase()
            .split_whitespace()
            .filter(|t| !t.is_empty())
            .map(str::to_string)
            .collect();

        if !tokens.is_empty() && title_matched.len() + prompt_matched.len() < limit {
            let like_first = format!("%{}%", escape_like(&tokens[0]));
            let mut s_stmt = self.cache.prepare(
                "SELECT id, title, directory FROM sessions
                 WHERE id LIKE ? ESCAPE '\\' OR title LIKE ? ESCAPE '\\' OR directory LIKE ? ESCAPE '\\'
                 ORDER BY time_updated DESC LIMIT 500",
            )?;
            let s_rows = s_stmt.query_map(params![like_first, like_first, like_first], |r| {
                Ok((
                    r.get::<_, String>(0)?,
                    r.get::<_, String>(1)?,
                    r.get::<_, String>(2)?,
                ))
            })?;
            for row in s_rows.flatten() {
                let hay = format!("{} {} {}", row.0, row.1, row.2).to_lowercase();
                if tokens.iter().all(|t| hay.contains(t)) {
                    title_matched.insert(row.0);
                }
            }

            let mut p_stmt = self.cache.prepare(
                "SELECT session_id, text FROM prompts
                 WHERE text LIKE ? ESCAPE '\\'
                 ORDER BY time_created DESC LIMIT 500",
            )?;
            let p_rows = p_stmt.query_map([&like_first], |r| {
                Ok((r.get::<_, String>(0)?, r.get::<_, String>(1)?))
            })?;
            for (sid, text) in p_rows.flatten() {
                let lower = text.to_lowercase();
                if tokens.iter().all(|t| lower.contains(t)) {
                    prompt_matched.entry(sid).or_insert(text);
                }
            }
        }

        let all_ids: Vec<String> = title_matched
            .iter()
            .cloned()
            .chain(prompt_matched.keys().cloned())
            .collect::<HashSet<_>>()
            .into_iter()
            .collect();

        if all_ids.is_empty() {
            return Ok(SearchSessionsOutput {
                total: 0,
                indexed_sessions: counts.indexed_sessions,
                indexed_prompts: counts.indexed_prompts,
                items: Vec::new(),
            });
        }

        let placeholders = vec!["?"; all_ids.len()].join(",");
        let extra_filters = if owned_where_parts.is_empty() {
            String::new()
        } else {
            format!("AND {}", owned_where_parts.join(" AND "))
        };
        let matched_sql = format!(
            "SELECT s.id, s.title, s.directory, s.time_created, s.time_updated, s.time_archived, s.idle_outcome, s.last_model, s.prompt_count, s.latest_prompt
             FROM sessions s
             WHERE s.id IN ({placeholders}) {extra_filters}
             ORDER BY s.time_updated DESC"
        );

        let mut all_params: Vec<rusqlite::types::Value> = all_ids
            .iter()
            .map(|id| rusqlite::types::Value::Text(id.clone()))
            .collect();
        for f in &filter_args {
            all_params.push(rusqlite::types::Value::Text(f.clone()));
        }

        let mut stmt = self.cache.prepare(&matched_sql)?;
        let mut matched_rows = stmt
            .query_map(rusqlite::params_from_iter(all_params.iter()), |r| {
                Ok(CachedSessionRow {
                    id: r.get(0)?,
                    title: r.get(1)?,
                    directory: r.get(2)?,
                    time_created: r.get(3)?,
                    time_updated: r.get(4)?,
                    time_archived: r.get(5)?,
                    idle_outcome: r.get(6)?,
                    last_model: r.get(7)?,
                    prompt_count: r.get(8)?,
                    latest_prompt: r.get(9)?,
                })
            })?
            .collect::<Result<Vec<_>, _>>()?;

        matched_rows.sort_by(|a, b| {
            let a_score = (if title_matched.contains(&a.id) { 2 } else { 0 })
                + (if prompt_matched.contains_key(&a.id) { 1 } else { 0 });
            let b_score = (if title_matched.contains(&b.id) { 2 } else { 0 })
                + (if prompt_matched.contains_key(&b.id) { 1 } else { 0 });
            b_score
                .cmp(&a_score)
                .then_with(|| b.time_updated.cmp(&a.time_updated))
        });

        let total = matched_rows.len();
        let items = matched_rows
            .into_iter()
            .skip(offset)
            .take(limit)
            .map(|r| {
                let in_title = title_matched.contains(&r.id);
                let matched_prompt = prompt_matched.get(&r.id);
                let match_source = match (in_title, matched_prompt.is_some()) {
                    (true, true) => "both",
                    (true, false) => "title",
                    (false, _) => "prompt",
                }
                .to_string();
                let snippet_src = matched_prompt
                    .map(String::as_str)
                    .unwrap_or(&r.latest_prompt);
                let archived = r.time_archived.is_some();
                let outcome = r
                    .idle_outcome
                    .unwrap_or_else(|| if archived { "archived" } else { "idle" }.to_string());
                SessionSearchItem {
                    session_id: r.id,
                    title: r.title,
                    directory: r.directory,
                    time_created: r.time_created,
                    time_updated: r.time_updated,
                    archived,
                    outcome,
                    last_model: r.last_model,
                    match_source,
                    snippet: make_snippet(snippet_src, query, 180),
                    prompt_count: r.prompt_count,
                }
            })
            .collect();

        Ok(SearchSessionsOutput {
            total,
            indexed_sessions: counts.indexed_sessions,
            indexed_prompts: counts.indexed_prompts,
            items,
        })
    }

    pub fn get_session_prompts(&mut self, session_id: &str) -> rusqlite::Result<Vec<SessionPromptEntry>> {
        self.sync(false)?;
        let mut stmt = self.cache.prepare(
            "SELECT message_id, time_created, text
             FROM prompts
             WHERE session_id = ?
             ORDER BY time_created ASC",
        )?;
        let rows = stmt
            .query_map([session_id], |r| {
                Ok(SessionPromptEntry {
                    message_id: r.get(0)?,
                    time_created: r.get(1)?,
                    text: r.get(2)?,
                })
            })?
            .collect::<Result<Vec<_>, _>>()?;
        Ok(rows)
    }

    pub fn candidates(
        &mut self,
        input: &CandidatesInput,
    ) -> rusqlite::Result<Vec<CandidateSessionSummary>> {
        let search_out = self.search(&SearchSessionsInput {
            query: String::new(),
            directory: input.directory.clone(),
            include_archived: input.include_archived,
            include_ephemeral: false,
            only_session_ids: None,
            exclude_session_ids: input.exclude_session_ids.clone(),
            limit: Some(input.limit.unwrap_or(100).clamp(1, 300)),
            offset: Some(0),
        })?;

        if search_out.items.is_empty() || !Path::new(&self.paths.source_db_path).exists() {
            return Ok(Vec::new());
        }

        let src = Connection::open_with_flags(
            &self.paths.source_db_path,
            OpenFlags::SQLITE_OPEN_READ_ONLY | OpenFlags::SQLITE_OPEN_NO_MUTEX,
        )?;
        src.busy_timeout(Duration::from_millis(3000))?;

        let mut last_user_stmt = src.prepare(
            "SELECT seq, COALESCE(json_extract(data, '$.text'), '')
             FROM session_message
             WHERE session_id = ? AND type = 'user'
             ORDER BY seq DESC
             LIMIT 1",
        )?;
        let mut last_asst_stmt = src.prepare(
            "SELECT id, seq, COALESCE(json_extract(data, '$.finish'), ''),
                    COALESCE(json_extract(data, '$.error.message'), json_extract(data, '$.error.type'), '')
             FROM session_message
             WHERE session_id = ? AND type = 'assistant'
             ORDER BY seq DESC
             LIMIT 1",
        )?;
        let mut asst_part_stmt = src.prepare(
            "SELECT COALESCE(json_extract(data, '$.text'), '')
             FROM session_part
             WHERE session_id = ? AND message_id = ? AND type = 'text'
             ORDER BY ordinal DESC
             LIMIT 1",
        )?;

        let mut out = Vec::with_capacity(search_out.items.len());
        for item in search_out.items {
            let (user_seq, user_text) = last_user_stmt
                .query_row([&item.session_id], |r| {
                    Ok((r.get::<_, i64>(0)?, r.get::<_, String>(1)?))
                })
                .unwrap_or((-1, String::new()));

            let (asst_id, asst_seq, asst_finish, asst_error) = last_asst_stmt
                .query_row([&item.session_id], |r| {
                    Ok((
                        r.get::<_, String>(0)?,
                        r.get::<_, i64>(1)?,
                        r.get::<_, String>(2)?,
                        r.get::<_, String>(3)?,
                    ))
                })
                .unwrap_or((String::new(), -1, String::new(), String::new()));

            let asst_text = if asst_id.is_empty() {
                String::new()
            } else {
                asst_part_stmt
                    .query_row(params![item.session_id, asst_id], |r| r.get::<_, String>(0))
                    .unwrap_or_default()
            };

            out.push(CandidateSessionSummary {
                session_id: item.session_id,
                title: item.title,
                directory: item.directory,
                time_updated: item.time_updated,
                idle_outcome: item.outcome,
                last_model: item.last_model,
                last_user_prompt: make_snippet(&user_text, "", 240),
                user_after_assistant: user_seq > asst_seq,
                assistant_finish: asst_finish,
                assistant_error: make_snippet(&asst_error, "", 160),
                last_assistant_text: make_snippet(&asst_text, "", 320),
            });
        }
        Ok(out)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    struct TempPair {
        dir: PathBuf,
        paths: SessionIndexPaths,
    }

    impl TempPair {
        fn new(name: &str) -> Self {
            let unique = format!(
                "opencode-san-rust-{name}-{}",
                SystemTime::now()
                    .duration_since(UNIX_EPOCH)
                    .unwrap()
                    .as_nanos()
            );
            let dir = PathBuf::from("/tmp/opencode").join(unique);
            fs::create_dir_all(&dir).unwrap();
            let source_db_path = dir.join("source.db");
            let cache_db_path = dir.join("cache.db");

            let src = Connection::open(&source_db_path).unwrap();
            src.execute_batch(
                "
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
                CREATE TABLE session_part (
                  message_id TEXT NOT NULL,
                  session_id TEXT NOT NULL,
                  ordinal INTEGER NOT NULL,
                  type TEXT NOT NULL,
                  time_created INTEGER NOT NULL,
                  time_updated INTEGER NOT NULL,
                  data TEXT NOT NULL,
                  PRIMARY KEY (message_id, ordinal)
                );
                ",
            )
            .unwrap();
            Self {
                dir,
                paths: SessionIndexPaths {
                    source_db_path,
                    cache_db_path,
                },
            }
        }
    }

    impl Drop for TempPair {
        fn drop(&mut self) {
            let _ = fs::remove_dir_all(&self.dir);
        }
    }

    #[test]
    fn backfills_searches_models_and_filters_ephemeral() {
        let tmp = TempPair::new("unit");
        {
            let src = Connection::open(&tmp.paths.source_db_path).unwrap();
            src.execute(
                "INSERT INTO session_v2 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                params![
                    "ses_alpha1",
                    "p1",
                    Option::<String>::None,
                    "alpha",
                    "/work/repo-a",
                    "Fix Sanskrit hyphenation",
                    "2",
                    1000,
                    2000,
                    Option::<i64>::None,
                    "succeeded",
                    r#"{"id":"antigravity-gemini-4-hydrogen-xhigh","providerID":"google"}"#
                ],
            )
            .unwrap();
            src.execute(
                "INSERT INTO session_v2 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                params![
                    "ses_beta2",
                    "p2",
                    Option::<String>::None,
                    "beta",
                    "/work/repo-b",
                    "Budget spreadsheet check",
                    "2",
                    1500,
                    3000,
                    Option::<i64>::None,
                    "failed",
                    Option::<String>::None
                ],
            )
            .unwrap();
            src.execute(
                "INSERT INTO session_v2 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                params![
                    "ses_child1",
                    "p1",
                    "ses_alpha1",
                    "child",
                    "/work/repo-a",
                    "Subagent child",
                    "2",
                    1600,
                    2500,
                    Option::<i64>::None,
                    "succeeded",
                    Option::<String>::None
                ],
            )
            .unwrap();
            src.execute(
                "INSERT INTO session_v2 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                params![
                    "ses_arch3",
                    "p1",
                    Option::<String>::None,
                    "arch",
                    "/work/repo-a",
                    "Archived old session",
                    "2",
                    500,
                    900,
                    950,
                    "succeeded",
                    Option::<String>::None
                ],
            )
            .unwrap();
            src.execute(
                "INSERT INTO session_v2 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                params![
                    "ses_probe4",
                    "p3",
                    Option::<String>::None,
                    "probe",
                    "/tmp/github-san-opencode-e2e-Z11Gvp",
                    "probe.md",
                    "2",
                    1800,
                    3500,
                    Option::<i64>::None,
                    "succeeded",
                    Option::<String>::None
                ],
            )
            .unwrap();

            src.execute(
                "INSERT INTO session_message VALUES (?, ?, ?, ?, ?, ?, ?)",
                params![
                    "msg_1",
                    "ses_alpha1",
                    "user",
                    1,
                    1100,
                    1100,
                    r#"{"text":"Please proofread mahA-parakAla chapter 3"}"#
                ],
            )
            .unwrap();
            src.execute(
                "INSERT INTO session_message VALUES (?, ?, ?, ?, ?, ?, ?)",
                params![
                    "msg_2",
                    "ses_beta2",
                    "user",
                    1,
                    1600,
                    1600,
                    r#"{"text":"Check Mesha mortgage deed and EC records"}"#
                ],
            )
            .unwrap();
            // Fallback model from assistant message when session_v2.model is NULL
            src.execute(
                "INSERT INTO session_message VALUES (?, ?, ?, ?, ?, ?, ?)",
                params![
                    "msg_3",
                    "ses_beta2",
                    "assistant",
                    2,
                    1700,
                    1700,
                    r#"{"model":{"id":"muse-ember-1.1-free","providerID":"opencode","variant":"max"}}"#
                ],
            )
            .unwrap();
        }

        let mut idx = SessionSearchIndex::open(tmp.paths.clone()).unwrap();
        let browse = idx.search(&SearchSessionsInput::default()).unwrap();
        assert_eq!(browse.total, 2);
        assert_eq!(
            browse
                .items
                .iter()
                .map(|i| i.session_id.as_str())
                .collect::<Vec<_>>(),
            vec!["ses_beta2", "ses_alpha1"]
        );
        assert_eq!(browse.items[0].last_model, "opencode/muse-ember-1.1-free#max");
        assert_eq!(
            browse.items[1].last_model,
            "google/antigravity-gemini-4-hydrogen-xhigh"
        );

        let with_tmp = idx
            .search(&SearchSessionsInput {
                include_ephemeral: true,
                ..Default::default()
            })
            .unwrap();
        assert_eq!(with_tmp.total, 3);

        let hit = idx
            .search(&SearchSessionsInput {
                query: "mortgage".to_string(),
                ..Default::default()
            })
            .unwrap();
        assert_eq!(hit.total, 1);
        assert_eq!(hit.items[0].session_id, "ses_beta2");
        assert!(hit.items[0].snippet.contains("mortgage"));

        let id_hit = idx
            .search(&SearchSessionsInput {
                query: "ses_alpha1".to_string(),
                ..Default::default()
            })
            .unwrap();
        assert_eq!(id_hit.total, 1);

        // Incremental sync picks up new prompt & model
        {
            let src = Connection::open(&tmp.paths.source_db_path).unwrap();
            src.execute(
                "INSERT INTO session_v2 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                params![
                    "ses_gamma5",
                    "p1",
                    Option::<String>::None,
                    "gamma",
                    "/work/repo-a",
                    "Vedic accent pipeline",
                    "2",
                    4000,
                    5000,
                    Option::<i64>::None,
                    "succeeded",
                    r#"{"id":"antigravity-gemini-4-neon-xhigh","providerID":"google"}"#
                ],
            )
            .unwrap();
            src.execute(
                "INSERT INTO session_message VALUES (?, ?, ?, ?, ?, ?, ?)",
                params![
                    "msg_4",
                    "ses_gamma5",
                    "user",
                    1,
                    4100,
                    4100,
                    r#"{"text":"Verify svarita marks in Taittiriya"}"#
                ],
            )
            .unwrap();
        }
        idx.sync(true).unwrap();
        let after_inc = idx
            .search(&SearchSessionsInput {
                query: "svarita".to_string(),
                ..Default::default()
            })
            .unwrap();
        assert_eq!(after_inc.total, 1);
        assert_eq!(after_inc.items[0].session_id, "ses_gamma5");
        assert_eq!(
            after_inc.items[0].last_model,
            "google/antigravity-gemini-4-neon-xhigh"
        );

        let prompts = idx.get_session_prompts("ses_alpha1").unwrap();
        assert_eq!(prompts.len(), 1);
        assert_eq!(prompts[0].text, "Please proofread mahA-parakAla chapter 3");

        // Test exclude_session_ids / only_session_ids
        let filtered_out = idx
            .search(&SearchSessionsInput {
                exclude_session_ids: Some(vec!["ses_beta2".to_string()]),
                ..Default::default()
            })
            .unwrap();
        assert_eq!(filtered_out.total, 2);
        assert!(!filtered_out.items.iter().any(|i| i.session_id == "ses_beta2"));

        // Test candidates tail extraction
        {
            let src = Connection::open(&tmp.paths.source_db_path).unwrap();
            src.execute(
                "INSERT INTO session_message VALUES (?, ?, ?, ?, ?, ?, ?)",
                params![
                    "msg_5",
                    "ses_gamma5",
                    "user",
                    2,
                    4200,
                    4200,
                    r#"{"text":"continue"}"#
                ],
            )
            .unwrap();
            src.execute(
                "INSERT INTO session_part VALUES (?, ?, ?, ?, ?, ?, ?)",
                params![
                    "msg_3",
                    "ses_beta2",
                    0,
                    "text",
                    1700,
                    1700,
                    r#"{"text":"Here are the EC details."}"#
                ],
            )
            .unwrap();
        }
        idx.sync(true).unwrap();
        let cands = idx
            .candidates(&CandidatesInput {
                exclude_session_ids: Some(vec!["ses_alpha1".to_string()]),
                ..Default::default()
            })
            .unwrap();
        assert_eq!(cands.len(), 2);
        assert_eq!(cands[0].session_id, "ses_gamma5");
        assert!(cands[0].user_after_assistant);
        assert_eq!(cands[0].last_user_prompt, "continue");
        assert_eq!(cands[1].session_id, "ses_beta2");
        assert_eq!(cands[1].last_assistant_text, "Here are the EC details.");
    }
}
