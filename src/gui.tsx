import { createEffect, createMemo, createSignal, For, onCleanup, Show } from "solid-js";
import { Command, Plugin, Style, TitlebarItem, type DialogHandle } from "@opencode/plugin/gui";
import {
  SessionSearchRpc,
  type SearchSessionsOutput,
  type SessionPromptEntry,
  type SessionSearchItem,
} from "./rpc.js";

const STYLES = `
.oss-root {
  display: flex;
  flex-direction: column;
  gap: 10px;
  height: min(72vh, 680px);
  min-height: 380px;
}
.oss-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.oss-search-wrap {
  flex: 1 1 280px;
  min-width: 220px;
}
.oss-controls {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.oss-meta-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  opacity: 0.72;
}
.oss-body {
  display: flex;
  gap: 10px;
  flex: 1 1 auto;
  min-height: 0;
}
.oss-list {
  flex: 1 1 0;
  min-width: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-right: 4px;
}
.oss-preview {
  width: 340px;
  flex-shrink: 0;
  border-left: 1px solid color-mix(in oklch, currentColor 14%, transparent);
  padding-left: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 0;
}
.oss-preview-list {
  flex: 1 1 auto;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-right: 4px;
}
.oss-prompt-card {
  border: 1px solid color-mix(in oklch, currentColor 12%, transparent);
  border-radius: 6px;
  padding: 8px 10px;
  font-size: 12px;
  line-height: 1.45;
  white-space: pre-wrap;
  word-break: break-word;
  background: color-mix(in oklch, currentColor 3%, transparent);
}
.oss-prompt-time {
  font-size: 11px;
  opacity: 0.6;
  margin-bottom: 4px;
}
.oss-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 9px 11px;
  border-radius: 8px;
  border: 1px solid transparent;
  cursor: pointer;
  text-align: left;
  background: transparent;
  color: inherit;
  width: 100%;
}
.oss-row:hover {
  background: color-mix(in oklch, currentColor 6%, transparent);
}
.oss-row[data-active="true"] {
  background: color-mix(in oklch, currentColor 10%, transparent);
  border-color: color-mix(in oklch, currentColor 20%, transparent);
}
.oss-row-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.oss-row-title-wrap {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  flex: 1 1 auto;
}
.oss-active-icon {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}
.oss-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  flex-shrink: 0;
}
.oss-dot-running {
  background: #22c55e;
  box-shadow: 0 0 0 2px color-mix(in oklch, #22c55e 28%, transparent);
}
.oss-dot-attention {
  background: #f59e0b;
  box-shadow: 0 0 0 2px color-mix(in oklch, #f59e0b 28%, transparent);
}
.oss-dot-open {
  background: #3b82f6;
}
.oss-badge-running {
  color: #16a34a;
  border-color: color-mix(in oklch, #22c55e 40%, transparent);
  background: color-mix(in oklch, #22c55e 12%, transparent);
}
.oss-badge-attention {
  color: #d97706;
  border-color: color-mix(in oklch, #f59e0b 40%, transparent);
  background: color-mix(in oklch, #f59e0b 12%, transparent);
}
.oss-badge-open {
  color: #2563eb;
  border-color: color-mix(in oklch, #3b82f6 38%, transparent);
  background: color-mix(in oklch, #3b82f6 10%, transparent);
}
.oss-row-title {
  font-size: 13.5px;
  font-weight: 550;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1 1 auto;
}
.oss-row-date {
  font-size: 11.5px;
  opacity: 0.65;
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;
}
.oss-row-sub {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  font-size: 11.5px;
  opacity: 0.7;
}
.oss-dir {
  font-family: monospace;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 420px;
}
.oss-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 10.5px;
  border: 1px solid color-mix(in oklch, currentColor 18%, transparent);
  background: color-mix(in oklch, currentColor 6%, transparent);
}
.oss-snippet {
  font-size: 12px;
  line-height: 1.4;
  opacity: 0.85;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: break-word;
}
.oss-empty {
  padding: 36px 16px;
  text-align: center;
  opacity: 0.68;
  font-size: 13px;
}
.oss-footer-row {
  display: flex;
  justify-content: center;
  padding: 8px 0 4px;
}
`;

function formatDate(ms: number): string {
  if (!ms) return "";
  const d = new Date(ms);
  const now = new Date();
  const sameDay =
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate();
  if (sameDay) {
    return d.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
  }
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

function shortDir(dir: string): string {
  return dir.replace(/^\/home\/[^/]+/, "~");
}

export default Plugin.define({
  setup(ctx) {
    ctx.add(Style, STYLES);

    let activeDialog: DialogHandle | undefined;

    const openSessionInDesktop = (sessionId: string) => {
      const serverId =
        ctx.servers
          .list()
          .find((id) => ctx.servers.get(id)?.builtin) ?? "sidecar";
      ctx.tabs.open({ server: serverId, id: sessionId }, { focus: true });
    };

    const openSearchDialog = () => {
      if (activeDialog) {
        activeDialog.close();
        activeDialog = undefined;
      }

      const currentDir = ctx.sessions.current()?.directory;
      const ui = ctx.ui;
      const getBuiltinServerId = () =>
        ctx.servers
          .list()
          .find((id) => ctx.servers.get(id)?.builtin) ?? "sidecar";

      const handle = ctx.dialogs.open((dialog) => {
        const [query, setQuery] = createSignal("");
        const [scopeCurrentDir, setScopeCurrentDir] = createSignal(false);
        const [includeArchived, setIncludeArchived] = createSignal(false);
        const [limit, setLimit] = createSignal(80);
        const [result, setResult] = createSignal<SearchSessionsOutput | null>(null);
        const [loading, setLoading] = createSignal(true);
        const [refreshing, setRefreshing] = createSignal(false);
        const [error, setError] = createSignal<string | null>(null);
        const [selectedIdx, setSelectedIdx] = createSignal(0);
        const [showPrompts, setShowPrompts] = createSignal(false);
        const [promptsLoading, setPromptsLoading] = createSignal(false);
        const [prompts, setPrompts] = createSignal<readonly SessionPromptEntry[]>([]);

        const liveState = createMemo(() => {
          const server = ctx.servers.get(getBuiltinServerId());
          const data = server?.data;
          const runningRoots = new Set<string>();
          const attentionRoots = new Set<string>();
          if (data) {
            for (const sid of data.session.active()) {
              runningRoots.add(data.session.root(sid));
            }
            for (const sid of data.session.permission.sessions()) {
              attentionRoots.add(data.session.root(sid));
            }
            for (const sid of data.session.form.sessions()) {
              attentionRoots.add(data.session.root(sid));
            }
          }
          const openTabs = new Set<string>();
          let focusedSessionId: string | undefined;
          for (const tab of ctx.tabs.list()) {
            const sid = tab.session?.id;
            if (!sid) continue;
            const root = data ? data.session.root(sid) : sid;
            openTabs.add(root);
            if (tab.active) focusedSessionId = root;
          }
          return { runningRoots, attentionRoots, openTabs, focusedSessionId };
        });

        const getSessionStatus = (sessionId: string) => {
          const live = liveState();
          if (live.attentionRoots.has(sessionId)) return "attention" as const;
          if (live.runningRoots.has(sessionId)) return "running" as const;
          if (live.focusedSessionId === sessionId) return "focused" as const;
          if (live.openTabs.has(sessionId)) return "open" as const;
          return "idle" as const;
        };

        let listEl: HTMLDivElement | undefined;
        let searchSeq = 0;
        let promptSeq = 0;

        const items = createMemo(() => result()?.items ?? []);
        const selectedItem = createMemo<SessionSearchItem | undefined>(() => items()[selectedIdx()]);

        const runSearch = async (q: string, curDirOnly: boolean, archived: boolean, lim: number) => {
          const seq = ++searchSeq;
          setLoading(true);
          setError(null);
          try {
            const res = (await ctx.client.rpc(SessionSearchRpc).search({
              query: q,
              directory: curDirOnly && currentDir ? currentDir : undefined,
              includeArchived: archived,
              limit: lim,
              offset: 0,
            })) as SearchSessionsOutput;
            if (seq !== searchSeq) return;
            setResult(res);
            setSelectedIdx((idx) => Math.min(idx, Math.max(0, res.items.length - 1)));
          } catch (err) {
            if (seq !== searchSeq) return;
            setError(err instanceof Error ? err.message : String(err));
          } finally {
            if (seq === searchSeq) setLoading(false);
          }
        };

        let debounceTimer: ReturnType<typeof setTimeout> | undefined;
        createEffect(() => {
          const q = query();
          const curDir = scopeCurrentDir();
          const arch = includeArchived();
          const lim = limit();
          clearTimeout(debounceTimer);
          debounceTimer = setTimeout(
            () => {
              void runSearch(q, curDir, arch, lim);
            },
            q ? 110 : 0,
          );
        });

        onCleanup(() => clearTimeout(debounceTimer));

        createEffect(() => {
          const preview = showPrompts();
          const item = selectedItem();
          if (!preview || !item) {
            setPrompts([]);
            return;
          }
          const seq = ++promptSeq;
          setPromptsLoading(true);
          void ctx.client
            .rpc(SessionSearchRpc)
            .prompts({ sessionId: item.sessionId })
            .then((res) => {
              if (seq !== promptSeq) return;
              const typed = res as { prompts: readonly SessionPromptEntry[] };
              setPrompts(typed.prompts);
            })
            .catch(() => {
              if (seq === promptSeq) setPrompts([]);
            })
            .finally(() => {
              if (seq === promptSeq) setPromptsLoading(false);
            });
        });

        const openSelected = (item?: SessionSearchItem) => {
          const target = item ?? selectedItem();
          if (!target) return;
          openSessionInDesktop(target.sessionId);
          dialog.close();
        };

        const handleRefresh = async () => {
          setRefreshing(true);
          try {
            await ctx.client.rpc(SessionSearchRpc).refresh({});
            await runSearch(query(), scopeCurrentDir(), includeArchived(), limit());
          } finally {
            setRefreshing(false);
          }
        };

        const handleKeyDown = (e: KeyboardEvent) => {
          const list = items();
          if (e.key === "ArrowDown") {
            e.preventDefault();
            if (list.length === 0) return;
            const next = (selectedIdx() + 1) % list.length;
            setSelectedIdx(next);
            listEl?.querySelector(`[data-idx="${next}"]`)?.scrollIntoView({ block: "nearest" });
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            if (list.length === 0) return;
            const prev = (selectedIdx() - 1 + list.length) % list.length;
            setSelectedIdx(prev);
            listEl?.querySelector(`[data-idx="${prev}"]`)?.scrollIntoView({ block: "nearest" });
          } else if (e.key === "Enter" && !e.isComposing) {
            e.preventDefault();
            openSelected();
          }
        };

        return (
          <ui.Dialog
            title="All sessions & user prompts"
            description="Search titles, directories, session IDs, and every prompt you sent. Click or press Enter to open."
            size="x-large"
            footer={
              <div style={{ display: "flex", gap: "8px", width: "100%", "justify-content": "space-between", "align-items": "center" }}>
                <span style={{ "font-size": "12px", opacity: "0.68" }}>
                  ↑/↓ navigate · Enter open · Esc close
                </span>
                <div style={{ display: "flex", gap: "8px" }}>
                  <ui.Button
                    variant="ghost"
                    onClick={() => setShowPrompts((v) => !v)}
                  >
                    {showPrompts() ? "Hide prompts pane" : "Inspect prompts"}
                  </ui.Button>
                  <ui.Button variant="neutral" onClick={dialog.close}>
                    Close
                  </ui.Button>
                  <ui.Button
                    variant="contrast"
                    disabled={!selectedItem()}
                    onClick={() => openSelected()}
                  >
                    Open session
                  </ui.Button>
                </div>
              </div>
            }
          >
            <div class="oss-root" onKeyDown={handleKeyDown}>
              <div class="oss-toolbar">
                <div class="oss-search-wrap">
                  <ui.TextInput
                    label="Search sessions and prompts"
                    placeholder="Search titles, your prompts, folder path, or ses_... ID (leave empty to browse)"
                    type="search"
                    value={query()}
                    onInput={(v) => {
                      setSelectedIdx(0);
                      setLimit(80);
                      setQuery(v);
                    }}
                    autofocus
                  />
                </div>
                <div class="oss-controls">
                  <Show when={currentDir}>
                    <ui.Button
                      size="small"
                      variant={scopeCurrentDir() ? "contrast" : "neutral"}
                      onClick={() => {
                        setSelectedIdx(0);
                        setScopeCurrentDir((v) => !v);
                      }}
                    >
                      {scopeCurrentDir() ? "Current folder" : "All projects"}
                    </ui.Button>
                  </Show>
                  <ui.Button
                    size="small"
                    variant={includeArchived() ? "contrast" : "neutral"}
                    onClick={() => {
                      setSelectedIdx(0);
                      setIncludeArchived((v) => !v);
                    }}
                  >
                    {includeArchived() ? "Archived: shown" : "Archived: hidden"}
                  </ui.Button>
                  <ui.Button
                    size="small"
                    variant="ghost"
                    icon="refresh"
                    busy={refreshing()}
                    onClick={() => void handleRefresh()}
                  >
                    Refresh
                  </ui.Button>
                </div>
              </div>

              <div class="oss-meta-bar">
                <span>
                  <Show when={result()} fallback="Indexing sessions…">
                    {(r) =>
                      `Showing ${r().items.length} of ${r().total} matches (${r().indexedSessions} sessions · ${r().indexedPrompts} user prompts indexed)`
                    }
                  </Show>
                </span>
                <Show when={loading()}>
                  <ui.Loader size="small" />
                </Show>
              </div>

              <Show when={error()}>
                {(msg) => (
                  <div class="oss-empty">
                    Failed to search sessions: {msg()}
                  </div>
                )}
              </Show>

              <div class="oss-body">
                <div class="oss-list" ref={listEl}>
                  <Show
                    when={!loading() || items().length > 0}
                    fallback={
                      <div class="oss-empty">
                        <ui.Loader size="normal" />
                      </div>
                    }
                  >
                    <Show
                      when={items().length > 0}
                      fallback={
                        <div class="oss-empty">
                          No sessions matched "{query()}".
                        </div>
                      }
                    >
                      <For each={items()}>
                        {(item, idx) => {
                          const status = () => getSessionStatus(item.sessionId);
                          return (
                            <button
                              type="button"
                              class="oss-row"
                              data-idx={idx()}
                              data-active={selectedIdx() === idx() ? "true" : "false"}
                              onMouseEnter={() => setSelectedIdx(idx())}
                              onClick={() => openSelected(item)}
                            >
                              <div class="oss-row-top">
                                <div class="oss-row-title-wrap">
                                  <Show when={status() === "running"}>
                                    <span class="oss-active-icon" title="Running right now">
                                      <span class="oss-dot oss-dot-running" />
                                      <ui.Icon name="bolt" size="small" />
                                    </span>
                                  </Show>
                                  <Show when={status() === "attention"}>
                                    <span class="oss-active-icon" title="Needs approval or input">
                                      <span class="oss-dot oss-dot-attention" />
                                      <ui.Icon name="circle-exclamation" size="small" />
                                    </span>
                                  </Show>
                                  <Show when={status() === "focused"}>
                                    <span class="oss-active-icon" title="Current active tab">
                                      <span class="oss-dot oss-dot-open" />
                                      <ui.Icon name="status-active" size="small" />
                                    </span>
                                  </Show>
                                  <Show when={status() === "open"}>
                                    <span class="oss-active-icon" title="Open in a tab">
                                      <span class="oss-dot oss-dot-open" />
                                      <ui.Icon name="eye" size="small" />
                                    </span>
                                  </Show>
                                  <span class="oss-row-title">{item.title}</span>
                                </div>
                                <span class="oss-row-date">{formatDate(item.timeUpdated)}</span>
                              </div>
                              <div class="oss-row-sub">
                                <span class="oss-dir">{shortDir(item.directory)}</span>
                                <Show when={status() === "running"}>
                                  <span class="oss-badge oss-badge-running">running</span>
                                </Show>
                                <Show when={status() === "attention"}>
                                  <span class="oss-badge oss-badge-attention">needs input</span>
                                </Show>
                                <Show when={status() === "focused"}>
                                  <span class="oss-badge oss-badge-open">current tab</span>
                                </Show>
                                <Show when={status() === "open"}>
                                  <span class="oss-badge oss-badge-open">open tab</span>
                                </Show>
                                <span class="oss-badge">{item.promptCount} prompts</span>
                                <Show when={item.matchSource !== "browse"}>
                                  <span class="oss-badge">matched: {item.matchSource}</span>
                                </Show>
                                <Show when={item.archived}>
                                  <span class="oss-badge">archived</span>
                                </Show>
                                <Show when={item.outcome === "failed"}>
                                  <span class="oss-badge">failed</span>
                                </Show>
                                <span style={{ opacity: "0.55", "font-family": "monospace" }}>
                                  {item.sessionId.slice(0, 14)}
                                </span>
                              </div>
                              <Show when={item.snippet}>
                                <div class="oss-snippet">{item.snippet}</div>
                              </Show>
                            </button>
                          );
                        }}
                      </For>
                      <Show when={(result()?.total ?? 0) > items().length}>
                        <div class="oss-footer-row">
                          <ui.Button
                            size="small"
                            variant="neutral"
                            onClick={() => setLimit((n) => n + 100)}
                          >
                            Load 100 more ({(result()?.total ?? 0) - items().length} remaining)
                          </ui.Button>
                        </div>
                      </Show>
                    </Show>
                  </Show>
                </div>

                <Show when={showPrompts()}>
                  <div class="oss-preview">
                    <div style={{ "font-size": "12px", "font-weight": "600" }}>
                      {selectedItem()?.title ?? "Prompts"}
                    </div>
                    <Show
                      when={!promptsLoading()}
                      fallback={
                        <div class="oss-empty">
                          <ui.Loader size="small" />
                        </div>
                      }
                    >
                      <div class="oss-preview-list">
                        <Show
                          when={prompts().length > 0}
                          fallback={<div class="oss-empty">No user prompts recorded.</div>}
                        >
                          <For each={prompts()}>
                            {(p) => (
                              <div class="oss-prompt-card">
                                <div class="oss-prompt-time">{formatDate(p.timeCreated)}</div>
                                <div>{p.text}</div>
                              </div>
                            )}
                          </For>
                        </Show>
                      </div>
                    </Show>
                  </div>
                </Show>
              </div>
            </div>
          </ui.Dialog>
        );
      });

      activeDialog = handle;
    };

    ctx.add(
      Command,
      (): Command => ({
        id: "search",
        title: "Search all sessions & prompts",
        description: "Full-text search across all past sessions and user prompts",
        keywords: "history past sessions prompts search fts",
        section: "navigation",
        bind: "mod+shift+k",
        slash: { name: "history" },
        featured: true,
        run: () => openSearchDialog(),
      }),
    );

    ctx.add(
      TitlebarItem,
      (): TitlebarItem => ({
        id: "search",
        icon: "magnifying-glass",
        label: "All sessions",
        title: "Search all past sessions & user prompts",
        run: () => openSearchDialog(),
      }),
    );
  },
});
