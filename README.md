# opencode-san

OpenCode plugin backed by a Rust SQLite FTS5 engine for searching, organizing, bookmarking, and reopening sessions across restarts — without forking OpenCode.

## Features

- **Rust FTS5 indexer & search core (`rust/opencode-san-core`):**
  - Reads `~/.local/share/opencode/opencode.db` (`session_v2` + `session_message` where `type = 'user'`) read-only into `~/.cache/opencode/opencode-san-sessions.db`.
  - Excludes child subagent sessions (`parent_id IS NOT NULL`) and ephemeral `/tmp/...` probe runs by default.
  - Captures the **last model used** (`providerID/modelID#variant`) for each session.
- **Desktop GUI (`./gui-experimental`):**
  - **Auto-restore open sessions** across GUI starts/restarts via `Store.global`.
  - **Collapsible `YY/MM/DD` date tree** with active status icons (`running`, `needs input`, `current tab`, `open tab`), last model badge, and full prompt inspection pane.
  - **Multi-select** checkboxes to open multiple sessions at once or save them into a **Chrome-style Bookmarked Tab Group** (color-coded, renameable, open all or replace open tabs).
  - Shortcuts: `Ctrl+Shift+K` (**Search all sessions & prompts** / `/history`), `Ctrl+Shift+B` (**Open bookmarked tab group**), plus the **All sessions** titlebar button.

## Build & Test

```sh
cargo test --release --manifest-path rust/Cargo.toml
cargo build --release --manifest-path rust/Cargo.toml
bun install
bun run typecheck
bun run build
bun test
```

## Install in global OpenCode config

Add this directory path to `"plugins"` in `~/.config/opencode/opencode.jsonc`:

```jsonc
{
  "plugins": [
    "/home/vvasuki/gitland/sanskrit-coders/opencode-san"
  ]
}
```
