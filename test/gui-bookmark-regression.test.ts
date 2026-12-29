import { describe, expect, test } from "bun:test";
import fs from "node:fs";
import path from "node:path";
import {
  applyJobUpdatedEvent,
  buildConcatenatedPromptPayload,
  buildDateTree,
  buildFsReadRequest,
  buildHugoLinkCandidates,
  collectDetailsIds,
  extractMessageMarkdown,
  extractQueuedUserItems,
  extractVideoTargetsFromMessage,
  extractVideoTargetsFromText,
  formatDateTime,
  hasDetailsTags,
  hasQueuedControlItems,
  isVideoLink,
  looksLikeHugoLink,
  matchesBookmarkFilter,
  parseMarkdownDetailsSegments,
  parseRunningJobsResponse,
  resolveVlcTarget,
  sortGroupsReverseChronological,
  splitTomlFrontmatter,
  summarizeRunningJobs,
  type RunningJobInfo,
} from "../gui/helpers.js";
import {
  findBestOpenVscodeWindow,
  resolveVscodeOpenTarget,
  stripJsonComments,
} from "../src/vscode.js";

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
    expect(resolveVlcTarget("~/Videos/clip.mkv", "/home/user/repo")).toBe(
      "/home/user/Videos/clip.mkv",
    );
    expect(resolveVlcTarget("https://youtu.be/abc")).toBe("https://youtu.be/abc");

    const extracted = extractVideoTargetsFromText(
      "Watch [the talk](https://youtu.be/abc123) or `~/Videos/demo.mp4` and /tmp/raw.mkv.",
    );
    expect(extracted).toEqual([
      "https://youtu.be/abc123",
      "~/Videos/demo.mp4",
      "/tmp/raw.mkv",
    ]);

    expect(
      extractVideoTargetsFromMessage({
        data: {
          content: [{ type: "text", text: "See [clip](out/clip.webm)!" }],
        },
      }),
    ).toEqual(["out/clip.webm"]);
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
    expect(tomlSrc).toContain('name = "Opencode-San"');
    expect(tomlSrc).toContain('contract = "1.22"');
    expect(tomlSrc).toContain('capabilities = ["server-rpc", "server-write", "process", "embeds"]');
    expect(tomlSrc).toContain('name = "bookmarks"');
    expect(tomlSrc).toContain('name = "sessionTabs"');
    expect(tomlSrc).toContain('name = "doneSessions"');
    expect(tomlSrc).toContain('name = "explorer"');
  });

  test("queued message helpers filter queued user items and concatenate text, files, agents & skills", () => {
    const raw = {
      data: [
        { id: "msg_s", type: "user", delivery: "steer", payload: { text: "steer msg" } },
        {
          id: "msg_1",
          type: "user",
          delivery: "queue",
          payload: {
            text: "First @helper",
            agents: [{ name: "helper", mention: { start: 6, end: 13, text: "@helper" } }],
            files: [
              {
                data: "AQID",
                mime: "text/plain",
                source: { type: "inline" },
                name: "a.txt",
              },
            ],
          },
        },
        {
          id: "msg_2",
          type: "user",
          delivery: "queue",
          payload: {
            text: "Second /skill-one",
            skills: [{ id: "sk_1", name: "skill-one", mention: { start: 7, end: 17, text: "/skill-one" } }],
            files: [
              {
                mime: "text/plain",
                source: { type: "uri", uri: "file:///tmp/b.txt" },
                name: "b.txt",
              },
            ],
          },
        },
      ],
    };
    expect(hasQueuedControlItems(raw)).toBe(false);
    expect(hasQueuedControlItems({ data: [{ id: "c1", type: "compaction", delivery: "queue" }] })).toBe(true);

    const queued = extractQueuedUserItems(raw);
    expect(queued.map((i) => i.id)).toEqual(["msg_1", "msg_2"]);

    const merged = buildConcatenatedPromptPayload(queued);
    expect(merged.text).toBe("First @helper\n\nSecond /skill-one");
    expect(merged.agents).toEqual([
      { name: "helper", mention: { start: 6, end: 13, text: "@helper" } },
    ]);
    expect(merged.skills).toEqual([
      { id: "sk_1", mention: { start: 22, end: 32, text: "/skill-one" } },
    ]);
    expect(merged.files).toEqual([
      { uri: "data:text/plain;base64,AQID", source: { type: "inline" }, name: "a.txt" },
      { uri: "file:///tmp/b.txt", source: { type: "uri", uri: "file:///tmp/b.txt" }, name: "b.txt" },
    ]);
  });

  test("running job helpers parse /api/experimental/job and update on experimental.job.updated", () => {
    const parsed = parseRunningJobsResponse({
      data: [
        {
          id: "sh_1",
          sessionID: "ses_1",
          kind: "shell",
          status: "running",
          title: "doc-curation pdf drive-ocr",
          time: { started: 1000 },
        },
        {
          id: "sh_done",
          sessionID: "ses_2",
          kind: "shell",
          status: "completed",
          title: "done cmd",
        },
      ],
    });
    expect(parsed.length).toBe(1);
    expect(parsed[0].sessionID).toBe("ses_1");

    const map = new Map<string, RunningJobInfo[]>();
    expect(
      applyJobUpdatedEvent(map, {
        info: { id: "sh_1", sessionID: "ses_1", kind: "shell", status: "running", title: "ocr" },
      }),
    ).toBe(true);
    expect(
      applyJobUpdatedEvent(map, {
        info: { id: "sub_1", sessionID: "ses_1", kind: "subagent", status: "running", description: "explore" },
      }),
    ).toBe(true);
    const summary = summarizeRunningJobs(map.get("ses_1") ?? []);
    expect(summary.hasShell).toBe(true);
    expect(summary.shellCount).toBe(1);
    expect(summary.primaryKind).toBe("shell");
    expect(summary.otherKinds).toEqual(["subagent"]);
    expect(summary.tooltip).toContain("shell: ocr");

    expect(
      applyJobUpdatedEvent(map, {
        info: { id: "sh_1", sessionID: "ses_1", kind: "shell", status: "completed", title: "ocr" },
      }),
    ).toBe(true);
    expect(map.get("ses_1")?.length).toBe(1);
    expect(
      applyJobUpdatedEvent(map, {
        info: { id: "sub_1", sessionID: "ses_1", kind: "subagent", status: "completed" },
      }),
    ).toBe(true);
    expect(map.has("ses_1")).toBe(false);
  });

  test("init.ts wires Labels, Ctrl+Tab, sidebar explorer, preview refresh, context Copy Markdown, concat queued, and VLC", () => {
    expect(initSrc).toContain("`Labels (${groups.length})`");
    expect(initSrc).toContain('"ctrl+tab"');
    expect(initSrc).toContain('"ctrl+shift+tab"');
    expect(initSrc).toContain('at: "sidebar.section"');
    expect(initSrc).toContain('at: "window.overlay"');
    expect(initSrc).toContain('at: "composer.before"');
    expect(initSrc).toContain("Concat queued (");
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
    expect(initSrc).toContain("/api/experimental/job?status=running");
    expect(initSrc).toContain('Server.OnEvent("experimental.job."');
    expect(initSrc).toContain("renderRunningJobsBadges");
    expect(initSrc).toContain('id: "msg-open-vlc"');
    expect(initSrc).toContain('id: "msg-copy-video"');
    expect(initSrc).toContain('id: "msg-inspect-prompts"');
    expect(initSrc).toContain('id: "bookmark-open-tabs"');
    expect(initSrc).toContain('"ctrl+f"');
    expect(initSrc).toContain('"ctrl+a"');
    expect(initSrc).toContain("ctx.AddFileViewer({");
    expect(initSrc).toContain("splitTomlFrontmatter(");
    expect(initSrc).toContain("ui.collapsible(");
    expect(initSrc).toContain('id: "msg-open-vscode"');
    expect(initSrc).toContain('"resolveVscodeWindow"');
  });

  test("details parser handles nested <details><summary> blocks and ignores code fences", () => {
    const sample = [
      "Intro paragraph.",
      "",
      "```html",
      "<details><summary>ignore me</summary>code</details>",
      "```",
      "",
      '<details open><summary>विश्वास-प्रस्तुतिः</summary>',
      "",
      "<details><summary>मूलम्</summary>",
      "अभि᳓-तिष्ठ पृतन्यतः᳓ ।",
      "</details>",
      "",
      "</details>",
      "",
      "Outro.",
    ].join("\n");

    expect(hasDetailsTags("```html\n<details></details>\n```")).toBe(false);
    expect(hasDetailsTags(sample)).toBe(true);

    const segs = parseMarkdownDetailsSegments(sample);
    expect(segs.length).toBe(3);
    expect(segs[0].kind).toBe("markdown");
    expect(segs[1].kind).toBe("details");
    if (segs[1].kind === "details") {
      expect(segs[1].summary).toBe("विश्वास-प्रस्तुतिः");
      expect(segs[1].open).toBe(true);
      expect(segs[1].children.length).toBe(1);
      const nested = segs[1].children[0];
      expect(nested.kind).toBe("details");
      if (nested.kind === "details") {
        expect(nested.summary).toBe("मूलम्");
        expect(nested.open).toBe(false);
        expect(nested.children[0]).toEqual({
          kind: "markdown",
          source: "\nअभि᳓-तिष्ठ पृतन्यतः᳓ ।\n",
        });
      }
    }
    expect(collectDetailsIds(segs)).toEqual(["d0", "d1"]);
  });

  test("VSCode window resolver picks the open window with the most specific containing folder", () => {
    const windows = [
      {
        openArg: "/home/u/gitland",
        isWorkspace: false,
        folders: ["/home/u/gitland"],
      },
      {
        openArg: "/home/u/gitland/vscode-projects/vedAdi.code-workspace",
        isWorkspace: true,
        folders: ["/home/u/gitland/vishvAsa", "/home/u/gitland/sanskrit"],
      },
      {
        openArg: "/home/u/gitland/vscode-projects/coders.code-workspace",
        isWorkspace: true,
        isLastActive: true,
        folders: ["/home/u/gitland/sanskrit-coders"],
      },
    ];

    expect(
      findBestOpenVscodeWindow("/home/u/gitland/vishvAsa/rahaShTippanyaH/content/a.md", windows),
    ).toBe("/home/u/gitland/vscode-projects/vedAdi.code-workspace");
    expect(
      findBestOpenVscodeWindow("/home/u/gitland/sanskrit-coders/opencode-san/gui/init.ts", windows),
    ).toBe("/home/u/gitland/vscode-projects/coders.code-workspace");
    expect(findBestOpenVscodeWindow("/tmp/unrelated.txt", windows)).toBeNull();

    // JSONC stripping for .code-workspace files
    expect(
      JSON.parse(stripJsonComments('{ // c\n "folders": [{"path": "../a",}], }')),
    ).toEqual({ folders: [{ path: "../a" }] });

    // End-to-end against temp storage.json + .code-workspace
    const tmpDir = fs.mkdtempSync("/tmp/opencode/vscode_test_");
    try {
      const wsDir = path.join(tmpDir, "projects");
      const repoDir = path.join(tmpDir, "vishvAsa");
      fs.mkdirSync(wsDir, { recursive: true });
      fs.mkdirSync(repoDir, { recursive: true });
      const wsFile = path.join(wsDir, "vedAdi.code-workspace");
      fs.writeFileSync(wsFile, JSON.stringify({ folders: [{ path: "../vishvAsa" }] }));
      const storageFile = path.join(tmpDir, "storage.json");
      fs.writeFileSync(
        storageFile,
        JSON.stringify({
          windowsState: {
            openedWindows: [
              { folder: `file://${tmpDir}` },
              { workspaceIdentifier: { configURIPath: `file://${wsFile}` } },
            ],
          },
        }),
      );
      const target = path.join(repoDir, "note.md");
      expect(resolveVscodeOpenTarget(target, storageFile)).toEqual({
        windowTarget: wsFile,
        resolvedTarget: target,
      });
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  test("TOML frontmatter helpers parse Hugo +++ metadata cleanly and ignore non-TOML markdown", () => {
    expect(splitTomlFrontmatter("# Plain heading\n\nBody")).toBeNull();
    expect(splitTomlFrontmatter("---\ntitle: YAML\n---\n\nBody")).toBeNull();

    const parsed = splitTomlFrontmatter(
      '\uFEFF+++\ntitle = "+वैष्णवः"\nunicode_script = "devanagari"\ntags = ["vedAH", "svara"]\ndraft = false\n\n[params]\nweight = 10\n+++\n\n## Heading\n\nBody with +++(inline)+++.\n',
    );
    expect(parsed).not.toBeNull();
    expect(parsed!.properties).toEqual([
      { key: "title", value: "+वैष्णवः", code: false },
      { key: "unicode_script", value: "devanagari", code: false },
      { key: "tags", value: '["vedAH", "svara"]', code: true },
      { key: "draft", value: "false", code: false },
      { key: "params.weight", value: "10", code: false },
    ]);
    expect(parsed!.body.trim()).toStartWith("## Heading");
    expect(parsed!.body).toContain("+++(inline)+++");

    expect(buildFsReadRequest("/home/v/gitland/notes/a b.md", "/home/v/gitland")).toEqual({
      relPath: "notes/a b.md",
      directory: "/home/v/gitland",
      urlPath: "/api/fs/read/notes/a%20b.md?location%5Bdirectory%5D=%2Fhome%2Fv%2Fgitland",
    });

    // Hugo leaf page `whatsapp.md` -> URL `/janaH/xetrashaH/whatsapp/`, so `../../suvarNaprastha-laxmInArAyaNaH/`
    // resolves to `.../content/janaH/suvarNaprastha-laxmInArAyaNaH.md` (or `/_index.md`).
    expect(looksLikeHugoLink("../../suvarNaprastha-laxmInArAyaNaH/")).toBe(true);
    expect(looksLikeHugoLink("/usr/bin/opencode")).toBe(false);
    const leafCandidates = buildHugoLinkCandidates(
      "../../suvarNaprastha-laxmInArAyaNaH/",
      "vishvAsa/rahaShTippanyaH/content/janaH/xetrashaH/whatsapp.md",
      "/home/vvasuki/gitland",
    );
    expect(leafCandidates[0]).toBe(
      "vishvAsa/rahaShTippanyaH/content/janaH/suvarNaprastha-laxmInArAyaNaH.md",
    );
    expect(leafCandidates).toContain(
      "vishvAsa/rahaShTippanyaH/content/janaH/suvarNaprastha-laxmInArAyaNaH/_index.md",
    );

    // Hugo section `_index.md` -> URL `/AgamaH_vaiShNavaH/meta/`, plus root-relative `/AgamaH_vaiShNavaH/meta/xAtra/`
    const rootCandidates = buildHugoLinkCandidates(
      "/AgamaH_vaiShNavaH/meta/xAtra/",
      "vishvAsa/AgamaH_vaiShNavaH/content/meta/_index.md",
      "/home/vvasuki/gitland",
    );
    expect(rootCandidates).toContain("vishvAsa/AgamaH_vaiShNavaH/content/meta/xAtra.md");

    // Cross-site Hugo link `/AgamaH_vaiShNavaH/meta/xAtra/` from sibling repo `rAmAnujIyam`
    const crossSiteCandidates = buildHugoLinkCandidates(
      "/AgamaH_vaiShNavaH/meta/xAtra/",
      "vishvAsa/rAmAnujIyam/content/tattvam/_index.md",
      "/home/vvasuki/gitland",
    );
    expect(crossSiteCandidates).toContain("vishvAsa/AgamaH_vaiShNavaH/content/meta/xAtra.md");
  });
});
