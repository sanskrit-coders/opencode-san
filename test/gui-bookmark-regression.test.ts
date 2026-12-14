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
    expect(guiSrc).toContain('m.source === "dialog" && ctx.dialogs.active() && triggerInlineBookmarkInDialog');
    expect(guiSrc).toContain('(m.source === "pane" || ctx.stores.explorer.value.open) &&');
    expect(guiSrc).toContain("triggerInlineBookmarkInPane(target, doneCb)");
  });

  test("inline bookmark input does not remount via <Show keyed> on each keystroke", () => {
    expect(guiSrc).toContain("<Show when={inlineBookmark()}>");
    expect(guiSrc).not.toContain("<Show when={inlineBookmark()} keyed>");
    expect(guiSrc).toContain("value={inlineBookmarkName()}");
    expect(guiSrc).toContain("onInput={setInlineBookmarkName}");
  });
});
