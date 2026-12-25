import { Schema } from "effect";
import { app, BrowserWindow, Menu, type Input } from "electron";
import { spawn } from "node:child_process";
import { homedir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createEffect, createMemo, createSignal, For, onCleanup, Show } from "solid-js";
import { Portal } from "solid-js/web";
import { Command, Ipc, Plugin, Slot, Store, Style, TitlebarItem, type DialogHandle } from "@opencode/plugin/gui";
import { Changes } from "@opencode/plugin/gui/review";
import { selectionToMarkdown } from "./markdown-selection.js";
import {
  SessionSearchRpc,
  type FindUnfinishedOutput,
  type SearchSessionsOutput,
  type SessionPromptEntry,
  type SessionPromptsOutput,
  type SessionSearchItem,
} from "./rpc.js";

const STYLES = `
[data-titlebar-tab-slot][data-oss-tab-selected="true"] {
  outline: 2px solid #3b82f6 !important;
  outline-offset: -2px !important;
  border-radius: 6px !important;
  background: color-mix(in oklch, #3b82f6 14%, transparent) !important;
}
.oss-portal-left {
  order: -1;
  display: flex;
  flex-shrink: 0;
  min-height: 0;
  height: 100%;
}
.oss-explorer-aside {
  flex-shrink: 0;
  display: flex;
  flex-direction: row;
  min-height: 0;
  height: 100%;
  border-right: 1px solid color-mix(in oklch, currentColor 14%, transparent);
  background: var(--v2-background-bg-base, transparent);
  position: relative;
  z-index: 5;
}
.oss-explorer-inner {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 8px 8px 6px 10px;
  gap: 6px;
}
.oss-explorer-hdr {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding-bottom: 4px;
  border-bottom: 1px solid color-mix(in oklch, currentColor 12%, transparent);
  flex-shrink: 0;
}
.oss-explorer-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.oss-explorer-resizer {
  width: 5px;
  cursor: col-resize;
  flex-shrink: 0;
  background: transparent;
  transition: background 120ms ease;
}
.oss-explorer-resizer:hover {
  background: color-mix(in oklch, #3b82f6 45%, transparent);
}
.oss-explorer-rail {
  width: 24px;
  height: 100%;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 8px;
  border-right: 1px solid color-mix(in oklch, currentColor 12%, transparent);
  background: transparent;
  color: inherit;
  cursor: pointer;
  opacity: 0.72;
}
.oss-explorer-rail:hover {
  opacity: 1;
  background: color-mix(in oklch, currentColor 6%, transparent);
}
.oss-ctx-menu {
  position: fixed;
  z-index: 99999;
  min-width: 230px;
  max-width: 300px;
  max-height: min(70vh, 460px);
  overflow-y: auto;
  padding: 5px;
  border-radius: 9px;
  border: 1px solid color-mix(in oklch, currentColor 18%, transparent);
  background: var(--v2-surface-surface-raised, var(--surface-raised-base, #1f2328));
  color: var(--v2-text-text-base, inherit);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 12.5px;
}
.oss-ctx-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 9px;
  border-radius: 6px;
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  text-align: left;
  width: 100%;
  font-size: 12.5px;
}
.oss-ctx-item:hover {
  background: color-mix(in oklch, currentColor 10%, transparent);
}
.oss-ctx-sep {
  height: 1px;
  margin: 3px 4px;
  background: color-mix(in oklch, currentColor 14%, transparent);
}
.oss-ctx-label {
  padding: 4px 9px 2px;
  font-size: 11px;
  opacity: 0.6;
  font-weight: 600;
}
[data-slot="dialog-body"] > [data-scrollable]:has(> .oss-root) {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.oss-root {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1 1 auto;
  height: 100%;
  min-height: 0;
  overflow: hidden;
  outline: none;
}
.oss-pane-root {
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1 1 auto;
  min-height: 0;
  outline: none;
}
.oss-pane-root .oss-kbd {
  display: none;
}
.oss-nav-tabs {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  border-bottom: 1px solid color-mix(in oklch, currentColor 12%, transparent);
  padding-bottom: 6px;
  flex-wrap: wrap;
  flex-shrink: 0;
}
.oss-nav-pills {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
}
.oss-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}
.oss-search-wrap {
  flex: 1 1 200px;
  min-width: 150px;
}
.oss-controls {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
}
.oss-meta-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 11.5px;
  opacity: 0.74;
  flex-wrap: wrap;
  flex-shrink: 0;
}
.oss-bulk-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 8px;
  border-radius: 8px;
  border: 1px solid color-mix(in oklch, #3b82f6 35%, transparent);
  background: color-mix(in oklch, #3b82f6 10%, transparent);
  font-size: 12px;
  flex-wrap: wrap;
  flex-shrink: 0;
}
.oss-llm-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 6px 8px;
  border-radius: 8px;
  border: 1px solid color-mix(in oklch, #f59e0b 38%, transparent);
  background: color-mix(in oklch, #f59e0b 10%, transparent);
  font-size: 12px;
  flex-wrap: wrap;
  flex-shrink: 0;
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
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding-right: 4px;
  outline: none;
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
  min-height: 0;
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
.oss-row-wrap {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 1px 4px;
  border-radius: 6px;
  border: 1px solid transparent;
}
.oss-row-wrap:hover {
  background: color-mix(in oklch, currentColor 6%, transparent);
}
.oss-row-wrap[data-active="true"] {
  background: color-mix(in oklch, currentColor 10%, transparent);
  border-color: color-mix(in oklch, currentColor 20%, transparent);
}
.oss-row-wrap[data-checked="true"] {
  border-color: color-mix(in oklch, #3b82f6 42%, transparent);
  background: color-mix(in oklch, #3b82f6 8%, transparent);
}
.oss-check-wrap {
  padding-top: 0;
  padding-left: 1px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
}
.oss-check {
  width: 12px;
  height: 12px;
  cursor: pointer;
  accent-color: #3b82f6;
}
.oss-row {
  display: flex;
  flex-direction: column;
  gap: 0;
  padding: 1px 3px;
  border: none;
  cursor: pointer;
  text-align: left;
  background: transparent;
  color: inherit;
  flex: 1 1 auto;
  min-width: 0;
}
.oss-row-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  padding-top: 0;
  flex-shrink: 0;
}
.oss-status-btn {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 0 5px;
  border-radius: 999px;
  font-size: 10px;
  cursor: pointer;
  border: 1px solid color-mix(in oklch, currentColor 20%, transparent);
  background: color-mix(in oklch, currentColor 5%, transparent);
  color: inherit;
}
.oss-status-btn:hover {
  background: color-mix(in oklch, currentColor 12%, transparent);
}
.oss-status-done {
  color: #16a34a;
  border-color: color-mix(in oklch, #22c55e 40%, transparent);
  background: color-mix(in oklch, #22c55e 12%, transparent);
}
.oss-row-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.oss-row-title-wrap {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex: 1 1 auto;
}
.oss-active-icon {
  display: inline-flex;
  align-items: center;
  gap: 3px;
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
.oss-badge-model {
  font-family: monospace;
  font-size: 10px;
  opacity: 0.9;
}
.oss-badge-llm {
  color: #d97706;
  border-color: color-mix(in oklch, #f59e0b 42%, transparent);
  background: color-mix(in oklch, #f59e0b 12%, transparent);
}
.oss-row-title {
  font-size: 12.5px;
  line-height: 1.3;
  font-weight: 550;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1 1 auto;
}
.oss-row-date {
  font-size: 11px;
  opacity: 0.65;
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;
}
.oss-row-sub {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: nowrap;
  overflow: hidden;
  font-size: 10.5px;
  line-height: 1.3;
  opacity: 0.82;
  min-width: 0;
}
.oss-row-sub > * {
  flex-shrink: 0;
}
.oss-row-sub > .oss-dir {
  flex-shrink: 1;
  min-width: 0;
}
.oss-gchip {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  max-width: 110px;
  padding: 0 5px;
  border-radius: 999px;
  font-size: 10px;
  line-height: 1.35;
  border: 1px solid color-mix(in oklch, var(--oss-gcolor, currentColor) 50%, transparent);
  background: color-mix(in oklch, var(--oss-gcolor, currentColor) 14%, transparent);
  white-space: nowrap;
}
.oss-gchip > span:last-child {
  overflow: hidden;
  text-overflow: ellipsis;
}
.oss-dir {
  font-family: monospace;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 150px;
}
.oss-badge {
  display: inline-flex;
  align-items: center;
  padding: 0 4px;
  border-radius: 999px;
  font-size: 9.5px;
  border: 1px solid color-mix(in oklch, currentColor 18%, transparent);
  background: color-mix(in oklch, currentColor 6%, transparent);
}
.oss-snippet {
  font-size: 11px;
  line-height: 1.3;
  opacity: 0.85;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: break-word;
}
.oss-empty {
  padding: 28px 14px;
  text-align: center;
  opacity: 0.68;
  font-size: 12.5px;
}
.oss-footer-row {
  display: flex;
  justify-content: center;
  padding: 8px 0 4px;
}
.oss-tree-group {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.oss-tree-children {
  display: flex;
  flex-direction: column;
  gap: 0;
  padding-left: 9px;
  margin-left: 5px;
  border-left: 1px solid color-mix(in oklch, currentColor 14%, transparent);
}
.oss-tree-hdr-row {
  display: flex;
  align-items: center;
  gap: 4px;
}
.oss-tree-hdr {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 2px 6px;
  border-radius: 6px;
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  text-align: left;
  flex: 1 1 auto;
  font-size: 12px;
  font-weight: 600;
}
.oss-tree-hdr:hover {
  background: color-mix(in oklch, currentColor 6%, transparent);
}
.oss-tree-hdr[data-active="true"] {
  background: color-mix(in oklch, currentColor 11%, transparent);
  outline: 1px solid color-mix(in oklch, currentColor 24%, transparent);
}
.oss-tree-hdr-label {
  font-family: monospace;
  font-size: 12px;
}
.oss-tree-hdr-sub {
  font-size: 11px;
  font-weight: 400;
  opacity: 0.65;
}
.oss-tree-count {
  margin-left: auto;
  font-size: 10.5px;
  font-weight: 500;
  opacity: 0.65;
  font-variant-numeric: tabular-nums;
}
.oss-group-card {
  border: 1px solid color-mix(in oklch, currentColor 14%, transparent);
  border-radius: 10px;
  padding: 9px 10px;
  display: flex;
  flex-direction: column;
  gap: 7px;
  background: color-mix(in oklch, currentColor 2.5%, transparent);
}
.oss-group-card[data-active="true"] {
  border-color: color-mix(in oklch, #3b82f6 45%, transparent);
  background: color-mix(in oklch, #3b82f6 7%, transparent);
}
.oss-group-hdr {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  flex-wrap: wrap;
}
.oss-group-title-row {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}
.oss-group-pill {
  width: 11px;
  height: 11px;
  border-radius: 999px;
  flex-shrink: 0;
  border: none;
  cursor: pointer;
  padding: 0;
}
.oss-group-items {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding-left: 12px;
  border-left: 2px solid color-mix(in oklch, currentColor 14%, transparent);
}
.oss-group-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 3px 5px;
  border-radius: 6px;
}
.oss-group-item:hover {
  background: color-mix(in oklch, currentColor 5%, transparent);
}
.oss-group-item-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1 1 auto;
  min-width: 0;
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  text-align: left;
  padding: 0;
}
.oss-inline-box {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 8px;
  border-radius: 8px;
  border: 1px solid color-mix(in oklch, #22c55e 40%, transparent);
  background: color-mix(in oklch, #22c55e 8%, transparent);
  flex-wrap: wrap;
  flex-shrink: 0;
}
.oss-inline-input-wrap {
  flex: 1 1 160px;
  min-width: 140px;
}
.oss-kbd {
  display: inline-flex;
  align-items: center;
  margin-left: 5px;
  padding: 0 4px;
  border-radius: 4px;
  font-family: monospace;
  font-size: 10px;
  line-height: 1.4;
  opacity: 0.7;
  border: 1px solid color-mix(in oklch, currentColor 22%, transparent);
  background: color-mix(in oklch, currentColor 6%, transparent);
}
`;

const GROUP_COLORS = [
  { id: "blue", label: "Steel", hex: "#3b82f6" },
  { id: "green", label: "Sage", hex: "#22c55e" },
  { id: "orange", label: "Copper", hex: "#f97316" },
  { id: "purple", label: "Iris", hex: "#8b5cf6" },
  { id: "pink", label: "Rose", hex: "#ec4899" },
  { id: "amber", label: "Amber", hex: "#eab308" },
] as const;

function colorHex(id: string): string {
  return GROUP_COLORS.find((c) => c.id === id)?.hex ?? GROUP_COLORS[0].hex;
}

function nextColor(id: string): string {
  const idx = GROUP_COLORS.findIndex((c) => c.id === id);
  return GROUP_COLORS[(idx + 1) % GROUP_COLORS.length].id;
}

const VlcOpener = Ipc.define({
  id: "opencode-san.vlc",
  methods: {
    open: {
      input: Schema.Struct({
        target: Schema.String,
        cwd: Schema.optional(Schema.String),
      }),
    },
  },
});

const ZoomController = Ipc.define({
  id: "opencode-san.zoom",
  methods: {
    step: {
      input: Schema.Struct({
        zoomIn: Schema.Boolean,
      }),
      output: Schema.Number,
    },
  },
});

const ZOOM_STEPS = [0.5, 0.67, 0.75, 0.8, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 3] as const;

function stepZoomFactor(current: number, zoomIn: boolean): number {
  const eps = 0.015;
  if (zoomIn) {
    return ZOOM_STEPS.find((z) => z > current + eps) ?? ZOOM_STEPS[ZOOM_STEPS.length - 1];
  }
  for (let i = ZOOM_STEPS.length - 1; i >= 0; i--) {
    if (ZOOM_STEPS[i] < current - eps) return ZOOM_STEPS[i];
  }
  return ZOOM_STEPS[0];
}

const VIDEO_EXT_RE =
  /\.(?:mp4|mkv|webm|mov|avi|m4v|flv|wmv|mpg|mpeg|m2v|3gp|3g2|ts|m2ts|mts|ogv|vob|rm|rmvb|divx|asf|m3u|m3u8|pls|mpd)(?:[?#].*)?$/i;

function isVideoLink(raw: string): boolean {
  const s = raw.trim();
  if (!s || /\s/.test(s)) return false;
  if (VIDEO_EXT_RE.test(s)) return true;
  if (/^https?:\/\//i.test(s)) {
    try {
      const u = new URL(s);
      const host = u.hostname.toLowerCase();
      if (
        ((host === "youtube.com" ||
          host === "www.youtube.com" ||
          host === "m.youtube.com" ||
          host === "music.youtube.com") &&
          (u.pathname === "/watch" ||
            u.pathname.startsWith("/shorts/") ||
            u.pathname.startsWith("/live/") ||
            u.pathname.startsWith("/embed/"))) ||
        (host === "youtu.be" && u.pathname.length > 1) ||
        ((host === "vimeo.com" || host === "www.vimeo.com") && /^\/\d+/.test(u.pathname)) ||
        (host === "www.twitch.tv" && u.pathname.startsWith("/videos/")) ||
        host === "clips.twitch.tv" ||
        ((host === "dailymotion.com" || host === "www.dailymotion.com") &&
          u.pathname.startsWith("/video/")) ||
        (host === "streamable.com" && u.pathname.length > 1)
      ) {
        return true;
      }
      if (/mime=video/i.test(u.search)) return true;
    } catch {
      return false;
    }
  }
  return false;
}

function looksLikePathOrUrl(raw: string): boolean {
  return /^(?:file:\/\/|https?:\/\/|~\/|\/|\.\.?\/|[^/\s]+\/)/i.test(raw.trim());
}

function extractVideoTarget(target: Element | null, selectedText: string): string | undefined {
  if (!target) return undefined;
  const videoEl = target.closest("video");
  if (videoEl) {
    const src =
      videoEl.currentSrc ||
      videoEl.getAttribute("src") ||
      videoEl.querySelector("source")?.getAttribute("src") ||
      "";
    if (src.trim()) return src.trim();
  }
  const anchor = target.closest("a");
  if (anchor) {
    const raw =
      anchor.dataset.localLink ||
      anchor.getAttribute("href") ||
      anchor.href ||
      "";
    const trimmed = raw.trim();
    if (trimmed && (isVideoLink(trimmed) || isVideoLink(anchor.textContent?.trim() ?? ""))) {
      return trimmed;
    }
  }
  const localEl = target.closest("[data-local-link]");
  if (localEl) {
    const raw = localEl.getAttribute("data-local-link")?.trim() ?? "";
    if (raw && isVideoLink(raw)) return raw;
  }
  const codeEl = target.closest("code");
  if (codeEl) {
    const txt = codeEl.textContent?.trim() ?? "";
    if (txt && !txt.includes("\n") && looksLikePathOrUrl(txt) && isVideoLink(txt)) {
      return txt;
    }
  }
  const sel = selectedText.trim();
  if (sel && !sel.includes("\n") && looksLikePathOrUrl(sel) && isVideoLink(sel)) {
    return sel;
  }
  return undefined;
}

const OpenTabSchema = Schema.Struct({
  server: Schema.String,
  id: Schema.String,
});

const BookmarkedSessionSchema = Schema.Struct({
  server: Schema.String,
  id: Schema.String,
  title: Schema.String,
  directory: Schema.String,
});

const BookmarkGroupSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  color: Schema.String,
  updatedAt: Schema.Number,
  sessions: Schema.Array(BookmarkedSessionSchema),
});

interface MutableBookmarkGroup {
  id: string;
  name: string;
  color: string;
  updatedAt: number;
  sessions: Array<{
    server: string;
    id: string;
    title: string;
    directory: string;
  }>;
}

type BookmarkedSession = typeof BookmarkedSessionSchema.Type;

const definition = Plugin.define({
  stores: {
    sessionTabs: Store.global(
      Schema.Struct({
        open: Schema.Array(OpenTabSchema),
        activeId: Schema.String,
      }),
      { open: [], activeId: "" },
    ),
    bookmarks: Store.global(
      Schema.Struct({
        groups: Schema.Array(BookmarkGroupSchema),
      }),
      { groups: [] },
    ),
    doneSessions: Store.global(
      Schema.Struct({
        ids: Schema.Array(Schema.String),
      }),
      { ids: [] },
    ),
    explorer: Store.global(
      Schema.Struct({
        open: Schema.Boolean,
        width: Schema.Number,
      }),
      { open: true, width: 360 },
    ),
  },
});

interface TreeDay {
  readonly key: string;
  readonly dd: string;
  readonly weekday: string;
  readonly items: readonly SessionSearchItem[];
}

interface TreeMonth {
  readonly key: string;
  readonly mm: string;
  readonly monthName: string;
  readonly days: readonly TreeDay[];
  readonly count: number;
}

interface TreeYear {
  readonly key: string;
  readonly yy: string;
  readonly fullYear: string;
  readonly months: readonly TreeMonth[];
  readonly count: number;
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function buildDateTree(items: readonly SessionSearchItem[]): TreeYear[] {
  const years = new Map<
    string,
    {
      yy: string;
      fullYear: string;
      months: Map<
        string,
        {
          mm: string;
          monthName: string;
          days: Map<string, { dd: string; weekday: string; items: SessionSearchItem[] }>;
          count: number;
        }
      >;
      count: number;
    }
  >();

  for (const item of items) {
    const d = new Date(item.timeUpdated || item.timeCreated);
    const fullYear = String(d.getFullYear());
    const yy = fullYear.slice(-2);
    const mm = pad2(d.getMonth() + 1);
    const dd = pad2(d.getDate());
    const yKey = yy;
    const mKey = `${yy}/${mm}`;
    const dKey = `${yy}/${mm}/${dd}`;

    let yNode = years.get(yKey);
    if (!yNode) {
      yNode = { yy, fullYear, months: new Map(), count: 0 };
      years.set(yKey, yNode);
    }
    yNode.count++;

    let mNode = yNode.months.get(mKey);
    if (!mNode) {
      const monthName = d.toLocaleDateString(undefined, { month: "short" });
      mNode = { mm, monthName, days: new Map(), count: 0 };
      yNode.months.set(mKey, mNode);
    }
    mNode.count++;

    let dNode = mNode.days.get(dKey);
    if (!dNode) {
      const weekday = d.toLocaleDateString(undefined, { weekday: "short" });
      dNode = { dd, weekday, items: [] };
      mNode.days.set(dKey, dNode);
    }
    dNode.items.push(item);
  }

  const out: TreeYear[] = [];
  for (const [yKey, yNode] of years) {
    const months: TreeMonth[] = [];
    for (const [mKey, mNode] of yNode.months) {
      const days: TreeDay[] = [];
      for (const [dKey, dNode] of mNode.days) {
        days.push({
          key: dKey,
          dd: dNode.dd,
          weekday: dNode.weekday,
          items: dNode.items,
        });
      }
      months.push({
        key: mKey,
        mm: mNode.mm,
        monthName: mNode.monthName,
        days,
        count: mNode.count,
      });
    }
    out.push({
      key: yKey,
      yy: yNode.yy,
      fullYear: yNode.fullYear,
      months,
      count: yNode.count,
    });
  }
  return out;
}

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

function formatDateTime(ms: number): string {
  if (!ms) return "";
  const d = new Date(ms);
  const now = new Date();
  const sameYear = d.getFullYear() === now.getFullYear();
  return d.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    ...(sameYear ? {} : { year: "numeric" }),
    hour: "2-digit",
    minute: "2-digit",
  });
}

function shortDir(dir: string): string {
  return dir.replace(/^\/home\/[^/]+/, "~");
}

function shortModel(model: string): string {
  if (!model) return "";
  const slash = model.indexOf("/");
  return slash >= 0 ? model.slice(slash + 1) : model;
}

function matchesBookmarkFilter(
  group: { readonly name: string; readonly sessions: readonly { readonly title: string }[] },
  query: string,
  includeSessions: boolean,
): boolean {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const haystack = includeSessions
    ? `${group.name} ${group.sessions.map((s) => s.title).join(" ")}`.toLowerCase()
    : group.name.toLowerCase();
  return words.every((w) => haystack.includes(w));
}

function sortGroupsReverseChronological<T extends { readonly updatedAt?: number }>(
  groups: readonly T[],
): T[] {
  return [...groups].sort((a, b) => (b.updatedAt ?? 0) - (a.updatedAt ?? 0));
}

type ContextMenuState =
  | {
      readonly x: number;
      readonly y: number;
      readonly source: "dialog" | "pane" | "tabbar";
      readonly sessions: readonly BookmarkedSession[];
      readonly tabKeys?: readonly string[];
      readonly showOpenAction?: boolean;
      readonly showCloseTabsAction?: boolean;
      readonly onDone?: () => void;
    }
  | {
      readonly x: number;
      readonly y: number;
      readonly source: "main";
      readonly selectedText: string;
      readonly selectedMarkdown: string;
      readonly hasCurrentSession: boolean;
      readonly currentSession?: BookmarkedSession;
      readonly videoTarget?: string;
      readonly cwd?: string;
      readonly inMainPane: boolean;
    };

export default Plugin.define({
  ...definition,
  setup(ctx) {
    ctx.add(Style, STYLES);
    const vlcOpener = ctx.main(VlcOpener);
    const zoomController = ctx.main(ZoomController);

    let wheelAccum = 0;
    let wheelTimer: ReturnType<typeof setTimeout> | undefined;
    const onCtrlWheel = (e: WheelEvent) => {
      if (!e.ctrlKey || e.altKey || e.metaKey) return;
      if (
        e.target instanceof Element &&
        e.target.closest('[data-component="image-preview"], [data-component="diagram-preview"]')
      ) {
        return;
      }
      const rawDelta =
        e.deltaMode === WheelEvent.DOM_DELTA_LINE
          ? e.deltaY * 16
          : e.deltaMode === WheelEvent.DOM_DELTA_PAGE
            ? e.deltaY * window.innerHeight
            : e.deltaY;
      if (!rawDelta) return;

      e.preventDefault();
      e.stopPropagation();

      if (Math.abs(rawDelta) >= 20) {
        wheelAccum = 0;
        clearTimeout(wheelTimer);
        void zoomController.step({ zoomIn: rawDelta < 0 }).catch(() => void 0);
        return;
      }

      wheelAccum += rawDelta;
      clearTimeout(wheelTimer);
      wheelTimer = setTimeout(() => {
        wheelAccum = 0;
      }, 160);
      if (Math.abs(wheelAccum) >= 24) {
        const zoomIn = wheelAccum < 0;
        wheelAccum = 0;
        void zoomController.step({ zoomIn }).catch(() => void 0);
      }
    };
    window.addEventListener("wheel", onCtrlWheel, { capture: true, passive: false });
    onCleanup(() => {
      clearTimeout(wheelTimer);
      window.removeEventListener("wheel", onCtrlWheel, { capture: true });
    });

    const getBuiltinServerId = () =>
      ctx.servers.list().find((id) => ctx.servers.get(id)?.builtin) ?? "sidecar";

    const doneSet = createMemo(() => new Set(ctx.stores.doneSessions.value.ids));
    const isSessionDone = (sessionId: string) => doneSet().has(sessionId);

    const markSessionsDone = (sessionIds: readonly string[], done: boolean) => {
      if (sessionIds.length === 0) return;
      ctx.stores.doneSessions.update((draft) => {
        const set = new Set(draft.ids);
        for (const id of sessionIds) {
          if (done) set.add(id);
          else set.delete(id);
        }
        draft.ids = [...set];
      });
    };

    // Remember and reopen open session tabs across GUI restarts/starts.
    let restoredOnStartup = false;
    let lastRecordedKey = "";
    createEffect(() => {
      if (!ctx.layout.ready() || !ctx.stores.sessionTabs.ready()) return;
      const servers = ctx.servers.list();
      if (servers.length === 0) return;

      const currentTabs = ctx.tabs.list();
      if (!restoredOnStartup) {
        restoredOnStartup = true;
        const saved = ctx.stores.sessionTabs.value;
        if (saved.open.length > 0) {
          const alreadyOpen = new Set(
            currentTabs.map((t) => t.session?.id).filter((id): id is string => Boolean(id)),
          );
          const builtin = getBuiltinServerId();
          for (const entry of saved.open) {
            if (alreadyOpen.has(entry.id)) continue;
            const serverId = ctx.servers.get(entry.server) ? entry.server : builtin;
            ctx.tabs.open(
              { server: serverId, id: entry.id },
              { focus: saved.activeId === entry.id },
            );
          }
          return;
        }
      }

      const openSessions: Array<{ server: string; id: string }> = [];
      let activeId = "";
      for (const tab of currentTabs) {
        if (!tab.session) continue;
        openSessions.push({ server: tab.session.server.id, id: tab.session.id });
        if (tab.active) activeId = tab.session.id;
      }
      const nextKey = JSON.stringify({ open: openSessions, activeId });
      if (nextKey !== lastRecordedKey) {
        lastRecordedKey = nextKey;
        ctx.stores.sessionTabs.set({ open: openSessions, activeId });
      }
    });

    const openSessionsList = (
      sessions: readonly { readonly server?: string; readonly id: string }[],
      replaceExisting = false,
    ) => {
      if (sessions.length === 0) return;
      const builtin = getBuiltinServerId();
      if (replaceExisting) {
        const keep = new Set(sessions.map((s) => s.id));
        for (const tab of ctx.tabs.list()) {
          if (tab.session && !keep.has(tab.session.id)) {
            ctx.tabs.close(tab.key);
          }
        }
      }
      sessions.forEach((s, idx) => {
        const srv = s.server && ctx.servers.get(s.server) ? s.server : builtin;
        ctx.tabs.open({ server: srv, id: s.id }, { focus: idx === sessions.length - 1 });
      });
    };

    const openGroupIds = createMemo(() => {
      const ids = new Set<string>();
      for (const tab of ctx.tabs.list()) {
        if (tab.session) ids.add(tab.session.id);
      }
      return ids;
    });

    const countOpenInGroup = (sessions: readonly BookmarkedSession[]): number => {
      const open = openGroupIds();
      let n = 0;
      for (const s of sessions) {
        if (open.has(s.id)) n++;
      }
      return n;
    };

    const closeBookmarkGroup = (group: { readonly name: string; readonly sessions: readonly BookmarkedSession[] }) => {
      const targetIds = new Set(group.sessions.map((s) => s.id));
      let closed = 0;
      for (const tab of ctx.tabs.list()) {
        if (tab.session && targetIds.has(tab.session.id)) {
          ctx.tabs.close(tab.key);
          closed++;
        }
      }
      ctx.toast.show({
        variant: closed > 0 ? "success" : "default",
        title: closed > 0 ? `Closed ${closed} tab(s) from "${group.name}"` : `No open tabs in "${group.name}"`,
      });
    };

    const tabToBookmarkedSession = (tab: ReturnType<typeof ctx.tabs.list>[number]): BookmarkedSession | undefined => {
      if (!tab.session) return undefined;
      const data = ctx.servers.get(tab.session.server.id)?.data ?? ctx.servers.get(getBuiltinServerId())?.data;
      const info = data?.session.get(tab.session.id);
      return {
        server: tab.session.server.id,
        id: tab.session.id,
        title: info?.title?.trim() || tab.session.id,
        directory: tab.session.location?.directory || info?.location?.directory || "",
      };
    };

    const getCurrentBookmarkedSession = (): BookmarkedSession | undefined => {
      const mounted = ctx.sessions.current();
      if (!mounted) return undefined;
      const data =
        ctx.servers.get(mounted.server.id)?.data ??
        ctx.servers.get(getBuiltinServerId())?.data;
      const info = data?.session.get(mounted.id);
      return {
        server: mounted.server.id,
        id: mounted.id,
        title: info?.title?.trim() || mounted.id,
        directory: mounted.directory || info?.location?.directory || "",
      };
    };

    const getCurrentOpenBookmarkedSessions = (): BookmarkedSession[] => {
      const out: BookmarkedSession[] = [];
      const seen = new Set<string>();
      for (const tab of ctx.tabs.list()) {
        const b = tabToBookmarkedSession(tab);
        if (!b || seen.has(b.id)) continue;
        seen.add(b.id);
        out.push(b);
      }
      return out;
    };

    const suggestGroupName = (sessions: readonly BookmarkedSession[]): string => {
      if (sessions.length === 0) return "Tab group";
      const dirs = new Set(sessions.map((s) => s.directory).filter(Boolean));
      if (dirs.size === 1) {
        const only = [...dirs][0];
        const base = only.split("/").filter(Boolean).pop();
        if (base) return base;
      }
      return sessions[0].title.slice(0, 40) || "Tab group";
    };

    const saveBookmarkGroupSync = (
      name: string,
      sessions: readonly BookmarkedSession[],
    ): boolean => {
      const trimmed = name.trim();
      if (!trimmed || sessions.length === 0) return false;
      const color = GROUP_COLORS[ctx.stores.bookmarks.value.groups.length % GROUP_COLORS.length].id;
      const newGroup: MutableBookmarkGroup = {
        id: `grp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
        name: trimmed,
        color,
        updatedAt: Date.now(),
        sessions: sessions.map((s) => ({ ...s })),
      };
      ctx.stores.bookmarks.update((draft) => {
        draft.groups.unshift(newGroup);
      });
      ctx.toast.show({
        variant: "success",
        title: `Saved tab group "${newGroup.name}"`,
        description: `${sessions.length} session${sessions.length === 1 ? "" : "s"}`,
      });
      return true;
    };

    const addSessionsToGroup = (groupId: string, sessions: readonly BookmarkedSession[]) => {
      if (sessions.length === 0) return;
      let groupName = "";
      let addedCount = 0;
      ctx.stores.bookmarks.update((draft) => {
        const g = draft.groups.find((x) => x.id === groupId);
        if (!g) return;
        groupName = g.name;
        const seen = new Set(g.sessions.map((s) => s.id));
        for (const s of sessions) {
          if (!seen.has(s.id)) {
            g.sessions.push({ ...s });
            seen.add(s.id);
            addedCount++;
          }
        }
        g.updatedAt = Date.now();
      });
      if (groupName) {
        ctx.toast.show({
          variant: "success",
          title: `Updated "${groupName}"`,
          description: addedCount > 0 ? `Added ${addedCount} session(s)` : "All selected sessions were already in this group",
        });
      }
    };

    // Floating Chrome-style context menu (used by native tab bar, dialog rows, and left explorer pane).
    const [ctxMenu, setCtxMenu] = createSignal<ContextMenuState | null>(null);
    const closeCtxMenu = () => setCtxMenu(null);

    let activeDialog: DialogHandle | undefined;
    let triggerInlineBookmarkInDialog:
      | ((sessions: readonly BookmarkedSession[], onSaved?: () => void) => void)
      | undefined;
    let triggerInlineBookmarkInPane:
      | ((sessions: readonly BookmarkedSession[], onSaved?: () => void) => void)
      | undefined;

    const renderFloatingMenu = (m: ContextMenuState) => {
      const groups = sortGroupsReverseChronological(ctx.stores.bookmarks.value.groups);
      const left = Math.min(m.x, Math.max(8, window.innerWidth - 270));
      const maxMenuH = Math.min(460, Math.round(window.innerHeight * 0.7));
      const top = Math.min(m.y, Math.max(8, window.innerHeight - maxMenuH - 12));

      const openNewLabelFlow = (
        source: "dialog" | "pane" | "tabbar" | "main",
        target: readonly BookmarkedSession[],
        doneCb?: () => void,
      ) => {
        if (source === "dialog" && ctx.dialogs.active() && triggerInlineBookmarkInDialog) {
          triggerInlineBookmarkInDialog(target, doneCb);
        } else if (
          (source === "pane" || ctx.stores.explorer.value.open) &&
          triggerInlineBookmarkInPane
        ) {
          triggerInlineBookmarkInPane(target, doneCb);
        } else {
          openSearchDialog("bookmarks", target);
          doneCb?.();
        }
      };

      const renderLabelSection = (
        source: "dialog" | "pane" | "tabbar" | "main",
        target: readonly BookmarkedSession[],
        doneCb?: () => void,
      ) => {
        const targetIds = new Set(target.map((s) => s.id));
        return (
          <>
            <button
              type="button"
              class="oss-ctx-item"
              onClick={() => {
                closeCtxMenu();
                openNewLabelFlow(source, target, doneCb);
              }}
            >
              <span>Add to new label…</span>
              <ctx.ui.Icon name="plus" size="small" />
            </button>
            <Show when={groups.length > 0}>
              <div class="oss-ctx-sep" />
              <div class="oss-ctx-label">Add to label</div>
              <For each={groups}>
                {(g) => {
                  const alreadyIn = target.length > 0 && target.every((s) => g.sessions.some((x) => x.id === s.id));
                  const partial = !alreadyIn && g.sessions.some((x) => targetIds.has(x.id));
                  return (
                    <button
                      type="button"
                      class="oss-ctx-item"
                      onClick={() => {
                        addSessionsToGroup(g.id, target);
                        doneCb?.();
                        closeCtxMenu();
                      }}
                    >
                      <span style={{ display: "flex", "align-items": "center", gap: "7px", overflow: "hidden" }}>
                        <span class="oss-dot" style={{ background: colorHex(g.color) }} />
                        <span style={{ overflow: "hidden", "text-overflow": "ellipsis", "white-space": "nowrap" }}>
                          {g.name}
                        </span>
                      </span>
                      <span style={{ opacity: "0.7", "font-size": "11px", "flex-shrink": "0" }}>
                        {alreadyIn ? "✓ " : partial ? "• " : ""}
                        {g.sessions.length}
                      </span>
                    </button>
                  );
                }}
              </For>
            </Show>
          </>
        );
      };

      if (m.source === "main") {
        const preview = m.selectedText
          ? m.selectedText.length > 26
            ? `${m.selectedText.slice(0, 26)}…`
            : m.selectedText
          : "";
        const videoLabel = m.videoTarget
          ? m.videoTarget.length > 30
            ? `…${m.videoTarget.slice(-29)}`
            : m.videoTarget
          : "";
        const fillSessionSearchInput = (q: string, attempt = 0) => {
          const inp = document.querySelector<HTMLInputElement>(
            '[data-component="timeline-search-bar"] input',
          );
          if (inp) {
            inp.value = q;
            inp.dispatchEvent(new Event("input", { bubbles: true }));
            inp.focus();
            inp.select();
          } else if (attempt < 6) {
            requestAnimationFrame(() => fillSessionSearchInput(q, attempt + 1));
          }
        };

        return (
          <div
            class="oss-ctx-menu"
            style={{ left: `${left}px`, top: `${top}px` }}
            onContextMenu={(e) => e.preventDefault()}
          >
            <div class="oss-ctx-label">
              {videoLabel
                ? `Video: ${videoLabel}`
                : preview
                  ? `Search “${preview}”`
                  : "Main pane"}
            </div>
            <Show when={m.videoTarget}>
              {(vt) => (
                <>
                  <button
                    type="button"
                    class="oss-ctx-item"
                    onClick={() => {
                      const target = vt();
                      const cwd = m.cwd;
                      closeCtxMenu();
                      void vlcOpener.open({ target, cwd }).catch((err) => {
                        ctx.toast.show({
                          variant: "error",
                          title: "Failed to open in VLC",
                          description: err instanceof Error ? err.message : String(err),
                        });
                      });
                    }}
                  >
                    <span style={{ display: "flex", "align-items": "center", gap: "7px" }}>
                      <ctx.ui.Icon name="outline-video" size="small" />
                      <span>Open in VLC</span>
                    </span>
                  </button>
                  <button
                    type="button"
                    class="oss-ctx-item"
                    onClick={() => {
                      void ctx.system.copy(vt());
                      closeCtxMenu();
                    }}
                  >
                    <span style={{ display: "flex", "align-items": "center", gap: "7px" }}>
                      <ctx.ui.Icon name="copy" size="small" />
                      <span>Copy video link</span>
                    </span>
                  </button>
                  <Show when={m.inMainPane}>
                    <div class="oss-ctx-sep" />
                  </Show>
                </>
              )}
            </Show>
            <Show when={m.inMainPane}>
              <Show when={m.hasCurrentSession}>
                <button
                  type="button"
                  class="oss-ctx-item"
                  onClick={() => {
                    const q = m.selectedText;
                    closeCtxMenu();
                    ctx.commands.run("session.search");
                    if (q) {
                      requestAnimationFrame(() => fillSessionSearchInput(q));
                    }
                  }}
                >
                  <span style={{ display: "flex", "align-items": "center", gap: "7px" }}>
                    <ctx.ui.Icon name="magnifying-glass" size="small" />
                    <span>Find in session</span>
                  </span>
                  <span class="oss-kbd">Ctrl+F</span>
                </button>
              </Show>
              <button
                type="button"
                class="oss-ctx-item"
                onClick={() => {
                  const q = m.selectedText;
                  closeCtxMenu();
                  openSearchDialog("sessions", undefined, q || undefined);
                }}
              >
                <span style={{ display: "flex", "align-items": "center", gap: "7px" }}>
                  <ctx.ui.Icon name="magnifying-glass" size="small" />
                  <span>Search all sessions…</span>
                </span>
                <span class="oss-kbd">Ctrl+Shift+K</span>
              </button>
              <Show when={m.hasCurrentSession}>
                <button
                  type="button"
                  class="oss-ctx-item"
                  onClick={() => {
                    const q = m.selectedText;
                    closeCtxMenu();
                    openSessionPromptsDialog(undefined, q || undefined);
                  }}
                >
                  <span style={{ display: "flex", "align-items": "center", gap: "7px" }}>
                    <ctx.ui.Icon name="comment" size="small" />
                    <span>Inspect session prompts</span>
                  </span>
                  <span class="oss-kbd">Alt+I</span>
                </button>
              </Show>
              <Show when={m.currentSession}>
                {(cur) => (
                  <>
                    <div class="oss-ctx-sep" />
                    {renderLabelSection("main", [cur()])}
                  </>
                )}
              </Show>
            </Show>
            <Show when={m.selectedText}>
              <Show when={m.inMainPane}>
                <div class="oss-ctx-sep" />
              </Show>
              <button
                type="button"
                class="oss-ctx-item"
                onClick={() => {
                  const md = m.selectedMarkdown || m.selectedText;
                  void ctx.system.copy(md);
                  closeCtxMenu();
                }}
              >
                <span style={{ display: "flex", "align-items": "center", gap: "7px" }}>
                  <ctx.ui.Icon name="code" size="small" />
                  <span>Copy Markdown</span>
                </span>
              </button>
              <button
                type="button"
                class="oss-ctx-item"
                onClick={() => {
                  void ctx.system.copy(m.selectedText);
                  closeCtxMenu();
                }}
              >
                <span style={{ display: "flex", "align-items": "center", gap: "7px" }}>
                  <ctx.ui.Icon name="copy" size="small" />
                  <span>Copy</span>
                </span>
              </button>
            </Show>
          </div>
        );
      }

      const count = m.sessions.length;
      const allDone = m.sessions.every((s) => isSessionDone(s.id));

      return (
        <div
          class="oss-ctx-menu"
          style={{ left: `${left}px`, top: `${top}px` }}
          onContextMenu={(e) => e.preventDefault()}
        >
          <div class="oss-ctx-label">
            {count} {count === 1 ? "session" : "sessions"} selected
          </div>
          {renderLabelSection(m.source, m.sessions, m.onDone)}
          <div class="oss-ctx-sep" />
          <Show when={m.showOpenAction}>
            <button
              type="button"
              class="oss-ctx-item"
              onClick={() => {
                openSessionsList(m.sessions, false);
                m.onDone?.();
                closeCtxMenu();
              }}
            >
              <span>Open {count > 1 ? `${count} sessions` : "session"}</span>
            </button>
          </Show>
          <Show when={m.showCloseTabsAction && m.tabKeys && m.tabKeys.length > 0}>
            <button
              type="button"
              class="oss-ctx-item"
              onClick={() => {
                for (const key of m.tabKeys ?? []) {
                  ctx.tabs.close(key);
                }
                m.onDone?.();
                closeCtxMenu();
              }}
            >
              <span>Close {m.tabKeys!.length} open tab(s)</span>
            </button>
          </Show>
          <button
            type="button"
            class="oss-ctx-item"
            onClick={() => {
              markSessionsDone(
                m.sessions.map((s) => s.id),
                !allDone,
              );
              closeCtxMenu();
            }}
          >
            <span>{allDone ? "Mark as To be continued" : "Mark as Done"}</span>
          </button>
        </div>
      );
    };

    // Native tab bar Shift/Ctrl multi-select + right-click support.
    const [barSelectedKeys, setBarSelectedKeys] = createSignal<Set<string>>(new Set());
    let lastBarTabKey: string | undefined;

    createEffect(() => {
      const selected = barSelectedKeys();
      const slots = document.querySelectorAll<HTMLElement>("[data-titlebar-tab-slot][data-tab-key]");
      slots.forEach((el) => {
        const key = el.dataset.tabKey;
        if (key && selected.has(key)) {
          el.setAttribute("data-oss-tab-selected", "true");
        } else {
          el.removeAttribute("data-oss-tab-selected");
        }
      });
    });

    const onDocPointerDown = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (ctxMenu() && !target?.closest?.(".oss-ctx-menu")) {
        closeCtxMenu();
      }
    };

    const onDocClickCapture = (e: MouseEvent) => {
      if (e.button !== 0) return;
      const target = e.target as HTMLElement | null;
      const slot = target?.closest?.("[data-titlebar-tab-slot][data-tab-key]") as HTMLElement | null;
      if (!slot) {
        if (barSelectedKeys().size > 0 && !target?.closest?.(".oss-ctx-menu")) {
          setBarSelectedKeys(new Set<string>());
        }
        return;
      }
      const tabKey = slot.dataset.tabKey;
      if (!tabKey) return;

      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        e.stopPropagation();
        setBarSelectedKeys((prev) => {
          const next = new Set(prev);
          if (next.has(tabKey)) next.delete(tabKey);
          else next.add(tabKey);
          return next;
        });
        lastBarTabKey = tabKey;
      } else if (e.shiftKey) {
        e.preventDefault();
        e.stopPropagation();
        const ordered = ctx.tabs.list().map((t) => t.key);
        const anchor = lastBarTabKey ?? ctx.tabs.list().find((t) => t.active)?.key ?? tabKey;
        const a = ordered.indexOf(anchor);
        const b = ordered.indexOf(tabKey);
        if (a !== -1 && b !== -1) {
          const [lo, hi] = a <= b ? [a, b] : [b, a];
          setBarSelectedKeys(new Set(ordered.slice(lo, hi + 1)));
        } else {
          setBarSelectedKeys(new Set([tabKey]));
        }
        lastBarTabKey = tabKey;
      } else if (barSelectedKeys().size > 0) {
        setBarSelectedKeys(new Set<string>());
        lastBarTabKey = tabKey;
      } else {
        lastBarTabKey = tabKey;
      }
    };

    const onDocContextMenuCapture = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const slot = target?.closest?.("[data-titlebar-tab-slot][data-tab-key]") as HTMLElement | null;
      if (!slot) return;
      const tabKey = slot.dataset.tabKey;
      if (!tabKey) return;

      const selected = barSelectedKeys();
      const useKeys =
        selected.size > 0 && selected.has(tabKey)
          ? [...selected]
          : e.ctrlKey || e.metaKey || e.shiftKey
            ? [tabKey]
            : [];

      if (useKeys.length === 0) return;

      const tabsByKey = new Map(ctx.tabs.list().map((t) => [t.key, t]));
      const sessions: BookmarkedSession[] = [];
      const validKeys: string[] = [];
      for (const k of useKeys) {
        const tab = tabsByKey.get(k);
        const b = tab ? tabToBookmarkedSession(tab) : undefined;
        if (b) {
          sessions.push(b);
          validKeys.push(k);
        }
      }
      if (sessions.length === 0) return;

      e.preventDefault();
      e.stopPropagation();
      setCtxMenu({
        x: e.clientX,
        y: e.clientY,
        source: "tabbar",
        sessions,
        tabKeys: validKeys,
        showCloseTabsAction: true,
        onDone: () => setBarSelectedKeys(new Set<string>()),
      });
    };

    const onMainContextMenu = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (
        target.closest(
          '.oss-ctx-menu, .oss-explorer-aside, [data-slot="dialog-content"], [data-corvu-menu-content], [role="menu"], [data-component="terminal"], #browser-panel',
        )
      ) {
        return;
      }
      if (
        target.isContentEditable ||
        target.closest('input, textarea, select, [contenteditable="true"], [contenteditable=""]')
      ) {
        return;
      }

      const sel = window.getSelection();
      const selectedText = sel?.toString()?.trim() ?? "";
      const videoTarget = extractVideoTarget(target, selectedText);
      const inMainPane = !!target.closest("main");
      const inSidePanel = !!target.closest("#review-panel");
      if (!inMainPane && !(inSidePanel && (videoTarget || selectedText))) return;
      if (!videoTarget && !selectedText && target.closest("img, video, a[href]")) return;

      const selectedMarkdown = selectedText ? selectionToMarkdown(sel) : "";
      const currentSession = getCurrentBookmarkedSession();
      const cwd = ctx.sessions.current()?.directory;
      e.preventDefault();
      e.stopPropagation();
      setCtxMenu({
        x: e.clientX,
        y: e.clientY,
        source: "main",
        selectedText,
        selectedMarkdown,
        hasCurrentSession: !!currentSession,
        currentSession,
        videoTarget,
        cwd,
        inMainPane,
      });
    };

    const onDocKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && ctxMenu()) {
        closeCtxMenu();
      }
    };

    document.addEventListener("pointerdown", onDocPointerDown, true);
    document.addEventListener("click", onDocClickCapture, true);
    document.addEventListener("contextmenu", onDocContextMenuCapture, true);
    document.addEventListener("contextmenu", onMainContextMenu, false);
    document.addEventListener("keydown", onDocKeyDown, true);
    onCleanup(() => {
      document.removeEventListener("pointerdown", onDocPointerDown, true);
      document.removeEventListener("click", onDocClickCapture, true);
      document.removeEventListener("contextmenu", onDocContextMenuCapture, true);
      document.removeEventListener("contextmenu", onMainContextMenu, false);
      document.removeEventListener("keydown", onDocKeyDown, true);
    });

    interface ExplorerProps {
      readonly variant: "dialog" | "pane";
      readonly initialView?: "sessions" | "openTabs" | "bookmarks";
      readonly initialBookmarkDraft?: readonly BookmarkedSession[];
      readonly initialQuery?: string;
      readonly onRequestClose?: () => void;
      readonly registerInlineTrigger?: (
        fn: (sessions: readonly BookmarkedSession[], onSaved?: () => void) => void,
      ) => void;
      readonly registerRefresh?: (fn: () => Promise<void>) => void;
      readonly onRefreshingChange?: (busy: boolean) => void;
      readonly renderFooterActions?: (state: {
        readonly viewMode: () => "sessions" | "openTabs" | "bookmarks";
        readonly checkedCount: () => number;
        readonly selectedItem: () => SessionSearchItem | undefined;
        readonly showPrompts: () => boolean;
        readonly togglePrompts: () => void;
        readonly openSelected: () => void;
        readonly openChecked: () => void;
      }) => void;
    }

    function SessionsExplorer(props: ExplorerProps) {
      const ui = ctx.ui;
      const isDialog = props.variant === "dialog";
      const currentDir = () => ctx.sessions.current()?.directory;

      const [viewMode, setViewMode] = createSignal<"sessions" | "openTabs" | "bookmarks">(
        props.initialView ?? "sessions",
      );
      const [query, setQuery] = createSignal(props.initialQuery ?? "");
      const [bookmarkQuery, setBookmarkQuery] = createSignal("");
      const [bookmarkMatchSessions, setBookmarkMatchSessions] = createSignal(false);
      const [scopeCurrentDir, setScopeCurrentDir] = createSignal(false);
      const [includeArchived, setIncludeArchived] = createSignal(false);
      const [statusFilter, setStatusFilter] = createSignal<"tbc" | "all" | "done">("tbc");
      const [limit, setLimit] = createSignal(500);
      const [result, setResult] = createSignal<SearchSessionsOutput | null>(null);
      const [loading, setLoading] = createSignal(true);
      const [refreshing, setRefreshing] = createSignal(false);
      const [llmLoading, setLlmLoading] = createSignal(false);
      const [llmInfo, setLlmInfo] = createSignal<{
        scanned: number;
        model: string;
        reasons: Map<string, string>;
      } | null>(null);
      const [error, setError] = createSignal<string | null>(null);
      const [selectedSessionId, setSelectedSessionId] = createSignal<string | undefined>(undefined);
      const [focusedNavId, setFocusedNavId] = createSignal<string | undefined>(undefined);
      const [selectedGroupId, setSelectedGroupId] = createSignal<string | undefined>(undefined);
      const [checkedIds, setCheckedIds] = createSignal<Set<string>>(new Set());
      const [lastCheckedId, setLastCheckedId] = createSignal<string | undefined>(undefined);
      const [showPrompts, setShowPrompts] = createSignal(false);
      const [promptsLoading, setPromptsLoading] = createSignal(false);
      const [prompts, setPrompts] = createSignal<readonly SessionPromptEntry[]>([]);
      const [promptsForceSeq, setPromptsForceSeq] = createSignal(0);
      const [toggles, setToggles] = createSignal<Record<string, boolean>>({});
      const [allMode, setAllMode] = createSignal<"auto" | "expanded" | "collapsed">("auto");
      const [inlineBookmark, setInlineBookmark] = createSignal<{
        sessions: readonly BookmarkedSession[];
        onSaved?: () => void;
      } | null>(
        props.initialBookmarkDraft && props.initialBookmarkDraft.length > 0
          ? { sessions: props.initialBookmarkDraft }
          : null,
      );
      const [inlineBookmarkName, setInlineBookmarkName] = createSignal(
        props.initialBookmarkDraft && props.initialBookmarkDraft.length > 0
          ? suggestGroupName(props.initialBookmarkDraft)
          : "",
      );
      const [renamingGroupId, setRenamingGroupId] = createSignal<string | null>(null);
      const [renameGroupText, setRenameGroupText] = createSignal("");

      let rootEl: HTMLDivElement | undefined;
      let listEl: HTMLDivElement | undefined;
      let inlineBoxEl: HTMLDivElement | undefined;
      let pendingPageJump: "down" | "up" | null = null;
      let searchSeq = 0;
      let promptSeq = 0;

      const focusInlineBookmarkInput = () => {
        queueMicrotask(() => {
          const inp = inlineBoxEl?.querySelector<HTMLInputElement>("input");
          inp?.focus({ preventScroll: true });
          inp?.select();
        });
      };

      const startInlineBookmark = (
        sessions: readonly BookmarkedSession[],
        onSaved?: () => void,
      ) => {
        if (sessions.length === 0) {
          ctx.toast.show({ variant: "default", title: "No sessions selected to bookmark" });
          return;
        }
        setInlineBookmarkName(suggestGroupName(sessions));
        setInlineBookmark({ sessions, onSaved });
        focusInlineBookmarkInput();
      };

      props.registerInlineTrigger?.(startInlineBookmark);
      onCleanup(() => {
        if (isDialog && triggerInlineBookmarkInDialog === startInlineBookmark) {
          triggerInlineBookmarkInDialog = undefined;
        } else if (!isDialog && triggerInlineBookmarkInPane === startInlineBookmark) {
          triggerInlineBookmarkInPane = undefined;
        }
      });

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

      const items = createMemo(() => result()?.items ?? []);
      const tree = createMemo(() => buildDateTree(items()));
      const bookmarkGroups = createMemo(() =>
        sortGroupsReverseChronological(ctx.stores.bookmarks.value.groups),
      );
      const itemTimeById = createMemo(() => {
        const map = new Map<string, number>();
        for (const item of items()) {
          map.set(item.sessionId, item.timeUpdated || item.timeCreated || 0);
        }
        return map;
      });
      const getSessionTimestamp = (s: BookmarkedSession): number => {
        const times = itemTimeById();
        const builtin = getBuiltinServerId();
        const data = ctx.servers.get(builtin)?.data;
        const info = (ctx.servers.get(s.server)?.data ?? data)?.session.get(s.id);
        const liveTs = info?.time?.updated ?? info?.time?.created ?? 0;
        return Math.max(liveTs, times.get(s.id) ?? 0);
      };
      const sortSessionsReverseChronological = (sessions: readonly BookmarkedSession[]): BookmarkedSession[] => {
        return sessions
          .map((s, idx) => ({ s, idx, ts: getSessionTimestamp(s) }))
          .sort((a, b) => (b.ts !== a.ts ? b.ts - a.ts : b.idx - a.idx))
          .map((x) => x.s);
      };
      const groupsBySession = createMemo(() => {
        const map = new Map<string, Array<{ id: string; name: string; color: string }>>();
        for (const g of bookmarkGroups()) {
          for (const s of g.sessions) {
            const list = map.get(s.id) ?? [];
            list.push({ id: g.id, name: g.name, color: g.color });
            map.set(s.id, list);
          }
        }
        return map;
      });
      const GroupChips = (cp: { readonly sessionId: string }) => (
        <For each={groupsBySession().get(cp.sessionId) ?? []}>
          {(g) => (
            <span class="oss-gchip" style={{ "--oss-gcolor": colorHex(g.color) }} title={`Tab group: ${g.name}`}>
              <span class="oss-dot" style={{ background: colorHex(g.color) }} />
              <span>{g.name}</span>
            </span>
          )}
        </For>
      );
      const filteredBookmarkGroups = createMemo(() =>
        bookmarkGroups().filter((g) =>
          matchesBookmarkFilter(g, bookmarkQuery(), bookmarkMatchSessions()),
        ),
      );
      const getActiveBookmarkGroup = () => {
        const list = filteredBookmarkGroups();
        const sid = selectedGroupId();
        return (sid ? list.find((g) => g.id === sid) : undefined) ?? list[0];
      };

      // Pane only: when the user switches/focuses a session tab (clicking in the editor, tab bar,
      // Ctrl+Tab, etc.), highlight and reveal that session in the explorer tree.
      let revealedFor: string | undefined;
      createEffect(() => {
        if (isDialog) return;
        const sid = liveState().focusedSessionId;
        if (!sid) {
          revealedFor = undefined;
          return;
        }
        if (revealedFor === sid) return;
        const item = items().find((i) => i.sessionId === sid);
        if (!item) return;
        revealedFor = sid;

        const d = new Date(item.timeUpdated || item.timeCreated);
        const yy = String(d.getFullYear()).slice(-2);
        const mm = pad2(d.getMonth() + 1);
        const dd = pad2(d.getDate());
        const keys = [yy, `${yy}/${mm}`, `${yy}/${mm}/${dd}`];
        setToggles((prev) => {
          const next = { ...prev };
          for (const k of keys) next[k] = true;
          return next;
        });
        setSelectedSessionId(sid);
        setFocusedNavId(`ses:${sid}`);

        const scrollToRow = (attempt: number) => {
          const row = listEl?.querySelector<HTMLElement>(`[data-nav-id="ses:${sid}"]`);
          if (row) {
            row.scrollIntoView({ block: "nearest" });
          } else if (attempt < 5) {
            requestAnimationFrame(() => scrollToRow(attempt + 1));
          }
        };
        requestAnimationFrame(() => scrollToRow(0));
      });

      const openTabsList = createMemo(() => {
        const builtin = getBuiltinServerId();
        const data = ctx.servers.get(builtin)?.data;
        const out: Array<{
          tabKey: string;
          session: BookmarkedSession;
          active: boolean;
          lastModel: string;
        }> = [];
        for (const tab of ctx.tabs.list()) {
          const b = tabToBookmarkedSession(tab);
          if (!b) continue;
          const info = data?.session.get(b.id);
          const rawModel = info?.model;
          const lastModel = rawModel ? `${rawModel.providerID}/${rawModel.id}` : "";
          out.push({
            tabKey: tab.key,
            session: b,
            active: tab.active,
            lastModel,
          });
        }
        return out;
      });

      const defaultExpandedKeys = createMemo(() => {
        const keys = new Set<string>();
        const t = tree();
        if (t.length === 0) return keys;
        const firstYear = t[0];
        keys.add(firstYear.key);
        if (firstYear.months.length > 0) {
          const firstMonth = firstYear.months[0];
          keys.add(firstMonth.key);
          for (const d of firstMonth.days.slice(0, 2)) {
            keys.add(d.key);
          }
        }
        return keys;
      });

      const isNodeOpen = (key: string): boolean => {
        const ov = toggles()[key];
        if (ov !== undefined) return ov;
        if (query().trim().length > 0 || llmInfo() !== null) return true;
        const mode = allMode();
        if (mode === "expanded") return true;
        if (mode === "collapsed") return false;
        return defaultExpandedKeys().has(key);
      };

      const toggleNode = (key: string) => {
        const next = !isNodeOpen(key);
        setToggles((prev) => ({ ...prev, [key]: next }));
      };

      const visibleItems = createMemo(() => {
        const out: SessionSearchItem[] = [];
        for (const y of tree()) {
          if (!isNodeOpen(y.key)) continue;
          for (const m of y.months) {
            if (!isNodeOpen(m.key)) continue;
            for (const d of m.days) {
              if (!isNodeOpen(d.key)) continue;
              out.push(...d.items);
            }
          }
        }
        return out;
      });

      const selectedItem = createMemo<SessionSearchItem | undefined>(() => {
        const sid = selectedSessionId();
        const vis = visibleItems();
        return (sid ? vis.find((i) => i.sessionId === sid) : undefined) ?? vis[0] ?? items()[0];
      });

      const checkedSessions = createMemo<BookmarkedSession[]>(() => {
        const set = checkedIds();
        const builtin = getBuiltinServerId();
        if (viewMode() === "openTabs") {
          return openTabsList()
            .filter((t) => set.has(t.session.id))
            .map((t) => t.session);
        }
        return items()
          .filter((i) => set.has(i.sessionId))
          .map((i) => ({
            server: builtin,
            id: i.sessionId,
            title: i.title,
            directory: i.directory,
          }));
      });

      const toggleCheck = (sessionId: string, shiftKey = false) => {
        const orderedIds =
          viewMode() === "openTabs"
            ? openTabsList().map((t) => t.session.id)
            : visibleItems().map((i) => i.sessionId);
        const anchor = lastCheckedId();
        if (shiftKey && anchor && anchor !== sessionId) {
          const a = orderedIds.indexOf(anchor);
          const b = orderedIds.indexOf(sessionId);
          if (a !== -1 && b !== -1) {
            const [lo, hi] = a <= b ? [a, b] : [b, a];
            setCheckedIds((prev) => {
              const next = new Set(prev);
              for (const id of orderedIds.slice(lo, hi + 1)) next.add(id);
              return next;
            });
            setLastCheckedId(sessionId);
            return;
          }
        }
        setCheckedIds((prev) => {
          const next = new Set(prev);
          if (next.has(sessionId)) next.delete(sessionId);
          else next.add(sessionId);
          return next;
        });
        setLastCheckedId(sessionId);
      };

      const toggleCheckMany = (sessionIds: readonly string[]) => {
        if (sessionIds.length === 0) return;
        setCheckedIds((prev) => {
          const next = new Set(prev);
          const allChecked = sessionIds.every((id) => next.has(id));
          if (allChecked) {
            for (const id of sessionIds) next.delete(id);
          } else {
            for (const id of sessionIds) next.add(id);
          }
          return next;
        });
      };

      const runSearch = async (
        q: string,
        curDirOnly: boolean,
        archived: boolean,
        stFilter: "tbc" | "all" | "done",
        doneList: readonly string[],
        llmFilter: { reasons: Map<string, string> } | null,
        lim: number,
      ) => {
        const seq = ++searchSeq;
        setLoading(true);
        setError(null);
        try {
          const dir = currentDir();
          const onlyIds = llmFilter
            ? [...llmFilter.reasons.keys()]
            : stFilter === "done"
              ? doneList
              : undefined;
          const excludeIds = !llmFilter && stFilter === "tbc" ? doneList : undefined;

          const res = (await ctx.client.rpc(SessionSearchRpc).search({
            query: q,
            directory: curDirOnly && dir ? dir : undefined,
            includeArchived: archived,
            onlySessionIds: onlyIds,
            excludeSessionIds: excludeIds,
            limit: lim,
            offset: 0,
          })) as SearchSessionsOutput;
          if (seq !== searchSeq) return;
          setResult(res);
          if (!selectedSessionId() || !res.items.some((i) => i.sessionId === selectedSessionId())) {
            setSelectedSessionId(res.items[0]?.sessionId);
          }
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
        const stFilter = statusFilter();
        const doneList = ctx.stores.doneSessions.value.ids;
        const llmFilter = llmInfo();
        const lim = limit();
        const _tabsRefresh = ctx.tabs.list().length;
        void _tabsRefresh;
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(
          () => {
            void runSearch(q, curDir, arch, stFilter, doneList, llmFilter, lim);
          },
          q ? 110 : 0,
        );
      });

      onCleanup(() => clearTimeout(debounceTimer));

      let forceSyncPromptsBeforeLoad = false;
      createEffect(() => {
        const preview = showPrompts();
        const item = selectedItem();
        const _force = promptsForceSeq();
        void _force;
        if (!preview || !item || viewMode() !== "sessions") {
          setPrompts([]);
          return;
        }
        const doForceSync = forceSyncPromptsBeforeLoad;
        forceSyncPromptsBeforeLoad = false;
        const seq = ++promptSeq;
        setPromptsLoading(true);
        void (doForceSync
          ? ctx.client.rpc(SessionSearchRpc).refresh({})
          : Promise.resolve(null)
        )
          .then(() => ctx.client.rpc(SessionSearchRpc).prompts({ sessionId: item.sessionId }))
          .then((res) => {
            if (seq !== promptSeq) return;
            const typed = res as { prompts: readonly SessionPromptEntry[] };
            setPrompts(typed.prompts);
          })
          .catch((err) => {
            if (seq === promptSeq) {
              setPrompts([]);
              setError(err instanceof Error ? err.message : String(err));
            }
          })
          .finally(() => {
            if (seq === promptSeq) setPromptsLoading(false);
          });
      });

      const refreshPromptsPreview = () => {
        forceSyncPromptsBeforeLoad = true;
        setPromptsForceSeq((n) => n + 1);
      };

      const openSelected = (item?: SessionSearchItem) => {
        const target = item ?? selectedItem();
        if (!target) return;
        openSessionsList([{ id: target.sessionId }]);
        props.onRequestClose?.();
      };

      const openChecked = () => {
        const list = checkedSessions();
        if (list.length === 0) return;
        openSessionsList(list);
        if (!isDialog) setCheckedIds(new Set<string>());
        props.onRequestClose?.();
      };

      const bookmarkChecked = () => {
        const list = checkedSessions();
        if (list.length === 0) return;
        startInlineBookmark(list, () => setCheckedIds(new Set<string>()));
      };

      const handleRefresh = async () => {
        setRefreshing(true);
        setError(null);
        try {
          await ctx.client.rpc(SessionSearchRpc).refresh({});
          revealedFor = undefined;
          await runSearch(
            query(),
            scopeCurrentDir(),
            includeArchived(),
            statusFilter(),
            ctx.stores.doneSessions.value.ids,
            llmInfo(),
            limit(),
          );
        } catch (err) {
          setError(err instanceof Error ? err.message : String(err));
        } finally {
          setRefreshing(false);
        }
      };

      props.registerRefresh?.(handleRefresh);
      createEffect(() => props.onRefreshingChange?.(refreshing()));
      onCleanup(() => props.onRefreshingChange?.(false));

      const handleFindUnfinishedLlm = async () => {
        setLlmLoading(true);
        setError(null);
        try {
          const dir = currentDir();
          const res = (await ctx.client.rpc(SessionSearchRpc).findUnfinished({
            excludeSessionIds: ctx.stores.doneSessions.value.ids,
            directory: scopeCurrentDir() && dir ? dir : undefined,
            includeArchived: includeArchived(),
            limit: 120,
          })) as FindUnfinishedOutput;
          const reasons = new Map<string, string>();
          for (const m of res.matches) {
            reasons.set(m.sessionId, m.reason);
          }
          setLlmInfo({
            scanned: res.scanned,
            model: res.model,
            reasons,
          });
          setViewMode("sessions");
        } catch (err) {
          setError(err instanceof Error ? err.message : String(err));
        } finally {
          setLlmLoading(false);
        }
      };

      const openRowContextMenu = (
        e: MouseEvent,
        clickedSession: BookmarkedSession,
        tabKey?: string,
      ) => {
        e.preventDefault();
        e.stopPropagation();
        const checked = checkedIds();
        let targets: BookmarkedSession[];
        let targetTabKeys: string[] | undefined;
        if (checked.size > 0 && checked.has(clickedSession.id)) {
          targets = checkedSessions();
          if (viewMode() === "openTabs") {
            targetTabKeys = openTabsList()
              .filter((t) => checked.has(t.session.id))
              .map((t) => t.tabKey);
          }
        } else {
          targets = [clickedSession];
          if (tabKey) targetTabKeys = [tabKey];
        }
        setCtxMenu({
          x: e.clientX,
          y: e.clientY,
          source: isDialog ? "dialog" : "pane",
          sessions: targets,
          tabKeys: targetTabKeys,
          showOpenAction: viewMode() === "sessions",
          showCloseTabsAction: viewMode() === "openTabs",
          onDone: () => setCheckedIds(new Set<string>()),
        });
      };

      interface TreeNavEntry {
        readonly navId: string;
        readonly kind: "node" | "session";
        readonly nodeKey?: string;
        readonly sessionId?: string;
        readonly parentNavId?: string;
        readonly firstChildNavId?: string;
        readonly sessionIds: readonly string[];
      }

      const treeNavEntries = createMemo<TreeNavEntry[]>(() => {
        const out: TreeNavEntry[] = [];
        for (const y of tree()) {
          const yNav = `node:${y.key}`;
          const ySessions = y.months.flatMap((m) => m.days.flatMap((d) => d.items.map((i) => i.sessionId)));
          const firstMonthNav = y.months[0] ? `node:${y.months[0].key}` : undefined;
          out.push({
            navId: yNav,
            kind: "node",
            nodeKey: y.key,
            parentNavId: undefined,
            firstChildNavId: firstMonthNav,
            sessionIds: ySessions,
          });
          if (!isNodeOpen(y.key)) continue;
          for (const m of y.months) {
            const mNav = `node:${m.key}`;
            const mSessions = m.days.flatMap((d) => d.items.map((i) => i.sessionId));
            const firstDayNav = m.days[0] ? `node:${m.days[0].key}` : undefined;
            out.push({
              navId: mNav,
              kind: "node",
              nodeKey: m.key,
              parentNavId: yNav,
              firstChildNavId: firstDayNav,
              sessionIds: mSessions,
            });
            if (!isNodeOpen(m.key)) continue;
            for (const d of m.days) {
              const dNav = `node:${d.key}`;
              const dSessions = d.items.map((i) => i.sessionId);
              const firstSesNav = d.items[0] ? `ses:${d.items[0].sessionId}` : undefined;
              out.push({
                navId: dNav,
                kind: "node",
                nodeKey: d.key,
                parentNavId: mNav,
                firstChildNavId: firstSesNav,
                sessionIds: dSessions,
              });
              if (!isNodeOpen(d.key)) continue;
              for (const item of d.items) {
                out.push({
                  navId: `ses:${item.sessionId}`,
                  kind: "session",
                  sessionId: item.sessionId,
                  parentNavId: dNav,
                  sessionIds: [item.sessionId],
                });
              }
            }
          }
        }
        return out;
      });

      const treeNavById = createMemo(() => new Map(treeNavEntries().map((e) => [e.navId, e])));

      const activeNavIds = createMemo<string[]>(() => {
        if (viewMode() === "sessions") return treeNavEntries().map((e) => e.navId);
        if (viewMode() === "openTabs") return openTabsList().map((t) => `ses:${t.session.id}`);
        if (viewMode() === "bookmarks") return filteredBookmarkGroups().map((g) => `grp:${g.id}`);
        return [];
      });

      const applyNavFocus = (navId: string) => {
        setFocusedNavId(navId);
        if (navId.startsWith("ses:")) {
          setSelectedSessionId(navId.slice(4));
        } else if (navId.startsWith("grp:")) {
          setSelectedGroupId(navId.slice(4));
        }
        listEl?.querySelector(`[data-nav-id="${navId}"]`)?.scrollIntoView({ block: "nearest" });
      };

      const getCurrentNavId = (): string | undefined => {
        const cur = focusedNavId();
        const ids = activeNavIds();
        if (cur && ids.includes(cur)) return cur;
        if (viewMode() === "bookmarks") {
          const gid = selectedGroupId();
          return gid && ids.includes(`grp:${gid}`) ? `grp:${gid}` : undefined;
        }
        const sid = selectedSessionId();
        return sid && ids.includes(`ses:${sid}`) ? `ses:${sid}` : undefined;
      };

      const getViewportEdgeId = (edge: "first" | "last"): string | undefined => {
        if (!listEl) return undefined;
        const listRect = listEl.getBoundingClientRect();
        const rows = Array.from(listEl.querySelectorAll<HTMLElement>("[data-nav-id]"));
        const visible = rows.filter((el) => {
          const r = el.getBoundingClientRect();
          return r.bottom > listRect.top + 6 && r.top < listRect.bottom - 6;
        });
        if (visible.length === 0) return undefined;
        const fully = visible.filter((el) => {
          const r = el.getBoundingClientRect();
          return r.top >= listRect.top - 2 && r.bottom <= listRect.bottom + 2;
        });
        const pool = fully.length > 0 ? fully : visible;
        const picked = edge === "first" ? pool[0] : pool[pool.length - 1];
        return picked?.getAttribute("data-nav-id") ?? undefined;
      };

      const isRowInViewport = (navId: string | undefined): boolean => {
        if (!navId || !listEl) return false;
        const el = listEl.querySelector<HTMLElement>(`[data-nav-id="${navId}"]`);
        if (!el) return false;
        const listRect = listEl.getBoundingClientRect();
        const r = el.getBoundingClientRect();
        return r.bottom > listRect.top + 4 && r.top < listRect.bottom - 4;
      };

      const moveSelection = (delta: number) => {
        const ids = activeNavIds();
        if (ids.length === 0) return;

        const activeEl = document.activeElement as HTMLElement | null;
        if (activeEl && (activeEl.tagName === "INPUT" || activeEl.tagName === "TEXTAREA")) {
          listEl?.focus({ preventScroll: true });
        }

        const currentNavId = getCurrentNavId();
        const jumpEdge =
          (delta > 0 && pendingPageJump === "down") || (delta > 0 && !isRowInViewport(currentNavId))
            ? "first"
            : (delta < 0 && pendingPageJump === "up") || (delta < 0 && !isRowInViewport(currentNavId))
              ? "last"
              : null;
        pendingPageJump = null;

        if (jumpEdge) {
          const edgeId = getViewportEdgeId(jumpEdge);
          if (edgeId) {
            applyNavFocus(edgeId);
            return;
          }
        }

        const cur = currentNavId ? ids.indexOf(currentNavId) : -1;
        const nextIdx =
          cur === -1
            ? delta > 0
              ? 0
              : ids.length - 1
            : (cur + delta + ids.length) % ids.length;
        applyNavFocus(ids[nextIdx]);
      };

      const handleKeyEvent = (e: KeyboardEvent) => {
        const target = e.target as HTMLElement | null;
        const isTypingInput =
          target?.tagName === "INPUT" &&
          (target as HTMLInputElement).type !== "checkbox" &&
          (target as HTMLInputElement).type !== "button";
        const isTextArea = target?.tagName === "TEXTAREA";
        const inTextField = isTypingInput || isTextArea;

        if (e.key === "Escape") {
          if (ctxMenu()) {
            e.preventDefault();
            e.stopPropagation();
            closeCtxMenu();
            return;
          }
          if (inlineBookmark()) {
            e.preventDefault();
            e.stopPropagation();
            setInlineBookmark(null);
            return;
          }
          if (renamingGroupId()) {
            e.preventDefault();
            e.stopPropagation();
            setRenamingGroupId(null);
            return;
          }
          if (viewMode() === "bookmarks" && bookmarkQuery().trim().length > 0) {
            e.preventDefault();
            e.stopPropagation();
            setBookmarkQuery("");
            return;
          }
          if (query().trim().length > 0) {
            e.preventDefault();
            e.stopPropagation();
            setQuery("");
            return;
          }
          return;
        }

        if (target?.closest?.(".oss-inline-box")) return;

        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "f") {
          e.preventDefault();
          e.stopPropagation();
          const searchInput = rootEl?.querySelector<HTMLInputElement>(".oss-search-wrap input");
          searchInput?.focus();
          searchInput?.select();
          return;
        }

        if (e.ctrlKey && !e.altKey && !e.metaKey && e.key === "Tab") {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation?.();
          const order = ["sessions", "openTabs", "bookmarks"] as const;
          const idx = order.indexOf(viewMode());
          const next = order[(idx + (e.shiftKey ? -1 : 1) + order.length) % order.length];
          setCheckedIds(new Set<string>());
          setViewMode(next);
          queueMicrotask(() => {
            if (!rootEl) return;
            const active = document.activeElement;
            if (!active || !rootEl.contains(active)) {
              (listEl ?? rootEl).focus({ preventScroll: true });
            }
          });
          return;
        }

        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "r") {
          e.preventDefault();
          e.stopPropagation();
          void handleRefresh();
          return;
        }

        if (e.altKey && !e.ctrlKey && !e.metaKey) {
          const k = e.key.toLowerCase();
          if (k === "1") {
            e.preventDefault();
            e.stopPropagation();
            setCheckedIds(new Set<string>());
            setViewMode("sessions");
            return;
          }
          if (k === "2") {
            e.preventDefault();
            e.stopPropagation();
            setCheckedIds(new Set<string>());
            setViewMode("openTabs");
            return;
          }
          if (k === "3") {
            e.preventDefault();
            e.stopPropagation();
            setCheckedIds(new Set<string>());
            setViewMode("bookmarks");
            return;
          }
          if (k === "w") {
            e.preventDefault();
            e.stopPropagation();
            setCheckedIds(new Set<string>());
            setViewMode((v) =>
              v === "sessions" ? "openTabs" : v === "openTabs" ? "bookmarks" : "sessions",
            );
            return;
          }
          if (k === "b") {
            e.preventDefault();
            e.stopPropagation();
            startInlineBookmark(getCurrentOpenBookmarkedSessions());
            return;
          }
          if (k === "u") {
            e.preventDefault();
            e.stopPropagation();
            if (llmInfo()) setLlmInfo(null);
            else void handleFindUnfinishedLlm();
            return;
          }
          if (k === "l" && viewMode() === "sessions") {
            if ((result()?.total ?? 0) > items().length) {
              e.preventDefault();
              e.stopPropagation();
              setLimit((n) => n + 500);
            }
            return;
          }
          if (k === "s") {
            e.preventDefault();
            e.stopPropagation();
            setStatusFilter((s) => (s === "tbc" ? "all" : s === "all" ? "done" : "tbc"));
            return;
          }
          if (k === "p" && currentDir()) {
            e.preventDefault();
            e.stopPropagation();
            setScopeCurrentDir((v) => !v);
            return;
          }
          if (k === "h") {
            e.preventDefault();
            e.stopPropagation();
            setIncludeArchived((v) => !v);
            return;
          }
          if (k === "e") {
            e.preventDefault();
            e.stopPropagation();
            setToggles({});
            setAllMode((m) => (m === "expanded" ? "collapsed" : "expanded"));
            return;
          }
          if (k === "i" && viewMode() === "sessions") {
            e.preventDefault();
            e.stopPropagation();
            if (isDialog) {
              setShowPrompts((v) => !v);
            } else {
              const sel = selectedItem();
              if (sel) {
                openSessionPromptsDialog({
                  id: sel.sessionId,
                  title: sel.title,
                  directory: sel.directory,
                });
              }
            }
            return;
          }
          if (k === "g" && checkedIds().size > 0) {
            e.preventDefault();
            e.stopPropagation();
            bookmarkChecked();
            return;
          }
          if (k === "m" && checkedIds().size > 0) {
            e.preventDefault();
            e.stopPropagation();
            markSessionsDone([...checkedIds()], true);
            setCheckedIds(new Set<string>());
            return;
          }
          if (k === "t" && checkedIds().size > 0) {
            e.preventDefault();
            e.stopPropagation();
            markSessionsDone([...checkedIds()], false);
            setCheckedIds(new Set<string>());
            return;
          }
          if (k === "c") {
            if (viewMode() === "bookmarks") {
              const grp = getActiveBookmarkGroup();
              if (grp) {
                e.preventDefault();
                e.stopPropagation();
                closeBookmarkGroup(grp);
              }
              return;
            }
            if (viewMode() === "openTabs" && checkedIds().size > 0) {
              e.preventDefault();
              e.stopPropagation();
              const set = checkedIds();
              for (const t of openTabsList()) {
                if (set.has(t.session.id)) ctx.tabs.close(t.tabKey);
              }
              setCheckedIds(new Set<string>());
              return;
            }
          }
          if ((k === "=" || k === "+") && viewMode() === "bookmarks") {
            const grp = getActiveBookmarkGroup();
            if (grp) {
              e.preventDefault();
              e.stopPropagation();
              addSessionsToGroup(grp.id, getCurrentOpenBookmarkedSessions());
            }
            return;
          }
          if (k === "0" && checkedIds().size > 0) {
            e.preventDefault();
            e.stopPropagation();
            setCheckedIds(new Set<string>());
            return;
          }
        }

        if (e.key === "F2" && viewMode() === "bookmarks") {
          const grp = getActiveBookmarkGroup();
          if (grp) {
            e.preventDefault();
            e.stopPropagation();
            setRenamingGroupId(grp.id);
            setRenameGroupText(grp.name);
          }
          return;
        }

        if (e.key === "Delete" && !inTextField && viewMode() === "bookmarks") {
          const grp = getActiveBookmarkGroup();
          if (grp) {
            e.preventDefault();
            e.stopPropagation();
            ctx.stores.bookmarks.update((draft) => {
              draft.groups = draft.groups.filter((x) => x.id !== grp.id);
            });
          }
          return;
        }

        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "a" && !inTextField) {
          const ids =
            viewMode() === "sessions"
              ? visibleItems().map((i) => i.sessionId)
              : viewMode() === "openTabs"
                ? openTabsList().map((t) => t.session.id)
                : [];
          if (ids.length > 0) {
            e.preventDefault();
            e.stopPropagation();
            toggleCheckMany(ids);
          }
          return;
        }

        if (e.key === "ArrowLeft" && !inTextField && viewMode() === "sessions") {
          const cur = getCurrentNavId();
          const entry = cur ? treeNavById().get(cur) : undefined;
          if (!entry) return;
          e.preventDefault();
          e.stopPropagation();
          if (entry.kind === "node" && entry.nodeKey) {
            if (isNodeOpen(entry.nodeKey)) {
              setToggles((prev) => ({ ...prev, [entry.nodeKey!]: false }));
            } else if (entry.parentNavId) {
              applyNavFocus(entry.parentNavId);
            }
          } else if (entry.parentNavId) {
            applyNavFocus(entry.parentNavId);
          }
          return;
        }

        if (e.key === "ArrowRight" && !inTextField && viewMode() === "sessions") {
          const cur = getCurrentNavId();
          const entry = cur ? treeNavById().get(cur) : undefined;
          if (!entry) return;
          e.preventDefault();
          e.stopPropagation();
          if (entry.kind === "node" && entry.nodeKey) {
            if (!isNodeOpen(entry.nodeKey)) {
              setToggles((prev) => ({ ...prev, [entry.nodeKey!]: true }));
            } else if (entry.firstChildNavId) {
              applyNavFocus(entry.firstChildNavId);
            }
          }
          return;
        }

        if (e.key === "PageDown") {
          if (listEl) {
            e.preventDefault();
            e.stopPropagation();
            const step = Math.max(100, listEl.clientHeight - 40);
            listEl.scrollTop = Math.min(
              listEl.scrollHeight - listEl.clientHeight,
              listEl.scrollTop + step,
            );
            pendingPageJump = "down";
            const activeEl = document.activeElement as HTMLElement | null;
            if (activeEl && (activeEl.tagName === "INPUT" || activeEl.tagName === "TEXTAREA")) {
              listEl.focus({ preventScroll: true });
            }
          }
          return;
        }

        if (e.key === "PageUp") {
          if (listEl) {
            e.preventDefault();
            e.stopPropagation();
            const step = Math.max(100, listEl.clientHeight - 40);
            listEl.scrollTop = Math.max(0, listEl.scrollTop - step);
            pendingPageJump = "up";
            const activeEl = document.activeElement as HTMLElement | null;
            if (activeEl && (activeEl.tagName === "INPUT" || activeEl.tagName === "TEXTAREA")) {
              listEl.focus({ preventScroll: true });
            }
          }
          return;
        }

        if (
          e.key === "ArrowDown" ||
          ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === "n")
        ) {
          e.preventDefault();
          e.stopPropagation();
          moveSelection(1);
          return;
        }

        if (
          e.key === "ArrowUp" ||
          ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === "p")
        ) {
          e.preventDefault();
          e.stopPropagation();
          moveSelection(-1);
          return;
        }

        if (e.key === "Home" && !inTextField) {
          const ids = activeNavIds();
          if (ids.length > 0) {
            e.preventDefault();
            e.stopPropagation();
            pendingPageJump = null;
            applyNavFocus(ids[0]);
          }
          return;
        }

        if (e.key === "End" && !inTextField) {
          const ids = activeNavIds();
          if (ids.length > 0) {
            e.preventDefault();
            e.stopPropagation();
            pendingPageJump = null;
            applyNavFocus(ids[ids.length - 1]);
          }
          return;
        }

        if (e.code === "Space" && (!inTextField || e.ctrlKey || e.metaKey)) {
          if (viewMode() === "sessions") {
            const cur = getCurrentNavId();
            const entry = cur ? treeNavById().get(cur) : undefined;
            if (entry?.kind === "node") {
              e.preventDefault();
              e.stopPropagation();
              toggleCheckMany(entry.sessionIds);
              return;
            }
            const sid = entry?.sessionId ?? selectedSessionId() ?? visibleItems()[0]?.sessionId;
            if (sid) {
              e.preventDefault();
              e.stopPropagation();
              toggleCheck(sid, e.shiftKey);
            }
            return;
          }
          if (viewMode() === "openTabs") {
            const cur = getCurrentNavId();
            const sid = cur?.startsWith("ses:") ? cur.slice(4) : selectedSessionId() ?? openTabsList()[0]?.session.id;
            if (sid) {
              e.preventDefault();
              e.stopPropagation();
              toggleCheck(sid, e.shiftKey);
            }
          }
          return;
        }

        if (e.key === "Enter" && !e.isComposing) {
          e.preventDefault();
          e.stopPropagation();
          if (viewMode() === "bookmarks") {
            const grp = getActiveBookmarkGroup();
            if (grp) {
              openSessionsList(grp.sessions, e.shiftKey);
              props.onRequestClose?.();
            }
            return;
          }
          if (viewMode() === "sessions") {
            const cur = getCurrentNavId();
            const entry = cur ? treeNavById().get(cur) : undefined;
            if (entry?.kind === "node" && entry.nodeKey && checkedIds().size === 0) {
              toggleNode(entry.nodeKey);
              return;
            }
          }
          if (checkedIds().size > 0) {
            openChecked();
          } else if (viewMode() === "openTabs") {
            const sid = selectedSessionId() ?? openTabsList()[0]?.session.id;
            const tab = openTabsList().find((t) => t.session.id === sid);
            if (tab) {
              ctx.tabs.focus(tab.tabKey);
              props.onRequestClose?.();
            }
          } else {
            openSelected();
          }
        }
      };

      if (isDialog) {
        document.addEventListener("keydown", handleKeyEvent, true);
        onCleanup(() => document.removeEventListener("keydown", handleKeyEvent, true));

        const isOurDialogTopmost = (): boolean => {
          if (!rootEl || !rootEl.isConnected) return false;
          const ourLayer = rootEl.closest("[data-dialog-layer]");
          if (!ourLayer) return false;
          const allLayers = document.querySelectorAll("[data-dialog-layer]");
          return allLayers.length > 0 && allLayers[allLayers.length - 1] === ourLayer;
        };

        const onGuardFocusIn = (e: FocusEvent) => {
          if (!isOurDialogTopmost()) return;
          const dialogContent = rootEl?.closest('[data-slot="dialog-content"]');
          if (!dialogContent) return;
          const target = e.target;
          if (target instanceof Node) {
            if (dialogContent.contains(target)) return;
            if (target instanceof Element && target.closest(".oss-ctx-menu")) return;
          }
          e.stopImmediatePropagation();
          queueMicrotask(() => {
            if (!isOurDialogTopmost()) return;
            const targetFocus =
              (listEl && listEl.isConnected ? listEl : rootEl) ??
              dialogContent.querySelector<HTMLElement>("input, button");
            targetFocus?.focus({ preventScroll: true });
          });
        };

        const onGuardFocusOutside = (e: Event) => {
          if (!isOurDialogTopmost()) return;
          e.preventDefault();
          e.stopImmediatePropagation();
        };

        document.addEventListener("focusin", onGuardFocusIn, true);
        document.addEventListener("interactOutside.focusOutside", onGuardFocusOutside, true);
        onCleanup(() => {
          document.removeEventListener("focusin", onGuardFocusIn, true);
          document.removeEventListener("interactOutside.focusOutside", onGuardFocusOutside, true);
        });
      }

      props.renderFooterActions?.({
        viewMode,
        checkedCount: () => checkedIds().size,
        selectedItem,
        showPrompts,
        togglePrompts: () => setShowPrompts((v) => !v),
        openSelected: () => openSelected(),
        openChecked,
      });

      return (
        <div
          class={isDialog ? "oss-root" : "oss-pane-root"}
          ref={rootEl}
          tabIndex={-1}
          onKeyDown={!isDialog ? handleKeyEvent : undefined}
        >
          <div class="oss-nav-tabs">
            <div class="oss-nav-pills">
              <ui.Button
                size="small"
                variant={viewMode() === "sessions" ? "contrast" : "ghost"}
                icon="calendar"
                onClick={() => {
                  setCheckedIds(new Set<string>());
                  setViewMode("sessions");
                }}
              >
                {isDialog ? "Sessions (YY/MM/DD)" : "Sessions"}
                <span class="oss-kbd">Alt+1</span>
              </ui.Button>
              <ui.Button
                size="small"
                variant={viewMode() === "openTabs" ? "contrast" : "ghost"}
                icon="sessions-stack"
                onClick={() => {
                  setCheckedIds(new Set<string>());
                  setViewMode("openTabs");
                }}
              >
                {isDialog ? `Open tabs (${openTabsList().length})` : `Open (${openTabsList().length})`}
                <span class="oss-kbd">Alt+2</span>
              </ui.Button>
              <ui.Button
                size="small"
                variant={viewMode() === "bookmarks" ? "contrast" : "ghost"}
                icon="pin"
                onClick={() => {
                  setCheckedIds(new Set<string>());
                  setViewMode("bookmarks");
                }}
              >
                {`Labels (${bookmarkGroups().length})`}
                <span class="oss-kbd">Alt+3</span>
              </ui.Button>
            </div>
            <ui.Button
              size="small"
              variant="neutral"
              icon="plus"
              onClick={() => startInlineBookmark(getCurrentOpenBookmarkedSessions())}
            >
              {isDialog
                ? `Bookmark all open (${getCurrentOpenBookmarkedSessions().length})`
                : `Bookmark (${getCurrentOpenBookmarkedSessions().length})`}
              <span class="oss-kbd">Alt+B</span>
            </ui.Button>
          </div>

          <Show when={inlineBookmark()}>
            {(draft) => (
              <div class="oss-inline-box" ref={inlineBoxEl}>
                <span style={{ "font-size": "12px", "font-weight": "600" }}>
                  Save {draft().sessions.length} session(s):
                </span>
                <div class="oss-inline-input-wrap">
                  <ui.TextInput
                    label="Tab group name"
                    placeholder="Group name (e.g. vedAH-svara)"
                    value={inlineBookmarkName()}
                    onInput={setInlineBookmarkName}
                    onSubmit={(v) => {
                      if (saveBookmarkGroupSync(v, draft().sessions)) {
                        draft().onSaved?.();
                        setInlineBookmark(null);
                      }
                    }}
                    autofocus
                  />
                </div>
                <ui.Button
                  size="small"
                  variant="contrast"
                  icon="check"
                  disabled={!inlineBookmarkName().trim()}
                  onClick={() => {
                    if (saveBookmarkGroupSync(inlineBookmarkName(), draft().sessions)) {
                      draft().onSaved?.();
                      setInlineBookmark(null);
                    }
                  }}
                >
                  Save
                  <span class="oss-kbd">Enter</span>
                </ui.Button>
                <ui.Button
                  size="small"
                  variant="ghost"
                  icon="close"
                  onClick={() => setInlineBookmark(null)}
                >
                  Cancel
                  <span class="oss-kbd">Esc</span>
                </ui.Button>
              </div>
            )}
          </Show>

          <Show when={viewMode() === "sessions"}>
            <div class="oss-toolbar">
              <div class="oss-search-wrap">
                <ui.TextInput
                  label="Search sessions and prompts"
                  placeholder={isDialog ? "Search titles, prompts, folder, or ses_... ID (Ctrl+F)" : "Search titles & prompts… (Ctrl+F)"}
                  type="search"
                  value={query()}
                  onInput={(v) => {
                    setToggles({});
                    setLimit(500);
                    setQuery(v);
                  }}
                  autofocus={isDialog}
                />
              </div>
              <div class="oss-controls">
                <ui.Button
                  size="small"
                  variant={llmInfo() ? "contrast" : "neutral"}
                  icon="bolt"
                  busy={llmLoading()}
                  onClick={() => void handleFindUnfinishedLlm()}
                >
                  {isDialog ? "Find unfinished (LLM)" : "Unfinished"}
                  <span class="oss-kbd">Alt+U</span>
                </ui.Button>
                <ui.Button
                  size="small"
                  variant={statusFilter() === "tbc" ? "contrast" : "neutral"}
                  icon="checklist"
                  onClick={() =>
                    setStatusFilter((s) => (s === "tbc" ? "all" : s === "all" ? "done" : "tbc"))
                  }
                >
                  {statusFilter() === "tbc"
                    ? "TBC"
                    : statusFilter() === "done"
                      ? "Done"
                      : "All"}
                  <span class="oss-kbd">Alt+S</span>
                </ui.Button>
                <Show when={currentDir()}>
                  <ui.Button
                    size="small"
                    variant={scopeCurrentDir() ? "contrast" : "neutral"}
                    icon="folder"
                    onClick={() => setScopeCurrentDir((v) => !v)}
                  >
                    {scopeCurrentDir() ? "Folder" : "All dirs"}
                    <span class="oss-kbd">Alt+P</span>
                  </ui.Button>
                </Show>
                <ui.Button
                  size="small"
                  variant={includeArchived() ? "contrast" : "neutral"}
                  icon="archive"
                  onClick={() => setIncludeArchived((v) => !v)}
                >
                  {includeArchived() ? "Arch: on" : "Arch: off"}
                  <span class="oss-kbd">Alt+H</span>
                </ui.Button>
                <ui.Button
                  size="small"
                  variant="ghost"
                  icon={allMode() === "expanded" ? "collapse" : "expand"}
                  onClick={() => {
                    setToggles({});
                    setAllMode((m) => (m === "expanded" ? "collapsed" : "expanded"));
                  }}
                >
                  {allMode() === "expanded" ? "Collapse" : "Expand"}
                  <span class="oss-kbd">Alt+E</span>
                </ui.Button>
                <ui.Button
                  size="small"
                  variant="ghost"
                  icon="refresh"
                  busy={refreshing()}
                  onClick={() => void handleRefresh()}
                >
                  {isDialog ? "Refresh" : ""}
                  <span class="oss-kbd">Ctrl+R</span>
                </ui.Button>
              </div>
            </div>

            <Show when={llmInfo()}>
              {(info) => (
                <div class="oss-llm-bar">
                  <span>
                    LLM: <strong>{info().reasons.size}</strong> unfinished ({info().scanned} scanned)
                  </span>
                  <ui.Button
                    size="small"
                    variant="ghost"
                    icon="close"
                    onClick={() => setLlmInfo(null)}
                  >
                    Clear
                    <span class="oss-kbd">Alt+U</span>
                  </ui.Button>
                </div>
              )}
            </Show>

            <Show when={checkedIds().size > 0}>
              <div class="oss-bulk-bar">
                <span>
                  <strong>{checkedIds().size}</strong> selected
                </span>
                <ui.Button size="small" variant="contrast" icon="arrow-up-right" onClick={openChecked}>
                  Open {checkedIds().size}
                  <span class="oss-kbd">Enter</span>
                </ui.Button>
                <ui.Button size="small" variant="neutral" icon="pin" onClick={bookmarkChecked}>
                  Group
                  <span class="oss-kbd">Alt+G</span>
                </ui.Button>
                <ui.Button
                  size="small"
                  variant="neutral"
                  icon="circle-check"
                  onClick={() => {
                    markSessionsDone([...checkedIds()], true);
                    setCheckedIds(new Set<string>());
                  }}
                >
                  Done
                  <span class="oss-kbd">Alt+M</span>
                </ui.Button>
                <ui.Button
                  size="small"
                  variant="neutral"
                  icon="clock"
                  onClick={() => {
                    markSessionsDone([...checkedIds()], false);
                    setCheckedIds(new Set<string>());
                  }}
                >
                  TBC
                  <span class="oss-kbd">Alt+T</span>
                </ui.Button>
                <ui.Button
                  size="small"
                  variant="ghost"
                  icon="close"
                  onClick={() => setCheckedIds(new Set<string>())}
                >
                  Clear
                  <span class="oss-kbd">Alt+0</span>
                </ui.Button>
              </div>
            </Show>

            <div class="oss-meta-bar">
              <span>
                <Show when={result()} fallback="Indexing…">
                  {(r) =>
                    isDialog
                      ? `Showing ${r().items.length} of ${r().total} matches (${r().indexedSessions} sessions · ${r().indexedPrompts} user prompts · ${doneSet().size} done)`
                      : `${r().items.length}/${r().total} · ${r().indexedPrompts} prompts · ${doneSet().size} done`
                  }
                </Show>
              </span>
              <div style={{ display: "flex", "align-items": "center", gap: "6px" }}>
                <Show when={visibleItems().length > 0}>
                  <ui.Button
                    size="small"
                    variant="ghost"
                    icon="checklist"
                    onClick={() => toggleCheckMany(visibleItems().map((i) => i.sessionId))}
                  >
                    {visibleItems().every((i) => checkedIds().has(i.sessionId))
                      ? "None"
                      : "Select all"}
                    <span class="oss-kbd">Ctrl+A</span>
                  </ui.Button>
                </Show>
                <Show when={loading()}>
                  <ui.Loader size="small" />
                </Show>
              </div>
            </div>

            <Show when={error()}>
              {(msg) => (
                <div class="oss-empty">
                  Failed: {msg()}
                </div>
              )}
            </Show>

            <div class="oss-body">
              <div class="oss-list" ref={listEl} tabIndex={-1}>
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
                        No sessions matched the current filter.
                      </div>
                    }
                  >
                    <For each={tree()}>
                      {(yNode) => {
                        const yOpen = () => isNodeOpen(yNode.key);
                        return (
                          <div class="oss-tree-group">
                            <div class="oss-tree-hdr-row">
                              <button
                                type="button"
                                class="oss-tree-hdr"
                                data-nav-id={`node:${yNode.key}`}
                                data-active={focusedNavId() === `node:${yNode.key}` ? "true" : "false"}
                                onMouseEnter={() => setFocusedNavId(`node:${yNode.key}`)}
                                onClick={() => {
                                  setFocusedNavId(`node:${yNode.key}`);
                                  toggleNode(yNode.key);
                                }}
                              >
                                <ui.Icon name={yOpen() ? "chevron-down" : "chevron-right"} size="small" />
                                <span class="oss-tree-hdr-label">{yNode.yy}/</span>
                                <span class="oss-tree-hdr-sub">{yNode.fullYear}</span>
                                <span class="oss-tree-count">{yNode.count}</span>
                              </button>
                            </div>
                            <Show when={yOpen()}>
                              <div class="oss-tree-children">
                                <For each={yNode.months}>
                                  {(mNode) => {
                                    const mOpen = () => isNodeOpen(mNode.key);
                                    return (
                                      <div class="oss-tree-group">
                                        <div class="oss-tree-hdr-row">
                                          <button
                                            type="button"
                                            class="oss-tree-hdr"
                                            data-nav-id={`node:${mNode.key}`}
                                            data-active={focusedNavId() === `node:${mNode.key}` ? "true" : "false"}
                                            onMouseEnter={() => setFocusedNavId(`node:${mNode.key}`)}
                                            onClick={() => {
                                              setFocusedNavId(`node:${mNode.key}`);
                                              toggleNode(mNode.key);
                                            }}
                                          >
                                            <ui.Icon name={mOpen() ? "chevron-down" : "chevron-right"} size="small" />
                                            <span class="oss-tree-hdr-label">{mNode.key}/</span>
                                            <span class="oss-tree-hdr-sub">{mNode.monthName}</span>
                                            <span class="oss-tree-count">{mNode.count}</span>
                                          </button>
                                        </div>
                                        <Show when={mOpen()}>
                                          <div class="oss-tree-children">
                                            <For each={mNode.days}>
                                              {(dNode) => {
                                                const dOpen = () => isNodeOpen(dNode.key);
                                                const dayIds = () => dNode.items.map((i) => i.sessionId);
                                                return (
                                                  <div class="oss-tree-group">
                                                    <div class="oss-tree-hdr-row">
                                                      <input
                                                        type="checkbox"
                                                        class="oss-check"
                                                        title={`Select all ${dNode.items.length} sessions on ${dNode.key}`}
                                                        checked={dayIds().length > 0 && dayIds().every((id) => checkedIds().has(id))}
                                                        onChange={() => toggleCheckMany(dayIds())}
                                                      />
                                                      <button
                                                        type="button"
                                                        class="oss-tree-hdr"
                                                        data-nav-id={`node:${dNode.key}`}
                                                        data-active={focusedNavId() === `node:${dNode.key}` ? "true" : "false"}
                                                        onMouseEnter={() => setFocusedNavId(`node:${dNode.key}`)}
                                                        onClick={() => {
                                                          setFocusedNavId(`node:${dNode.key}`);
                                                          toggleNode(dNode.key);
                                                        }}
                                                      >
                                                        <ui.Icon name={dOpen() ? "chevron-down" : "chevron-right"} size="small" />
                                                        <span class="oss-tree-hdr-label">{dNode.key}</span>
                                                        <span class="oss-tree-hdr-sub">{dNode.weekday}</span>
                                                        <span class="oss-tree-count">{dNode.items.length}</span>
                                                      </button>
                                                    </div>
                                                    <Show when={dOpen()}>
                                                      <div class="oss-tree-children">
                                                        <For each={dNode.items}>
                                                          {(item) => {
                                                            const status = () => getSessionStatus(item.sessionId);
                                                            const modelLabel = () => shortModel(item.lastModel);
                                                            const done = () => isSessionDone(item.sessionId);
                                                            const llmReason = () => llmInfo()?.reasons.get(item.sessionId);
                                                            const asBookmarked = (): BookmarkedSession => ({
                                                              server: getBuiltinServerId(),
                                                              id: item.sessionId,
                                                              title: item.title,
                                                              directory: item.directory,
                                                            });
                                                            return (
                                                              <div
                                                                class="oss-row-wrap"
                                                                data-nav-id={`ses:${item.sessionId}`}
                                                                data-session-id={item.sessionId}
                                                                data-active={
                                                                  focusedNavId() === `ses:${item.sessionId}` ||
                                                                  (!focusedNavId()?.startsWith("node:") && selectedItem()?.sessionId === item.sessionId)
                                                                    ? "true"
                                                                    : "false"
                                                                }
                                                                data-checked={checkedIds().has(item.sessionId) ? "true" : "false"}
                                                                onMouseEnter={() => {
                                                                  setFocusedNavId(`ses:${item.sessionId}`);
                                                                  setSelectedSessionId(item.sessionId);
                                                                }}
                                                                onContextMenu={(e) => openRowContextMenu(e, asBookmarked())}
                                                              >
                                                                <div class="oss-check-wrap">
                                                                  <input
                                                                    type="checkbox"
                                                                    class="oss-check"
                                                                    checked={checkedIds().has(item.sessionId)}
                                                                    onClick={(e) => {
                                                                      e.stopPropagation();
                                                                      toggleCheck(item.sessionId, e.shiftKey);
                                                                    }}
                                                                  />
                                                                </div>
                                                                <button
                                                                  type="button"
                                                                  class="oss-row"
                                                                  onClick={(e) => {
                                                                    if (e.shiftKey || e.ctrlKey || e.metaKey) {
                                                                      e.preventDefault();
                                                                      toggleCheck(item.sessionId, e.shiftKey);
                                                                      return;
                                                                    }
                                                                    openSelected(item);
                                                                  }}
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
                                                                    <GroupChips sessionId={item.sessionId} />
                                                                    <span class="oss-dir">{shortDir(item.directory)}</span>
                                                                    <Show when={status() === "running"}>
                                                                      <span class="oss-badge oss-badge-running">running</span>
                                                                    </Show>
                                                                    <Show when={status() === "attention"}>
                                                                      <span class="oss-badge oss-badge-attention">needs input</span>
                                                                    </Show>
                                                                    <Show when={llmReason()}>
                                                                      {(reason) => (
                                                                        <span class="oss-badge oss-badge-llm">
                                                                          LLM: {reason()}
                                                                        </span>
                                                                      )}
                                                                    </Show>
                                                                    <Show when={modelLabel()}>
                                                                      <span class="oss-badge oss-badge-model" title={item.lastModel}>
                                                                        {modelLabel()}
                                                                      </span>
                                                                    </Show>
                                                                    <span class="oss-badge">{item.promptCount}p</span>
                                                                    <Show when={item.archived}>
                                                                      <span class="oss-badge">archived</span>
                                                                    </Show>
                                                                    <Show when={item.outcome === "failed"}>
                                                                      <span class="oss-badge">failed</span>
                                                                    </Show>
                                                                  </div>
                                                                  <Show when={item.snippet && query().trim().length > 0}>
                                                                    <div class="oss-snippet">{item.snippet}</div>
                                                                  </Show>
                                                                </button>
                                                                <div class="oss-row-actions">
                                                                  <button
                                                                    type="button"
                                                                    class={`oss-status-btn ${done() ? "oss-status-done" : ""}`}
                                                                    title={done() ? "Marked Done — click to set To be continued" : "To be continued — click to mark Done"}
                                                                    onClick={(e) => {
                                                                      e.stopPropagation();
                                                                      markSessionsDone([item.sessionId], !done());
                                                                    }}
                                                                  >
                                                                    <ui.Icon name={done() ? "circle-check" : "clock"} size="small" />
                                                                    <span>{done() ? "Done" : "TBC"}</span>
                                                                  </button>
                                                                </div>
                                                              </div>
                                                            );
                                                          }}
                                                        </For>
                                                      </div>
                                                    </Show>
                                                  </div>
                                                );
                                              }}
                                            </For>
                                          </div>
                                        </Show>
                                      </div>
                                    );
                                  }}
                                </For>
                              </div>
                            </Show>
                          </div>
                        );
                      }}
                    </For>
                    <Show when={(result()?.total ?? 0) > items().length}>
                      <div class="oss-footer-row">
                        <ui.Button
                          size="small"
                          variant="neutral"
                          icon="arrow-down-to-line"
                          onClick={() => setLimit((n) => n + 500)}
                        >
                          Load 500 more ({(result()?.total ?? 0) - items().length} remaining)
                          <span class="oss-kbd">Alt+L</span>
                        </ui.Button>
                      </div>
                    </Show>
                  </Show>
                </Show>
              </div>

              <Show when={isDialog && showPrompts()}>
                <div class="oss-preview">
                  <div style={{ display: "flex", "align-items": "center", "justify-content": "space-between", gap: "6px" }}>
                    <span style={{ "font-size": "12px", "font-weight": "600", overflow: "hidden", "text-overflow": "ellipsis", "white-space": "nowrap" }}>
                      {selectedItem()?.title ?? "Prompts"}
                    </span>
                    <ui.Tooltip value="Refresh prompts preview">
                      <ui.IconButton
                        icon="refresh"
                        label="Refresh prompts preview"
                        size="small"
                        variant="ghost"
                        busy={promptsLoading()}
                        onClick={refreshPromptsPreview}
                      />
                    </ui.Tooltip>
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
          </Show>

          <Show when={viewMode() === "openTabs"}>
            <div class="oss-meta-bar">
              <span>
                Select multiple &amp; <strong>right-click</strong> to bookmark into a group.
              </span>
              <Show when={openTabsList().length > 0}>
                <ui.Button
                  size="small"
                  variant="ghost"
                  icon="checklist"
                  onClick={() => toggleCheckMany(openTabsList().map((t) => t.session.id))}
                >
                  {openTabsList().every((t) => checkedIds().has(t.session.id))
                    ? "Unselect all"
                    : "Select all"}
                  <span class="oss-kbd">Ctrl+A</span>
                </ui.Button>
              </Show>
            </div>
            <Show when={checkedIds().size > 0}>
              <div class="oss-bulk-bar">
                <span>
                  <strong>{checkedIds().size}</strong> selected
                </span>
                <ui.Button size="small" variant="contrast" icon="pin" onClick={bookmarkChecked}>
                  Bookmark group…
                  <span class="oss-kbd">Alt+G</span>
                </ui.Button>
                <ui.Button
                  size="small"
                  variant="danger"
                  icon="close"
                  onClick={() => {
                    const set = checkedIds();
                    for (const t of openTabsList()) {
                      if (set.has(t.session.id)) ctx.tabs.close(t.tabKey);
                    }
                    setCheckedIds(new Set<string>());
                  }}
                >
                  Close tabs
                  <span class="oss-kbd">Alt+C</span>
                </ui.Button>
                <ui.Button
                  size="small"
                  variant="ghost"
                  icon="close-small"
                  onClick={() => setCheckedIds(new Set<string>())}
                >
                  Clear
                  <span class="oss-kbd">Alt+0</span>
                </ui.Button>
              </div>
            </Show>
            <div class="oss-list" ref={listEl} tabIndex={-1}>
              <Show
                when={openTabsList().length > 0}
                fallback={<div class="oss-empty">No session tabs currently open.</div>}
              >
                <For each={openTabsList()}>
                  {(entry) => {
                    const status = () => getSessionStatus(entry.session.id);
                    const done = () => isSessionDone(entry.session.id);
                    return (
                      <div
                        class="oss-row-wrap"
                        data-nav-id={`ses:${entry.session.id}`}
                        data-session-id={entry.session.id}
                        data-active={selectedSessionId() === entry.session.id ? "true" : "false"}
                        data-checked={checkedIds().has(entry.session.id) ? "true" : "false"}
                        onMouseEnter={() => {
                          setFocusedNavId(`ses:${entry.session.id}`);
                          setSelectedSessionId(entry.session.id);
                        }}
                        onContextMenu={(e) => openRowContextMenu(e, entry.session, entry.tabKey)}
                      >
                        <div class="oss-check-wrap">
                          <input
                            type="checkbox"
                            class="oss-check"
                            checked={checkedIds().has(entry.session.id)}
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleCheck(entry.session.id, e.shiftKey);
                            }}
                          />
                        </div>
                        <button
                          type="button"
                          class="oss-row"
                          onClick={(e) => {
                            if (e.shiftKey || e.ctrlKey || e.metaKey) {
                              e.preventDefault();
                              toggleCheck(entry.session.id, e.shiftKey);
                              return;
                            }
                            ctx.tabs.focus(entry.tabKey);
                            props.onRequestClose?.();
                          }}
                        >
                          <div class="oss-row-top">
                            <div class="oss-row-title-wrap">
                              <Show when={status() === "running"}>
                                <span class="oss-active-icon" title="Running right now">
                                  <span class="oss-dot oss-dot-running" />
                                  <ui.Icon name="bolt" size="small" />
                                </span>
                              </Show>
                              <Show when={entry.active}>
                                <span class="oss-active-icon" title="Current active tab">
                                  <span class="oss-dot oss-dot-open" />
                                  <ui.Icon name="status-active" size="small" />
                                </span>
                              </Show>
                              <span class="oss-row-title">{entry.session.title}</span>
                            </div>
                          </div>
                          <div class="oss-row-sub">
                            <GroupChips sessionId={entry.session.id} />
                            <span class="oss-dir">{shortDir(entry.session.directory)}</span>
                            <Show when={entry.active}>
                              <span class="oss-badge oss-badge-open">current</span>
                            </Show>
                            <Show when={entry.lastModel}>
                              <span class="oss-badge oss-badge-model" title={entry.lastModel}>
                                {shortModel(entry.lastModel)}
                              </span>
                            </Show>
                          </div>
                        </button>
                        <div class="oss-row-actions">
                          <button
                            type="button"
                            class={`oss-status-btn ${done() ? "oss-status-done" : ""}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              markSessionsDone([entry.session.id], !done());
                            }}
                          >
                            <ui.Icon name={done() ? "circle-check" : "clock"} size="small" />
                            <span>{done() ? "Done" : "TBC"}</span>
                          </button>
                        </div>
                      </div>
                    );
                  }}
                </For>
              </Show>
            </div>
          </Show>

          <Show when={viewMode() === "bookmarks"}>
            <div class="oss-toolbar">
              <div class="oss-search-wrap oss-bookmark-search-wrap">
                <ui.TextInput
                  label="Filter labels"
                  placeholder={isDialog ? "Filter labels by words in title… (Ctrl+F)" : "Filter labels by title…"}
                  type="search"
                  value={bookmarkQuery()}
                  onInput={setBookmarkQuery}
                  autofocus={isDialog && viewMode() === "bookmarks"}
                />
              </div>
              <div class="oss-controls">
                <ui.Button
                  size="small"
                  variant={bookmarkMatchSessions() ? "contrast" : "neutral"}
                  icon="magnifying-glass"
                  onClick={() => setBookmarkMatchSessions((v) => !v)}
                >
                  {bookmarkMatchSessions() ? "Title + sessions" : "Title only"}
                </ui.Button>
                <Show when={bookmarkQuery().trim().length > 0}>
                  <ui.Button
                    size="small"
                    variant="ghost"
                    icon="close"
                    onClick={() => setBookmarkQuery("")}
                  >
                    Clear
                    <span class="oss-kbd">Esc</span>
                  </ui.Button>
                </Show>
              </div>
            </div>
            <div class="oss-list" ref={listEl} tabIndex={-1}>
              <Show
                when={filteredBookmarkGroups().length > 0}
                fallback={
                  <div class="oss-empty">
                    {bookmarkGroups().length === 0
                      ? 'No labels yet. Click "Bookmark" above, or select rows and right-click.'
                      : `No labels match "${bookmarkQuery().trim()}".`}
                  </div>
                }
              >
                <For each={filteredBookmarkGroups()}>
                  {(grp) => (
                    <div
                      class="oss-group-card"
                      data-nav-id={`grp:${grp.id}`}
                      data-group-id={grp.id}
                      data-active={getActiveBookmarkGroup()?.id === grp.id ? "true" : "false"}
                      onMouseEnter={() => {
                        setFocusedNavId(`grp:${grp.id}`);
                        setSelectedGroupId(grp.id);
                      }}
                    >
                      <div class="oss-group-hdr">
                        <div class="oss-group-title-row">
                          <button
                            type="button"
                            class="oss-group-pill"
                            title="Cycle group color"
                            style={{ background: colorHex(grp.color) }}
                            onClick={() => {
                              ctx.stores.bookmarks.update((draft) => {
                                const g = draft.groups.find((x) => x.id === grp.id);
                                if (g) g.color = nextColor(g.color);
                              });
                            }}
                          />
                          <strong style={{ "font-size": "13px" }}>{grp.name}</strong>
                          <span class="oss-badge">{grp.sessions.length}</span>
                          <Show when={grp.updatedAt}>
                            <span class="oss-row-date" title={new Date(grp.updatedAt).toLocaleString()}>
                              {formatDateTime(grp.updatedAt)}
                            </span>
                          </Show>
                        </div>
                        <div style={{ display: "flex", gap: "4px", "flex-wrap": "wrap" }}>
                          <ui.Button
                            size="small"
                            variant="contrast"
                            icon="arrow-up-right"
                            onClick={() => {
                              openSessionsList(grp.sessions, false);
                              props.onRequestClose?.();
                            }}
                          >
                            Open
                            <span class="oss-kbd">Enter</span>
                          </ui.Button>
                          <ui.Button
                            size="small"
                            variant="neutral"
                            icon="repeat"
                            onClick={() => {
                              openSessionsList(grp.sessions, true);
                              props.onRequestClose?.();
                            }}
                          >
                            Replace
                            <span class="oss-kbd">Shift+Enter</span>
                          </ui.Button>
                          <ui.Button
                            size="small"
                            variant="neutral"
                            icon="close"
                            disabled={countOpenInGroup(grp.sessions) === 0}
                            onClick={() => closeBookmarkGroup(grp)}
                          >
                            Close ({countOpenInGroup(grp.sessions)})
                            <span class="oss-kbd">Alt+C</span>
                          </ui.Button>
                          <ui.Button
                            size="small"
                            variant="ghost"
                            icon="plus"
                            onClick={() => addSessionsToGroup(grp.id, getCurrentOpenBookmarkedSessions())}
                          >
                            Add open
                            <span class="oss-kbd">Alt+=</span>
                          </ui.Button>
                          <ui.Button
                            size="small"
                            variant="ghost"
                            icon="pencil-line"
                            onClick={() => {
                              setRenamingGroupId(grp.id);
                              setRenameGroupText(grp.name);
                            }}
                          >
                            Rename
                            <span class="oss-kbd">F2</span>
                          </ui.Button>
                          <ui.Button
                            size="small"
                            variant="danger"
                            icon="trash"
                            onClick={() => {
                              ctx.stores.bookmarks.update((draft) => {
                                draft.groups = draft.groups.filter((x) => x.id !== grp.id);
                              });
                            }}
                          >
                            Delete
                            <span class="oss-kbd">Del</span>
                          </ui.Button>
                        </div>
                      </div>

                      <Show when={renamingGroupId() === grp.id}>
                        <div class="oss-inline-box">
                          <div class="oss-inline-input-wrap">
                            <ui.TextInput
                              label="New group name"
                              value={renameGroupText()}
                              onInput={setRenameGroupText}
                              onSubmit={(v) => {
                                const trimmed = v.trim();
                                if (!trimmed) return;
                                ctx.stores.bookmarks.update((draft) => {
                                  const g = draft.groups.find((x) => x.id === grp.id);
                                  if (g) {
                                    g.name = trimmed;
                                    g.updatedAt = Date.now();
                                  }
                                });
                                setRenamingGroupId(null);
                              }}
                              autofocus
                            />
                          </div>
                          <ui.Button
                            size="small"
                            variant="contrast"
                            icon="check"
                            disabled={!renameGroupText().trim()}
                            onClick={() => {
                              const trimmed = renameGroupText().trim();
                              if (!trimmed) return;
                              ctx.stores.bookmarks.update((draft) => {
                                const g = draft.groups.find((x) => x.id === grp.id);
                                if (g) {
                                  g.name = trimmed;
                                  g.updatedAt = Date.now();
                                }
                              });
                              setRenamingGroupId(null);
                            }}
                          >
                            Save
                            <span class="oss-kbd">Enter</span>
                          </ui.Button>
                          <ui.Button
                            size="small"
                            variant="ghost"
                            icon="close"
                            onClick={() => setRenamingGroupId(null)}
                          >
                            Cancel
                            <span class="oss-kbd">Esc</span>
                          </ui.Button>
                        </div>
                      </Show>

                      <div
                        class="oss-group-items"
                        style={{ "border-left-color": colorHex(grp.color) }}
                      >
                        <For each={sortSessionsReverseChronological(grp.sessions)}>
                          {(s) => {
                            const ts = () => getSessionTimestamp(s);
                            return (
                              <div
                                class="oss-group-item"
                                onContextMenu={(e) => openRowContextMenu(e, s)}
                              >
                                <button
                                  type="button"
                                  class="oss-group-item-btn"
                                  onClick={() => {
                                    openSessionsList([s], false);
                                    props.onRequestClose?.();
                                  }}
                                >
                                  <span style={{ "font-size": "12px", "font-weight": "500", overflow: "hidden", "text-overflow": "ellipsis", "white-space": "nowrap" }}>
                                    {s.title}
                                  </span>
                                  <span class="oss-dir" style={{ "font-size": "10.5px", opacity: "0.65" }}>
                                    {shortDir(s.directory)}
                                  </span>
                                  <Show when={ts()}>
                                    {(t) => (
                                      <span
                                        class="oss-row-date"
                                        style={{ "margin-left": "auto" }}
                                        title={new Date(t()).toLocaleString()}
                                      >
                                        {formatDateTime(t())}
                                      </span>
                                    )}
                                  </Show>
                                </button>
                                <ui.IconButton
                                  icon="close-small"
                                  label="Remove from group"
                                  size="small"
                                  variant="ghost"
                                  onClick={() => {
                                    ctx.stores.bookmarks.update((draft) => {
                                      const g = draft.groups.find((x) => x.id === grp.id);
                                      if (g) {
                                        g.sessions = g.sessions.filter((x) => x.id !== s.id);
                                        g.updatedAt = Date.now();
                                      }
                                    });
                                  }}
                                />
                              </div>
                            );
                          }}
                        </For>
                      </div>
                    </div>
                  )}
                </For>
              </Show>
            </div>
          </Show>

          <Show when={isDialog ? ctxMenu() : null} keyed>
            {(m) => renderFloatingMenu(m)}
          </Show>
        </div>
      );
    }

    const openSessionPromptsDialog = (
      target?: {
        readonly id: string;
        readonly title?: string;
        readonly directory?: string;
      },
      initialFilter?: string,
    ) => {
      const mounted = ctx.sessions.current();
      const sessionId = target?.id ?? mounted?.id;
      if (!sessionId) {
        ctx.toast.show({ variant: "default", title: "No active session to inspect" });
        return;
      }
      const data = ctx.servers.get(getBuiltinServerId())?.data;
      const info = data?.session.get(sessionId);
      const title = target?.title ?? info?.title?.trim() ?? sessionId;
      const directory = target?.directory ?? mounted?.directory ?? info?.location?.directory ?? "";

      const ui = ctx.ui;
      ctx.dialogs.open((dialog) => {
        const [loading, setLoading] = createSignal(true);
        const [error, setError] = createSignal<string | null>(null);
        const [prompts, setPrompts] = createSignal<readonly SessionPromptEntry[]>([]);
        const [filter, setFilter] = createSignal(initialFilter ?? "");

        const loadPrompts = async (forceSync: boolean) => {
          setLoading(true);
          setError(null);
          try {
            if (forceSync) {
              await ctx.client.rpc(SessionSearchRpc).refresh({});
            }
            const res = (await ctx.client
              .rpc(SessionSearchRpc)
              .prompts({ sessionId })) as SessionPromptsOutput;
            setPrompts(res.prompts);
          } catch (err) {
            setError(err instanceof Error ? err.message : String(err));
          } finally {
            setLoading(false);
          }
        };

        void loadPrompts(false);

        const filtered = createMemo(() => {
          const q = filter().trim().toLowerCase();
          const list = prompts();
          if (!q) return list;
          return list.filter((p) => p.text.toLowerCase().includes(q));
        });

        const done = () => isSessionDone(sessionId);

        let inspectRoot: HTMLDivElement | undefined;
        const onInspectFocusIn = (e: FocusEvent) => {
          if (!inspectRoot || !inspectRoot.isConnected) return;
          const dc = inspectRoot.closest('[data-slot="dialog-content"]');
          if (!dc || !(e.target instanceof Node) || dc.contains(e.target)) return;
          e.stopImmediatePropagation();
          queueMicrotask(() => inspectRoot?.focus({ preventScroll: true }));
        };
        const onInspectFocusOut = (e: Event) => {
          if (!inspectRoot || !inspectRoot.isConnected) return;
          e.preventDefault();
          e.stopImmediatePropagation();
        };
        document.addEventListener("focusin", onInspectFocusIn, true);
        document.addEventListener("interactOutside.focusOutside", onInspectFocusOut, true);
        onCleanup(() => {
          document.removeEventListener("focusin", onInspectFocusIn, true);
          document.removeEventListener("interactOutside.focusOutside", onInspectFocusOut, true);
        });

        return (
          <ui.Dialog
            title={`Prompts: ${title}`}
            description={directory ? `${shortDir(directory)} · ${sessionId}` : sessionId}
            size="large"
            footer={
              <div style={{ display: "flex", gap: "8px", width: "100%", "justify-content": "space-between", "align-items": "center" }}>
                <div style={{ display: "flex", gap: "6px" }}>
                  <ui.Button
                    size="small"
                    variant={done() ? "contrast" : "neutral"}
                    icon={done() ? "circle-check" : "clock"}
                    onClick={() => markSessionsDone([sessionId], !done())}
                  >
                    {done() ? "Marked Done" : "To be continued"}
                  </ui.Button>
                  <ui.Button
                    size="small"
                    variant="ghost"
                    icon="copy"
                    disabled={prompts().length === 0}
                    onClick={() => {
                      const all = prompts()
                        .map((p, i) => `[#${i + 1} ${formatDate(p.timeCreated)}]\n${p.text}`)
                        .join("\n\n---\n\n");
                      void ctx.system.copy(all);
                      ctx.toast.show({ variant: "success", title: "Copied all prompts" });
                    }}
                  >
                    Copy all ({prompts().length})
                  </ui.Button>
                </div>
                <ui.Button variant="neutral" icon="close" onClick={dialog.close}>
                  Close
                  <span class="oss-kbd">Esc</span>
                </ui.Button>
              </div>
            }
          >
            <div class="oss-root" ref={inspectRoot} tabIndex={-1}>
              <div class="oss-toolbar">
                <div class="oss-search-wrap">
                  <ui.TextInput
                    label="Filter prompts"
                    placeholder="Filter user prompts in this session…"
                    type="search"
                    value={filter()}
                    onInput={setFilter}
                    autofocus
                  />
                </div>
                <span style={{ "font-size": "12px", opacity: "0.7" }}>
                  {filtered().length} / {prompts().length} prompts
                </span>
                <ui.Tooltip value="Refresh prompts">
                  <ui.IconButton
                    icon="refresh"
                    label="Refresh prompts"
                    size="small"
                    variant="ghost"
                    busy={loading()}
                    onClick={() => void loadPrompts(true)}
                  />
                </ui.Tooltip>
              </div>
              <Show when={error()}>
                {(msg) => <div class="oss-empty">Failed to load prompts: {msg()}</div>}
              </Show>
              <div class="oss-preview-list">
                <Show
                  when={!loading()}
                  fallback={
                    <div class="oss-empty">
                      <ui.Loader size="normal" />
                    </div>
                  }
                >
                  <Show
                    when={filtered().length > 0}
                    fallback={<div class="oss-empty">No matching prompts in this session.</div>}
                  >
                    <For each={filtered()}>
                      {(p, idx) => (
                        <div class="oss-prompt-card">
                          <div class="oss-prompt-time" style={{ display: "flex", "justify-content": "space-between", "align-items": "center" }}>
                            <span>#{idx() + 1} · {formatDate(p.timeCreated)}</span>
                            <ui.IconButton
                              icon="copy"
                              label="Copy prompt"
                              size="small"
                              variant="ghost"
                              onClick={() => {
                                void ctx.system.copy(p.text);
                                ctx.toast.show({ variant: "success", title: "Copied prompt" });
                              }}
                            />
                          </div>
                          <div>{p.text}</div>
                        </div>
                      )}
                    </For>
                  </Show>
                </Show>
              </div>
            </div>
          </ui.Dialog>
        );
      });
    };

    const openSearchDialog = (
      initialView: "sessions" | "openTabs" | "bookmarks" = "sessions",
      initialBookmarkDraft?: readonly BookmarkedSession[],
      initialQuery?: string,
    ) => {
      if (activeDialog) {
        activeDialog.close();
        activeDialog = undefined;
      }

      const ui = ctx.ui;
      const handle = ctx.dialogs.open((dialog) => {
        const [footerState, setFooterState] = createSignal<{
          readonly viewMode: () => "sessions" | "openTabs" | "bookmarks";
          readonly checkedCount: () => number;
          readonly selectedItem: () => SessionSearchItem | undefined;
          readonly showPrompts: () => boolean;
          readonly togglePrompts: () => void;
          readonly openSelected: () => void;
          readonly openChecked: () => void;
        } | null>(null);

        onCleanup(() => {
          if (activeDialog === handle) activeDialog = undefined;
          triggerInlineBookmarkInDialog = undefined;
        });

        return (
          <ui.Dialog
            title="All sessions, prompts & tab groups"
            description="Browse YY/MM/DD history, mark Done/TBC, find unfinished sessions with an LLM, or right-click multi-selected tabs to bookmark into Chrome-style groups."
            size="x-large"
            footer={
              <div style={{ display: "flex", gap: "8px", width: "100%", "justify-content": "space-between", "align-items": "center" }}>
                <span style={{ "font-size": "12px", opacity: "0.68" }}>
                  ↑/↓ navigate · Ctrl+Tab tabs · Space check · Enter open · Ctrl+F find · Esc clear
                </span>
                <div style={{ display: "flex", gap: "8px" }}>
                  <Show when={footerState()?.viewMode() === "sessions"}>
                    <ui.Button variant="ghost" icon="comment" onClick={() => footerState()?.togglePrompts()}>
                      {footerState()?.showPrompts() ? "Hide prompts" : "Inspect prompts"}
                      <span class="oss-kbd">Alt+I</span>
                    </ui.Button>
                  </Show>
                  <ui.Button variant="neutral" icon="close" onClick={dialog.close}>
                    Close
                    <span class="oss-kbd">Esc</span>
                  </ui.Button>
                  <Show
                    when={(footerState()?.checkedCount() ?? 0) > 0}
                    fallback={
                      <Show when={footerState()?.viewMode() === "sessions"}>
                        <ui.Button
                          variant="contrast"
                          icon="arrow-up-right"
                          disabled={!footerState()?.selectedItem()}
                          onClick={() => footerState()?.openSelected()}
                        >
                          Open session
                          <span class="oss-kbd">Enter</span>
                        </ui.Button>
                      </Show>
                    }
                  >
                    <ui.Button variant="contrast" icon="arrow-up-right" onClick={() => footerState()?.openChecked()}>
                      Open {footerState()?.checkedCount()} selected
                      <span class="oss-kbd">Enter</span>
                    </ui.Button>
                  </Show>
                </div>
              </div>
            }
          >
            <SessionsExplorer
              variant="dialog"
              initialView={initialView}
              initialBookmarkDraft={initialBookmarkDraft}
              initialQuery={initialQuery}
              onRequestClose={dialog.close}
              registerInlineTrigger={(fn) => {
                triggerInlineBookmarkInDialog = fn;
              }}
              renderFooterActions={(st) => setFooterState(() => st)}
            />
          </ui.Dialog>
        );
      });

      activeDialog = handle;
    };

    // Collapsible Left Explorer Pane mounted into OpenCode's main flex-row container (`main.parentElement`)
    const [mainRowEl, setMainRowEl] = createSignal<HTMLElement | null>(null);
    const findMainRow = () => {
      const mains = document.querySelectorAll("main");
      for (const main of mains) {
        const parent = main.parentElement;
        if (parent && parent.classList.contains("flex-row")) {
          if (parent !== mainRowEl()) {
            setMainRowEl(parent);
          }
          return;
        }
      }
      const fallback = mains[0]?.parentElement;
      if (fallback && fallback !== mainRowEl()) {
        setMainRowEl(fallback);
      }
    };

    const observer = new MutationObserver(() => findMainRow());
    observer.observe(document.body, { childList: true, subtree: true });
    findMainRow();
    onCleanup(() => observer.disconnect());

    const startResize = (e: MouseEvent) => {
      e.preventDefault();
      const startX = e.clientX;
      const startW = ctx.stores.explorer.value.width;
      const onMove = (ev: MouseEvent) => {
        const nextW = Math.min(640, Math.max(260, startW + (ev.clientX - startX)));
        ctx.stores.explorer.update((draft) => {
          draft.width = nextW;
        });
      };
      const onUp = () => {
        window.removeEventListener("mousemove", onMove, true);
        window.removeEventListener("mouseup", onUp, true);
      };
      window.addEventListener("mousemove", onMove, true);
      window.addEventListener("mouseup", onUp, true);
    };

    const [paneRefreshing, setPaneRefreshing] = createSignal(false);
    let triggerPaneRefresh: (() => Promise<void>) | undefined;

    const toggleExplorerPane = () => {
      ctx.stores.explorer.update((draft) => {
        draft.open = !draft.open;
      });
    };

    const changes = ctx.use(Changes);
    ctx.add(Slot, {
      at: "session.panel.end",
      order: 90,
      render: (input) => {
        const [syncing, setSyncing] = createSignal(false);
        let btnWrap: HTMLSpanElement | undefined;

        const handleRefreshPreview = async () => {
          if (syncing()) return;
          setSyncing(true);
          try {
            const tabsRoot = btnWrap?.closest('[data-component="tabs"]');
            const activeTrigger = tabsRoot?.querySelector<HTMLElement>(
              '[data-slot="tabs-trigger"][data-selected]',
            );
            const val = activeTrigger?.dataset.value ?? "";
            if (val.startsWith("browser:")) {
              ctx.commands.run("browser.reload");
              return;
            }
            if (val === "file:open" || val.startsWith("file:open:")) {
              await input.screen.file.tree.sync("", { force: true });
              return;
            }
            if (val.startsWith("file:")) {
              const path = input.screen.file.resolve(val);
              await input.screen.file.sync(path, { force: true });
              return;
            }
            const liveChanges = changes();
            const activeChangeFile =
              liveChanges.status === "active"
                ? liveChanges.value.active(input.session)
                : undefined;
            if (activeChangeFile) {
              await input.screen.file.sync(activeChangeFile, { force: true });
            }
            await input.screen.file.tree.sync("", { force: true });
          } catch (err) {
            ctx.toast.show({
              variant: "error",
              title: "Refresh failed",
              description: err instanceof Error ? err.message : String(err),
            });
          } finally {
            setSyncing(false);
          }
        };

        return (
          <span ref={btnWrap} style={{ display: "inline-flex", "align-items": "center" }}>
            <ctx.ui.Tooltip value="Force refresh preview">
              <ctx.ui.IconButton
                icon="refresh"
                label="Force refresh preview"
                size="small"
                variant="ghost"
                busy={syncing()}
                onClick={() => void handleRefreshPreview()}
              />
            </ctx.ui.Tooltip>
          </span>
        );
      },
    });

    ctx.add(Slot, {
      at: "window.bottom",
      render: () => (
        <>
          <Show when={!ctx.dialogs.active() ? ctxMenu() : null} keyed>
            {(m) => renderFloatingMenu(m)}
          </Show>
          <Show when={mainRowEl()} keyed>
            {(mountEl) => (
              <Portal
                mount={mountEl}
                ref={(el) => {
                  el.className = "oss-portal-left";
                }}
              >
                <Show
                  when={ctx.stores.explorer.value.open}
                  fallback={
                    <button
                      type="button"
                      class="oss-explorer-rail"
                      title="Expand left Session Explorer (Ctrl+Shift+E)"
                      onClick={toggleExplorerPane}
                    >
                      <ctx.ui.Icon name="chevron-double-right" size="small" />
                    </button>
                  }
                >
                  <aside
                    class="oss-explorer-aside"
                    style={{ width: `${Math.min(640, Math.max(260, ctx.stores.explorer.value.width))}px` }}
                  >
                    <div class="oss-explorer-inner">
                      <div class="oss-explorer-hdr">
                        <span class="oss-explorer-title">
                          <ctx.ui.Icon name="calendar" size="small" />
                          <span>Session Explorer</span>
                        </span>
                        <div style={{ display: "flex", "align-items": "center", gap: "2px" }}>
                          <ctx.ui.Tooltip value="Force refresh session outline (Ctrl+R)">
                            <ctx.ui.IconButton
                              icon="refresh"
                              label="Force refresh session outline (Ctrl+R)"
                              size="small"
                              variant="ghost"
                              busy={paneRefreshing()}
                              onClick={() => void triggerPaneRefresh?.()}
                            />
                          </ctx.ui.Tooltip>
                          <ctx.ui.IconButton
                            icon="outline-expand"
                            label="Open full dialog (Ctrl+Shift+K)"
                            size="small"
                            variant="ghost"
                            onClick={() => openSearchDialog("sessions")}
                          />
                          <ctx.ui.IconButton
                            icon="chevron-left"
                            label="Collapse explorer (Ctrl+Shift+E)"
                            size="small"
                            variant="ghost"
                            onClick={toggleExplorerPane}
                          />
                        </div>
                      </div>
                      <SessionsExplorer
                        variant="pane"
                        registerInlineTrigger={(fn) => {
                          triggerInlineBookmarkInPane = fn;
                        }}
                        registerRefresh={(fn) => {
                          triggerPaneRefresh = fn;
                        }}
                        onRefreshingChange={setPaneRefreshing}
                      />
                    </div>
                    <div
                      class="oss-explorer-resizer"
                      title="Drag to resize"
                      onMouseDown={startResize}
                    />
                  </aside>
                </Show>
              </Portal>
            )}
          </Show>
        </>
      ),
    });

    ctx.add(
      Command,
      (): Command => ({
        id: "inspect-current-session",
        title: "Inspect prompts of current session",
        description: "View and search all user prompts sent in the active session",
        keywords: "prompts inspect current session history",
        section: "session",
        bind: "alt+i",
        editable: true,
        enabled: !!ctx.sessions.current(),
        run: () => openSessionPromptsDialog(),
      }),
    );

    ctx.add(
      Command,
      (): Command => ({
        id: "toggle-explorer",
        title: "Toggle left session explorer",
        description: "Show or collapse the persistent left YY/MM/DD session explorer pane",
        keywords: "sidebar explorer left pane tree sessions",
        section: "navigation",
        bind: "mod+shift+e",
        featured: true,
        run: toggleExplorerPane,
      }),
    );

    ctx.add(
      Command,
      (): Command => ({
        id: "search",
        title: "Search all sessions & prompts",
        description: "Full-text search across all past sessions, user prompts, and bookmarked tab groups",
        keywords: "history past sessions prompts search fts unfinished",
        section: "navigation",
        bind: "mod+shift+k",
        slash: { name: "history" },
        featured: true,
        run: () => openSearchDialog("sessions"),
      }),
    );

    ctx.add(
      Command,
      (): Command => ({
        id: "bookmark-open-tabs",
        title: "Bookmark open sessions as tab group",
        description: "Save all currently open session tabs into a named Chrome-style tab group",
        keywords: "bookmark tab group save open sessions",
        section: "navigation",
        run: () => openSearchDialog("bookmarks", getCurrentOpenBookmarkedSessions()),
      }),
    );

    ctx.add(
      Command,
      (): Command => ({
        id: "open-bookmark-group",
        title: "Bookmarked tab groups (open or create)",
        description: "Open, create, rename, or manage saved Chrome-style tab groups",
        keywords: "bookmark tab group open create restore",
        section: "navigation",
        bind: "mod+shift+b",
        run: () => {
          const groups = ctx.stores.bookmarks.value.groups;
          openSearchDialog(
            "bookmarks",
            groups.length === 0 ? getCurrentOpenBookmarkedSessions() : undefined,
          );
        },
      }),
    );

    ctx.add(
      TitlebarItem,
      (): TitlebarItem => ({
        id: "explorer",
        icon: "layout-left",
        label: ctx.stores.explorer.value.open ? "Hide explorer" : "Explorer",
        title: "Toggle left session explorer pane (Ctrl+Shift+E)",
        pressed: ctx.stores.explorer.value.open,
        run: toggleExplorerPane,
      }),
    );

    ctx.add(
      TitlebarItem,
      (): TitlebarItem => ({
        id: "search",
        icon: "magnifying-glass",
        label: barSelectedKeys().size > 0 ? `All sessions (${barSelectedKeys().size} tabs)` : "All sessions",
        title: "Search all past sessions, prompts & bookmarked tab groups (Ctrl+Shift+K)",
        run: () => openSearchDialog(barSelectedKeys().size > 0 ? "openTabs" : "sessions"),
      }),
    );
  },
  main(ctx) {
    ctx.provide(VlcOpener, {
      open: async ({ target, cwd }) => {
        let resolved = target.trim();
        if (/^file:\/\//i.test(resolved)) {
          try {
            resolved = fileURLToPath(resolved);
          } catch {
            // Keep original file:// URL; VLC supports URLs as well.
          }
        } else if (resolved.startsWith("~/")) {
          resolved = path.join(homedir(), resolved.slice(2));
        } else if (
          !/^[a-z][a-z0-9+.-]*:\/\//i.test(resolved) &&
          !path.isAbsolute(resolved) &&
          cwd
        ) {
          resolved = path.resolve(cwd, resolved);
        }

        const cmd = process.platform === "darwin" ? "open" : "vlc";
        const args = process.platform === "darwin" ? ["-a", "VLC", resolved] : [resolved];
        await new Promise<void>((resolve, reject) => {
          const child = spawn(cmd, args, {
            detached: true,
            stdio: "ignore",
          });
          child.once("error", reject);
          child.once("spawn", () => {
            child.unref();
            resolve();
          });
        });
      },
    });

    ctx.provide(ZoomController, {
      step: ({ zoomIn }, caller) => {
        const win =
          ctx.windows.get(caller.window) ??
          BrowserWindow.getFocusedWindow() ??
          BrowserWindow.getAllWindows().find((w) => !w.isDestroyed());
        if (!win || win.isDestroyed()) return 1;
        const cur = win.webContents.getZoomFactor();
        const next = stepZoomFactor(cur, zoomIn);
        win.webContents.setZoomFactor(next);
        return next;
      },
    });

    if (process.platform === "darwin") return;

    const prevMenu = Menu.getApplicationMenu();
    // On Linux/Windows, OpenCode Desktop never calls Menu.setApplicationMenu(...),
    // leaving Electron's default application menu active. That default menu binds
    // Ctrl+W to role:"close" (Close Window), intercepting Ctrl+W before the
    // renderer's tab.close / file.close / terminal.close / browser.close keybinds run.
    const menu = Menu.buildFromTemplate([
      {
        label: "View",
        submenu: [
          { role: "reload", accelerator: "Ctrl+R" },
          { role: "toggleDevTools", accelerator: "Ctrl+Shift+I" },
          { role: "togglefullscreen", accelerator: "F11" },
        ],
      },
    ]);
    Menu.setApplicationMenu(menu);

    const attached = new Map<BrowserWindow, () => void>();
    const attachWindow = (win: BrowserWindow) => {
      if (win.isDestroyed() || attached.has(win)) return;
      win.setMenuBarVisibility(false);
      const onBeforeInput = (_event: unknown, input: Input) => {
        if (
          input.control &&
          !input.meta &&
          !input.alt &&
          !input.shift &&
          input.key.toLowerCase() === "w"
        ) {
          win.webContents.setIgnoreMenuShortcuts(true);
        }
      };
      win.webContents.on("before-input-event", onBeforeInput);
      attached.set(win, () => {
        if (!win.isDestroyed()) {
          win.webContents.off("before-input-event", onBeforeInput);
        }
      });
    };

    for (const win of BrowserWindow.getAllWindows()) {
      attachWindow(win);
    }
    const onWindowCreated = (_event: unknown, win: BrowserWindow) => attachWindow(win);
    app.on("browser-window-created", onWindowCreated);

    ctx.log.write("info", "opencode-san main: disabled Electron default Ctrl+W window-close accelerator");

    ctx.onCleanup(() => {
      app.off("browser-window-created", onWindowCreated);
      for (const detach of attached.values()) detach();
      attached.clear();
      Menu.setApplicationMenu(prevMenu);
    });
  },
});
