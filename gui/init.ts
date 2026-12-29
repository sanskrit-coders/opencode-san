import plugin from "@opencode/plugin";
import ui from "@opencode/ui";
import {
  applyJobUpdatedEvent,
  buildConcatenatedPromptPayload,
  buildDateTree,
  buildFsReadRequest,
  buildHugoLinkCandidates,
  collectDetailsIds,
  colorHex,
  extractMessageMarkdown,
  extractQueuedUserItems,
  extractVideoTargetsFromMessage,
  extractVideoTargetsFromText,
  formatDate,
  formatDateTime,
  GROUP_COLORS,
  hasDetailsTags,
  hasQueuedControlItems,
  isVideoLink,
  looksLikeHugoLink,
  matchesBookmarkFilter,
  nextColor,
  pad2,
  parseLinkTarget,
  parseMarkdownDetailsSegments,
  parseRunningJobsResponse,
  resolveVlcTarget,
  shortDir,
  shortModel,
  sortGroupsReverseChronological,
  splitTomlFrontmatter,
  suggestGroupName,
  summarizeRunningJobs,
  type BookmarkedSession,
  type BookmarkGroup,
  type MarkdownSegment,
  type RunningJobInfo,
  type SessionSearchItem,
  type TomlFrontmatterSplit,
} from "./helpers";

interface SessionTabsState {
  open: Array<{ server: string; id: string }>;
  activeId: string;
}

interface BookmarksState {
  groups: BookmarkGroup[];
}

interface DoneSessionsState {
  ids: string[];
}

interface ExplorerState {
  open: boolean;
  width: number;
}

interface SearchSessionsOutput {
  items: SessionSearchItem[];
  total: number;
  indexedSessions?: number;
  indexedPrompts?: number;
}

interface SessionPromptEntry {
  messageId: string;
  timeCreated: number;
  text: string;
}

interface SessionPromptsOutput {
  prompts: SessionPromptEntry[];
}

interface UnfinishedSessionMatch {
  sessionId: string;
  reason: string;
}

interface FindUnfinishedOutput {
  scanned: number;
  model: string;
  matches: UnfinishedSessionMatch[];
}

type ViewMode = "sessions" | "openTabs" | "bookmarks";
type StatusFilter = "tbc" | "all" | "done";

interface FlatTreeRow {
  readonly kind: "year" | "month" | "day" | "session" | "loadMore";
  readonly navId: string;
  readonly nodeKey?: string;
  readonly label?: string;
  readonly subLabel?: string;
  readonly count?: number;
  readonly depth: number;
  readonly expanded?: boolean;
  readonly dayIds?: readonly string[];
  readonly item?: SessionSearchItem;
}

export default plugin.defineWindow((ctx) => {
  const Sessions = ctx.GetService("Sessions");
  const Servers = ctx.GetService("Servers");
  const Server = ctx.GetService("Server");
  const Store = ctx.GetService("Store");
  const Tabs = ctx.GetService("Tabs");
  const Dialog = ctx.GetService("Dialog");
  const Menu = ctx.GetService("Menu");
  const System = ctx.GetService("System");
  const Toast = ctx.GetService("Toast");
  const Browser = ctx.GetService("Browser");
  const Process = ctx.GetService("Process");
  const App = ctx.GetService("App");
  const Workspace = ctx.GetService("Workspace");

  const sessionTabsStore = Store.Value<SessionTabsState>("sessionTabs", {
    open: [],
    activeId: "",
  });
  const bookmarksStore = Store.Value<BookmarksState>("bookmarks", { groups: [] });
  const doneStore = Store.Value<DoneSessionsState>("doneSessions", { ids: [] });
  const explorerStore = Store.Value<ExplorerState>("explorer", { open: true, width: 320 });

  const changed = ctx.CreateSignal();
  let disposed = false;

  function redraw() {
    if (!disposed) changed.Fire();
  }

  ctx.Disposing.Connect(() => {
    disposed = true;
  });

  // --- Shared helpers over stores & live tabs ---

  function doneSet(): Set<string> {
    return new Set(doneStore.Get().ids);
  }

  function isSessionDone(sessionId: string): boolean {
    return doneSet().has(sessionId);
  }

  function markSessionsDone(sessionIds: readonly string[], done: boolean) {
    if (sessionIds.length === 0) return;
    const set = new Set(doneStore.Get().ids);
    for (const id of sessionIds) {
      if (done) set.add(id);
      else set.delete(id);
    }
    doneStore.Set({ ids: [...set] });
    redraw();
  }

  function sortedGroups(): BookmarkGroup[] {
    return sortGroupsReverseChronological(bookmarksStore.Get().groups);
  }

  function groupsBySessionMap(): Map<string, Array<{ id: string; name: string; color: string }>> {
    const map = new Map<string, Array<{ id: string; name: string; color: string }>>();
    for (const g of sortedGroups()) {
      for (const s of g.sessions) {
        const list = map.get(s.id) ?? [];
        list.push({ id: g.id, name: g.name, color: g.color });
        map.set(s.id, list);
      }
    }
    return map;
  }

  function saveNewLabel(name: string, sessions: readonly BookmarkedSession[]): boolean {
    const trimmed = name.trim();
    if (!trimmed || sessions.length === 0) return false;
    const current = bookmarksStore.Get().groups;
    const color = GROUP_COLORS[current.length % GROUP_COLORS.length].id;
    const newGroup: BookmarkGroup = {
      id: `grp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      name: trimmed,
      color,
      updatedAt: Date.now(),
      sessions: sessions.map((s) => ({ ...s })),
    };
    bookmarksStore.Set({ groups: [newGroup, ...current] });
    Toast.Success(`Saved label "${newGroup.name}"`, `${sessions.length} session(s)`);
    redraw();
    return true;
  }

  function addSessionsToLabel(groupId: string, sessions: readonly BookmarkedSession[]) {
    if (sessions.length === 0) return;
    let groupName = "";
    let addedCount = 0;
    const nextGroups = bookmarksStore.Get().groups.map((g) => {
      if (g.id !== groupId) return g;
      groupName = g.name;
      const seen = new Set(g.sessions.map((s) => s.id));
      const nextSessions = [...g.sessions];
      for (const s of sessions) {
        if (!seen.has(s.id)) {
          nextSessions.push({ ...s });
          seen.add(s.id);
          addedCount++;
        }
      }
      return { ...g, sessions: nextSessions, updatedAt: Date.now() };
    });
    bookmarksStore.Set({ groups: nextGroups });
    if (groupName) {
      Toast.Success(
        `Updated "${groupName}"`,
        addedCount > 0
          ? `Added ${addedCount} session(s)`
          : "All selected sessions were already in this label",
      );
    }
    redraw();
  }

  function renameLabel(groupId: string, newName: string) {
    const trimmed = newName.trim();
    if (!trimmed) return;
    const nextGroups = bookmarksStore.Get().groups.map((g) =>
      g.id === groupId ? { ...g, name: trimmed, updatedAt: Date.now() } : g,
    );
    bookmarksStore.Set({ groups: nextGroups });
    redraw();
  }

  function cycleLabelColor(groupId: string) {
    const nextGroups = bookmarksStore.Get().groups.map((g) =>
      g.id === groupId ? { ...g, color: nextColor(g.color) } : g,
    );
    bookmarksStore.Set({ groups: nextGroups });
    redraw();
  }

  function deleteLabel(groupId: string) {
    const nextGroups = bookmarksStore.Get().groups.filter((g) => g.id !== groupId);
    bookmarksStore.Set({ groups: nextGroups });
    redraw();
  }

  function removeSessionFromLabel(groupId: string, sessionId: string) {
    const nextGroups = bookmarksStore.Get().groups.map((g) =>
      g.id === groupId
        ? {
            ...g,
            sessions: g.sessions.filter((s) => s.id !== sessionId),
            updatedAt: Date.now(),
          }
        : g,
    );
    bookmarksStore.Set({ groups: nextGroups });
    redraw();
  }

  function defaultServerKey(): string {
    return Servers.Current() || "local";
  }

  function sessionToBookmarked(sessionId: string): BookmarkedSession | null {
    const s = Sessions.Get(sessionId);
    if (s) {
      return {
        server: s.serverId || defaultServerKey(),
        id: s.id,
        title: (s.title || "").trim() || s.id,
        directory: s.directory || "",
      };
    }
    const tab = Tabs.List().find((t) => t.sessionId === sessionId);
    if (tab && tab.sessionId) {
      return {
        server: tab.server || defaultServerKey(),
        id: tab.sessionId,
        title: (tab.title || "").trim() || tab.sessionId,
        directory: tab.directory || "",
      };
    }
    return null;
  }

  function currentOpenBookmarkedSessions(): BookmarkedSession[] {
    const out: BookmarkedSession[] = [];
    const seen = new Set<string>();
    for (const tab of Tabs.List()) {
      if (!tab.sessionId || seen.has(tab.sessionId)) continue;
      seen.add(tab.sessionId);
      const b = sessionToBookmarked(tab.sessionId);
      if (b) out.push(b);
    }
    return out;
  }

  function openSessionsList(
    sessions: readonly { readonly server?: string; readonly id: string }[],
    replaceExisting = false,
  ) {
    if (sessions.length === 0) return;
    if (replaceExisting) {
      const keep = new Set(sessions.map((s) => s.id));
      for (const tab of Tabs.List()) {
        if (tab.sessionId && !keep.has(tab.sessionId)) {
          Tabs.Close(tab.id);
        }
      }
    }
    const fallbackServer = defaultServerKey();
    const listedServers = new Set(Servers.List().map((s) => s.key));
    sessions.forEach((s, idx) => {
      const srv = s.server && listedServers.has(s.server) ? s.server : fallbackServer;
      Tabs.Open({
        server: srv,
        sessionId: s.id,
        focus: idx === sessions.length - 1,
      });
    });
  }

  function closeLabelTabs(group: BookmarkGroup) {
    const ids = new Set(group.sessions.map((s) => s.id));
    let closed = 0;
    for (const tab of Tabs.List()) {
      if (tab.sessionId && ids.has(tab.sessionId)) {
        Tabs.Close(tab.id);
        closed++;
      }
    }
    if (closed > 0) {
      Toast.Success(`Closed ${closed} tab(s) from "${group.name}"`);
    } else {
      Toast.Info(`No open tabs in "${group.name}"`);
    }
  }

  // --- Auto-restore & persist open session tabs across restarts ---

  let restoredOnStartup = false;
  let lastRecordedTabsKey = "";

  function syncSessionTabsPersistence() {
    const servers = Servers.List();
    if (servers.length === 0) return;

    const currentTabs = Tabs.List();
    if (!restoredOnStartup) {
      restoredOnStartup = true;
      const saved = sessionTabsStore.Get();
      if (saved.open.length > 0) {
        const alreadyOpen = new Set(
          currentTabs.map((t) => t.sessionId).filter((id): id is string => Boolean(id)),
        );
        const listed = new Set(servers.map((s) => s.key));
        const fallback = defaultServerKey();
        for (const entry of saved.open) {
          if (alreadyOpen.has(entry.id)) continue;
          const srv = listed.has(entry.server) ? entry.server : fallback;
          Tabs.Open({
            server: srv,
            sessionId: entry.id,
            focus: saved.activeId === entry.id,
          });
        }
        return;
      }
    }

    const openSessions: Array<{ server: string; id: string }> = [];
    let activeId = "";
    for (const tab of currentTabs) {
      if (!tab.sessionId) continue;
      openSessions.push({ server: tab.server || defaultServerKey(), id: tab.sessionId });
      if (tab.active) activeId = tab.sessionId;
    }
    const nextKey = JSON.stringify({ open: openSessions, activeId });
    if (nextKey !== lastRecordedTabsKey) {
      lastRecordedTabsKey = nextKey;
      sessionTabsStore.Set({ open: openSessions, activeId });
    }
  }

  task.spawn(async () => {
    await task.wait(0.3);
    if (!disposed) syncSessionTabsPersistence();
  });

  Tabs.Changed.Connect(() => {
    syncSessionTabsPersistence();
    redraw();
  });
  Servers.Changed.Connect(() => {
    syncSessionTabsPersistence();
    redraw();
  });

  // --- Shared VLC launcher ---

  function inferHomeDir(dir?: string): string | undefined {
    const candidates = [App.LogsDir(), dir, Sessions.Routed()?.directory];
    for (const c of candidates) {
      if (!c) continue;
      const m = c.match(/^(\/home\/[^/]+|\/Users\/[^/]+|[A-Za-z]:\\Users\\[^\\]+)/);
      if (m) return m[1];
    }
    return undefined;
  }

  function launchVlc(rawHref: string, baseDir?: string) {
    const dir = baseDir || Sessions.Routed()?.directory;
    const resolved = resolveVlcTarget(rawHref, dir, inferHomeDir(dir));
    const program = App.Platform === "macos" ? "open" : "vlc";
    const args = App.Platform === "macos" ? ["-a", "VLC", resolved] : [resolved];
    Toast.Info("Opening in VLC", resolved);
    const proc = Process.Spawn({
      program,
      args,
      cwd: dir || undefined,
      detached: true,
    });
    proc.Exited.Once((exit) => {
      if (exit.error || (exit.code !== undefined && exit.code !== 0)) {
        Toast.Error("Failed to open in VLC", exit.error || `vlc exited with code ${exit.code}`);
      }
    });
  }

  let vlcPickerState: { targets: string[]; dir?: string } = { targets: [] };

  ctx.AddDialog({
    id: "vlc-picker",
    title: "Open video in VLC",
    size: "normal",
    render: (view) =>
      ui.col({ w: "full", pad: 12, gap: 8 }, [
        ui.dialogHeader({
          title: "Choose video to open in VLC",
          description: `${vlcPickerState.targets.length} video links/paths found in this message.`,
        }),
        ui.col(
          { w: "full", gap: 6, maxH: 360, scrollY: true },
          vlcPickerState.targets.map((target) =>
            ui.frame(
              {
                w: "full",
                direction: "row",
                align: "center",
                justify: "between",
                gap: 8,
                pad: 8,
                radius: 6,
                fill: "surface-1",
                border: "border-weak",
                borderWidth: 1,
              },
              [
                ui.text(target, {
                  mono: true,
                  size: 12,
                  truncate: true,
                  grow: 1,
                  shrink: true,
                }),
                ui.row({ align: "center", gap: 4 }, [
                  ui.button({
                    text: "VLC",
                    icon: "outline-video",
                    size: "small",
                    variant: "contrast",
                    onPress: view.Handler(() => {
                      Dialog.Close();
                      launchVlc(target, vlcPickerState.dir);
                    }),
                  }),
                  ui.iconButton({
                    icon: "copy",
                    help: "Copy link",
                    size: "small",
                    variant: "ghost",
                    onPress: view.Handler(() => {
                      System.CopyText(target);
                      Toast.Success("Copied video link");
                    }),
                  }),
                ]),
              ],
            ),
          ),
        ),
        ui.row({ w: "full", justify: "end" }, [
          ui.button({
            text: "Close",
            icon: "close",
            size: "small",
            variant: "neutral",
            onPress: view.Handler(() => Dialog.Close()),
          }),
        ]),
      ]),
  });

  async function resolveMessageVideoTargets(
    sessionId: string | undefined,
    messageId: string | undefined,
    fallbackText: string,
  ): Promise<string[]> {
    const quick = extractVideoTargetsFromText(fallbackText);
    if (quick.length > 0) return quick;
    if (sessionId && messageId) {
      const res = await Server.RequestAsync<unknown>(
        "GET",
        `/api/session/${Server.EncodeUri(sessionId)}/message/${Server.EncodeUri(messageId)}`,
      );
      if (res.ok) {
        const fromMsg = extractVideoTargetsFromMessage(res.json, fallbackText);
        if (fromMsg.length > 0) return fromMsg;
      }
    }
    return [];
  }

  async function openMessageVideoInVlc(
    sessionId: string | undefined,
    messageId: string | undefined,
    fallbackText: string,
  ) {
    const dir = (sessionId ? Sessions.Get(sessionId)?.directory : undefined) ?? Sessions.Routed()?.directory;
    const targets = await resolveMessageVideoTargets(sessionId, messageId, fallbackText);
    if (targets.length === 1) {
      launchVlc(targets[0], dir);
      return;
    }
    if (targets.length > 1) {
      vlcPickerState = { targets, dir };
      Dialog.Open("vlc-picker", {});
      return;
    }
    const val = await Dialog.PromptAsync({
      title: "Open video in VLC",
      placeholder: "/path/to/video.mp4 or https://...",
      confirmLabel: "Open in VLC",
    });
    if (val && val.trim()) launchVlc(val.trim(), dir);
  }

  // --- Shared Copy Markdown helper for messages ---

  async function copyMessageMarkdown(sessionId: string, messageId: string, fallbackText: string) {
    const res = await Server.RequestAsync<unknown>(
      "GET",
      `/api/session/${Server.EncodeUri(sessionId)}/message/${Server.EncodeUri(messageId)}`,
    );
    const md = res.ok ? extractMessageMarkdown(res.json, fallbackText) : fallbackText;
    const out = (md || fallbackText).trim();
    if (!out) {
      Toast.Info("Message has no text to copy");
      return;
    }
    System.CopyText(out);
    Toast.Success("Copied message Markdown");
  }

  // --- Shared Context Menu for sessions & labels ---

  async function openSessionContextMenu(
    opts: {
      x?: number;
      y?: number;
      anchorKey?: string;
      targets: readonly BookmarkedSession[];
      tabIds?: readonly string[];
      showOpen?: boolean;
      showCloseTabs?: boolean;
      onAfterMutate?: () => void;
      onRequestNewLabelInline?: (targets: readonly BookmarkedSession[]) => void;
    },
  ) {
    if (opts.targets.length === 0) return;
    const groups = sortedGroups();
    const targetIds = new Set(opts.targets.map((s) => s.id));
    const allDone = opts.targets.every((s) => isSessionDone(s.id));

    const labelChildren: MenuEntry[] = [
      { id: "label:new", title: "Add to new label…", icon: "plus" },
    ];
    if (groups.length > 0) {
      labelChildren.push({ kind: "separator" });
      for (const g of groups) {
        const already = opts.targets.every((s) => g.sessions.some((x) => x.id === s.id));
        const partial = !already && g.sessions.some((x) => targetIds.has(x.id));
        labelChildren.push({
          id: `label:${g.id}`,
          title: g.name,
          checked: already,
          detail: partial ? `• ${g.sessions.length}` : String(g.sessions.length),
        });
      }
    }

    const items: MenuEntry[] = [
      {
        kind: "group",
        title: `${opts.targets.length} ${opts.targets.length === 1 ? "session" : "sessions"}`,
      },
      { id: "label:new", title: "Add to new label…", icon: "plus" },
    ];
    if (groups.length > 0) {
      items.push({
        id: "label:sub",
        title: "Add to label",
        icon: "grid-plus",
        children: labelChildren,
      });
    }
    items.push({ kind: "separator" });
    if (opts.showOpen) {
      items.push({
        id: "action:open",
        title: opts.targets.length > 1 ? `Open ${opts.targets.length} sessions` : "Open session",
        icon: "arrow-up-right",
      });
    }
    if (opts.targets.length === 1) {
      items.push({
        id: "action:prompts",
        title: "Inspect prompts",
        icon: "comment",
      });
    }
    if (opts.showCloseTabs && opts.tabIds && opts.tabIds.length > 0) {
      items.push({
        id: "action:closeTabs",
        title: `Close ${opts.tabIds.length} open tab(s)`,
        icon: "close",
      });
    }
    items.push({
      id: "action:done",
      title: allDone ? "Mark as To be continued" : "Mark as Done",
      icon: allDone ? "clock" : "circle-check",
    });

    const picked = await Menu.OpenAsync({
      anchorKey: opts.anchorKey,
      x: opts.x,
      y: opts.y,
      label: "Session actions",
      items,
    });
    if (!picked) return;

    if (picked === "label:new") {
      if (opts.onRequestNewLabelInline) {
        opts.onRequestNewLabelInline(opts.targets);
      } else {
        const name = await Dialog.PromptAsync({
          title: `New label (${opts.targets.length} session${opts.targets.length === 1 ? "" : "s"})`,
          placeholder: "Label name (e.g. vedAH-svara)",
          initial: suggestGroupName(opts.targets),
          confirmLabel: "Save",
        });
        if (name && saveNewLabel(name, opts.targets)) {
          opts.onAfterMutate?.();
        }
      }
      return;
    }

    if (picked.startsWith("label:")) {
      const gid = picked.slice("label:".length);
      addSessionsToLabel(gid, opts.targets);
      opts.onAfterMutate?.();
      return;
    }

    if (picked === "action:open") {
      openSessionsList(opts.targets, false);
      opts.onAfterMutate?.();
      return;
    }

    if (picked === "action:prompts" && opts.targets.length === 1) {
      const t = opts.targets[0];
      openPromptsDialog({ sessionId: t.id, title: t.title, directory: t.directory });
      return;
    }

    if (picked === "action:closeTabs" && opts.tabIds) {
      for (const tid of opts.tabIds) Tabs.Close(tid);
      opts.onAfterMutate?.();
      return;
    }

    if (picked === "action:done") {
      markSessionsDone(
        opts.targets.map((s) => s.id),
        !allDone,
      );
      opts.onAfterMutate?.();
    }
  }

  async function callRpc<T>(method: string, input: Record<string, unknown>): Promise<T> {
    const cleanInput: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(input)) {
      if (v !== undefined) cleanInput[k] = v;
    }
    const res = await Server.RpcAsync<unknown>(
      "opencode-san.session-search",
      method,
      cleanInput,
    );
    if (!res.ok) {
      const errJson = res.json as Record<string, unknown> | undefined;
      const errMsg =
        errJson && typeof errJson.message === "string" ? errJson.message : undefined;
      throw new Error(errMsg || res.error || res.text || `RPC ${method} failed (${res.status})`);
    }
    const body = res.json as Record<string, unknown> | undefined;
    if (body && typeof body === "object" && "output" in body) {
      return body.output as T;
    }
    return body as T;
  }

  // --- Shared Search State (used by both Dialog and Sidebar Explorer) ---

  interface ExplorerController {
    readonly isDialog: boolean;
    viewMode: ViewMode;
    statusFilter: StatusFilter;
    scopeCurrentDir: boolean;
    includeArchived: boolean;
    allMode: "auto" | "expanded" | "collapsed";
    bookmarkMatchSessions: boolean;
    showPrompts: boolean;
    limit: number;
    items: SessionSearchItem[];
    total: number;
    indexedSessions: number;
    indexedPrompts: number;
    loading: boolean;
    refreshing: boolean;
    llmLoading: boolean;
    llmInfo: { scanned: number; model: string; reasons: Map<string, string> } | null;
    error: string | null;
    selectedSessionId: string | null;
    selectedGroupId: string | null;
    checkedIds: Set<string>;
    toggles: Record<string, boolean>;
    prompts: SessionPromptEntry[];
    promptsLoading: boolean;
    inlineBookmarkSessions: BookmarkedSession[] | null;
    renamingGroupId: string | null;
    scrollToTreeIndex: number | undefined;
    readonly searchEditor: Editor;
    readonly labelFilterEditor: Editor;
    readonly inlineEditor: Editor;
    runSearch: (forceSync?: boolean) => Promise<void>;
    loadPromptsPreview: (forceSync?: boolean) => Promise<void>;
    findUnfinishedLlm: () => Promise<void>;
    setViewMode: (next: ViewMode) => void;
  }

  function createExplorerController(isDialog: boolean): ExplorerController {
    const searchEditor = isDialog ? ctx.CreateEditor("") : ctx.CreateEditor("");
    const labelFilterEditor = ctx.CreateEditor("");
    const inlineEditor = ctx.CreateEditor("");

    let searchSeq = 0;
    let promptSeq = 0;
    let debounceId: number | null = null;

    const ctrl: ExplorerController = {
      isDialog,
      viewMode: "sessions",
      statusFilter: "tbc",
      scopeCurrentDir: false,
      includeArchived: false,
      allMode: "auto",
      bookmarkMatchSessions: false,
      showPrompts: false,
      limit: 500,
      items: [],
      total: 0,
      indexedSessions: 0,
      indexedPrompts: 0,
      loading: false,
      refreshing: false,
      llmLoading: false,
      llmInfo: null,
      error: null,
      selectedSessionId: null,
      selectedGroupId: null,
      checkedIds: new Set<string>(),
      toggles: {},
      prompts: [],
      promptsLoading: false,
      inlineBookmarkSessions: null,
      renamingGroupId: null,
      scrollToTreeIndex: undefined,
      searchEditor,
      labelFilterEditor,
      inlineEditor,
      async runSearch(forceSync = false) {
        const seq = ++searchSeq;
        if (forceSync) ctrl.refreshing = true;
        else ctrl.loading = true;
        ctrl.error = null;
        redraw();
        try {
          if (forceSync) {
            await Promise.all([callRpc("refresh", {}), refreshRunningJobs()]);
          }
          const dir = Sessions.Routed()?.directory;
          const doneList = doneStore.Get().ids;
          const onlyIds = ctrl.llmInfo
            ? [...ctrl.llmInfo.reasons.keys()]
            : ctrl.statusFilter === "done"
              ? doneList
              : undefined;
          const excludeIds =
            !ctrl.llmInfo && ctrl.statusFilter === "tbc" ? doneList : undefined;
          const data = await callRpc<SearchSessionsOutput>("search", {
            query: searchEditor.Text(),
            directory: ctrl.scopeCurrentDir && dir ? dir : undefined,
            includeArchived: ctrl.includeArchived,
            onlySessionIds: onlyIds,
            excludeSessionIds: excludeIds,
            limit: ctrl.limit,
            offset: 0,
          });
          if (seq !== searchSeq) return;
          ctrl.items = data?.items ?? [];
          ctrl.total = data?.total ?? 0;
          ctrl.indexedSessions = data?.indexedSessions ?? ctrl.indexedSessions;
          ctrl.indexedPrompts = data?.indexedPrompts ?? ctrl.indexedPrompts;
          if (
            !ctrl.selectedSessionId ||
            !ctrl.items.some((i) => i.sessionId === ctrl.selectedSessionId)
          ) {
            ctrl.selectedSessionId = ctrl.items[0]?.sessionId ?? null;
          }
        } catch (err) {
          if (seq === searchSeq) {
            ctrl.error = err instanceof Error ? err.message : String(err);
          }
        } finally {
          if (seq === searchSeq) {
            ctrl.loading = false;
            ctrl.refreshing = false;
            redraw();
          }
        }
      },
      async loadPromptsPreview(forceSync = false) {
        if (!ctrl.showPrompts || !ctrl.selectedSessionId || ctrl.viewMode !== "sessions") {
          ctrl.prompts = [];
          redraw();
          return;
        }
        const seq = ++promptSeq;
        ctrl.promptsLoading = true;
        redraw();
        try {
          if (forceSync) {
            await callRpc("refresh", {});
          }
          const data = await callRpc<SessionPromptsOutput>("prompts", {
            sessionId: ctrl.selectedSessionId,
          });
          if (seq !== promptSeq) return;
          ctrl.prompts = data?.prompts ?? [];
        } catch (err) {
          if (seq === promptSeq) {
            ctrl.prompts = [];
            ctrl.error = err instanceof Error ? err.message : String(err);
          }
        } finally {
          if (seq === promptSeq) {
            ctrl.promptsLoading = false;
            redraw();
          }
        }
      },
      async findUnfinishedLlm() {
        ctrl.llmLoading = true;
        ctrl.error = null;
        redraw();
        try {
          const dir = Sessions.Routed()?.directory;
          const data = await callRpc<FindUnfinishedOutput>("findUnfinished", {
            excludeSessionIds: doneStore.Get().ids,
            directory: ctrl.scopeCurrentDir && dir ? dir : undefined,
            includeArchived: ctrl.includeArchived,
            limit: 120,
          });
          const reasons = new Map<string, string>();
          for (const m of data?.matches ?? []) {
            reasons.set(m.sessionId, m.reason);
          }
          ctrl.llmInfo = {
            scanned: data?.scanned ?? 0,
            model: data?.model ?? "",
            reasons,
          };
          ctrl.viewMode = "sessions";
          await ctrl.runSearch(false);
        } catch (err) {
          ctrl.error = err instanceof Error ? err.message : String(err);
        } finally {
          ctrl.llmLoading = false;
          redraw();
        }
      },
      setViewMode(next: ViewMode) {
        ctrl.checkedIds = new Set<string>();
        ctrl.viewMode = next;
        redraw();
      },
    };

    searchEditor.Changed.Connect(() => {
      ctrl.toggles = {};
      ctrl.limit = 500;
      if (debounceId !== null) clearTimeout(debounceId);
      debounceId = setTimeout(() => {
        debounceId = null;
        void ctrl.runSearch(false);
      }, 120);
    });

    labelFilterEditor.Changed.Connect(() => redraw());

    ctx.Disposing.Connect(() => {
      if (debounceId !== null) clearTimeout(debounceId);
    });

    return ctrl;
  }

  const sidebarCtrl = createExplorerController(false);
  const dialogCtrl = createExplorerController(true);

  function computeFlatTreeRows(ctrl: ExplorerController): FlatTreeRow[] {
    const tree = buildDateTree(ctrl.items);
    const defaultExpanded = new Set<string>();
    if (tree.length > 0) {
      const fy = tree[0];
      defaultExpanded.add(fy.key);
      if (fy.months.length > 0) {
        const fm = fy.months[0];
        defaultExpanded.add(fm.key);
        for (const d of fm.days.slice(0, 2)) defaultExpanded.add(d.key);
      }
    }

    const isOpen = (key: string): boolean => {
      if (key in ctrl.toggles) return Boolean(ctrl.toggles[key]);
      if (ctrl.searchEditor.Text().trim().length > 0 || ctrl.llmInfo !== null) return true;
      if (ctrl.allMode === "expanded") return true;
      if (ctrl.allMode === "collapsed") return false;
      return defaultExpanded.has(key);
    };

    const rows: FlatTreeRow[] = [];
    for (const y of tree) {
      const yOpen = isOpen(y.key);
      rows.push({
        kind: "year",
        navId: `node:${y.key}`,
        nodeKey: y.key,
        label: `${y.yy}/`,
        subLabel: y.fullYear,
        count: y.count,
        depth: 0,
        expanded: yOpen,
      });
      if (!yOpen) continue;

      for (const m of y.months) {
        const mOpen = isOpen(m.key);
        rows.push({
          kind: "month",
          navId: `node:${m.key}`,
          nodeKey: m.key,
          label: `${m.key}/`,
          subLabel: m.monthName,
          count: m.count,
          depth: 1,
          expanded: mOpen,
        });
        if (!mOpen) continue;

        for (const d of m.days) {
          const dOpen = isOpen(d.key);
          rows.push({
            kind: "day",
            navId: `node:${d.key}`,
            nodeKey: d.key,
            label: d.key,
            subLabel: d.weekday,
            count: d.items.length,
            depth: 2,
            expanded: dOpen,
            dayIds: d.items.map((i) => i.sessionId),
          });
          if (!dOpen) continue;

          for (const item of d.items) {
            rows.push({
              kind: "session",
              navId: `ses:${item.sessionId}`,
              depth: 3,
              item,
            });
          }
        }
      }
    }

    if (ctrl.total > ctrl.items.length) {
      rows.push({
        kind: "loadMore",
        navId: "loadMore",
        depth: 0,
      });
    }
    return rows;
  }

  // Reveal & highlight focused editor session in the left sidebar explorer
  let lastRevealedSid: string | null = null;
  function revealFocusedInSidebar(force = false) {
    const routed = Sessions.Routed();
    if (!routed) {
      lastRevealedSid = null;
      return;
    }
    if (!force && lastRevealedSid === routed.id) return;
    const item = sidebarCtrl.items.find((i) => i.sessionId === routed.id);
    if (!item) return;
    lastRevealedSid = routed.id;
    const d = new Date(item.timeUpdated || item.timeCreated);
    const yy = String(d.getFullYear()).slice(-2);
    const mm = pad2(d.getMonth() + 1);
    const dd = pad2(d.getDate());
    sidebarCtrl.toggles[yy] = true;
    sidebarCtrl.toggles[`${yy}/${mm}`] = true;
    sidebarCtrl.toggles[`${yy}/${mm}/${dd}`] = true;
    sidebarCtrl.selectedSessionId = routed.id;

    const rows = computeFlatTreeRows(sidebarCtrl);
    const idx = rows.findIndex((r) => r.item?.sessionId === routed.id);
    if (idx >= 0) sidebarCtrl.scrollToTreeIndex = idx;
    redraw();
  }

  const runningJobsBySession = new Map<string, RunningJobInfo[]>();
  let jobsVersion = 0;
  let jobsSyncInFlight = false;

  async function refreshRunningJobs() {
    if (jobsSyncInFlight || !Server.IsLive()) return;
    jobsSyncInFlight = true;
    try {
      const readyServers = Servers.List()
        .filter((s) => s.state === "ready")
        .map((s) => s.key);
      const targets = readyServers.length > 0 ? readyServers : [undefined];
      const next = new Map<string, RunningJobInfo[]>();
      const results = await Promise.all(
        targets.map((srv) =>
          Server.RequestAsync<unknown>(
            "GET",
            "/api/experimental/job?status=running",
            undefined,
            srv ? { server: srv } : undefined,
          ).catch(() => null),
        ),
      );
      for (const res of results) {
        if (!res || !res.ok) continue;
        for (const job of parseRunningJobsResponse(res.json)) {
          const list = next.get(job.sessionID) ?? [];
          if (!list.some((j) => j.id === job.id)) {
            list.push(job);
            next.set(job.sessionID, list);
          }
        }
      }
      runningJobsBySession.clear();
      for (const [sid, list] of next) {
        runningJobsBySession.set(sid, list);
      }
      jobsVersion += 1;
      redraw();
    } finally {
      jobsSyncInFlight = false;
    }
  }

  Server.OnEvent("experimental.job.", { server: "*" }).Connect((ev) => {
    if (applyJobUpdatedEvent(runningJobsBySession, ev.data)) {
      jobsVersion += 1;
      redraw();
    }
  });

  let autoRefreshTimer: number | null = null;
  function scheduleSidebarAutoRefresh() {
    if (disposed) return;
    if (autoRefreshTimer !== null) clearTimeout(autoRefreshTimer);
    autoRefreshTimer = setTimeout(() => {
      autoRefreshTimer = null;
      if (!disposed) void sidebarCtrl.runSearch(false);
    }, 400);
  }

  ctx.Disposing.Connect(() => {
    if (autoRefreshTimer !== null) {
      clearTimeout(autoRefreshTimer);
      autoRefreshTimer = null;
    }
  });

  Server.OnEvent("session.", { server: "*" }).Connect((ev) => {
    const t = ev.type;
    if (
      t === "session.created" ||
      t === "session.renamed" ||
      t === "session.archived" ||
      t === "session.unarchived" ||
      t === "session.deleted" ||
      t === "session.execution.started"
    ) {
      const data = ev.data as { parentID?: string | null } | undefined;
      if (t === "session.created" && data?.parentID) return;
      scheduleSidebarAutoRefresh();
    }
  });

  Servers.Changed.Connect(() => {
    void refreshRunningJobs();
  });

  Sessions.RoutedChanged.Connect(() => {
    revealFocusedInSidebar(false);
    redraw();
  });

  Sessions.Changed.Connect(() => {
    redraw();
  });

  function getSessionLiveState(sessionId: string, server?: string) {
    const s = (server ? Sessions.Get(sessionId, server) : null) ?? Sessions.Get(sessionId);
    const status = s?.status;
    const busy = Boolean(s?.busy || status === "busy");
    const jobs = runningJobsBySession.get(sessionId) ?? [];
    return { status, busy, jobs };
  }

  function jobIconName(kind: string): "terminal" | "branch" | "photo" | "outline-video" | "code" {
    if (kind === "shell") return "terminal";
    if (kind === "subagent") return "branch";
    if (kind === "image") return "photo";
    if (kind === "video") return "outline-video";
    return "code";
  }

  function renderSessionStatusIcon(
    status: SessionStatus | undefined,
    busy: boolean,
    jobs: readonly RunningJobInfo[],
    isFocused: boolean,
    isOpenTab: boolean,
  ): UiNode | null {
    if (status === "waiting-question") {
      return ui.icon("help-bold", {
        size: 12,
        color: "status-warning",
        help: "Waiting on question",
      });
    }
    if (status === "waiting-permission") {
      return ui.icon("shield", {
        size: 12,
        color: "status-warning",
        help: "Needs permission",
      });
    }
    if (status === "error") {
      return ui.icon("circle-x", {
        size: 12,
        color: "status-danger",
        help: "Error",
      });
    }
    if (busy || status === "busy") {
      return ui.icon("refresh", {
        size: 12,
        color: "status-success",
        spin: true,
        help: "Running",
      });
    }
    if (jobs.length > 0) {
      const summary = summarizeRunningJobs(jobs);
      return ui.icon(jobIconName(summary.primaryKind ?? "shell"), {
        size: 12,
        color: "status-success",
        help: summary.tooltip,
      });
    }
    if (isFocused) {
      return ui.icon("status-active", {
        size: 12,
        color: "accent",
        help: "Current active tab",
      });
    }
    if (isOpenTab) {
      return ui.icon("eye", {
        size: 12,
        color: "text-interactive",
        help: "Open in a tab",
      });
    }
    return null;
  }

  function renderSessionStatusBadge(
    status: SessionStatus | undefined,
    busy: boolean,
  ): UiNode | null {
    if (status === "waiting-question") {
      return ui.badge({ text: "question", variant: "warning", icon: "help-bold" });
    }
    if (status === "waiting-permission") {
      return ui.badge({ text: "permission", variant: "warning", icon: "shield" });
    }
    if (status === "error") {
      return ui.badge({ text: "error", variant: "danger", icon: "circle-x" });
    }
    if (busy || status === "busy") {
      return ui.badge({ text: "running", variant: "success", icon: "refresh" });
    }
    return null;
  }

  function renderRunningJobsBadges(jobs: readonly RunningJobInfo[]): UiNode[] {
    if (jobs.length === 0) return [];
    const summary = summarizeRunningJobs(jobs);
    const out: UiNode[] = [];
    if (summary.hasShell) {
      out.push(
        ui.badge({
          text: summary.shellCount > 1 ? `shell ×${summary.shellCount}` : "shell",
          variant: "success",
          icon: "terminal",
          help: summary.tooltip,
        }),
      );
    }
    for (const kind of summary.otherKinds) {
      out.push(
        ui.badge({
          text: kind,
          variant: "success",
          icon: jobIconName(kind),
          help: summary.tooltip,
        }),
      );
    }
    return out;
  }

  // Initial load for sidebar explorer + retry once server connects
  Server.Connected.Connect((up) => {
    if (up) {
      void refreshRunningJobs();
      if (sidebarCtrl.error || (sidebarCtrl.items.length === 0 && !sidebarCtrl.loading)) {
        void sidebarCtrl.runSearch(false);
      }
    }
  });
  task.spawn(async () => {
    await Promise.all([sidebarCtrl.runSearch(false), refreshRunningJobs()]);
    revealFocusedInSidebar(true);
  });

  function renderLabelChips(
    sessionId: string,
    groupsMap: Map<string, Array<{ id: string; name: string; color: string }>>,
  ): UiNode[] {
    const list = groupsMap.get(sessionId);
    if (!list || list.length === 0) return [];
    return list.slice(0, 3).map((g) =>
      ui.badge({
        text: g.name,
        variant: "subtle",
        help: `Label: ${g.name}`,
        maxW: 96,
      }),
    );
  }

  function renderExplorerBody(view: View, ctrl: ExplorerController, compact: boolean): UiNode {
    const routedId = Sessions.Routed()?.id ?? null;
    const openSessionIds = new Set(
      Tabs.List()
        .map((t) => t.sessionId)
        .filter((id): id is string => Boolean(id)),
    );
    const groupsMap = groupsBySessionMap();
    const groups = sortedGroups();
    const filterQ = ctrl.labelFilterEditor.Text();
    const filteredGroups = groups.filter((g) =>
      matchesBookmarkFilter(g, filterQ, ctrl.bookmarkMatchSessions),
    );
    const activeGroup =
      (ctrl.selectedGroupId ? filteredGroups.find((g) => g.id === ctrl.selectedGroupId) : undefined) ??
      filteredGroups[0];

    const openTabsEntries = Tabs.List()
      .filter((t) => Boolean(t.sessionId))
      .map((t) => {
        const s = Sessions.Get(t.sessionId!, t.server);
        const live = getSessionLiveState(t.sessionId!, t.server);
        return {
          tabId: t.id,
          active: t.active,
          status: live.status,
          busy: live.busy,
          jobs: live.jobs,
          session: {
            server: t.server || defaultServerKey(),
            id: t.sessionId!,
            title: (t.title || s?.title || "").trim() || t.sessionId!,
            directory: t.directory || s?.directory || "",
          } as BookmarkedSession,
          model: s?.modelId ? shortModel(`${s.providerId ?? ""}/${s.modelId}`) : "",
        };
      });
    const openStatusStamp = openTabsEntries
      .map(
        (e) =>
          `${e.session.id}:${e.status ?? (e.busy ? "busy" : "idle")}:${e.jobs.length}:${e.active ? 1 : 0}`,
      )
      .join(",");

    const itemTimeMap = new Map<string, number>();
    for (const it of ctrl.items) {
      itemTimeMap.set(it.sessionId, it.timeUpdated || it.timeCreated || 0);
    }
    const getSessionTs = (s: BookmarkedSession): number => {
      const live = Sessions.Get(s.id, s.server);
      const liveTs = live?.updated ?? live?.created ?? 0;
      return Math.max(liveTs, itemTimeMap.get(s.id) ?? 0);
    };
    const sortLabelSessions = (list: readonly BookmarkedSession[]): BookmarkedSession[] =>
      list
        .map((s, idx) => ({ s, idx, ts: getSessionTs(s) }))
        .sort((a, b) => (b.ts !== a.ts ? b.ts - a.ts : b.idx - a.idx))
        .map((x) => x.s);

    const flatRows = ctrl.viewMode === "sessions" ? computeFlatTreeRows(ctrl) : [];

    const version = [
      changed.Version(),
      jobsVersion,
      bookmarksStore.Version(),
      doneStore.Version(),
      ctrl.searchEditor.Version(),
      ctrl.labelFilterEditor.Version(),
      ctrl.inlineEditor.Version(),
      routedId ?? "",
      openStatusStamp,
      Tabs.List().length,
      ctrl.viewMode,
      ctrl.statusFilter,
      ctrl.scopeCurrentDir,
      ctrl.includeArchived,
      ctrl.allMode,
      ctrl.bookmarkMatchSessions,
      ctrl.showPrompts,
      ctrl.loading,
      ctrl.refreshing,
      ctrl.llmLoading,
      ctrl.promptsLoading,
      ctrl.items.length,
      ctrl.checkedIds.size,
      ctrl.selectedSessionId ?? "",
      ctrl.selectedGroupId ?? "",
      ctrl.renamingGroupId ?? "",
      ctrl.inlineBookmarkSessions ? ctrl.inlineBookmarkSessions.length : 0,
      Object.keys(ctrl.toggles).length,
      flatRows.length,
    ].join(":");

    return (
      view.Memo(`explorer:${ctrl.isDialog ? "dlg" : "side"}`, version, () => {
      const onLabelOpen = view.Handler(() => {
        const list = currentOpenBookmarkedSessions();
        if (list.length === 0) {
          Toast.Info("No open session tabs to label");
          return;
        }
        ctrl.inlineBookmarkSessions = list;
        ctrl.inlineEditor.SetText(suggestGroupName(list));
        redraw();
        ctrl.inlineEditor.Focus();
        ctrl.inlineEditor.SelectAll();
      });

      const tabBar = ui.row({ w: "full", align: "center", justify: "between", gap: 4, wrap: true }, [
        ui.tabs({
          value: ctrl.viewMode,
          size: "small",
          variant: "pill",
          items: [
            { id: "sessions", label: compact ? "Sessions" : "Sessions (YY/MM/DD)", icon: "bullet-list" },
            { id: "openTabs", label: `Open (${openTabsEntries.length})`, icon: "window-analytics" },
            { id: "bookmarks", label: `Labels (${groups.length})`, icon: "grid-plus" },
          ],
          onChange: view.Handler((ev) => {
            if (ev.value === "sessions" || ev.value === "openTabs" || ev.value === "bookmarks") {
              ctrl.setViewMode(ev.value);
            }
          }),
        }),
        compact
          ? ui.iconButton({
              icon: "plus",
              help: `Label open sessions (${openTabsEntries.length})`,
              size: "small",
              variant: "neutral",
              onPress: onLabelOpen,
            })
          : ui.button({
              text: `Label open (${openTabsEntries.length})`,
              icon: "plus",
              size: "small",
              variant: "neutral",
              onPress: onLabelOpen,
            }),
      ]);

      const inlineBox = ctrl.inlineBookmarkSessions
        ? ui.frame(
            {
              w: "full",
              direction: "row",
              align: "center",
              gap: 6,
              pad: 6,
              radius: 6,
              fill: "status-success-bg",
              border: "status-success",
              borderWidth: 1,
            },
            [
              ui.text(`Save ${ctrl.inlineBookmarkSessions.length} session(s):`, {
                size: 12,
                weight: "semibold",
              }),
              ui.field({
                editor: ctrl.inlineEditor,
                grow: 1,
                size: "small",
                placeholder: "Label name (e.g. vedAH-svara)",
                onSubmit: view.Handler((ev) => {
                  const targets = ctrl.inlineBookmarkSessions;
                  if (targets && saveNewLabel(ev.text ?? ctrl.inlineEditor.Text(), targets)) {
                    ctrl.inlineBookmarkSessions = null;
                    ctrl.checkedIds = new Set<string>();
                    redraw();
                  }
                }),
              }),
              ui.button({
                text: "Save",
                icon: "check",
                size: "small",
                variant: "contrast",
                onPress: view.Handler(() => {
                  const targets = ctrl.inlineBookmarkSessions;
                  if (targets && saveNewLabel(ctrl.inlineEditor.Text(), targets)) {
                    ctrl.inlineBookmarkSessions = null;
                    ctrl.checkedIds = new Set<string>();
                    redraw();
                  }
                }),
              }),
              ui.button({
                text: "Cancel",
                icon: "close",
                size: "small",
                variant: "ghost",
                onPress: view.Handler(() => {
                  ctrl.inlineBookmarkSessions = null;
                  redraw();
                }),
              }),
            ],
          )
        : null;

      // --- Tab 1: Sessions (YY/MM/DD) ---
      let bodyNode: UiNode;
      if (ctrl.viewMode === "sessions") {
        const curDir = Sessions.Routed()?.directory;
        const searchField = ui.field({
          editor: ctrl.searchEditor,
          w: compact ? "full" : undefined,
          grow: compact ? undefined : 1,
          minW: compact ? undefined : 140,
          size: "small",
          icon: "magnifying-glass",
          clearable: true,
          placeholder: compact
            ? "Search titles & prompts…"
            : "Search titles, prompts, folder, or ses_... ID",
          onSubmit: view.Handler(() => {
            void ctrl.runSearch(false);
          }),
        });
        const filterControls = [
          !compact
            ? ui.button({
                text: ctrl.llmInfo ? "Clear LLM" : "Find unfinished (LLM)",
                icon: "brain",
                size: "small",
                variant: ctrl.llmInfo ? "contrast" : "neutral",
                loading: ctrl.llmLoading,
                onPress: view.Handler(async () => {
                  if (ctrl.llmInfo) {
                    ctrl.llmInfo = null;
                    await ctrl.runSearch(false);
                  } else {
                    await ctrl.findUnfinishedLlm();
                  }
                }),
              })
            : null,
          ui.button({
            text:
              ctrl.statusFilter === "tbc"
                ? "TBC"
                : ctrl.statusFilter === "done"
                  ? "Done"
                  : "All",
            icon: "checklist",
            size: "small",
            variant: ctrl.statusFilter === "tbc" ? "contrast" : "neutral",
            onPress: view.Handler(() => {
              ctrl.statusFilter =
                ctrl.statusFilter === "tbc"
                  ? "all"
                  : ctrl.statusFilter === "all"
                    ? "done"
                    : "tbc";
              void ctrl.runSearch(false);
            }),
          }),
          curDir
            ? ui.button({
                text: ctrl.scopeCurrentDir ? "Folder" : "All dirs",
                icon: "folder",
                size: "small",
                variant: ctrl.scopeCurrentDir ? "contrast" : "neutral",
                onPress: view.Handler(() => {
                  ctrl.scopeCurrentDir = !ctrl.scopeCurrentDir;
                  void ctrl.runSearch(false);
                }),
              })
            : null,
          ui.iconButton({
            icon: ctrl.allMode === "expanded" ? "collapse" : "expand",
            help: ctrl.allMode === "expanded" ? "Collapse all" : "Expand all",
            size: "small",
            variant: "ghost",
            onPress: view.Handler(() => {
              ctrl.toggles = {};
              ctrl.allMode = ctrl.allMode === "expanded" ? "collapsed" : "expanded";
              redraw();
            }),
          }),
          ui.iconButton({
            icon: "refresh",
            help: "Force refresh index",
            size: "small",
            variant: "ghost",
            disabled: ctrl.refreshing,
            onPress: view.Handler(() => void ctrl.runSearch(true)),
          }),
        ];
        const toolbar = ui.col({ w: "full", gap: 6 }, [
          compact
            ? ui.col({ w: "full", gap: 6 }, [
                searchField,
                ui.row({ w: "full", align: "center", gap: 6, wrap: true }, filterControls),
              ])
            : ui.row({ w: "full", align: "center", gap: 6, wrap: true }, [
                searchField,
                filterControls[0],
                filterControls[1],
                filterControls[2],
                ui.button({
                  text: ctrl.includeArchived ? "Arch: on" : "Arch: off",
                  icon: "archive",
                  size: "small",
                  variant: ctrl.includeArchived ? "contrast" : "neutral",
                  onPress: view.Handler(() => {
                    ctrl.includeArchived = !ctrl.includeArchived;
                    void ctrl.runSearch(false);
                  }),
                }),
                filterControls[3],
                filterControls[4],
              ]),
          ctrl.checkedIds.size > 0
            ? ui.frame(
                {
                  w: "full",
                  direction: "row",
                  align: "center",
                  gap: 6,
                  pad: 6,
                  radius: 6,
                  fill: "accent-subtle",
                  border: "accent",
                  borderWidth: 1,
                },
                [
                  ui.text(`${ctrl.checkedIds.size} selected`, { size: 12, weight: "semibold" }),
                  ui.button({
                    text: "Label…",
                    icon: "grid-plus",
                    size: "small",
                    variant: "contrast",
                    onPress: view.Handler(() => {
                      const list = ctrl.items
                        .filter((i) => ctrl.checkedIds.has(i.sessionId))
                        .map((i) => ({
                          server: defaultServerKey(),
                          id: i.sessionId,
                          title: i.title,
                          directory: i.directory,
                        }));
                      if (list.length > 0) {
                        ctrl.inlineBookmarkSessions = list;
                        ctrl.inlineEditor.SetText(suggestGroupName(list));
                        redraw();
                        ctrl.inlineEditor.Focus();
                      }
                    }),
                  }),
                  ui.button({
                    text: "Open",
                    icon: "arrow-up-right",
                    size: "small",
                    variant: "neutral",
                    onPress: view.Handler(() => {
                      const list = ctrl.items
                        .filter((i) => ctrl.checkedIds.has(i.sessionId))
                        .map((i) => ({ id: i.sessionId }));
                      openSessionsList(list, false);
                      if (ctrl.isDialog) Dialog.Close();
                    }),
                  }),
                  ui.button({
                    text: "Done",
                    icon: "circle-check",
                    size: "small",
                    variant: "ghost",
                    onPress: view.Handler(() => {
                      markSessionsDone([...ctrl.checkedIds], true);
                      ctrl.checkedIds = new Set<string>();
                      void ctrl.runSearch(false);
                    }),
                  }),
                  ui.button({
                    text: "TBC",
                    icon: "clock",
                    size: "small",
                    variant: "ghost",
                    onPress: view.Handler(() => {
                      markSessionsDone([...ctrl.checkedIds], false);
                      ctrl.checkedIds = new Set<string>();
                      void ctrl.runSearch(false);
                    }),
                  }),
                  ui.button({
                    text: "Clear",
                    icon: "close-small",
                    size: "small",
                    variant: "ghost",
                    onPress: view.Handler(() => {
                      ctrl.checkedIds = new Set<string>();
                      redraw();
                    }),
                  }),
                ],
              )
            : null,
          ui.row({ w: "full", align: "center", justify: "between", gap: 6 }, [
            ui.text(
              ctrl.loading && ctrl.items.length === 0
                ? "Indexing…"
                : compact
                  ? `${ctrl.items.length}/${ctrl.total} · ${ctrl.indexedPrompts}p · ${doneSet().size} done`
                  : `Showing ${ctrl.items.length} of ${ctrl.total} (${ctrl.indexedSessions} sessions · ${ctrl.indexedPrompts} prompts · ${doneSet().size} done)`,
              { size: 11, color: "text-faint", truncate: true, shrink: true },
            ),
            ctrl.items.length > 0
              ? ui.button({
                  text: ctrl.items.every((i) => ctrl.checkedIds.has(i.sessionId))
                    ? "None"
                    : "Select all",
                  icon: "checklist",
                  size: "small",
                  variant: "ghost",
                  onPress: view.Handler(() => {
                    const allChecked = ctrl.items.every((i) => ctrl.checkedIds.has(i.sessionId));
                    ctrl.checkedIds = allChecked
                      ? new Set<string>()
                      : new Set(ctrl.items.map((i) => i.sessionId));
                    redraw();
                  }),
                })
              : null,
          ]),
        ]);

        const listArea =
          ctrl.loading && ctrl.items.length === 0
            ? ui.col({ w: "full", h: "full", align: "center", justify: "center", pad: 24 }, [
                ui.loader({ size: 20 }),
              ])
            : flatRows.length === 0
              ? ui.col({ w: "full", h: "full", align: "center", justify: "center", pad: 24 }, [
                  ui.text(ctrl.error ? `Error: ${ctrl.error}` : "No matching sessions.", {
                    color: "text-weak",
                    size: 13,
                  }),
                ])
              : ui.virtualList({
                  w: "full",
                  h: "full",
                  grow: 1,
                  shrink: true,
                  count: flatRows.length,
                  estimatedRowHeight: compact ? 38 : 42,
                  gap: 2,
                  version: `${version}:${flatRows.length}`,
                  scrollToIndex: ctrl.scrollToTreeIndex,
                  rowKey: (idx) => flatRows[idx]?.navId ?? String(idx),
                  renderRow: (idx) => {
                    const r = flatRows[idx];
                    if (!r) return ui.box({});
                    if (r.kind === "loadMore") {
                      return ui.row({ w: "full", justify: "center", py: 6 }, [
                        ui.button({
                          text: `Load 500 more (${ctrl.total - ctrl.items.length} remaining)`,
                          icon: "arrow-down-to-line",
                          size: "small",
                          variant: "neutral",
                          onPress: view.Handler(() => {
                            ctrl.limit += 500;
                            void ctrl.runSearch(false);
                          }),
                        }),
                      ]);
                    }
                    if (r.kind !== "session") {
                      return ui.row(
                        {
                          w: "full",
                          align: "center",
                          gap: 5,
                          pl: r.depth * 10 + 4,
                          pr: 6,
                          py: 2,
                          radius: 5,
                          hover: "surface-hover",
                          onPress: view.Handler(() => {
                            if (r.nodeKey) {
                              ctrl.toggles[r.nodeKey] = !r.expanded;
                              redraw();
                            }
                          }),
                        },
                        [
                          ui.icon(r.expanded ? "chevron-down" : "chevron-right", {
                            size: 12,
                            color: "icon-weak",
                          }),
                          ui.text(r.label ?? "", { mono: true, size: 12, weight: "semibold" }),
                          ui.text(r.subLabel ?? "", { size: 11, color: "text-weak" }),
                          ui.spacer(),
                          ui.text(String(r.count ?? 0), {
                            size: 11,
                            tabular: true,
                            color: "text-faint",
                          }),
                        ],
                      );
                    }

                    const item = r.item!;
                    const isFocused = routedId === item.sessionId;
                    const isOpenTab = openSessionIds.has(item.sessionId);
                    const liveState = getSessionLiveState(item.sessionId);
                    const isSelected = ctrl.selectedSessionId === item.sessionId;
                    const isChecked = ctrl.checkedIds.has(item.sessionId);
                    const done = isSessionDone(item.sessionId);
                    const rowAnchorKey = `row:${ctrl.isDialog ? "dlg" : "side"}:${item.sessionId}`;
                    const chips = renderLabelChips(item.sessionId, groupsMap);
                    const modelLabel = shortModel(item.lastModel);
                    const showSnippet = Boolean(item.snippet && ctrl.searchEditor.Text().trim());

                    return ui.frame(
                      {
                        key: rowAnchorKey,
                        direction: "row",
                        w: "full",
                        align: "center",
                        gap: 4,
                        ml: r.depth * 8,
                        px: 5,
                        py: 2,
                        radius: 6,
                        fill: isChecked
                          ? "accent-subtle"
                          : isSelected || isFocused
                            ? "surface-selected"
                            : undefined,
                        hover: "surface-hover",
                        border: isChecked ? "accent" : isFocused ? "border-base" : undefined,
                        borderWidth: isChecked || isFocused ? 1 : undefined,
                        onContextMenu: view.Handler((ev) => {
                          const clicked: BookmarkedSession = {
                            server: defaultServerKey(),
                            id: item.sessionId,
                            title: item.title,
                            directory: item.directory,
                          };
                          const targets =
                            ctrl.checkedIds.size > 0 && ctrl.checkedIds.has(item.sessionId)
                              ? ctrl.items
                                  .filter((i) => ctrl.checkedIds.has(i.sessionId))
                                  .map((i) => ({
                                    server: defaultServerKey(),
                                    id: i.sessionId,
                                    title: i.title,
                                    directory: i.directory,
                                  }))
                              : [clicked];
                          void openSessionContextMenu({
                            x: ev.x,
                            y: ev.y,
                            targets,
                            showOpen: true,
                            onAfterMutate: () => {
                              ctrl.checkedIds = new Set<string>();
                              redraw();
                            },
                            onRequestNewLabelInline: (t) => {
                              ctrl.inlineBookmarkSessions = [...t];
                              ctrl.inlineEditor.SetText(suggestGroupName(t));
                              redraw();
                              ctrl.inlineEditor.Focus();
                            },
                          });
                        }),
                      },
                      [
                        ui.checkbox({
                          text: "",
                          checked: isChecked,
                          onChange: view.Handler((ev) => {
                            const next = new Set(ctrl.checkedIds);
                            if (ev.checked) next.add(item.sessionId);
                            else next.delete(item.sessionId);
                            ctrl.checkedIds = next;
                            redraw();
                          }),
                        }),
                        ui.col(
                          {
                            grow: 1,
                            shrink: true,
                            gap: 1,
                            onPress: view.Handler(() => {
                              ctrl.selectedSessionId = item.sessionId;
                              if (ctrl.isDialog && ctrl.showPrompts) {
                                void ctrl.loadPromptsPreview(false);
                                return;
                              }
                              openSessionsList([{ id: item.sessionId }], false);
                              if (ctrl.isDialog) Dialog.Close();
                              redraw();
                            }),
                          },
                          [
                            ui.row({ w: "full", align: "center", gap: 5 }, [
                              renderSessionStatusIcon(
                                liveState.status,
                                liveState.busy,
                                liveState.jobs,
                                isFocused,
                                isOpenTab,
                              ),
                              ui.text(item.title, {
                                size: 12,
                                weight: "medium",
                                truncate: true,
                                grow: 1,
                                shrink: true,
                              }),
                              ui.text(formatDate(item.timeUpdated), {
                                size: 11,
                                tabular: true,
                                color: "text-faint",
                              }),
                            ]),
                            ui.row({ w: "full", align: "center", gap: 4, clip: true }, [
                              renderSessionStatusBadge(liveState.status, liveState.busy),
                              ...renderRunningJobsBadges(liveState.jobs),
                              ...chips,
                              ui.text(shortDir(item.directory), {
                                mono: true,
                                size: 10,
                                color: "text-weak",
                                truncate: true,
                                shrink: true,
                              }),
                              modelLabel
                                ? ui.badge({ text: modelLabel, mono: true, variant: "subtle" })
                                : null,
                              ui.badge({ text: `${item.promptCount}p`, variant: "subtle" }),
                            ]),
                            showSnippet
                              ? ui.text(item.snippet, {
                                  size: 11,
                                  color: "text-weak",
                                  maxLines: 1,
                                  truncate: true,
                                })
                              : null,
                          ],
                        ),
                        ui.button({
                          text: done ? "Done" : "TBC",
                          icon: done ? "circle-check" : "clock",
                          size: "small",
                          variant: done ? "primary" : "ghost",
                          onPress: view.Handler(() => {
                            markSessionsDone([item.sessionId], !done);
                            if (ctrl.statusFilter !== "all") void ctrl.runSearch(false);
                          }),
                        }),
                      ],
                    );
                  },
                });

        const promptPreviewNode =
          !compact && ctrl.showPrompts
            ? ui.col(
                {
                  w: "full",
                  h: "full",
                  gap: 6,
                  pl: 10,
                  minW: 0,
                  shrink: true,
                },
                [
                  ui.row({ w: "full", align: "center", justify: "between", gap: 6 }, [
                    ui.text(
                      ctrl.items.find((i) => i.sessionId === ctrl.selectedSessionId)?.title ??
                        "Prompts",
                      { size: 12, weight: "semibold", truncate: true, grow: 1, shrink: true },
                    ),
                    ui.iconButton({
                      icon: "refresh",
                      help: "Refresh prompts preview",
                      size: "small",
                      variant: "ghost",
                      disabled: ctrl.promptsLoading,
                      onPress: view.Handler(() => void ctrl.loadPromptsPreview(true)),
                    }),
                  ]),
                  ctrl.promptsLoading
                    ? ui.col({ w: "full", h: "full", align: "center", justify: "center" }, [
                        ui.loader({ size: 16 }),
                      ])
                    : ctrl.prompts.length === 0
                      ? ui.text("No user prompts recorded.", { color: "text-weak", size: 12 })
                      : ui.virtualList({
                          w: "full",
                          h: "full",
                          grow: 1,
                          shrink: true,
                          count: ctrl.prompts.length,
                          estimatedRowHeight: 72,
                          gap: 6,
                          version: `${ctrl.selectedSessionId}:${ctrl.prompts.length}`,
                          renderRow: (i) => {
                            const p = ctrl.prompts[i];
                            return ui.frame(
                              {
                                w: "full",
                                pad: 8,
                                gap: 4,
                                radius: 6,
                                fill: "surface-1",
                                border: "border-weak",
                                borderWidth: 1,
                              },
                              [
                                ui.text(formatDate(p.timeCreated), {
                                  size: 11,
                                  color: "text-faint",
                                }),
                                ui.text(p.text, { size: 12, wrap: true, selectable: true }),
                              ],
                            );
                          },
                        }),
                ],
              )
            : null;

        bodyNode = ui.col({ w: "full", h: "full", grow: 1, shrink: true, minH: 0, gap: 6 }, [
          toolbar,
          promptPreviewNode
            ? ui.splitPane(
                { w: "full", h: "full", grow: 1, shrink: true, size: 500, minSize: 260 },
                [listArea, promptPreviewNode],
              )
            : listArea,
        ]);
      } else if (ctrl.viewMode === "openTabs") {
        // --- Tab 2: Open tabs ---
        const allOpenChecked =
          openTabsEntries.length > 0 &&
          openTabsEntries.every((e) => ctrl.checkedIds.has(e.session.id));
        bodyNode = ui.col({ w: "full", h: "full", grow: 1, shrink: true, minH: 0, gap: 6 }, [
          ui.row({ w: "full", align: "center", justify: "between", gap: 6 }, [
            ui.text("Select & right-click to label or close open tabs.", {
              size: 11,
              color: "text-weak",
            }),
            openTabsEntries.length > 0
              ? ui.button({
                  text: allOpenChecked ? "Unselect all" : "Select all",
                  icon: "checklist",
                  size: "small",
                  variant: "ghost",
                  onPress: view.Handler(() => {
                    ctrl.checkedIds = allOpenChecked
                      ? new Set<string>()
                      : new Set(openTabsEntries.map((e) => e.session.id));
                    redraw();
                  }),
                })
              : null,
          ]),
          ctrl.checkedIds.size > 0
            ? ui.frame(
                {
                  w: "full",
                  direction: "row",
                  align: "center",
                  gap: 6,
                  pad: 6,
                  radius: 6,
                  fill: "accent-subtle",
                  border: "accent",
                  borderWidth: 1,
                },
                [
                  ui.text(`${ctrl.checkedIds.size} selected`, { size: 12, weight: "semibold" }),
                  ui.button({
                    text: "Label…",
                    icon: "grid-plus",
                    size: "small",
                    variant: "contrast",
                    onPress: view.Handler(() => {
                      const list = openTabsEntries
                        .filter((e) => ctrl.checkedIds.has(e.session.id))
                        .map((e) => e.session);
                      if (list.length > 0) {
                        ctrl.inlineBookmarkSessions = list;
                        ctrl.inlineEditor.SetText(suggestGroupName(list));
                        redraw();
                        ctrl.inlineEditor.Focus();
                      }
                    }),
                  }),
                  ui.button({
                    text: "Close tabs",
                    icon: "close",
                    size: "small",
                    variant: "danger",
                    onPress: view.Handler(() => {
                      for (const e of openTabsEntries) {
                        if (ctrl.checkedIds.has(e.session.id)) Tabs.Close(e.tabId);
                      }
                      ctrl.checkedIds = new Set<string>();
                      redraw();
                    }),
                  }),
                  ui.button({
                    text: "Done",
                    icon: "circle-check",
                    size: "small",
                    variant: "ghost",
                    onPress: view.Handler(() => {
                      markSessionsDone([...ctrl.checkedIds], true);
                      ctrl.checkedIds = new Set<string>();
                      redraw();
                    }),
                  }),
                  ui.button({
                    text: "TBC",
                    icon: "clock",
                    size: "small",
                    variant: "ghost",
                    onPress: view.Handler(() => {
                      markSessionsDone([...ctrl.checkedIds], false);
                      ctrl.checkedIds = new Set<string>();
                      redraw();
                    }),
                  }),
                  ui.button({
                    text: "Clear",
                    icon: "close-small",
                    size: "small",
                    variant: "ghost",
                    onPress: view.Handler(() => {
                      ctrl.checkedIds = new Set<string>();
                      redraw();
                    }),
                  }),
                ],
              )
            : null,
          openTabsEntries.length === 0
            ? ui.col({ w: "full", h: "full", align: "center", justify: "center", pad: 24 }, [
                ui.text("No session tabs currently open.", { color: "text-weak", size: 13 }),
              ])
            : ui.virtualList({
                w: "full",
                h: "full",
                grow: 1,
                shrink: true,
                count: openTabsEntries.length,
                estimatedRowHeight: 40,
                gap: 2,
                version: `${version}:open:${openTabsEntries.length}`,
                renderRow: (i) => {
                  const entry = openTabsEntries[i];
                  const isChecked = ctrl.checkedIds.has(entry.session.id);
                  const done = isSessionDone(entry.session.id);
                  const chips = renderLabelChips(entry.session.id, groupsMap);
                  return ui.frame(
                    {
                      direction: "row",
                      w: "full",
                      align: "center",
                      gap: 4,
                      px: 6,
                      py: 3,
                      radius: 6,
                      fill: isChecked
                        ? "accent-subtle"
                        : entry.active
                          ? "surface-selected"
                          : undefined,
                      hover: "surface-hover",
                      onContextMenu: view.Handler((ev) => {
                        const targets =
                          ctrl.checkedIds.size > 0 && ctrl.checkedIds.has(entry.session.id)
                            ? openTabsEntries
                                .filter((e) => ctrl.checkedIds.has(e.session.id))
                                .map((e) => e.session)
                            : [entry.session];
                        const tabIds =
                          ctrl.checkedIds.size > 0 && ctrl.checkedIds.has(entry.session.id)
                            ? openTabsEntries
                                .filter((e) => ctrl.checkedIds.has(e.session.id))
                                .map((e) => e.tabId)
                            : [entry.tabId];
                        void openSessionContextMenu({
                          x: ev.x,
                          y: ev.y,
                          targets,
                          tabIds,
                          showCloseTabs: true,
                          onAfterMutate: () => {
                            ctrl.checkedIds = new Set<string>();
                            redraw();
                          },
                          onRequestNewLabelInline: (t) => {
                            ctrl.inlineBookmarkSessions = [...t];
                            ctrl.inlineEditor.SetText(suggestGroupName(t));
                            redraw();
                            ctrl.inlineEditor.Focus();
                          },
                        });
                      }),
                    },
                    [
                      ui.checkbox({
                        text: "",
                        checked: isChecked,
                        onChange: view.Handler((ev) => {
                          const next = new Set(ctrl.checkedIds);
                          if (ev.checked) next.add(entry.session.id);
                          else next.delete(entry.session.id);
                          ctrl.checkedIds = next;
                          redraw();
                        }),
                      }),
                      ui.col(
                        {
                          grow: 1,
                          shrink: true,
                          gap: 1,
                          onPress: view.Handler(() => {
                            Tabs.Focus(entry.tabId);
                            if (ctrl.isDialog) Dialog.Close();
                          }),
                        },
                        [
                          ui.row({ w: "full", align: "center", gap: 5 }, [
                            renderSessionStatusIcon(
                              entry.status,
                              entry.busy,
                              entry.jobs,
                              entry.active,
                              true,
                            ),
                            ui.text(entry.session.title, {
                              size: 12,
                              weight: "medium",
                              truncate: true,
                              grow: 1,
                              shrink: true,
                            }),
                          ]),
                          ui.row({ w: "full", align: "center", gap: 4, clip: true }, [
                            renderSessionStatusBadge(entry.status, entry.busy),
                            ...renderRunningJobsBadges(entry.jobs),
                            ...chips,
                            ui.text(shortDir(entry.session.directory), {
                              mono: true,
                              size: 10,
                              color: "text-weak",
                              truncate: true,
                              shrink: true,
                            }),
                            entry.active ? ui.badge({ text: "current", variant: "accent" }) : null,
                            entry.model
                              ? ui.badge({ text: entry.model, mono: true, variant: "subtle" })
                              : null,
                          ]),
                        ],
                      ),
                      ui.button({
                        text: done ? "Done" : "TBC",
                        icon: done ? "circle-check" : "clock",
                        size: "small",
                        variant: done ? "primary" : "ghost",
                        onPress: view.Handler(() => markSessionsDone([entry.session.id], !done)),
                      }),
                    ],
                  );
                },
              }),
        ]);
      } else {
        // --- Tab 3: Labels ---
        bodyNode = ui.col({ w: "full", h: "full", grow: 1, shrink: true, minH: 0, gap: 6 }, [
          ui.row({ w: "full", align: "center", gap: 6, wrap: true }, [
            ui.field({
              editor: ctrl.labelFilterEditor,
              grow: 1,
              minW: 140,
              size: "small",
              icon: "magnifying-glass",
              clearable: true,
              placeholder: "Filter labels by words in title…",
            }),
            ui.button({
              text: ctrl.bookmarkMatchSessions ? "Title + sessions" : "Title only",
              icon: "magnifying-glass",
              size: "small",
              variant: ctrl.bookmarkMatchSessions ? "contrast" : "neutral",
              onPress: view.Handler(() => {
                ctrl.bookmarkMatchSessions = !ctrl.bookmarkMatchSessions;
                redraw();
              }),
            }),
            filterQ.trim().length > 0
              ? ui.button({
                  text: "Clear",
                  icon: "close",
                  size: "small",
                  variant: "ghost",
                  onPress: view.Handler(() => {
                    ctrl.labelFilterEditor.SetText("");
                    redraw();
                  }),
                })
              : null,
          ]),
          filteredGroups.length === 0
            ? ui.col({ w: "full", h: "full", align: "center", justify: "center", pad: 24 }, [
                ui.text(
                  groups.length === 0
                    ? 'No labels yet. Click "Label" above, or right-click sessions.'
                    : `No labels match "${filterQ.trim()}".`,
                  { color: "text-weak", size: 13 },
                ),
              ])
            : ui.virtualList({
                w: "full",
                h: "full",
                grow: 1,
                shrink: true,
                count: filteredGroups.length,
                estimatedRowHeight: 110,
                gap: 8,
                version: `${version}:labels:${filteredGroups.length}`,
                renderRow: (i) => {
                  const grp = filteredGroups[i];
                  const isActiveGrp = activeGroup?.id === grp.id;
                  const openCount = grp.sessions.filter((s) => openSessionIds.has(s.id)).length;
                  const orderedSessions = sortLabelSessions(grp.sessions);

                  return ui.frame(
                    {
                      w: "full",
                      pad: 10,
                      gap: 6,
                      radius: 8,
                      fill: isActiveGrp ? "surface-2" : "surface-1",
                      border: isActiveGrp ? "accent" : "border-weak",
                      borderWidth: 1,
                    },
                    [
                      ui.row({ w: "full", align: "center", justify: "between", gap: 6, wrap: true }, [
                        ui.row({ align: "center", gap: 6, shrink: true }, [
                          ui.frame({
                            w: 14,
                            h: 14,
                            radius: 7,
                            fill: ui.hex(colorHex(grp.color)),
                            help: "Cycle label color",
                            onPress: view.Handler(() => cycleLabelColor(grp.id)),
                          }),
                          ui.text(grp.name, { size: 13, weight: "semibold", truncate: true }),
                          ui.badge({ text: String(grp.sessions.length), variant: "subtle" }),
                          grp.updatedAt
                            ? ui.text(formatDateTime(grp.updatedAt), {
                                size: 11,
                                tabular: true,
                                color: "text-faint",
                              })
                            : null,
                        ]),
                        ui.row({ align: "center", gap: 4, wrap: true }, [
                          ui.button({
                            text: "Open",
                            icon: "arrow-up-right",
                            size: "small",
                            variant: "contrast",
                            onPress: view.Handler(() => {
                              openSessionsList(grp.sessions, false);
                              if (ctrl.isDialog) Dialog.Close();
                            }),
                          }),
                          !compact
                            ? ui.button({
                                text: "Replace",
                                icon: "outline-reset",
                                size: "small",
                                variant: "neutral",
                                onPress: view.Handler(() => {
                                  openSessionsList(grp.sessions, true);
                                  if (ctrl.isDialog) Dialog.Close();
                                }),
                              })
                            : null,
                          ui.button({
                            text: `Close (${openCount})`,
                            icon: "close",
                            size: "small",
                            variant: "neutral",
                            disabled: openCount === 0,
                            onPress: view.Handler(() => closeLabelTabs(grp)),
                          }),
                          ui.button({
                            text: "Add open",
                            icon: "plus",
                            size: "small",
                            variant: "ghost",
                            onPress: view.Handler(() =>
                              addSessionsToLabel(grp.id, currentOpenBookmarkedSessions()),
                            ),
                          }),
                          ui.button({
                            text: "Rename",
                            icon: "pencil-line",
                            size: "small",
                            variant: "ghost",
                            onPress: view.Handler(() => {
                              ctrl.renamingGroupId = grp.id;
                              ctrl.inlineEditor.SetText(grp.name);
                              redraw();
                              ctrl.inlineEditor.Focus();
                            }),
                          }),
                          ui.button({
                            text: "Delete",
                            icon: "trash",
                            size: "small",
                            variant: "danger",
                            onPress: view.Handler(() => deleteLabel(grp.id)),
                          }),
                        ]),
                      ]),
                      ctrl.renamingGroupId === grp.id
                        ? ui.row({ w: "full", align: "center", gap: 6 }, [
                            ui.field({
                              editor: ctrl.inlineEditor,
                              grow: 1,
                              size: "small",
                              placeholder: "New label name",
                              onSubmit: view.Handler((ev) => {
                                renameLabel(grp.id, ev.text ?? ctrl.inlineEditor.Text());
                                ctrl.renamingGroupId = null;
                                redraw();
                              }),
                            }),
                            ui.button({
                              text: "Save",
                              icon: "check",
                              size: "small",
                              variant: "contrast",
                              onPress: view.Handler(() => {
                                renameLabel(grp.id, ctrl.inlineEditor.Text());
                                ctrl.renamingGroupId = null;
                                redraw();
                              }),
                            }),
                            ui.button({
                              text: "Cancel",
                              icon: "close",
                              size: "small",
                              variant: "ghost",
                              onPress: view.Handler(() => {
                                ctrl.renamingGroupId = null;
                                redraw();
                              }),
                            }),
                          ])
                        : null,
                      ui.col(
                        { w: "full", pl: 10, gap: 2 },
                        orderedSessions.map((s) => {
                          const ts = getSessionTs(s);
                          const live = getSessionLiveState(s.id, s.server);
                          const isFocused = routedId === s.id;
                          const isOpenTab = openSessionIds.has(s.id);
                          return ui.frame(
                            {
                              direction: "row",
                              w: "full",
                              align: "center",
                              gap: 6,
                              px: 6,
                              py: 2,
                              radius: 5,
                              hover: "surface-hover",
                              onContextMenu: view.Handler((ev) => {
                                void openSessionContextMenu({
                                  x: ev.x,
                                  y: ev.y,
                                  targets: [s],
                                  showOpen: true,
                                });
                              }),
                            },
                            [
                              ui.row(
                                {
                                  grow: 1,
                                  shrink: true,
                                  align: "center",
                                  gap: 6,
                                  onPress: view.Handler(() => {
                                    openSessionsList([s], false);
                                    if (ctrl.isDialog) Dialog.Close();
                                  }),
                                },
                                [
                                  renderSessionStatusIcon(
                                    live.status,
                                    live.busy,
                                    live.jobs,
                                    isFocused,
                                    isOpenTab,
                                  ),
                                  ...(live.jobs.length > 0 &&
                                  (live.busy ||
                                    live.status === "busy" ||
                                    live.status === "waiting-question" ||
                                    live.status === "waiting-permission" ||
                                    live.status === "error")
                                    ? renderRunningJobsBadges(live.jobs)
                                    : []),
                                  ui.text(s.title, {
                                    size: 12,
                                    weight: "medium",
                                    truncate: true,
                                    shrink: true,
                                  }),
                                  ui.text(shortDir(s.directory), {
                                    mono: true,
                                    size: 10,
                                    color: "text-weak",
                                    truncate: true,
                                    shrink: true,
                                  }),
                                  ui.spacer(),
                                  ts > 0
                                    ? ui.text(formatDateTime(ts), {
                                        size: 11,
                                        tabular: true,
                                        color: "text-faint",
                                      })
                                    : null,
                                ],
                              ),
                              ui.iconButton({
                                icon: "close-small",
                                help: "Remove from label",
                                size: "small",
                                variant: "ghost",
                                onPress: view.Handler(() => removeSessionFromLabel(grp.id, s.id)),
                              }),
                            ],
                          );
                        }),
                      ),
                    ],
                  );
                },
              }),
        ]);
      }

      return ui.col({ w: "full", h: "full", grow: 1, shrink: true, minH: 0, gap: 6 }, [
        tabBar,
        inlineBox,
        bodyNode,
      ]);
    }) ?? ui.box({})
    );
  }

  // --- Dialog 1: Full Explorer (Ctrl+Shift+K / Ctrl+Shift+B) ---

  function openExplorerDialog(initialView: ViewMode = "sessions", initialQuery?: string) {
    dialogCtrl.viewMode = initialView;
    if (initialQuery !== undefined) {
      dialogCtrl.searchEditor.SetText(initialQuery);
    }
    Dialog.Open("explorer", {});
    void Promise.all([dialogCtrl.runSearch(false), refreshRunningJobs()]);
    if (initialView === "sessions") dialogCtrl.searchEditor.Focus();
    else if (initialView === "bookmarks") dialogCtrl.labelFilterEditor.Focus();
  }

  ctx.AddDialog({
    id: "explorer",
    title: "All sessions, prompts & labels",
    size: "x-large",
    render: (view) =>
      ui.frame(
        {
          w: "full",
          h: "full",
          direction: "col",
          pad: 12,
          gap: 8,
          keys: [
            "ctrl+tab",
            "ctrl+shift+tab",
            "ctrl+f",
            "ctrl+r",
            "ctrl+a",
            "alt+1",
            "alt+2",
            "alt+3",
            "alt+w",
            "alt+s",
            "alt+p",
            "alt+h",
            "alt+e",
            "alt+u",
            "alt+l",
            "alt+i",
            "alt+b",
            "alt+g",
            "alt+m",
            "alt+t",
            "alt+0",
          ],
          onKey: view.Handler((ev) => {
            const key = ev.keyName ?? "";
            if (key === "ctrl+tab" || key === "ctrl+shift+tab") {
              const order: readonly ViewMode[] = ["sessions", "openTabs", "bookmarks"];
              const idx = order.indexOf(dialogCtrl.viewMode);
              const delta = key === "ctrl+shift+tab" ? -1 : 1;
              dialogCtrl.setViewMode(order[(idx + delta + order.length) % order.length]);
            } else if (key === "ctrl+f") {
              if (dialogCtrl.viewMode === "bookmarks") dialogCtrl.labelFilterEditor.Focus();
              else {
                dialogCtrl.setViewMode("sessions");
                dialogCtrl.searchEditor.Focus();
                dialogCtrl.searchEditor.SelectAll();
              }
            } else if (key === "ctrl+r") {
              void dialogCtrl.runSearch(true);
            } else if (key === "ctrl+a") {
              if (dialogCtrl.viewMode === "sessions" && dialogCtrl.items.length > 0) {
                const all = dialogCtrl.items.every((i) => dialogCtrl.checkedIds.has(i.sessionId));
                dialogCtrl.checkedIds = all
                  ? new Set<string>()
                  : new Set(dialogCtrl.items.map((i) => i.sessionId));
                redraw();
              } else if (dialogCtrl.viewMode === "openTabs") {
                const ids = Tabs.List()
                  .map((t) => t.sessionId)
                  .filter((id): id is string => Boolean(id));
                const all = ids.length > 0 && ids.every((id) => dialogCtrl.checkedIds.has(id));
                dialogCtrl.checkedIds = all ? new Set<string>() : new Set(ids);
                redraw();
              }
            } else if (key === "alt+1") {
              dialogCtrl.setViewMode("sessions");
            } else if (key === "alt+2") {
              dialogCtrl.setViewMode("openTabs");
            } else if (key === "alt+3") {
              dialogCtrl.setViewMode("bookmarks");
            } else if (key === "alt+w") {
              const order: readonly ViewMode[] = ["sessions", "openTabs", "bookmarks"];
              dialogCtrl.setViewMode(order[(order.indexOf(dialogCtrl.viewMode) + 1) % order.length]);
            } else if (key === "alt+s") {
              dialogCtrl.statusFilter =
                dialogCtrl.statusFilter === "tbc"
                  ? "all"
                  : dialogCtrl.statusFilter === "all"
                    ? "done"
                    : "tbc";
              void dialogCtrl.runSearch(false);
            } else if (key === "alt+p" && Sessions.Routed()?.directory) {
              dialogCtrl.scopeCurrentDir = !dialogCtrl.scopeCurrentDir;
              void dialogCtrl.runSearch(false);
            } else if (key === "alt+h") {
              dialogCtrl.includeArchived = !dialogCtrl.includeArchived;
              void dialogCtrl.runSearch(false);
            } else if (key === "alt+e") {
              dialogCtrl.toggles = {};
              dialogCtrl.allMode = dialogCtrl.allMode === "expanded" ? "collapsed" : "expanded";
              redraw();
            } else if (key === "alt+u") {
              if (dialogCtrl.llmInfo) {
                dialogCtrl.llmInfo = null;
                void dialogCtrl.runSearch(false);
              } else {
                void dialogCtrl.findUnfinishedLlm();
              }
            } else if (key === "alt+l" && dialogCtrl.viewMode === "sessions") {
              if (dialogCtrl.total > dialogCtrl.items.length) {
                dialogCtrl.limit += 500;
                void dialogCtrl.runSearch(false);
              }
            } else if (key === "alt+i" && dialogCtrl.viewMode === "sessions") {
              dialogCtrl.showPrompts = !dialogCtrl.showPrompts;
              if (dialogCtrl.showPrompts) void dialogCtrl.loadPromptsPreview(false);
              redraw();
            } else if (key === "alt+b") {
              const list = currentOpenBookmarkedSessions();
              if (list.length > 0) {
                dialogCtrl.inlineBookmarkSessions = list;
                dialogCtrl.inlineEditor.SetText(suggestGroupName(list));
                redraw();
                dialogCtrl.inlineEditor.Focus();
                dialogCtrl.inlineEditor.SelectAll();
              }
            } else if (key === "alt+g" && dialogCtrl.checkedIds.size > 0) {
              const list = dialogCtrl.items
                .filter((i) => dialogCtrl.checkedIds.has(i.sessionId))
                .map((i) => ({
                  server: defaultServerKey(),
                  id: i.sessionId,
                  title: i.title,
                  directory: i.directory,
                }));
              if (list.length > 0) {
                dialogCtrl.inlineBookmarkSessions = list;
                dialogCtrl.inlineEditor.SetText(suggestGroupName(list));
                redraw();
                dialogCtrl.inlineEditor.Focus();
              }
            } else if (key === "alt+m" && dialogCtrl.checkedIds.size > 0) {
              markSessionsDone([...dialogCtrl.checkedIds], true);
              dialogCtrl.checkedIds = new Set<string>();
              void dialogCtrl.runSearch(false);
            } else if (key === "alt+t" && dialogCtrl.checkedIds.size > 0) {
              markSessionsDone([...dialogCtrl.checkedIds], false);
              dialogCtrl.checkedIds = new Set<string>();
              void dialogCtrl.runSearch(false);
            } else if (key === "alt+0" && dialogCtrl.checkedIds.size > 0) {
              dialogCtrl.checkedIds = new Set<string>();
              redraw();
            }
          }),
        },
        [
          ui.dialogHeader({
            title: "All sessions, prompts & labels",
            description:
              "Browse YY/MM/DD history, mark Done/TBC, find unfinished sessions, and manage Chrome-style labels.",
          }),
          renderExplorerBody(view, dialogCtrl, false),
          ui.row({ w: "full", align: "center", justify: "between", gap: 8 }, [
            ui.text(
              "Ctrl+F find · Ctrl+Tab tabs · Ctrl+A select · Alt+S status · Alt+I prompts · Esc close",
              { size: 11, color: "text-faint" },
            ),
            ui.row({ align: "center", gap: 6 }, [
              dialogCtrl.viewMode === "sessions"
                ? ui.button({
                    text: dialogCtrl.showPrompts ? "Hide prompts" : "Inspect prompts",
                    icon: "comment",
                    size: "small",
                    variant: dialogCtrl.showPrompts ? "contrast" : "ghost",
                    onPress: view.Handler(() => {
                      dialogCtrl.showPrompts = !dialogCtrl.showPrompts;
                      if (dialogCtrl.showPrompts) void dialogCtrl.loadPromptsPreview(false);
                      redraw();
                    }),
                  })
                : null,
              ui.button({
                text: "Close",
                icon: "close",
                size: "small",
                variant: "neutral",
                onPress: view.Handler(() => Dialog.Close()),
              }),
            ]),
          ]),
        ],
      ),
  });

  // --- Dialog 2: Inspect Session Prompts (Alt+I) ---

  const promptsFilterEditor = ctx.CreateEditor("");
  promptsFilterEditor.Changed.Connect(() => redraw());

  const promptsState = {
    sessionId: "",
    title: "",
    directory: "",
    prompts: [] as SessionPromptEntry[],
    loading: false,
    error: null as string | null,
  };

  async function loadSessionPrompts(sessionId: string, forceSync: boolean) {
    promptsState.loading = true;
    promptsState.error = null;
    redraw();
    try {
      if (forceSync) {
        await callRpc("refresh", {});
      }
      const data = await callRpc<SessionPromptsOutput>("prompts", {
        sessionId,
      });
      promptsState.prompts = data?.prompts ?? [];
    } catch (err) {
      promptsState.error = err instanceof Error ? err.message : String(err);
    } finally {
      promptsState.loading = false;
      redraw();
    }
  }

  function openPromptsDialog(target?: { sessionId: string; title?: string; directory?: string }) {
    const routed = Sessions.Routed();
    const sid = target?.sessionId || routed?.id;
    if (!sid) {
      Toast.Info("No active session to inspect");
      return;
    }
    const info = Sessions.Get(sid);
    promptsState.sessionId = sid;
    promptsState.title = target?.title || info?.title || sid;
    promptsState.directory = target?.directory || info?.directory || "";
    promptsState.prompts = [];
    promptsFilterEditor.SetText("");
    Dialog.Open("prompts", {});
    promptsFilterEditor.Focus();
    void loadSessionPrompts(sid, false);
  }

  ctx.AddDialog({
    id: "prompts",
    title: "Session prompts",
    size: "large",
    render: (view) => {
      const version = [
        changed.Version(),
        doneStore.Version(),
        promptsFilterEditor.Version(),
        promptsState.sessionId,
        promptsState.loading,
        promptsState.prompts.length,
        promptsState.error ?? "",
      ].join(":");

      return view.Memo("prompts-dialog", version, () => {
        const q = promptsFilterEditor.Text().trim().toLowerCase();
        const filtered = q
          ? promptsState.prompts.filter((p) => p.text.toLowerCase().includes(q))
          : promptsState.prompts;
        const done = isSessionDone(promptsState.sessionId);

        return ui.col({ w: "full", h: "full", pad: 12, gap: 8 }, [
          ui.dialogHeader({
            title: `Prompts: ${promptsState.title}`,
            description: promptsState.directory
              ? `${shortDir(promptsState.directory)} · ${promptsState.sessionId}`
              : promptsState.sessionId,
          }),
          ui.row({ w: "full", align: "center", gap: 8 }, [
            ui.field({
              editor: promptsFilterEditor,
              grow: 1,
              size: "small",
              icon: "magnifying-glass",
              clearable: true,
              placeholder: "Filter user prompts in this session…",
            }),
            ui.text(`${filtered.length} / ${promptsState.prompts.length} prompts`, {
              size: 12,
              color: "text-weak",
            }),
            ui.iconButton({
              icon: "refresh",
              help: "Refresh prompts",
              size: "small",
              variant: "ghost",
              disabled: promptsState.loading,
              onPress: view.Handler(() => void loadSessionPrompts(promptsState.sessionId, true)),
            }),
          ]),
          promptsState.loading
            ? ui.col({ w: "full", h: "full", align: "center", justify: "center" }, [
                ui.loader({ size: 20 }),
              ])
            : promptsState.error
              ? ui.text(`Failed to load prompts: ${promptsState.error}`, { color: "status-danger" })
              : filtered.length === 0
                ? ui.col({ w: "full", h: "full", align: "center", justify: "center" }, [
                    ui.text("No matching prompts in this session.", { color: "text-weak" }),
                  ])
                : ui.virtualList({
                    w: "full",
                    h: "full",
                    grow: 1,
                    shrink: true,
                    count: filtered.length,
                    estimatedRowHeight: 84,
                    gap: 8,
                    version: `${version}:${filtered.length}`,
                    renderRow: (i) => {
                      const p = filtered[i];
                      return ui.frame(
                        {
                          w: "full",
                          pad: 10,
                          gap: 4,
                          radius: 6,
                          fill: "surface-1",
                          border: "border-weak",
                          borderWidth: 1,
                        },
                        [
                          ui.row({ w: "full", align: "center", justify: "between" }, [
                            ui.text(`#${i + 1} · ${formatDate(p.timeCreated)}`, {
                              size: 11,
                              color: "text-faint",
                            }),
                            ui.iconButton({
                              icon: "copy",
                              help: "Copy prompt",
                              size: "small",
                              variant: "ghost",
                              onPress: view.Handler(() => {
                                System.CopyText(p.text);
                                Toast.Success("Copied prompt");
                              }),
                            }),
                          ]),
                          ui.text(p.text, { size: 12, wrap: true, selectable: true }),
                        ],
                      );
                    },
                  }),
          ui.row({ w: "full", align: "center", justify: "between", gap: 8 }, [
            ui.row({ align: "center", gap: 6 }, [
              ui.button({
                text: done ? "Marked Done" : "To be continued",
                icon: done ? "circle-check" : "clock",
                size: "small",
                variant: done ? "contrast" : "neutral",
                onPress: view.Handler(() => markSessionsDone([promptsState.sessionId], !done)),
              }),
              ui.button({
                text: `Copy all (${promptsState.prompts.length})`,
                icon: "copy",
                size: "small",
                variant: "ghost",
                disabled: promptsState.prompts.length === 0,
                onPress: view.Handler(() => {
                  const all = promptsState.prompts
                    .map((p, idx) => `[#${idx + 1} ${formatDate(p.timeCreated)}]\n${p.text}`)
                    .join("\n\n---\n\n");
                  System.CopyText(all);
                  Toast.Success("Copied all prompts");
                }),
              }),
            ]),
            ui.button({
              text: "Close",
              icon: "close",
              size: "small",
              variant: "neutral",
              onPress: view.Handler(() => Dialog.Close()),
            }),
          ]),
        ]);
      });
    },
  });

  // --- Side Panel: Session Explorer (also usable in Top Tabs mode) ---

  ctx.AddPanel({
    id: "explorer",
    title: "Session Explorer",
    description: "Browse YY/MM/DD sessions, open tabs, and labels",
    icon: "bullet-list",
    width: 340,
    render: (view) =>
      ui.col({ w: "full", h: "full", pad: 8 }, [renderExplorerBody(view, sidebarCtrl, true)]),
  });

  // --- Sidebar Slot & Top-Tabs Left Edge Explorer ---

  let sidebarActive = false;

  function renderExplorerHeader(view: View, open: boolean, compactCollapseIcon: "chevron-down" | "chevron-right" | "chevron-left") {
    return ui.row({ w: "full", align: "center", justify: "between", gap: 4 }, [
      ui.row(
        {
          align: "center",
          gap: 5,
          grow: 1,
          shrink: true,
          onPress: view.Handler(() => {
            const cur = explorerStore.Get();
            explorerStore.Set({ ...cur, open: !cur.open });
            redraw();
          }),
        },
        [
          ui.icon(open ? compactCollapseIcon : "chevron-right", { size: 12 }),
          ui.icon("bullet-list", { size: 14 }),
          ui.text("Session Explorer", { size: 12, weight: "semibold", truncate: true }),
        ],
      ),
      ui.row({ align: "center", gap: 2 }, [
        ui.iconButton({
          icon: "refresh",
          help: "Force refresh outline",
          size: "small",
          variant: "ghost",
          disabled: sidebarCtrl.refreshing,
          onPress: view.Handler(() => void sidebarCtrl.runSearch(true)),
        }),
        compactCollapseIcon === "chevron-left"
          ? ui.iconButton({
              icon: "split",
              help: "Cycle panel width (320 / 400 / 480 px)",
              size: "small",
              variant: "ghost",
              onPress: view.Handler(() => {
                const cur = explorerStore.Get();
                const steps = [320, 400, 480];
                const curW = cur.width || 320;
                const nextW = steps.find((w) => w > curW + 10) ?? steps[0];
                explorerStore.Set({ ...cur, width: nextW });
                redraw();
              }),
            })
          : null,
        ui.iconButton({
          icon: "outline-expand",
          help: "Open full explorer (Ctrl+Shift+K)",
          size: "small",
          variant: "ghost",
          onPress: view.Handler(() => openExplorerDialog("sessions")),
        }),
      ]),
    ]);
  }

  ctx.AddSlot({
    id: "sidebar-explorer",
    at: "sidebar.section",
    order: 20,
    render: (view) => {
      if (!sidebarActive) {
        sidebarActive = true;
        task.defer(() => redraw());
      }
      const open = explorerStore.Get().open;
      const hdrVersion = `${changed.Version()}:${explorerStore.Version()}:${sidebarCtrl.refreshing}:${open}`;
      return ui.col({ w: "full", gap: 6, px: 8, py: 4 }, [
        view.Memo("sidebar-hdr", hdrVersion, () =>
          renderExplorerHeader(view, open, "chevron-down"),
        ),
        open
          ? ui.col({ w: "full", h: 360, minH: 220, maxH: 480 }, [
              renderExplorerBody(view, sidebarCtrl, true),
            ])
          : null,
      ]);
    },
  });

  ctx.AddSlot({
    id: "left-explorer",
    at: "window.overlay",
    order: 10,
    render: (view, props) => {
      if (sidebarActive) return null;
      const st = explorerStore.Get();
      const open = st.open;
      const maxAvailW = props.width && props.width > 600 ? props.width - 360 : 420;
      const width = Math.min(480, maxAvailW, Math.max(260, st.width || 320));
      const topOffset = 44;
      const hdrVersion = `${changed.Version()}:${explorerStore.Version()}:${sidebarCtrl.refreshing}:${sidebarActive}:${open}`;
      if (!open) {
        return view.Memo("left-explorer-closed", hdrVersion, () =>
          ui.frame(
            {
              pin: { left: 0, top: 96 },
              w: 28,
              h: 36,
              direction: "col",
              align: "center",
              justify: "center",
              corners: [0, 8, 8, 0],
              fill: "bg-weak",
              border: "border-weak",
              borderWidth: 1,
              shadow: "raised",
            },
            [
              ui.iconButton({
                icon: "chevron-right",
                help: "Expand Session Explorer (Ctrl+Shift+E)",
                size: "small",
                variant: "ghost",
                onPress: view.Handler(() => {
                  const cur = explorerStore.Get();
                  explorerStore.Set({ ...cur, open: true });
                  redraw();
                }),
              }),
            ],
          ),
        );
      }
      return ui.frame(
        {
          pin: { left: 0, top: topOffset, bottom: 0 },
          w: width,
          direction: "col",
          gap: 6,
          pad: 8,
          fill: "bg-weak",
          border: "border-weak",
          borderSides: [0, 1, 0, 0],
          shadow: "raised",
          clip: true,
        },
        [
          view.Memo("left-explorer-hdr", hdrVersion, () =>
            renderExplorerHeader(view, true, "chevron-left"),
          ),
          ui.col({ w: "full", h: "full", grow: 1, shrink: true, minH: 0 }, [
            renderExplorerBody(view, sidebarCtrl, true),
          ]),
        ],
      );
    },
  });

  // --- Queued Message Concatenation (`composer.before`) ---

  let inboxVersion = 0;
  const concatBusySessions = new Set<string>();

  function bumpInbox(sessionId?: string) {
    inboxVersion += 1;
    if (sessionId) {
      Server.Invalidate(`/api/session/${Server.EncodeUri(sessionId)}/inbox`);
    } else {
      Server.Invalidate("/api/session");
    }
    redraw();
  }

  Server.OnEvent("session.inbox.", { server: "*" }).Connect((ev) => {
    const data = ev.data as { sessionID?: string } | undefined;
    bumpInbox(data?.sessionID);
  });

  async function concatenateQueuedMessages(sessionId: string, server?: string) {
    if (concatBusySessions.has(sessionId)) return;
    concatBusySessions.add(sessionId);
    redraw();
    const opts = server ? { server } : undefined;
    const inboxPath = `/api/session/${Server.EncodeUri(sessionId)}/inbox`;
    try {
      const inboxRes = await Server.RequestAsync<unknown>("GET", inboxPath, undefined, opts);
      if (!inboxRes.ok) {
        Toast.Error(
          "Failed to read queued messages",
          inboxRes.error || inboxRes.text || `HTTP ${inboxRes.status}`,
        );
        return;
      }
      if (hasQueuedControlItems(inboxRes.json)) {
        Toast.Info("Cannot concatenate while queued compaction or move items are pending");
        return;
      }
      const queued = extractQueuedUserItems(inboxRes.json);
      if (queued.length < 2) {
        Toast.Info("Fewer than 2 queued messages to concatenate");
        return;
      }
      const payload = buildConcatenatedPromptPayload(queued);
      const postRes = await Server.RequestAsync<unknown>(
        "POST",
        `/api/session/${Server.EncodeUri(sessionId)}/prompt`,
        {
          ...payload,
          delivery: "queue",
        },
        opts,
      );
      if (!postRes.ok) {
        const errJson = postRes.json as Record<string, unknown> | undefined;
        const msg = errJson && typeof errJson.message === "string" ? errJson.message : undefined;
        Toast.Error(
          "Failed to enqueue concatenated message",
          msg || postRes.error || postRes.text || `HTTP ${postRes.status}`,
        );
        return;
      }
      await Promise.all(
        queued.map((item) =>
          Server.RequestAsync<unknown>(
            "DELETE",
            `${inboxPath}/${Server.EncodeUri(item.id)}`,
            undefined,
            opts,
          ),
        ),
      );
      Toast.Success(`Concatenated ${queued.length} queued messages`);
    } catch (err) {
      Toast.Error(
        "Failed to concatenate queued messages",
        err instanceof Error ? err.message : String(err),
      );
    } finally {
      concatBusySessions.delete(sessionId);
      bumpInbox(sessionId);
    }
  }

  ctx.AddSlot({
    id: "concat-queued",
    at: "composer.before",
    order: 20,
    render: (view, props) => {
      if (props.draft || !props.sessionId) return null;
      const sid = props.sessionId;
      const opts = props.server ? { server: props.server } : undefined;
      const res = Server.Resource<unknown>(
        `/api/session/${Server.EncodeUri(sid)}/inbox`,
        `${inboxVersion}:${sid}`,
        opts,
      );
      const queued = extractQueuedUserItems(res.json);
      if (queued.length < 2 || hasQueuedControlItems(res.json)) return null;
      const busy = concatBusySessions.has(sid);
      const version = `${changed.Version()}:${inboxVersion}:${res.generation}:${sid}:${queued.length}:${busy}`;
      return view.Memo(`concat-queued:${sid}`, version, () =>
        ui.row({ w: "full", align: "center", justify: "end", gap: 6, px: 4, pb: 4 }, [
          ui.button({
            text: `Concat queued (${queued.length})`,
            icon: "unified",
            size: "small",
            variant: "neutral",
            loading: busy,
            disabled: busy,
            help: "Combine all queued user messages into a single queued prompt",
            onPress: view.Handler(() => void concatenateQueuedMessages(sid, props.server)),
          }),
        ]),
      );
    },
  });

  // --- Markdown TOML Frontmatter Preview (`AddFileViewer`) ---

  interface MdFileEntry {
    status: "loading" | "ready" | "error";
    text: string;
    parsed: TomlFrontmatterSplit | null;
    details: MarkdownSegment[] | null;
    version: number;
  }

  const mdFileCache = new Map<string, MdFileEntry>();
  const mdViewerState = new Map<string, { sourceMode: boolean; showAllProps: boolean; metaOpen: boolean }>();
  const detailsOpenMap = new Map<string, boolean>();
  let detailsStateVersion = 0;
  let mdCacheEpoch = 0;
  let lastViewedFile: { path: string; directory: string } | null = null;

  async function openInVscode(rawTargetPath: string, line?: number) {
    const trimmed = rawTargetPath.trim();
    if (!trimmed) {
      Toast.Info("No folder or file to open in VSCode");
      return;
    }
    let windowTarget: string | undefined;
    let resolvedTarget = trimmed;
    try {
      const res = await callRpc<{ windowTarget?: string; resolvedTarget: string }>(
        "resolveVscodeWindow",
        { targetPath: trimmed },
      );
      windowTarget = res.windowTarget;
      resolvedTarget = res.resolvedTarget || trimmed;
    } catch {
      // Fallback cleanly if RPC is unavailable.
    }

    const sameAsWindow = Boolean(windowTarget && resolvedTarget === windowTarget);
    const fileArg = line ? `${resolvedTarget}:${line}` : resolvedTarget;
    const cliArgs: string[] = [];
    if (windowTarget) {
      cliArgs.push(windowTarget);
      if (!sameAsWindow) {
        if (line) cliArgs.push("-g");
        cliArgs.push(fileArg);
      }
    } else {
      cliArgs.push("-r");
      if (line) cliArgs.push("-g");
      cliArgs.push(fileArg);
    }

    const program =
      App.Platform === "macos"
        ? "open"
        : App.Platform === "windows"
          ? "code.cmd"
          : "code";
    const args =
      App.Platform === "macos"
        ? ["-a", "Visual Studio Code", "--args", ...cliArgs]
        : cliArgs;

    Toast.Info(
      windowTarget ? "Opening in existing VSCode window" : "Opening in VSCode",
      windowTarget ? `${shortDir(windowTarget)} → ${shortDir(resolvedTarget)}` : shortDir(resolvedTarget),
    );
    const proc = Process.Spawn({
      program,
      args,
      detached: true,
    });
    proc.Exited.Once((exit) => {
      if (exit.error || (exit.code !== undefined && exit.code !== 0)) {
        Toast.Error("Failed to open in VSCode", exit.error || `code exited with code ${exit.code}`);
      }
    });
  }

  async function resolveExistingWorkspaceFile(
    candidates: readonly string[],
    directory: string,
  ): Promise<string | null> {
    for (const cand of candidates) {
      try {
        const st = await Workspace.StatAsync(cand);
        if (st.exists && !st.isDir) return cand;
      } catch {
        // Continue checking remaining candidates.
      }
    }
    if (Server.IsLive() && directory) {
      for (const cand of candidates.slice(0, 6)) {
        try {
          const req = buildFsReadRequest(cand, directory);
          const res = await Server.RequestAsync<unknown>("GET", req.urlPath);
          if (res.ok) return cand;
        } catch {
          // Continue.
        }
      }
    }
    return null;
  }

  async function openMarkdownLink(
    rawHref: string,
    fromPath?: string,
    directory?: string,
    sessionId?: string,
  ) {
    const href = rawHref.trim();
    if (!href) return;
    const baseDir = directory || Sessions.Routed()?.directory || "";
    if (isVideoLink(href)) {
      const fromParent = fromPath && fromPath.includes("/") ? fromPath.slice(0, fromPath.lastIndexOf("/")) : "";
      const videoBase = fromParent
        ? fromParent.startsWith("/")
          ? fromParent
          : baseDir
            ? `${baseDir.replace(/\/+$/, "")}/${fromParent}`
            : fromParent
        : baseDir;
      launchVlc(href, videoBase);
      return;
    }

    const parsed = parseLinkTarget(href);
    if (parsed.isExternal) {
      System.OpenExternal(href);
      return;
    }
    if (parsed.isHashOnly) {
      Toast.Info("Section anchor", parsed.heading ? `#${parsed.heading}` : href);
      return;
    }

    const candidates = buildHugoLinkCandidates(href, fromPath, baseDir);
    const resolved = await resolveExistingWorkspaceFile(candidates, baseDir);
    if (!resolved) {
      Toast.Info("Linked file not found", href);
      return;
    }

    if (isVideoLink(resolved)) {
      launchVlc(resolved, baseDir);
      return;
    }

    const sid = sessionId || Sessions.Routed()?.id;
    if (sid) {
      lastViewedFile = { path: resolved, directory: baseDir };
      Workspace.OpenFile(
        sid,
        resolved,
        parsed.lines ? { startLine: parsed.lines[0], endLine: parsed.lines[1] } : undefined,
      );
    } else {
      Toast.Info("Resolved Hugo target", resolved);
    }
  }

  function mdCacheKey(directory: string, filePath: string): string {
    return `${directory}\0${filePath}`;
  }

  function loadMdFile(directory: string, filePath: string, force = false) {
    const key = mdCacheKey(directory, filePath);
    const existing = mdFileCache.get(key);
    if (!force && existing && (existing.status === "loading" || existing.status === "ready")) return;

    const reqVersion = ++mdCacheEpoch;
    mdFileCache.set(key, {
      status: "loading",
      text: existing?.text ?? "",
      parsed: existing?.parsed ?? null,
      details: existing?.details ?? null,
      version: reqVersion,
    });
    if (mdFileCache.size > 64) {
      const oldest = mdFileCache.keys().next().value;
      if (oldest !== undefined) mdFileCache.delete(oldest);
    }

    task.spawn(async () => {
      try {
        const fsReq = buildFsReadRequest(filePath, directory);
        let text: string | null = null;
        if (Server.IsLive() && fsReq.relPath) {
          const res = await Server.RequestAsync<unknown>("GET", fsReq.urlPath);
          if (res.ok && typeof res.text === "string") {
            text = res.text;
          }
        }
        if (text === null) {
          const localRes = await Workspace.ReadFileAsync(fsReq.relPath || filePath);
          if (typeof localRes.text === "string") {
            text = localRes.text;
          }
        }
        const cur = mdFileCache.get(key);
        if (cur && cur.version !== reqVersion) return;
        if (text === null) {
          mdFileCache.set(key, {
            status: "error",
            text: "",
            parsed: null,
            details: null,
            version: reqVersion,
          });
        } else {
          const parsed = splitTomlFrontmatter(text);
          const bodyForDetails = parsed ? parsed.body : text;
          const details = hasDetailsTags(bodyForDetails)
            ? parseMarkdownDetailsSegments(bodyForDetails)
            : null;
          mdFileCache.set(key, {
            status: "ready",
            text,
            parsed,
            details,
            version: reqVersion,
          });
        }
      } catch {
        const cur = mdFileCache.get(key);
        if (cur && cur.version === reqVersion) {
          mdFileCache.set(key, {
            status: "error",
            text: "",
            parsed: null,
            details: null,
            version: reqVersion,
          });
        }
      } finally {
        redraw();
      }
    });
  }

  function invalidateMdFileCache(changedPath?: string) {
    if (!changedPath) {
      mdFileCache.clear();
      mdCacheEpoch += 1;
      redraw();
      return;
    }
    const normChanged = changedPath.replace(/\\/g, "/");
    let touched = false;
    for (const key of [...mdFileCache.keys()]) {
      const sep = key.indexOf("\0");
      const dir = sep >= 0 ? key.slice(0, sep) : "";
      const rel = sep >= 0 ? key.slice(sep + 1) : key;
      const full = dir && !rel.startsWith("/") ? `${dir.replace(/\/+$/, "")}/${rel}` : rel;
      if (
        normChanged === rel ||
        normChanged === full ||
        normChanged.endsWith(`/${rel}`)
      ) {
        mdFileCache.delete(key);
        touched = true;
      }
    }
    if (touched) {
      mdCacheEpoch += 1;
      redraw();
    }
  }

  Workspace.FileChanged.Connect((p) => {
    invalidateMdFileCache(p);
  });

  ctx.AddFileViewer({
    id: "md-toml-frontmatter",
    title: "Markdown (TOML)",
    extensions: ["md", "markdown", "mdx"],
    render: (view, props) => {
      const key = mdCacheKey(props.directory, props.path);
      const entry = mdFileCache.get(key);
      lastViewedFile = { path: props.path, directory: props.directory };
      if (!entry) {
        task.defer(() => loadMdFile(props.directory, props.path));
        return null;
      }
      if (entry.status !== "ready" || (!entry.parsed && !entry.details)) {
        return null;
      }

      const parsed = entry.parsed;
      const detailsSegs = entry.details;
      const detailsIds = detailsSegs ? collectDetailsIds(detailsSegs) : [];
      const anyDetailsOpen = detailsIds.some((id) => {
        const k = `${key}\0${id}`;
        return detailsOpenMap.has(k) ? detailsOpenMap.get(k)! : false;
      });
      const st = mdViewerState.get(key) ?? {
        sourceMode: false,
        showAllProps: false,
        metaOpen: true,
      };
      const memoVer = `${changed.Version()}:${entry.version}:${detailsStateVersion}:${st.sourceMode}:${st.showAllProps}:${st.metaOpen}`;

      const renderMdSegments = (segs: readonly MarkdownSegment[]): UiNode[] =>
        segs.map((seg) => {
          if (seg.kind === "markdown") {
            return ui.markdown({
              source: seg.source,
              selectable: true,
              onLink: view.Handler((ev) => {
                if (ev.href) {
                  void openMarkdownLink(
                    ev.href,
                    props.path,
                    props.directory,
                    props.sessionId,
                  );
                }
              }),
            });
          }
          const dKey = `${key}\0${seg.id}`;
          const isOpen = detailsOpenMap.has(dKey) ? detailsOpenMap.get(dKey)! : seg.open;
          return ui.frame(
            {
              key: `dtl-${seg.id}`,
              w: "full",
              my: 4,
              px: 10,
              py: 6,
              radius: 6,
              fill: "surface-1",
              border: "border-weak",
              borderWidth: 1,
            },
            [
              ui.collapsible(
                {
                  title: seg.summary,
                  open: isOpen,
                  size: "small",
                  arrow: "start",
                  ghost: true,
                  onToggle: view.Handler((ev) => {
                    detailsOpenMap.set(dKey, ev.open ?? !isOpen);
                    detailsStateVersion += 1;
                    redraw();
                  }),
                },
                [
                  ui.col(
                    { w: "full", pt: 4, pl: 12, gap: 6 },
                    seg.children.length > 0
                      ? renderMdSegments(seg.children)
                      : [ui.text("(Empty)", { size: 11, color: "text-faint" })],
                  ),
                ],
              ),
            ],
          );
        });

      return view.Memo(`md-toml:${key}`, memoVer, () => {
        const propsList = parsed?.properties ?? null;
        const propCount = propsList?.length ?? 0;
        const cut = Boolean(propsList && !st.showAllProps && propCount > 8);
        const visibleProps = propsList ? (cut ? propsList.slice(0, 6) : propsList) : [];
        const bodySource = parsed ? parsed.body : entry.text;
        const absFilePath = props.path.startsWith("/")
          ? props.path
          : props.directory
            ? `${props.directory.replace(/\/+$/, "")}/${props.path.replace(/^\.\//, "")}`
            : props.path;

        const toolbar = ui.row(
          {
            w: "full",
            align: "center",
            justify: "between",
            gap: 8,
            px: 14,
            py: 6,
            border: "border-weak",
            borderWidth: 1,
          },
          [
            ui.row({ align: "center", gap: 6 }, [
              ui.segmented({
                value: st.sourceMode ? "source" : "preview",
                showLabels: true,
                items: [
                  { id: "preview", label: "Preview", icon: "eye" },
                  { id: "source", label: "Source", icon: "code" },
                ],
                onChange: view.Handler((ev) => {
                  mdViewerState.set(key, { ...st, sourceMode: ev.value === "source" });
                  redraw();
                }),
              }),
              !st.sourceMode && parsed
                ? ui.button({
                    text: st.metaOpen
                      ? propsList
                        ? `Metadata (${propCount})`
                        : "TOML"
                      : `Show metadata (${propCount || "TOML"})`,
                    icon: st.metaOpen ? "chevron-down" : "chevron-right",
                    size: "small",
                    variant: "ghost",
                    onPress: view.Handler(() => {
                      mdViewerState.set(key, { ...st, metaOpen: !st.metaOpen });
                      redraw();
                    }),
                  })
                : null,
              !st.sourceMode && detailsIds.length > 0
                ? ui.button({
                    text: anyDetailsOpen
                      ? `Collapse (${detailsIds.length})`
                      : `Expand (${detailsIds.length})`,
                    icon: anyDetailsOpen ? "collapse" : "expand",
                    size: "small",
                    variant: "ghost",
                    onPress: view.Handler(() => {
                      const next = !anyDetailsOpen;
                      for (const id of detailsIds) {
                        detailsOpenMap.set(`${key}\0${id}`, next);
                      }
                      detailsStateVersion += 1;
                      redraw();
                    }),
                  })
                : null,
            ]),
            ui.row({ align: "center", gap: 4 }, [
              parsed
                ? ui.button({
                    text: "Copy TOML",
                    icon: "copy",
                    size: "small",
                    variant: "ghost",
                    onPress: view.Handler(() => {
                      System.CopyText(`+++\n${parsed.rawToml}\n+++`);
                      Toast.Success("Copied TOML metadata");
                    }),
                  })
                : null,
              ui.iconButton({
                icon: "code-lines",
                help: "Open in VSCode (existing window if open)",
                size: "small",
                variant: "ghost",
                onPress: view.Handler(() => void openInVscode(absFilePath)),
              }),
              ui.iconButton({
                icon: "refresh",
                help: "Reload file",
                size: "small",
                variant: "ghost",
                onPress: view.Handler(() => loadMdFile(props.directory, props.path, true)),
              }),
            ]),
          ],
        );

        const metaSection =
          !st.sourceMode && st.metaOpen && parsed
            ? propsList && propsList.length > 0
              ? ui.frame(
                  {
                    w: "full",
                    direction: "col",
                    gap: 6,
                    pad: 12,
                    mb: 16,
                    radius: 8,
                    fill: "surface-1",
                    border: "border-weak",
                    borderWidth: 1,
                  },
                  [
                    ...visibleProps.map((prop) =>
                      ui.row({ w: "full", align: "start", gap: 16 }, [
                        ui.text(prop.key, {
                          size: 12,
                          mono: true,
                          color: "text-weak",
                          w: 150,
                          shrink: true,
                          wrap: true,
                        }),
                        ui.text(prop.value, {
                          size: 12,
                          mono: prop.code,
                          selectable: true,
                          wrap: true,
                          grow: 1,
                          shrink: true,
                        }),
                      ]),
                    ),
                    propCount > 8
                      ? ui.row({ w: "full", pt: 4 }, [
                          ui.button({
                            text: st.showAllProps
                              ? "Show fewer properties"
                              : `Show all ${propCount} properties`,
                            size: "small",
                            variant: "ghost",
                            onPress: view.Handler(() => {
                              mdViewerState.set(key, { ...st, showAllProps: !st.showAllProps });
                              redraw();
                            }),
                          }),
                        ])
                      : null,
                  ],
                )
              : parsed.rawToml.trim()
                ? ui.col({ w: "full", mb: 16 }, [
                    ui.code({
                      content: parsed.rawToml,
                      language: "toml",
                      wrap: true,
                      w: "full",
                    }),
                  ])
                : null
            : null;

        const contentArea = st.sourceMode
          ? ui.col({ w: "full", pad: 14 }, [
              ui.code({
                content: entry.text,
                language: "markdown",
                lineNumbers: true,
                wrap: true,
                w: "full",
              }),
            ])
          : ui.col({ w: "full", px: 20, py: 16, gap: 6 }, [
              metaSection,
              detailsSegs && detailsSegs.length > 0
                ? ui.col({ w: "full", gap: 6 }, renderMdSegments(detailsSegs))
                : bodySource.trim()
                  ? ui.markdown({
                      source: bodySource,
                      selectable: true,
                      onLink: view.Handler((ev) => {
                        if (ev.href) {
                          void openMarkdownLink(
                            ev.href,
                            props.path,
                            props.directory,
                            props.sessionId,
                          );
                        }
                      }),
                    })
                  : ui.text("(No Markdown body after TOML metadata.)", {
                      size: 12,
                      color: "text-faint",
                    }),
            ]);

        return ui.col({ w: "full", h: "full", grow: 1, shrink: true, minH: 0 }, [
          toolbar,
          ui.col({ w: "full", h: "full", grow: 1, shrink: true, minH: 0, scrollY: true }, [
            contentArea,
          ]),
        ]);
      });
    },
  });

  // --- Side Preview Panel Refresh & Open-in-VSCode Buttons (`session.panel.end`) ---

  ctx.AddSlot({
    id: "preview-open-vscode",
    at: "session.panel.end",
    order: 89,
    render: (view, props) =>
      view.Memo(`preview-vscode:${props.sessionId ?? ""}`, changed.Version(), () =>
        ui.iconButton({
          icon: "code-lines",
          help: "Open in VSCode (existing window if open)",
          size: "small",
          variant: "ghost",
          onPress: view.Handler(() => {
            const dir = props.directory || Sessions.Routed()?.directory || "";
            const file = lastViewedFile;
            const target =
              file && (!dir || !file.directory || file.directory === dir)
                ? file.path.startsWith("/")
                  ? file.path
                  : dir
                    ? `${dir.replace(/\/+$/, "")}/${file.path.replace(/^\.\//, "")}`
                    : file.path
                : dir;
            void openInVscode(target);
          }),
        }),
      ),
  });

  ctx.AddSlot({
    id: "preview-refresh",
    at: "session.panel.end",
    order: 90,
    render: (view, props) =>
      view.Memo(`preview-refresh:${props.sessionId ?? ""}`, changed.Version(), () =>
        ui.iconButton({
          icon: "refresh",
          help: "Force refresh preview",
          size: "small",
          variant: "ghost",
          onPress: view.Handler(() => {
            const tab = props.sessionId ? Browser.Selected(props.sessionId) : null;
            if (tab) {
              tab.Reload();
              return;
            }
            invalidateMdFileCache();
            Server.Invalidate("/api/fs");
            Toast.Info("Refreshed preview");
          }),
        }),
      ),
  });

  // --- Host Context Menus: Session Rows & Messages ---

  ctx.AddMenuItem({
    id: "row-add-label",
    menu: "session.row",
    title: "Add to label…",
    icon: "grid-plus",
    run: (sessionId) => {
      const target = sessionToBookmarked(sessionId);
      if (!target) return;
      void openSessionContextMenu({ targets: [target] });
    },
  });

  ctx.AddMenuItem({
    id: "row-inspect-prompts",
    menu: "session.row",
    title: "Inspect prompts",
    icon: "comment",
    run: (sessionId) => openPromptsDialog({ sessionId }),
  });

  ctx.AddMenuItem({
    id: "row-open-vscode",
    menu: "session.row",
    title: "Open in VSCode",
    icon: "code-lines",
    run: (sessionId) => {
      const dir = Sessions.Get(sessionId)?.directory ?? Sessions.Routed()?.directory ?? "";
      void openInVscode(dir);
    },
  });

  ctx.AddMenuItem({
    id: "msg-open-vscode",
    menu: "session.message",
    title: "Open in VSCode",
    icon: "code-lines",
    run: (_messageId, context) => {
      const sid = context?.sessionId ?? Sessions.Routed()?.id;
      const dir = (sid ? Sessions.Get(sid)?.directory : undefined) ?? Sessions.Routed()?.directory ?? "";
      void openInVscode(dir);
    },
  });

  ctx.AddMenuItem({
    id: "msg-open-vlc",
    menu: "session.message",
    title: "Open in VLC…",
    icon: "outline-video",
    run: (messageId, context) => {
      const sid = context?.sessionId ?? Sessions.Routed()?.id;
      void openMessageVideoInVlc(sid, messageId, context?.text ?? "");
    },
  });

  ctx.AddMenuItem({
    id: "msg-copy-video",
    menu: "session.message",
    title: "Copy video link",
    icon: "copy",
    when: (_messageId, context) =>
      extractVideoTargetsFromText(context?.text ?? "").length > 0,
    run: (messageId, context) => {
      const sid = context?.sessionId ?? Sessions.Routed()?.id;
      void (async () => {
        const targets = await resolveMessageVideoTargets(sid, messageId, context?.text ?? "");
        if (targets.length === 0) {
          Toast.Info("No video link found in this message");
          return;
        }
        System.CopyText(targets[0]);
        Toast.Success("Copied video link", targets[0]);
      })();
    },
  });

  ctx.AddMenuItem({
    id: "msg-copy-markdown",
    menu: "session.message",
    title: "Copy Markdown",
    icon: "code",
    run: (messageId, context) => {
      const sid = context?.sessionId ?? Sessions.Routed()?.id;
      if (!sid) return;
      void copyMessageMarkdown(sid, messageId, context?.text ?? "");
    },
  });

  ctx.AddMenuItem({
    id: "msg-inspect-prompts",
    menu: "session.message",
    title: "Inspect session prompts",
    icon: "comment",
    run: (_messageId, context) => {
      const sid = context?.sessionId ?? Sessions.Routed()?.id;
      openPromptsDialog(sid ? { sessionId: sid } : undefined);
    },
  });

  ctx.AddMenuItem({
    id: "msg-add-label",
    menu: "session.message",
    title: "Add session to label…",
    icon: "grid-plus",
    run: (_messageId, context) => {
      const sid = context?.sessionId ?? Sessions.Routed()?.id;
      const target = sid ? sessionToBookmarked(sid) : null;
      if (target) void openSessionContextMenu({ targets: [target] });
    },
  });

  ctx.AddMenuItem({
    id: "msg-search-sessions",
    menu: "session.message",
    title: "Search all sessions…",
    icon: "magnifying-glass",
    run: (_messageId, _context) => openExplorerDialog("sessions"),
  });

  // --- Video Link Handler (Open in VLC) & Hugo Page Link Handler ---

  ctx.AddLinkHandler({
    id: "vlc-video",
    priority: 50,
    match: (link) => isVideoLink(link.href),
    exists: (link) => isVideoLink(link.href),
    open: (link) => launchVlc(link.href, link.base ?? Sessions.Routed()?.directory),
  });

  ctx.AddLinkHandler({
    id: "hugo-page",
    priority: 40,
    match: (link) => looksLikeHugoLink(link.href),
    exists: (link) => looksLikeHugoLink(link.href),
    open: (link) => {
      const fromPath = link.base || lastViewedFile?.path;
      const dir =
        lastViewedFile?.directory || Sessions.Routed()?.directory || "";
      void openMarkdownLink(link.href, fromPath, dir, link.sessionId);
    },
  });

  // --- Commands & Titlebar Item ---

  ctx.AddCommand({
    id: "search",
    title: "Search all sessions, prompts & labels",
    description: "Full-text search across all past sessions, user prompts, and labels",
    keywords: "history past sessions prompts search fts labels",
    section: "navigation",
    bind: "mod+shift+k",
    slash: { name: "history" },
    featured: true,
    run: () => openExplorerDialog("sessions"),
  });

  ctx.AddCommand({
    id: "bookmark-open-tabs",
    title: "Label open sessions",
    description: "Save all currently open session tabs into a named Chrome-style label",
    keywords: "bookmark label tab group save open sessions",
    section: "navigation",
    run: () => {
      const list = currentOpenBookmarkedSessions();
      if (list.length > 0) {
        dialogCtrl.inlineBookmarkSessions = list;
        dialogCtrl.inlineEditor.SetText(suggestGroupName(list));
      }
      openExplorerDialog("bookmarks");
      if (list.length > 0) dialogCtrl.inlineEditor.Focus();
    },
  });

  ctx.AddCommand({
    id: "open-bookmark-group",
    title: "Labels (open or create)",
    description: "Open, filter, rename, or manage saved session labels",
    keywords: "labels bookmark tab group open create restore",
    section: "navigation",
    bind: "mod+shift+b",
    run: () => {
      if (bookmarksStore.Get().groups.length === 0) {
        const list = currentOpenBookmarkedSessions();
        if (list.length > 0) {
          dialogCtrl.inlineBookmarkSessions = list;
          dialogCtrl.inlineEditor.SetText(suggestGroupName(list));
        }
      }
      openExplorerDialog("bookmarks");
    },
  });

  ctx.AddCommand({
    id: "toggle-explorer",
    title: "Toggle sidebar session explorer",
    description: "Expand or collapse the Session Explorer section in the sidebar",
    keywords: "sidebar explorer tree sessions",
    section: "navigation",
    bind: "mod+shift+e",
    run: () => {
      const cur = explorerStore.Get();
      explorerStore.Set({ ...cur, open: !cur.open });
      redraw();
    },
  });

  ctx.AddCommand({
    id: "inspect-current-session",
    title: "Inspect prompts of current session",
    description: "View and search all user prompts sent in the active session",
    keywords: "prompts inspect current session history",
    section: "session",
    bind: "alt+i",
    editable: true,
    requiresSession: true,
    run: () => openPromptsDialog(),
  });

  ctx.AddCommand({
    id: "concat-queued",
    title: "Concatenate queued messages",
    description: "Merge all queued user messages in the active session into one queued prompt",
    keywords: "queue concatenate merge combine messages prompt",
    section: "session",
    requiresSession: true,
    run: () => {
      const s = Sessions.Routed();
      if (!s) {
        Toast.Info("No active session");
        return;
      }
      void concatenateQueuedMessages(s.id, s.serverId);
    },
  });

  ctx.AddCommand({
    id: "open-in-vscode",
    title: "Open in VSCode (existing window if open)",
    description: "Open the active session directory or previewed file in an existing matching VSCode window",
    keywords: "vscode code editor open workspace window",
    section: "session",
    requiresSession: true,
    run: () => {
      const s = Sessions.Routed();
      const dir = s?.directory || "";
      const target = lastViewedFile
        ? lastViewedFile.path.startsWith("/")
          ? lastViewedFile.path
          : dir
            ? `${dir.replace(/\/+$/, "")}/${lastViewedFile.path.replace(/^\.\//, "")}`
            : lastViewedFile.path
        : dir;
      void openInVscode(target);
    },
  });

  ctx.AddCommand({
    id: "open-video-vlc",
    title: "Open video path or URL in VLC",
    description: "Launch VLC with a local video path or streaming URL",
    keywords: "vlc video play mp4 mkv youtube",
    section: "general",
    run: () => {
      task.spawn(async () => {
        const val = await Dialog.PromptAsync({
          title: "Open video in VLC",
          placeholder: "/path/to/video.mp4 or https://...",
          confirmLabel: "Open in VLC",
        });
        if (val && val.trim()) launchVlc(val.trim());
      });
    },
  });

  ctx.AddTitlebarItem({
    id: "search",
    alwaysInTitlebar: true,
    show: () => ({
      icon: "magnifying-glass",
      label: "Sessions",
      title: "Search all past sessions, prompts & labels (Ctrl+Shift+K)",
    }),
    run: () => openExplorerDialog("sessions"),
  });
});
