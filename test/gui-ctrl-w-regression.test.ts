import { describe, expect, test } from "bun:test";
import fs from "node:fs";
import path from "node:path";

const guiSrc = fs.readFileSync(
  path.resolve(import.meta.dir, "../src/gui.tsx"),
  "utf8",
);

describe("opencode-san Electron Ctrl+W tab-close fix", () => {
  test("main(ctx) replaces Electron default menu on non-macOS so Ctrl+W is not intercepted as Close Window", () => {
    expect(guiSrc).toContain('if (process.platform === "darwin") return;');
    expect(guiSrc).toContain("Menu.setApplicationMenu(menu);");
    expect(guiSrc).toContain("win.webContents.setIgnoreMenuShortcuts(true);");
    expect(guiSrc).toContain('input.key.toLowerCase() === "w"');
    expect(guiSrc).toContain("Menu.setApplicationMenu(prevMenu);");
  });
});
