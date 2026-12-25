import { describe, expect, test } from "bun:test";
import fs from "node:fs";
import path from "node:path";

const guiSrc = fs.readFileSync(
  path.resolve(import.meta.dir, "../src/gui.tsx"),
  "utf8",
);

describe("opencode-san left-panel right-click bookmarking", () => {
  test("ContextMenuState tracks source and routes pane right-click to triggerInlineBookmarkInPane", () => {
    expect(guiSrc).toContain('readonly source: "dialog" | "pane" | "tabbar";');
    expect(guiSrc).toContain('source: isDialog ? "dialog" : "pane"');
    expect(guiSrc).toContain('source === "dialog" && ctx.dialogs.active() && triggerInlineBookmarkInDialog');
    expect(guiSrc).toContain('(source === "pane" || ctx.stores.explorer.value.open) &&');
    expect(guiSrc).toContain("triggerInlineBookmarkInPane(target, doneCb)");
    expect(guiSrc).toContain('<span>Add to new label…</span>');
    expect(guiSrc).toContain('<div class="oss-ctx-label">Add to label</div>');
    expect(guiSrc).toContain('renderLabelSection("main", [cur()])');
  });

  test("inline bookmark input does not remount via <Show keyed> on each keystroke", () => {
    expect(guiSrc).toContain("<Show when={inlineBookmark()}>");
    expect(guiSrc).not.toContain("<Show when={inlineBookmark()} keyed>");
    expect(guiSrc).toContain("value={inlineBookmarkName()}");
    expect(guiSrc).toContain("onInput={setInlineBookmarkName}");
  });

  test("dialog wrapper avoids double vertical scrollbars by fitting .oss-root inside dialog-body", () => {
    expect(guiSrc).toContain('[data-slot="dialog-body"] > [data-scrollable]:has(> .oss-root)');
    expect(guiSrc).not.toContain("height: min(74vh, 700px);");
  });

  test("labels tab includes filter box matching words in group title by default and reverse chronological order", () => {
    expect(guiSrc).toContain("function matchesBookmarkFilter(");
    expect(guiSrc).toContain("function sortGroupsReverseChronological<");
    expect(guiSrc).toContain("function formatDateTime(ms: number): string");
    expect(guiSrc).toContain("const [bookmarkQuery, setBookmarkQuery] = createSignal(\"\");");
    expect(guiSrc).toContain("const [bookmarkMatchSessions, setBookmarkMatchSessions] = createSignal(false);");
    expect(guiSrc).toContain("`Labels (${bookmarkGroups().length})`");
    expect(guiSrc).toContain('label="Filter labels"');
    expect(guiSrc).toContain("<For each={filteredBookmarkGroups()}>");
    expect(guiSrc).toContain("<For each={sortSessionsReverseChronological(grp.sessions)}>");
    expect(guiSrc).toContain("{formatDateTime(grp.updatedAt)}");
    expect(guiSrc).toContain("{formatDateTime(t())}");
  });

  test("Ctrl+Tab and Ctrl+Shift+Tab cycle explorer view tabs inside dialog", () => {
    expect(guiSrc).toContain('e.ctrlKey && !e.altKey && !e.metaKey && e.key === "Tab"');
    expect(guiSrc).toContain('const order = ["sessions", "openTabs", "bookmarks"] as const;');
  });

  test("left explorer pane reveals and highlights the focused editor session tab", () => {
    expect(guiSrc).toContain("let revealedFor: string | undefined;");
    expect(guiSrc).toContain("const sid = liveState().focusedSessionId;");
    expect(guiSrc).toContain("setFocusedNavId(`ses:${sid}`);");
    expect(guiSrc).toContain("row.scrollIntoView({ block: \"nearest\" });");
  });

  test("session explorer rows are compact and show tab-group chips", () => {
    expect(guiSrc).toContain("const groupsBySession = createMemo(");
    expect(guiSrc).toContain("<GroupChips sessionId={item.sessionId} />");
    expect(guiSrc).toContain("<GroupChips sessionId={entry.session.id} />");
    expect(guiSrc).toContain(".oss-gchip {");
    expect(guiSrc).toContain("flex-wrap: nowrap;");
    expect(guiSrc).toContain("<Show when={item.snippet && query().trim().length > 0}>");
  });

  test("left explorer header includes force refresh outline button", () => {
    expect(guiSrc).toContain('label="Force refresh session outline (Ctrl+R)"');
    expect(guiSrc).toContain("props.registerRefresh?.(handleRefresh);");
    expect(guiSrc).toContain("onClick={() => void triggerPaneRefresh?.()}");
  });

  test("main pane right-click context menu offers Find in session and Search all sessions", () => {
    expect(guiSrc).toContain('readonly source: "main";');
    expect(guiSrc).toContain('document.addEventListener("contextmenu", onMainContextMenu, false);');
    expect(guiSrc).toContain('ctx.commands.run("session.search")');
    expect(guiSrc).toContain('openSearchDialog("sessions", undefined, q || undefined)');
    expect(guiSrc).toContain("<span>Find in session</span>");
    expect(guiSrc).toContain("<span>Search all sessions…</span>");
  });

  test("preview panes include force-refresh buttons", () => {
    expect(guiSrc).toContain('at: "session.panel.end"');
    expect(guiSrc).toContain('label="Force refresh preview"');
    expect(guiSrc).toContain("await input.screen.file.sync(path, { force: true });");
    expect(guiSrc).toContain('label="Refresh prompts preview"');
    expect(guiSrc).toContain('label="Refresh prompts"');
  });

  test("right-clicking a video link offers Open in VLC via main-process IPC", () => {
    expect(guiSrc).toContain('const VlcOpener = Ipc.define({');
    expect(guiSrc).toContain("function isVideoLink(raw: string): boolean");
    expect(guiSrc).toContain("function extractVideoTarget(");
    expect(guiSrc).toContain("<span>Open in VLC</span>");
    expect(guiSrc).toContain("ctx.provide(VlcOpener,");
    expect(guiSrc).toContain('const cmd = process.platform === "darwin" ? "open" : "vlc";');
  });

  test("Ctrl+Wheel zooms in and out via ZoomController IPC", () => {
    expect(guiSrc).toContain('const ZoomController = Ipc.define({');
    expect(guiSrc).toContain("function stepZoomFactor(current: number, zoomIn: boolean): number");
    expect(guiSrc).toContain('window.addEventListener("wheel", onCtrlWheel, { capture: true, passive: false });');
    expect(guiSrc).toContain("ctx.provide(ZoomController,");
    expect(guiSrc).toContain("win.webContents.setZoomFactor(next);");
  });

  test("right-clicking selected text offers Copy Markdown via selectionToMarkdown", () => {
    expect(guiSrc).toContain('import { selectionToMarkdown } from "./markdown-selection.js";');
    expect(guiSrc).toContain("const selectedMarkdown = selectedText ? selectionToMarkdown(sel) : \"\";");
    expect(guiSrc).toContain("<span>Copy Markdown</span>");
  });
});
