# opencode-san

OpenCode plugin providing full-text search and browsing across **all** past sessions and your sent user prompts — without the built-in UI's 50/64-session cap and without forking OpenCode.

## Features

- **Incremental SQLite FTS5 index** (`~/.cache/opencode/opencode-san-sessions.db`) synced read-only from `~/.local/share/opencode/opencode.db` (`session_v2` + `session_message` where `type = 'user'`).
- **Desktop GUI dialog (`./gui-experimental`)**:
  - Titlebar button **All sessions** and command **Search all sessions & prompts** (`Ctrl+Shift+K` / `Cmd+Shift+K`, or `/history`).
  - Searches session titles, folder paths, session IDs, and every user prompt you sent (leave empty to browse all sessions newest first).
  - Filter by **All projects / Current folder**, toggle archived sessions, inspect all prompts inside a session, and click (or press `Enter`) to open the session tab directly in OpenCode Desktop.

## Build & Test

```sh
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
