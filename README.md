# Opencode-San

OpenCode v2.6+ plugin backed by a Rust SQLite FTS5 engine for searching, organizing, labeling, and reopening sessions across restarts — without forking OpenCode.

## Features

- **Rust FTS5 indexer & search core (`rust/opencode-san-core`):**
  - Reads `~/.local/share/opencode/opencode.db` (`session_v2` + `session_message` where `type = 'user'`) read-only into `~/.cache/opencode/opencode-san-sessions.db`.
  - Excludes child subagent sessions (`parent_id IS NOT NULL`) and ephemeral `/tmp/...` probe runs by default.
  - Captures the **last model used** (`providerID/modelID#variant`) for each session.
- **Desktop GUI (`./gui-experimental` → `gui/plugin.toml`, OpenCode v2.6+ Psychoscript / Rune):**
  - **Auto-restore open sessions** across GUI starts/restarts via `Store.Value`.
  - **Collapsible `YY/MM/DD` Session Explorer** on the left edge (`Ctrl+Shift+E`, works in both Top Tabs and Side Tabs layouts) and full dialog (`Ctrl+Shift+K`, `Ctrl+Tab` / `Ctrl+Shift+Tab` across `Sessions`, `Open`, and `Labels`), with auto-reveal of the active routed session, Done/TBC tracking, live session status & background shell/job indicators, and LLM unfinished detection.
  - **Chrome-style Labels (`Ctrl+Shift+B`):** Filter labels by words in title (`Title only` / `Title + sessions`), reverse-chronological ordering with date/time on labels and sessions, and right-click **Add to label** on explorer rows, sidebar sessions, and messages.
  - **Copy Markdown** in message right-click menus (`session.message`).
  - **Open video links in VLC:** Left-click video links (`AddLinkHandler`) or right-click any message (`Open in VLC…` / `Copy video link`) to launch VLC for local `.mp4`/`.mkv`/etc. paths and streaming URLs, plus command `Open video path or URL in VLC`.
  - **Concatenate queued messages:** `Concat queued (N)` button above the composer (`composer.before`) when 2+ user messages are queued (plus Command Palette action `Concatenate queued messages`), preserving file/agent/skill attachments.
  - **TOML frontmatter, `<details>` blocks & Hugo link resolution (`AddFileViewer` + `AddLinkHandler`):** `.md` files with `+++ ... +++` metadata or `<details><summary>...</summary>` blocks render structured properties and interactive collapsible sections (`ui.collapsible`, with Expand/Collapse all) cleanly, and relative / site-root Hugo links (such as `../../suvarNaprastha-laxmInArAyaNaH/` or `/site/section/`) resolve to `.md`, `/_index.md`, `/index.md`, or `static/` targets in the side preview pane.
  - **Open in VSCode (existing window):** Preview toolbar, side panel, message right-click (`session.message`), session rows (`session.row`), and Command Palette check VS Code's open windows/`storage.json` and `.code-workspace` folders to reuse the existing VS Code window containing the project folder.
  - **Force refresh preview** button in the side preview panel (`session.panel.end`) and prompt inspector (`Alt+I`).

## Requirements

- **OpenCode v2.6+** (tested on `2.6.7`)
- **Rust (`cargo`)** to compile `rust/opencode-san-core` (built automatically during install / first run)

## Install

Install directly from GitHub via the OpenCode CLI:

```sh
opencode plugin add github:sanskrit-coders/opencode-san
```

Or clone locally, build, and reference the local directory in `~/.config/opencode/opencode.jsonc`:

```jsonc
{
  "plugins": [
    "/path/to/opencode-san"
  ]
}
```

## Build & Test

```sh
cargo test --release --manifest-path rust/Cargo.toml
cargo build --release -j2 --manifest-path rust/Cargo.toml
bun install
bun run typecheck
bun test
```
