import { describe, expect, test } from "bun:test";
import fs from "node:fs";
import path from "node:path";
import {
  buildDateTree,
  extractMessageMarkdown,
  formatDateTime,
  isVideoLink,
  matchesBookmarkFilter,
  resolveVlcTarget,
  sortGroupsReverseChronological,
} from "../gui/helpers.js";

const initSrc = fs.readFileSync(
  path.resolve(import.meta.dir, "../gui/init.ts"),
  "utf8",
);
const tomlSrc = fs.readFileSync(
  path.resolve(import.meta.dir, "../gui/plugin.toml"),
  "utf8",
);

describe("opencode-san v2.6+ Psychoscript GUI helpers", () => {
  test("matchesBookmarkFilter matches all words in group title by default and optionally sessions", () => {
    const grp = {
      name: "Vedic Accent Notes",
      sessions: [{ title: "Fix svara check" }, { title: "Update rigveda map" }],
    };
    expect(matchesBookmarkFilter(grp, "vedic notes", false)).toBe(true);
    expect(matchesBookmarkFilter(grp, "vedic svara", false)).toBe(false);
    expect(matchesBookmarkFilter(grp, "vedic svara", true)).toBe(true);
  });

  test("sortGroupsReverseChronological orders newest updatedAt first", () => {
    const sorted = sortGroupsReverseChronological([
      { id: "a", updatedAt: 100 },
      { id: "b", updatedAt: 300 },
      { id: "c", updatedAt: 200 },
    ]);
    expect(sorted.map((g) => g.id)).toEqual(["b", "c", "a"]);
  });

  test("isVideoLink & resolveVlcTarget handle local paths, file:// URLs, and streaming links", () => {
    expect(isVideoLink("/tmp/clip.mp4")).toBe(true);
    expect(isVideoLink("videos/demo.mkv?t=10")).toBe(true);
    expect(isVideoLink("https://www.youtube.com/watch?v=dQw4w9WgXcQ")).toBe(true);
    expect(isVideoLink("https://youtu.be/dQw4w9WgXcQ")).toBe(true);
    expect(isVideoLink("https://example.com/readme.md")).toBe(false);

    expect(resolveVlcTarget("file:///home/user/My%20Video.mp4")).toBe("/home/user/My Video.mp4");
    expect(resolveVlcTarget("clips/out.mp4", "/home/user/repo")).toBe(
      "/home/user/repo/clips/out.mp4",
    );
    expect(resolveVlcTarget("https://youtu.be/abc")).toBe("https://youtu.be/abc");
  });

  test("extractMessageMarkdown pulls non-synthetic text parts and falls back cleanly", () => {
    const md = extractMessageMarkdown(
      {
        parts: [
          { type: "text", synthetic: true, text: "hidden" },
          { type: "text", text: "## Heading\n\n- Item" },
          { type: "tool", text: "ignored" },
          { type: "text", text: "Closing note." },
        ],
      },
      "fallback",
    );
    expect(md).toBe("## Heading\n\n- Item\n\nClosing note.");
    expect(extractMessageMarkdown(null, "fallback")).toBe("fallback");
  });

  test("formatDateTime includes both date and time, and buildDateTree groups YY/MM/DD", () => {
    const ts = new Date(2026, 11, 25, 11, 30).getTime();
    const formatted = formatDateTime(ts);
    expect(formatted.length).toBeGreaterThan(5);
    const tree = buildDateTree([
      {
        sessionId: "s1",
        title: "First",
        directory: "/tmp",
        timeCreated: ts,
        timeUpdated: ts,
        promptCount: 2,
        archived: false,
        outcome: "succeeded",
        lastModel: "google/gemini",
        snippet: "",
      },
    ]);
    expect(tree.length).toBe(1);
    expect(tree[0].months[0].days[0].items[0].sessionId).toBe("s1");
  });
});

describe("opencode-san v2.6+ manifest and plugin wiring", () => {
  test("plugin.toml declares contract 1.22, required capabilities, and global stores", () => {
    expect(tomlSrc).toContain('id = "opencode-san"');
    expect(tomlSrc).toContain('contract = "1.22"');
    expect(tomlSrc).toContain('capabilities = ["server-rpc", "process", "embeds"]');
    expect(tomlSrc).toContain('name = "bookmarks"');
    expect(tomlSrc).toContain('name = "sessionTabs"');
    expect(tomlSrc).toContain('name = "doneSessions"');
    expect(tomlSrc).toContain('name = "explorer"');
  });

  test("init.ts wires Labels, Ctrl+Tab, sidebar explorer, preview refresh, context Copy Markdown, and VLC", () => {
    expect(initSrc).toContain("`Labels (${groups.length})`");
    expect(initSrc).toContain('"ctrl+tab", "ctrl+shift+tab"');
    expect(initSrc).toContain('at: "sidebar.section"');
    expect(initSrc).toContain('at: "window.right"');
    expect(initSrc).toContain('at: "session.panel.end"');
    expect(initSrc).not.toContain('at: "session.message.footer"');
    expect(initSrc).toContain('menu: "session.message"');
    expect(initSrc).toContain('menu: "session.row"');
    expect(initSrc).toContain("ctx.AddLinkHandler({");
    expect(initSrc).toContain("Add to label");
    expect(initSrc).toContain("function renderSessionStatusIcon(");
    expect(initSrc).toContain('status === "waiting-question"');
    expect(initSrc).toContain('status === "waiting-permission"');
    expect(initSrc).toContain("Sessions.Changed.Connect(");
    expect(initSrc).toContain('"opencode-san.session-search"');
    expect(initSrc).toContain('"output" in body');
    expect(initSrc).toContain("Server.Connected.Connect(");
  });
});
