"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),N=require("effect"),o=require("solid-js"),ee=require("@opencode/plugin/gui"),ms=require("@opencode/plugin/rpc"),yt=ms.Rpc.define({id:"opencode-san.session-search",methods:{search:{input:{type:"object",properties:{query:{type:"string"},directory:{type:"string"},includeArchived:{type:"boolean"},includeEphemeral:{type:"boolean"},onlySessionIds:{type:"array",items:{type:"string"}},excludeSessionIds:{type:"array",items:{type:"string"}},limit:{type:"integer"},offset:{type:"integer"}},required:["query"],additionalProperties:!1},output:{type:"object",properties:{total:{type:"integer"},indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},items:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},title:{type:"string"},directory:{type:"string"},timeCreated:{type:"integer"},timeUpdated:{type:"integer"},archived:{type:"boolean"},outcome:{type:"string"},lastModel:{type:"string"},matchSource:{type:"string"},snippet:{type:"string"},promptCount:{type:"integer"}},required:["sessionId","title","directory","timeCreated","timeUpdated","archived","outcome","lastModel","matchSource","snippet","promptCount"],additionalProperties:!1}}},required:["total","indexedSessions","indexedPrompts","items"],additionalProperties:!1}},prompts:{input:{type:"object",properties:{sessionId:{type:"string"}},required:["sessionId"],additionalProperties:!1},output:{type:"object",properties:{sessionId:{type:"string"},prompts:{type:"array",items:{type:"object",properties:{messageId:{type:"string"},timeCreated:{type:"integer"},text:{type:"string"}},required:["messageId","timeCreated","text"],additionalProperties:!1}}},required:["sessionId","prompts"],additionalProperties:!1}},refresh:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},syncedMs:{type:"integer"}},required:["indexedSessions","indexedPrompts","syncedMs"],additionalProperties:!1}},findUnfinished:{input:{type:"object",properties:{excludeSessionIds:{type:"array",items:{type:"string"}},directory:{type:"string"},includeArchived:{type:"boolean"},limit:{type:"integer"}},additionalProperties:!1},output:{type:"object",properties:{scanned:{type:"integer"},model:{type:"string"},matches:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},reason:{type:"string"}},required:["sessionId","reason"],additionalProperties:!1}}},required:["scanned","model","matches"],additionalProperties:!1}}},events:{}});var gs=e.template("<div class=oss-ctx-sep>"),fs=e.template("<div class=oss-ctx-label>Add to tab group"),hs=e.template("<button type=button class=oss-ctx-item><span>Open "),vs=e.template("<button type=button class=oss-ctx-item><span>Close <!> open tab(s)"),bs=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label> <!> selected</div><button type=button class=oss-ctx-item><span>Bookmark to new tab group…</span></button><div class=oss-ctx-sep></div><button type=button class=oss-ctx-item><span>"),ys=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px;overflow:hidden><span class=oss-dot></span><span style=overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span></span><span style=opacity:0.6;font-size:11px>"),ks=e.template("<span class=oss-kbd>Alt+1"),xs=e.template("<span class=oss-kbd>Alt+2"),ws=e.template("<span class=oss-kbd>Alt+3"),Cs=e.template("<span class=oss-kbd>Alt+B"),Nn=e.template("<span class=oss-kbd>Alt+U"),Ss=e.template("<span class=oss-kbd>Alt+S"),$s=e.template("<span class=oss-kbd>Alt+P"),_s=e.template("<span class=oss-kbd>Alt+H"),Is=e.template("<span class=oss-kbd>Alt+E"),Ds=e.template("<span class=oss-kbd>Ctrl+R"),zs=e.template("<div class=oss-toolbar><div class=oss-search-wrap></div><div class=oss-controls>"),ot=e.template("<span class=oss-kbd>Enter"),Fn=e.template("<span class=oss-kbd>Alt+G"),Ps=e.template("<span class=oss-kbd>Alt+M"),As=e.template("<span class=oss-kbd>Alt+T"),jn=e.template("<span class=oss-kbd>Alt+0"),Gn=e.template("<div class=oss-bulk-bar><span><strong></strong> selected"),Un=e.template("<span class=oss-kbd>Ctrl+A"),Ms=e.template("<div class=oss-meta-bar><span></span><div style=display:flex;align-items:center;gap:6px>"),Bs=e.template("<span class=oss-kbd>Alt+L"),Ts=e.template("<div class=oss-footer-row>"),Ks=e.template("<div class=oss-preview-list>"),Es=e.template("<div class=oss-preview><div style=font-size:12px;font-weight:600>"),Ls=e.template("<div class=oss-body><div class=oss-list tabindex=-1>"),Rs=e.template("<div class=oss-meta-bar><span>Select multiple &amp; <strong>right-click</strong> to bookmark into a group."),Yn=e.template("<span class=oss-kbd>Alt+C"),Hn=e.template("<div class=oss-list tabindex=-1>"),Os=e.template("<div tabindex=-1><div class=oss-nav-tabs><div class=oss-nav-pills>"),Tt=e.template("<span class=oss-kbd>Esc"),qs=e.template("<div class=oss-inline-box><span style=font-size:12px;font-weight:600>Save <!> session(s):</span><div class=oss-inline-input-wrap>"),Ns=e.template("<div class=oss-llm-bar><span>LLM: <strong></strong> unfinished (<!> scanned)"),Fs=e.template("<div class=oss-empty>Failed: "),Zt=e.template("<div class=oss-empty>"),js=e.template("<div class=oss-empty>No sessions matched the current filter."),en=e.template("<div class=oss-tree-children>"),Xn=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label>/</span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),Gs=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><input type=checkbox class=oss-check><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label></span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),Wn=e.template('<span class=oss-active-icon title="Running right now"><span class="oss-dot oss-dot-running">'),Us=e.template('<span class=oss-active-icon title="Needs approval or input"><span class="oss-dot oss-dot-attention">'),Vn=e.template('<span class=oss-active-icon title="Current active tab"><span class="oss-dot oss-dot-open">'),Ys=e.template('<span class=oss-active-icon title="Open in a tab"><span class="oss-dot oss-dot-open">'),Hs=e.template('<span class="oss-badge oss-badge-running">running'),Xs=e.template('<span class="oss-badge oss-badge-attention">needs input'),Jn=e.template('<span class="oss-badge oss-badge-open">current'),Ws=e.template('<span class="oss-badge oss-badge-open">open'),Qn=e.template('<span class="oss-badge oss-badge-model">'),Vs=e.template("<span class=oss-badge>archived"),Js=e.template("<span class=oss-badge>failed"),Qs=e.template("<div class=oss-snippet>"),Zs=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div><span class=oss-row-date></span></div><div class=oss-row-sub><span class=oss-dir></span><span class=oss-badge>p</span></div></button><div class=oss-row-actions><button type=button><span>"),eo=e.template('<span class="oss-badge oss-badge-llm">LLM: '),to=e.template("<div class=oss-empty>No user prompts recorded."),no=e.template("<div class=oss-prompt-card><div class=oss-prompt-time></div><div>"),so=e.template("<div class=oss-empty>No session tabs currently open."),oo=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div></div><div class=oss-row-sub><span class=oss-dir></span></div></button><div class=oss-row-actions><button type=button><span>"),ro=e.template('<div class=oss-empty>No bookmarked tab groups yet. Click "Bookmark" above, or select rows and right-click.'),io=e.template("<span class=oss-kbd>Shift+Enter"),ao=e.template("<span class=oss-kbd>Alt+="),lo=e.template("<span class=oss-kbd>F2"),co=e.template("<span class=oss-kbd>Del"),po=e.template("<div class=oss-inline-box><div class=oss-inline-input-wrap>"),uo=e.template('<div class=oss-group-card><div class=oss-group-hdr><div class=oss-group-title-row><button type=button class=oss-group-pill title="Cycle group color"></button><strong style=font-size:13px></strong><span class=oss-badge></span></div><div style=display:flex;gap:4px;flex-wrap:wrap></div></div><div class=oss-group-items>'),mo=e.template("<div class=oss-group-item><button type=button class=oss-group-item-btn><span style=font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span><span class=oss-dir style=font-size:10.5px;opacity:0.65>"),go=e.template("<div class=oss-root tabindex=-1><div class=oss-toolbar><div class=oss-search-wrap></div><span style=font-size:12px;opacity:0.7> / <!> prompts</span></div><div class=oss-preview-list>"),fo=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><div style=display:flex;gap:6px>"),ho=e.template("<div class=oss-empty>Failed to load prompts: "),vo=e.template("<div class=oss-empty>No matching prompts in this session."),bo=e.template("<div class=oss-prompt-card><div class=oss-prompt-time style=display:flex;justify-content:space-between;align-items:center><span>#<!> · </span></div><div>"),yo=e.template("<span class=oss-kbd>Alt+I"),ko=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><span style=font-size:12px;opacity:0.68>↑/↓ navigate · ←/→ expand/collapse · Space check · Enter open · Ctrl+F find · Esc clear</span><div style=display:flex;gap:8px>"),xo=e.template('<aside class=oss-explorer-aside><div class=oss-explorer-inner><div class=oss-explorer-hdr><span class=oss-explorer-title><span>Session Explorer</span></span><div style=display:flex;align-items:center;gap:2px></div></div></div><div class=oss-explorer-resizer title="Drag to resize">'),wo=e.template('<button type=button class=oss-explorer-rail title="Expand left Session Explorer (Ctrl+Shift+E)">');const Co=`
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
.oss-root {
  display: flex;
  flex-direction: column;
  gap: 8px;
  height: min(74vh, 700px);
  min-height: 400px;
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
  align-items: flex-start;
  gap: 5px;
  padding: 4px 5px;
  border-radius: 8px;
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
  padding-top: 6px;
  padding-left: 2px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
}
.oss-check {
  width: 14px;
  height: 14px;
  cursor: pointer;
  accent-color: #3b82f6;
}
.oss-row {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 3px 4px;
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
  padding-top: 3px;
  flex-shrink: 0;
}
.oss-status-btn {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 2px 6px;
  border-radius: 999px;
  font-size: 10.5px;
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
  font-size: 13px;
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
  gap: 5px;
  flex-wrap: wrap;
  font-size: 11px;
  opacity: 0.76;
}
.oss-dir {
  font-family: monospace;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 240px;
}
.oss-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 5px;
  border-radius: 999px;
  font-size: 10px;
  border: 1px solid color-mix(in oklch, currentColor 18%, transparent);
  background: color-mix(in oklch, currentColor 6%, transparent);
}
.oss-snippet {
  font-size: 11.5px;
  line-height: 1.38;
  opacity: 0.85;
  display: -webkit-box;
  -webkit-line-clamp: 2;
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
  gap: 2px;
  padding-left: 11px;
  margin-left: 6px;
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
  padding: 4px 6px;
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
`,je=[{id:"blue",label:"Steel",hex:"#3b82f6"},{id:"green",label:"Sage",hex:"#22c55e"},{id:"orange",label:"Copper",hex:"#f97316"},{id:"purple",label:"Iris",hex:"#8b5cf6"},{id:"pink",label:"Rose",hex:"#ec4899"},{id:"amber",label:"Amber",hex:"#eab308"}];function tn(i){var E;return((E=je.find(te=>te.id===i))==null?void 0:E.hex)??je[0].hex}function So(i){const E=je.findIndex(te=>te.id===i);return je[(E+1)%je.length].id}const $o=N.Schema.Struct({server:N.Schema.String,id:N.Schema.String}),_o=N.Schema.Struct({server:N.Schema.String,id:N.Schema.String,title:N.Schema.String,directory:N.Schema.String}),Io=N.Schema.Struct({id:N.Schema.String,name:N.Schema.String,color:N.Schema.String,updatedAt:N.Schema.Number,sessions:N.Schema.Array(_o)}),Do=ee.Plugin.define({stores:{sessionTabs:ee.Store.global(N.Schema.Struct({open:N.Schema.Array($o),activeId:N.Schema.String}),{open:[],activeId:""}),bookmarks:ee.Store.global(N.Schema.Struct({groups:N.Schema.Array(Io)}),{groups:[]}),doneSessions:ee.Store.global(N.Schema.Struct({ids:N.Schema.Array(N.Schema.String)}),{ids:[]}),explorer:ee.Store.global(N.Schema.Struct({open:N.Schema.Boolean,width:N.Schema.Number}),{open:!0,width:360})}});function Zn(i){return String(i).padStart(2,"0")}function zo(i){const E=new Map;for(const de of i){const U=new Date(de.timeUpdated||de.timeCreated),ze=String(U.getFullYear()),xe=ze.slice(-2),X=Zn(U.getMonth()+1),Be=Zn(U.getDate()),Te=xe,we=`${xe}/${X}`,Ge=`${xe}/${X}/${Be}`;let Q=E.get(Te);Q||(Q={yy:xe,fullYear:ze,months:new Map,count:0},E.set(Te,Q)),Q.count++;let Ce=Q.months.get(we);if(!Ce){const Ee=U.toLocaleDateString(void 0,{month:"short"});Ce={mm:X,monthName:Ee,days:new Map,count:0},Q.months.set(we,Ce)}Ce.count++;let Ke=Ce.days.get(Ge);if(!Ke){const Ee=U.toLocaleDateString(void 0,{weekday:"short"});Ke={dd:Be,weekday:Ee,items:[]},Ce.days.set(Ge,Ke)}Ke.items.push(de)}const te=[];for(const[de,U]of E){const ze=[];for(const[xe,X]of U.months){const Be=[];for(const[Te,we]of X.days)Be.push({key:Te,dd:we.dd,weekday:we.weekday,items:we.items});ze.push({key:xe,mm:X.mm,monthName:X.monthName,days:Be,count:X.count})}te.push({key:de,yy:U.yy,fullYear:U.fullYear,months:ze,count:U.count})}return te}function Kt(i){if(!i)return"";const E=new Date(i),te=new Date;return E.getFullYear()===te.getFullYear()&&E.getMonth()===te.getMonth()&&E.getDate()===te.getDate()?E.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):E.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function Et(i){return i.replace(/^\/home\/[^/]+/,"~")}function es(i){if(!i)return"";const E=i.indexOf("/");return E>=0?i.slice(E+1):i}const Po=ee.Plugin.define({...Do,setup(i){i.add(ee.Style,Co);const E=()=>i.servers.list().find(n=>{var s;return(s=i.servers.get(n))==null?void 0:s.builtin})??"sidecar",te=o.createMemo(()=>new Set(i.stores.doneSessions.value.ids)),de=n=>te().has(n),U=(n,s)=>{n.length!==0&&i.stores.doneSessions.update(u=>{const f=new Set(u.ids);for(const g of n)s?f.add(g):f.delete(g);u.ids=[...f]})};let ze=!1,xe="";o.createEffect(()=>{if(!i.layout.ready()||!i.stores.sessionTabs.ready()||i.servers.list().length===0)return;const s=i.tabs.list();if(!ze){ze=!0;const b=i.stores.sessionTabs.value;if(b.open.length>0){const _=new Set(s.map(D=>{var R;return(R=D.session)==null?void 0:R.id}).filter(D=>!!D)),C=E();for(const D of b.open){if(_.has(D.id))continue;const R=i.servers.get(D.server)?D.server:C;i.tabs.open({server:R,id:D.id},{focus:b.activeId===D.id})}return}}const u=[];let f="";for(const b of s)b.session&&(u.push({server:b.session.server.id,id:b.session.id}),b.active&&(f=b.session.id));const g=JSON.stringify({open:u,activeId:f});g!==xe&&(xe=g,i.stores.sessionTabs.set({open:u,activeId:f}))});const X=(n,s=!1)=>{if(n.length===0)return;const u=E();if(s){const f=new Set(n.map(g=>g.id));for(const g of i.tabs.list())g.session&&!f.has(g.session.id)&&i.tabs.close(g.key)}n.forEach((f,g)=>{const b=f.server&&i.servers.get(f.server)?f.server:u;i.tabs.open({server:b,id:f.id},{focus:g===n.length-1})})},Be=o.createMemo(()=>{const n=new Set;for(const s of i.tabs.list())s.session&&n.add(s.session.id);return n}),Te=n=>{const s=Be();let u=0;for(const f of n)s.has(f.id)&&u++;return u},we=n=>{const s=new Set(n.sessions.map(f=>f.id));let u=0;for(const f of i.tabs.list())f.session&&s.has(f.session.id)&&(i.tabs.close(f.key),u++);i.toast.show({variant:u>0?"success":"default",title:u>0?`Closed ${u} tab(s) from "${n.name}"`:`No open tabs in "${n.name}"`})},Ge=n=>{var f,g,b,_,C;if(!n.session)return;const s=((f=i.servers.get(n.session.server.id))==null?void 0:f.data)??((g=i.servers.get(E()))==null?void 0:g.data),u=s==null?void 0:s.session.get(n.session.id);return{server:n.session.server.id,id:n.session.id,title:((b=u==null?void 0:u.title)==null?void 0:b.trim())||n.session.id,directory:((_=n.session.location)==null?void 0:_.directory)||((C=u==null?void 0:u.location)==null?void 0:C.directory)||""}},Q=()=>{const n=[],s=new Set;for(const u of i.tabs.list()){const f=Ge(u);!f||s.has(f.id)||(s.add(f.id),n.push(f))}return n},Ce=n=>{if(n.length===0)return"Tab group";const s=new Set(n.map(u=>u.directory).filter(Boolean));if(s.size===1){const f=[...s][0].split("/").filter(Boolean).pop();if(f)return f}return n[0].title.slice(0,40)||"Tab group"},Ke=(n,s)=>{const u=n.trim();if(!u||s.length===0)return!1;const f=je[i.stores.bookmarks.value.groups.length%je.length].id,g={id:`grp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:u,color:f,updatedAt:Date.now(),sessions:s.map(b=>({...b}))};return i.stores.bookmarks.update(b=>{b.groups.unshift(g)}),i.toast.show({variant:"success",title:`Saved tab group "${g.name}"`,description:`${s.length} session${s.length===1?"":"s"}`}),!0},Ee=(n,s)=>{if(s.length===0)return;let u="",f=0;i.stores.bookmarks.update(g=>{const b=g.groups.find(C=>C.id===n);if(!b)return;u=b.name;const _=new Set(b.sessions.map(C=>C.id));for(const C of s)_.has(C.id)||(b.sessions.push({...C}),_.add(C.id),f++);b.updatedAt=Date.now()}),u&&i.toast.show({variant:"success",title:`Updated "${u}"`,description:f>0?`Added ${f} session(s)`:"All selected sessions were already in this group"})},[rt,Lt]=o.createSignal(null);let kt;const Pe=()=>Lt(null);let Le,xt,Rt;const nn=n=>{const s=i.stores.bookmarks.value.groups,u=n.sessions.length,f=n.sessions.every(_=>de(_.id)),g=Math.min(n.x,Math.max(8,window.innerWidth-270)),b=Math.min(n.y,Math.max(8,window.innerHeight-320));return(()=>{var _=bs(),C=_.firstChild,D=C.firstChild,R=D.nextSibling;R.nextSibling;var x=C.nextSibling;x.firstChild;var W=x.nextSibling,Y=W.nextSibling,He=Y.firstChild;_.$$contextmenu=L=>L.preventDefault();var Oe=kt;return typeof Oe=="function"?e.use(Oe,_):kt=_,e.setStyleProperty(_,"left",`${g}px`),e.setStyleProperty(_,"top",`${b}px`),e.insert(C,u,D),e.insert(C,u===1?"session":"sessions",R),x.$$click=()=>{const L=n.sessions,O=n.onDone;Pe(),Le&&xt?xt(L):i.stores.explorer.value.open&&Rt?Rt(L):Ye("bookmarks",L),O==null||O()},e.insert(x,e.createComponent(i.ui.Icon,{name:"plus",size:"small"}),null),e.insert(_,e.createComponent(o.Show,{get when(){return s.length>0},get children(){return[gs(),fs(),e.createComponent(o.For,{each:s,children:L=>(()=>{var O=ys(),pe=O.firstChild,ue=pe.firstChild,Se=ue.nextSibling,$e=pe.nextSibling;return O.$$click=()=>{var me;Ee(L.id,n.sessions),(me=n.onDone)==null||me.call(n),Pe()},e.insert(Se,()=>L.name),e.insert($e,()=>L.sessions.length),e.effect(me=>e.setStyleProperty(ue,"background",tn(L.color))),O})()})]}}),W),e.insert(_,e.createComponent(o.Show,{get when(){return n.showOpenAction},get children(){var L=hs(),O=L.firstChild;return O.firstChild,L.$$click=()=>{var pe;X(n.sessions,!1),(pe=n.onDone)==null||pe.call(n),Pe()},e.insert(O,u>1?`${u} sessions`:"session",null),L}}),Y),e.insert(_,e.createComponent(o.Show,{get when(){return e.memo(()=>!!(n.showCloseTabsAction&&n.tabKeys))()&&n.tabKeys.length>0},get children(){var L=vs(),O=L.firstChild,pe=O.firstChild,ue=pe.nextSibling;return ue.nextSibling,L.$$click=()=>{var Se;for(const $e of n.tabKeys??[])i.tabs.close($e);(Se=n.onDone)==null||Se.call(n),Pe()},e.insert(O,()=>n.tabKeys.length,ue),L}}),Y),Y.$$click=()=>{U(n.sessions.map(L=>L.id),!f),Pe()},e.insert(He,f?"Mark as To be continued":"Mark as Done"),_})()},[Re,Ue]=o.createSignal(new Set);let it;o.createEffect(()=>{const n=Re();document.querySelectorAll("[data-titlebar-tab-slot][data-tab-key]").forEach(u=>{const f=u.dataset.tabKey;f&&n.has(f)?u.setAttribute("data-oss-tab-selected","true"):u.removeAttribute("data-oss-tab-selected")})});const sn=n=>{rt()&&kt&&!kt.contains(n.target)&&Pe()},on=n=>{var g,b,_;if(n.button!==0)return;const s=n.target,u=(g=s==null?void 0:s.closest)==null?void 0:g.call(s,"[data-titlebar-tab-slot][data-tab-key]");if(!u){Re().size>0&&!((b=s==null?void 0:s.closest)!=null&&b.call(s,".oss-ctx-menu"))&&Ue(new Set);return}const f=u.dataset.tabKey;if(f)if(n.ctrlKey||n.metaKey)n.preventDefault(),n.stopPropagation(),Ue(C=>{const D=new Set(C);return D.has(f)?D.delete(f):D.add(f),D}),it=f;else if(n.shiftKey){n.preventDefault(),n.stopPropagation();const C=i.tabs.list().map(W=>W.key),D=it??((_=i.tabs.list().find(W=>W.active))==null?void 0:_.key)??f,R=C.indexOf(D),x=C.indexOf(f);if(R!==-1&&x!==-1){const[W,Y]=R<=x?[R,x]:[x,R];Ue(new Set(C.slice(W,Y+1)))}else Ue(new Set([f]));it=f}else Re().size>0&&Ue(new Set),it=f},rn=n=>{var R;const s=n.target,u=(R=s==null?void 0:s.closest)==null?void 0:R.call(s,"[data-titlebar-tab-slot][data-tab-key]");if(!u)return;const f=u.dataset.tabKey;if(!f)return;const g=Re(),b=g.size>0&&g.has(f)?[...g]:n.ctrlKey||n.metaKey||n.shiftKey?[f]:[];if(b.length===0)return;const _=new Map(i.tabs.list().map(x=>[x.key,x])),C=[],D=[];for(const x of b){const W=_.get(x),Y=W?Ge(W):void 0;Y&&(C.push(Y),D.push(x))}C.length!==0&&(n.preventDefault(),n.stopPropagation(),Lt({x:n.clientX,y:n.clientY,sessions:C,tabKeys:D,showCloseTabsAction:!0,onDone:()=>Ue(new Set)}))},an=n=>{n.key==="Escape"&&rt()&&Pe()};document.addEventListener("pointerdown",sn,!0),document.addEventListener("click",on,!0),document.addEventListener("contextmenu",rn,!0),document.addEventListener("keydown",an,!0),o.onCleanup(()=>{document.removeEventListener("pointerdown",sn,!0),document.removeEventListener("click",on,!0),document.removeEventListener("contextmenu",rn,!0),document.removeEventListener("keydown",an,!0)});function ln(n){var _n,In;const s=i.ui,u=n.variant==="dialog",f=()=>{var t;return(t=i.sessions.current())==null?void 0:t.directory},[g,b]=o.createSignal(n.initialView??"sessions"),[_,C]=o.createSignal(""),[D,R]=o.createSignal(!1),[x,W]=o.createSignal(!1),[Y,He]=o.createSignal("tbc"),[Oe,L]=o.createSignal(500),[O,pe]=o.createSignal(null),[ue,Se]=o.createSignal(!0),[$e,me]=o.createSignal(!1),[ie,at]=o.createSignal(!1),[ye,T]=o.createSignal(null),[ne,ge]=o.createSignal(null),[Z,_e]=o.createSignal(void 0),[Ie,oe]=o.createSignal(void 0),[ke,fe]=o.createSignal(void 0),[z,q]=o.createSignal(new Set),[lt,Xe]=o.createSignal(void 0),[ct,dt]=o.createSignal(!1),[qt,mn]=o.createSignal(!1),[gn,Nt]=o.createSignal([]),[ns,We]=o.createSignal({}),[Ft,fn]=o.createSignal("auto"),[hn,Ve]=o.createSignal(n.initialBookmarkDraft&&n.initialBookmarkDraft.length>0?{sessions:n.initialBookmarkDraft,name:Ce(n.initialBookmarkDraft)}:null),[vn,Je]=o.createSignal(null),[jt,Gt]=o.createSignal("");let ae,P,qe=null,Ct=0,St=0;const $t=(t,a)=>{if(t.length===0){i.toast.show({variant:"default",title:"No sessions selected to bookmark"});return}Ve({sessions:t,name:Ce(t),onSaved:a})};(_n=n.registerInlineTrigger)==null||_n.call(n,$t);const ss=o.createMemo(()=>{var l;const t=i.servers.get(E()),a=t==null?void 0:t.data,h=new Set,v=new Set;if(a){for(const d of a.session.active())h.add(a.session.root(d));for(const d of a.session.permission.sessions())v.add(a.session.root(d));for(const d of a.session.form.sessions())v.add(a.session.root(d))}const r=new Set;let m;for(const d of i.tabs.list()){const S=(l=d.session)==null?void 0:l.id;if(!S)continue;const y=a?a.session.root(S):S;r.add(y),d.active&&(m=y)}return{runningRoots:h,attentionRoots:v,openTabs:r,focusedSessionId:m}}),bn=t=>{const a=ss();return a.attentionRoots.has(t)?"attention":a.runningRoots.has(t)?"running":a.focusedSessionId===t?"focused":a.openTabs.has(t)?"open":"idle"},Ae=o.createMemo(()=>{var t;return((t=O())==null?void 0:t.items)??[]}),_t=o.createMemo(()=>zo(Ae())),V=o.createMemo(()=>i.stores.bookmarks.value.groups),H=o.createMemo(()=>{var v;const t=E(),a=(v=i.servers.get(t))==null?void 0:v.data,h=[];for(const r of i.tabs.list()){const m=Ge(r);if(!m)continue;const l=a==null?void 0:a.session.get(m.id),d=l==null?void 0:l.model,S=d?`${d.providerID}/${d.id}`:"";h.push({tabKey:r.key,session:m,active:r.active,lastModel:S})}return h}),os=o.createMemo(()=>{const t=new Set,a=_t();if(a.length===0)return t;const h=a[0];if(t.add(h.key),h.months.length>0){const v=h.months[0];t.add(v.key);for(const r of v.days.slice(0,2))t.add(r.key)}return t}),le=t=>{const a=ns()[t];if(a!==void 0)return a;if(_().trim().length>0||ye()!==null)return!0;const h=Ft();return h==="expanded"?!0:h==="collapsed"?!1:os().has(t)},It=t=>{const a=!le(t);We(h=>({...h,[t]:a}))},Ne=o.createMemo(()=>{const t=[];for(const a of _t())if(le(a.key)){for(const h of a.months)if(le(h.key))for(const v of h.days)le(v.key)&&t.push(...v.items)}return t}),Qe=o.createMemo(()=>{const t=Z(),a=Ne();return(t?a.find(h=>h.sessionId===t):void 0)??a[0]??Ae()[0]}),Ut=o.createMemo(()=>{const t=z(),a=E();return g()==="openTabs"?H().filter(h=>t.has(h.session.id)).map(h=>h.session):Ae().filter(h=>t.has(h.sessionId)).map(h=>({server:a,id:h.sessionId,title:h.title,directory:h.directory}))}),Ze=(t,a=!1)=>{const h=g()==="openTabs"?H().map(r=>r.session.id):Ne().map(r=>r.sessionId),v=lt();if(a&&v&&v!==t){const r=h.indexOf(v),m=h.indexOf(t);if(r!==-1&&m!==-1){const[l,d]=r<=m?[r,m]:[m,r];q(S=>{const y=new Set(S);for(const A of h.slice(l,d+1))y.add(A);return y}),Xe(t);return}}q(r=>{const m=new Set(r);return m.has(t)?m.delete(t):m.add(t),m}),Xe(t)},pt=t=>{t.length!==0&&q(a=>{const h=new Set(a);if(t.every(r=>h.has(r)))for(const r of t)h.delete(r);else for(const r of t)h.add(r);return h})},yn=async(t,a,h,v,r,m,l)=>{var S;const d=++Ct;Se(!0),ge(null);try{const y=f(),A=m?[...m.reasons.keys()]:v==="done"?r:void 0,K=!m&&v==="tbc"?r:void 0,G=await i.client.rpc(yt).search({query:t,directory:a&&y?y:void 0,includeArchived:h,onlySessionIds:A,excludeSessionIds:K,limit:l,offset:0});if(d!==Ct)return;pe(G),(!Z()||!G.items.some(F=>F.sessionId===Z()))&&_e((S=G.items[0])==null?void 0:S.sessionId)}catch(y){if(d!==Ct)return;ge(y instanceof Error?y.message:String(y))}finally{d===Ct&&Se(!1)}};let Yt;o.createEffect(()=>{const t=_(),a=D(),h=x(),v=Y(),r=i.stores.doneSessions.value.ids,m=ye(),l=Oe();i.tabs.list().length,clearTimeout(Yt),Yt=setTimeout(()=>{yn(t,a,h,v,r,m,l)},t?110:0)}),o.onCleanup(()=>clearTimeout(Yt)),o.createEffect(()=>{const t=ct(),a=Qe();if(!t||!a||g()!=="sessions"){Nt([]);return}const h=++St;mn(!0),i.client.rpc(yt).prompts({sessionId:a.sessionId}).then(v=>{if(h!==St)return;Nt(v.prompts)}).catch(()=>{h===St&&Nt([])}).finally(()=>{h===St&&mn(!1)})});const Ht=t=>{var h;const a=t??Qe();a&&(X([{id:a.sessionId}]),(h=n.onRequestClose)==null||h.call(n))},Xt=()=>{var a;const t=Ut();t.length!==0&&(X(t),u||q(new Set),(a=n.onRequestClose)==null||a.call(n))},Wt=()=>{const t=Ut();t.length!==0&&$t(t,()=>q(new Set))},kn=async()=>{me(!0);try{await i.client.rpc(yt).refresh({}),await yn(_(),D(),x(),Y(),i.stores.doneSessions.value.ids,ye(),Oe())}finally{me(!1)}},xn=async()=>{at(!0),ge(null);try{const t=f(),a=await i.client.rpc(yt).findUnfinished({excludeSessionIds:i.stores.doneSessions.value.ids,directory:D()&&t?t:void 0,includeArchived:x(),limit:120}),h=new Map;for(const v of a.matches)h.set(v.sessionId,v.reason);T({scanned:a.scanned,model:a.model,reasons:h}),b("sessions")}catch(t){ge(t instanceof Error?t.message:String(t))}finally{at(!1)}},wn=(t,a,h)=>{t.preventDefault(),t.stopPropagation();const v=z();let r,m;v.size>0&&v.has(a.id)?(r=Ut(),g()==="openTabs"&&(m=H().filter(l=>v.has(l.session.id)).map(l=>l.tabKey))):(r=[a],h&&(m=[h])),Lt({x:t.clientX,y:t.clientY,sessions:r,tabKeys:m,showOpenAction:g()==="sessions",showCloseTabsAction:g()==="openTabs",onDone:()=>q(new Set)})},Cn=o.createMemo(()=>{const t=[];for(const a of _t()){const h=`node:${a.key}`,v=a.months.flatMap(m=>m.days.flatMap(l=>l.items.map(d=>d.sessionId))),r=a.months[0]?`node:${a.months[0].key}`:void 0;if(t.push({navId:h,kind:"node",nodeKey:a.key,parentNavId:void 0,firstChildNavId:r,sessionIds:v}),!!le(a.key))for(const m of a.months){const l=`node:${m.key}`,d=m.days.flatMap(y=>y.items.map(A=>A.sessionId)),S=m.days[0]?`node:${m.days[0].key}`:void 0;if(t.push({navId:l,kind:"node",nodeKey:m.key,parentNavId:h,firstChildNavId:S,sessionIds:d}),!!le(m.key))for(const y of m.days){const A=`node:${y.key}`,K=y.items.map(F=>F.sessionId),G=y.items[0]?`ses:${y.items[0].sessionId}`:void 0;if(t.push({navId:A,kind:"node",nodeKey:y.key,parentNavId:l,firstChildNavId:G,sessionIds:K}),!!le(y.key))for(const F of y.items)t.push({navId:`ses:${F.sessionId}`,kind:"session",sessionId:F.sessionId,parentNavId:A,sessionIds:[F.sessionId]})}}}return t}),Dt=o.createMemo(()=>new Map(Cn().map(t=>[t.navId,t]))),zt=o.createMemo(()=>g()==="sessions"?Cn().map(t=>t.navId):g()==="openTabs"?H().map(t=>`ses:${t.session.id}`):g()==="bookmarks"?V().map(t=>`grp:${t.id}`):[]),Fe=t=>{var a;oe(t),t.startsWith("ses:")?_e(t.slice(4)):t.startsWith("grp:")&&fe(t.slice(4)),(a=P==null?void 0:P.querySelector(`[data-nav-id="${t}"]`))==null||a.scrollIntoView({block:"nearest"})},et=()=>{const t=Ie(),a=zt();if(t&&a.includes(t))return t;if(g()==="bookmarks"){const v=ke();return v&&a.includes(`grp:${v}`)?`grp:${v}`:void 0}const h=Z();return h&&a.includes(`ses:${h}`)?`ses:${h}`:void 0},rs=t=>{if(!P)return;const a=P.getBoundingClientRect(),v=Array.from(P.querySelectorAll("[data-nav-id]")).filter(d=>{const S=d.getBoundingClientRect();return S.bottom>a.top+6&&S.top<a.bottom-6});if(v.length===0)return;const r=v.filter(d=>{const S=d.getBoundingClientRect();return S.top>=a.top-2&&S.bottom<=a.bottom+2}),m=r.length>0?r:v,l=t==="first"?m[0]:m[m.length-1];return(l==null?void 0:l.getAttribute("data-nav-id"))??void 0},Sn=t=>{if(!t||!P)return!1;const a=P.querySelector(`[data-nav-id="${t}"]`);if(!a)return!1;const h=P.getBoundingClientRect(),v=a.getBoundingClientRect();return v.bottom>h.top+4&&v.top<h.bottom-4},$n=t=>{const a=zt();if(a.length===0)return;const h=document.activeElement;h&&(h.tagName==="INPUT"||h.tagName==="TEXTAREA")&&(P==null||P.focus({preventScroll:!0}));const v=et(),r=t>0&&qe==="down"||t>0&&!Sn(v)?"first":t<0&&qe==="up"||t<0&&!Sn(v)?"last":null;if(qe=null,r){const d=rs(r);if(d){Fe(d);return}}const m=v?a.indexOf(v):-1,l=m===-1?t>0?0:a.length-1:(m+t+a.length)%a.length;Fe(a[l])},Vt=t=>{var m,l,d,S,y,A,K,G,F,re,I,B;const a=t.target,h=(a==null?void 0:a.tagName)==="INPUT"&&a.type!=="checkbox"&&a.type!=="button",v=(a==null?void 0:a.tagName)==="TEXTAREA",r=h||v;if(t.key==="Escape"){if(rt()){t.preventDefault(),t.stopPropagation(),Pe();return}if(hn()){t.preventDefault(),t.stopPropagation(),Ve(null);return}if(vn()){t.preventDefault(),t.stopPropagation(),Je(null);return}if(_().trim().length>0){t.preventDefault(),t.stopPropagation(),C("");return}return}if(!((m=a==null?void 0:a.closest)!=null&&m.call(a,".oss-inline-box"))){if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="f"){t.preventDefault(),t.stopPropagation();const p=ae==null?void 0:ae.querySelector(".oss-search-wrap input");p==null||p.focus(),p==null||p.select();return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="r"){t.preventDefault(),t.stopPropagation(),kn();return}if(t.altKey&&!t.ctrlKey&&!t.metaKey){const p=t.key.toLowerCase();if(p==="1"){t.preventDefault(),t.stopPropagation(),q(new Set),b("sessions");return}if(p==="2"){t.preventDefault(),t.stopPropagation(),q(new Set),b("openTabs");return}if(p==="3"){t.preventDefault(),t.stopPropagation(),q(new Set),b("bookmarks");return}if(p==="w"){t.preventDefault(),t.stopPropagation(),q(new Set),b(c=>c==="sessions"?"openTabs":c==="openTabs"?"bookmarks":"sessions");return}if(p==="b"){t.preventDefault(),t.stopPropagation(),$t(Q());return}if(p==="u"){t.preventDefault(),t.stopPropagation(),ye()?T(null):xn();return}if(p==="l"&&g()==="sessions"){(((l=O())==null?void 0:l.total)??0)>Ae().length&&(t.preventDefault(),t.stopPropagation(),L(c=>c+500));return}if(p==="s"){t.preventDefault(),t.stopPropagation(),He(c=>c==="tbc"?"all":c==="all"?"done":"tbc");return}if(p==="p"&&f()){t.preventDefault(),t.stopPropagation(),R(c=>!c);return}if(p==="h"){t.preventDefault(),t.stopPropagation(),W(c=>!c);return}if(p==="e"){t.preventDefault(),t.stopPropagation(),We({}),fn(c=>c==="expanded"?"collapsed":"expanded");return}if(p==="i"&&g()==="sessions"){if(t.preventDefault(),t.stopPropagation(),u)dt(c=>!c);else{const c=Qe();c&&cn({id:c.sessionId,title:c.title,directory:c.directory})}return}if(p==="g"&&z().size>0){t.preventDefault(),t.stopPropagation(),Wt();return}if(p==="m"&&z().size>0){t.preventDefault(),t.stopPropagation(),U([...z()],!0),q(new Set);return}if(p==="t"&&z().size>0){t.preventDefault(),t.stopPropagation(),U([...z()],!1),q(new Set);return}if(p==="c"){if(g()==="bookmarks"){const c=ke()??((d=V()[0])==null?void 0:d.id),$=V().find(j=>j.id===c);$&&(t.preventDefault(),t.stopPropagation(),we($));return}if(g()==="openTabs"&&z().size>0){t.preventDefault(),t.stopPropagation();const c=z();for(const $ of H())c.has($.session.id)&&i.tabs.close($.tabKey);q(new Set);return}}if((p==="="||p==="+")&&g()==="bookmarks"){const c=ke()??((S=V()[0])==null?void 0:S.id),$=V().find(j=>j.id===c);$&&(t.preventDefault(),t.stopPropagation(),Ee($.id,Q()));return}if(p==="0"&&z().size>0){t.preventDefault(),t.stopPropagation(),q(new Set);return}}if(t.key==="F2"&&g()==="bookmarks"){const p=ke()??((y=V()[0])==null?void 0:y.id),c=V().find($=>$.id===p);c&&(t.preventDefault(),t.stopPropagation(),Je(c.id),Gt(c.name));return}if(t.key==="Delete"&&!r&&g()==="bookmarks"){const p=ke()??((A=V()[0])==null?void 0:A.id),c=V().find($=>$.id===p);c&&(t.preventDefault(),t.stopPropagation(),i.stores.bookmarks.update($=>{$.groups=$.groups.filter(j=>j.id!==c.id)}));return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="a"&&!r){const p=g()==="sessions"?Ne().map(c=>c.sessionId):g()==="openTabs"?H().map(c=>c.session.id):[];p.length>0&&(t.preventDefault(),t.stopPropagation(),pt(p));return}if(t.key==="ArrowLeft"&&!r&&g()==="sessions"){const p=et(),c=p?Dt().get(p):void 0;if(!c)return;t.preventDefault(),t.stopPropagation(),c.kind==="node"&&c.nodeKey&&le(c.nodeKey)?We($=>({...$,[c.nodeKey]:!1})):c.parentNavId&&Fe(c.parentNavId);return}if(t.key==="ArrowRight"&&!r&&g()==="sessions"){const p=et(),c=p?Dt().get(p):void 0;if(!c)return;t.preventDefault(),t.stopPropagation(),c.kind==="node"&&c.nodeKey&&(le(c.nodeKey)?c.firstChildNavId&&Fe(c.firstChildNavId):We($=>({...$,[c.nodeKey]:!0})));return}if(t.key==="PageDown"){if(P){t.preventDefault(),t.stopPropagation();const p=Math.max(100,P.clientHeight-40);P.scrollTop=Math.min(P.scrollHeight-P.clientHeight,P.scrollTop+p),qe="down";const c=document.activeElement;c&&(c.tagName==="INPUT"||c.tagName==="TEXTAREA")&&P.focus({preventScroll:!0})}return}if(t.key==="PageUp"){if(P){t.preventDefault(),t.stopPropagation();const p=Math.max(100,P.clientHeight-40);P.scrollTop=Math.max(0,P.scrollTop-p),qe="up";const c=document.activeElement;c&&(c.tagName==="INPUT"||c.tagName==="TEXTAREA")&&P.focus({preventScroll:!0})}return}if(t.key==="ArrowDown"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="n"){t.preventDefault(),t.stopPropagation(),$n(1);return}if(t.key==="ArrowUp"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="p"){t.preventDefault(),t.stopPropagation(),$n(-1);return}if(t.key==="Home"&&!r){const p=zt();p.length>0&&(t.preventDefault(),t.stopPropagation(),qe=null,Fe(p[0]));return}if(t.key==="End"&&!r){const p=zt();p.length>0&&(t.preventDefault(),t.stopPropagation(),qe=null,Fe(p[p.length-1]));return}if(t.code==="Space"&&(!r||t.ctrlKey||t.metaKey)){if(g()==="sessions"){const p=et(),c=p?Dt().get(p):void 0;if((c==null?void 0:c.kind)==="node"){t.preventDefault(),t.stopPropagation(),pt(c.sessionIds);return}const $=(c==null?void 0:c.sessionId)??Z()??((K=Ne()[0])==null?void 0:K.sessionId);$&&(t.preventDefault(),t.stopPropagation(),Ze($,t.shiftKey));return}if(g()==="openTabs"){const p=et(),c=p!=null&&p.startsWith("ses:")?p.slice(4):Z()??((G=H()[0])==null?void 0:G.session.id);c&&(t.preventDefault(),t.stopPropagation(),Ze(c,t.shiftKey))}return}if(t.key==="Enter"&&!t.isComposing){if(t.preventDefault(),t.stopPropagation(),g()==="bookmarks"){const p=ke()??((F=V()[0])==null?void 0:F.id),c=V().find($=>$.id===p);c&&(X(c.sessions,t.shiftKey),(re=n.onRequestClose)==null||re.call(n));return}if(g()==="sessions"){const p=et(),c=p?Dt().get(p):void 0;if((c==null?void 0:c.kind)==="node"&&c.nodeKey&&z().size===0){It(c.nodeKey);return}}if(z().size>0)Xt();else if(g()==="openTabs"){const p=Z()??((I=H()[0])==null?void 0:I.session.id),c=H().find($=>$.session.id===p);c&&(i.tabs.focus(c.tabKey),(B=n.onRequestClose)==null||B.call(n))}else Ht()}}};if(u){document.addEventListener("keydown",Vt,!0),o.onCleanup(()=>document.removeEventListener("keydown",Vt,!0));const t=()=>{if(!ae||!ae.isConnected)return!1;const v=ae.closest("[data-dialog-layer]");if(!v)return!1;const r=document.querySelectorAll("[data-dialog-layer]");return r.length>0&&r[r.length-1]===v},a=v=>{if(!t())return;const r=ae==null?void 0:ae.closest('[data-slot="dialog-content"]');if(!r)return;const m=v.target;m instanceof Node&&(r.contains(m)||m instanceof Element&&m.closest(".oss-ctx-menu"))||(v.stopImmediatePropagation(),queueMicrotask(()=>{if(!t())return;const l=(P&&P.isConnected?P:ae)??r.querySelector("input, button");l==null||l.focus({preventScroll:!0})}))},h=v=>{t()&&(v.preventDefault(),v.stopImmediatePropagation())};document.addEventListener("focusin",a,!0),document.addEventListener("interactOutside.focusOutside",h,!0),o.onCleanup(()=>{document.removeEventListener("focusin",a,!0),document.removeEventListener("interactOutside.focusOutside",h,!0)})}return(In=n.renderFooterActions)==null||In.call(n,{viewMode:g,checkedCount:()=>z().size,selectedItem:Qe,showPrompts:ct,togglePrompts:()=>dt(t=>!t),openSelected:()=>Ht(),openChecked:Xt}),(()=>{var t=Os(),a=t.firstChild,h=a.firstChild;e.addEventListener(t,"keydown",u?void 0:Vt,!0);var v=ae;return typeof v=="function"?e.use(v,t):ae=t,e.className(t,u?"oss-root":"oss-pane-root"),e.insert(h,e.createComponent(s.Button,{size:"small",get variant(){return g()==="sessions"?"contrast":"ghost"},icon:"calendar",onClick:()=>{q(new Set),b("sessions")},get children(){return[u?"Sessions (YY/MM/DD)":"Sessions",ks()]}}),null),e.insert(h,e.createComponent(s.Button,{size:"small",get variant(){return g()==="openTabs"?"contrast":"ghost"},icon:"sessions-stack",onClick:()=>{q(new Set),b("openTabs")},get children(){return[e.memo(()=>u?`Open tabs (${H().length})`:`Open (${H().length})`),xs()]}}),null),e.insert(h,e.createComponent(s.Button,{size:"small",get variant(){return g()==="bookmarks"?"contrast":"ghost"},icon:"pin",onClick:()=>{q(new Set),b("bookmarks")},get children(){return[e.memo(()=>u?`Bookmarked tab groups (${V().length})`:`Groups (${V().length})`),ws()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"plus",onClick:()=>$t(Q()),get children(){return[e.memo(()=>u?`Bookmark all open (${Q().length})`:`Bookmark (${Q().length})`),Cs()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return hn()},keyed:!0,children:r=>(()=>{var m=qs(),l=m.firstChild,d=l.firstChild,S=d.nextSibling;S.nextSibling;var y=l.nextSibling;return e.insert(l,()=>r.sessions.length,S),e.insert(y,e.createComponent(s.TextInput,{label:"Tab group name",placeholder:"Group name (e.g. vedAH-svara)",get value(){return r.name},onInput:A=>Ve(K=>K?{...K,name:A}:null),onSubmit:A=>{var K;Ke(A,r.sessions)&&((K=r.onSaved)==null||K.call(r),Ve(null))},autofocus:!0})),e.insert(m,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!r.name.trim()},onClick:()=>{var A;Ke(r.name,r.sessions)&&((A=r.onSaved)==null||A.call(r),Ve(null))},get children(){return["Save",ot()]}}),null),e.insert(m,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Ve(null),get children(){return["Cancel",Tt()]}}),null),m})()}),null),e.insert(t,e.createComponent(o.Show,{get when(){return g()==="sessions"},get children(){return[(()=>{var r=zs(),m=r.firstChild,l=m.nextSibling;return e.insert(m,e.createComponent(s.TextInput,{label:"Search sessions and prompts",placeholder:u?"Search titles, prompts, folder, or ses_... ID (Ctrl+F)":"Search titles & prompts… (Ctrl+F)",type:"search",get value(){return _()},onInput:d=>{We({}),L(500),C(d)},autofocus:u})),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return ye()?"contrast":"neutral"},icon:"bolt",get busy(){return ie()},onClick:()=>void xn(),get children(){return[u?"Find unfinished (LLM)":"Unfinished",Nn()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return Y()==="tbc"?"contrast":"neutral"},icon:"checklist",onClick:()=>He(d=>d==="tbc"?"all":d==="all"?"done":"tbc"),get children(){return[e.memo(()=>e.memo(()=>Y()==="tbc")()?"TBC":Y()==="done"?"Done":"All"),Ss()]}}),null),e.insert(l,e.createComponent(o.Show,{get when(){return f()},get children(){return e.createComponent(s.Button,{size:"small",get variant(){return D()?"contrast":"neutral"},icon:"folder",onClick:()=>R(d=>!d),get children(){return[e.memo(()=>D()?"Folder":"All dirs"),$s()]}})}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return x()?"contrast":"neutral"},icon:"archive",onClick:()=>W(d=>!d),get children(){return[e.memo(()=>x()?"Arch: on":"Arch: off"),_s()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",variant:"ghost",get icon(){return Ft()==="expanded"?"collapse":"expand"},onClick:()=>{We({}),fn(d=>d==="expanded"?"collapsed":"expanded")},get children(){return[e.memo(()=>Ft()==="expanded"?"Collapse":"Expand"),Is()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"refresh",get busy(){return $e()},onClick:()=>void kn(),get children(){return[u?"Refresh":"",Ds()]}}),null),r})(),e.createComponent(o.Show,{get when(){return ye()},children:r=>(()=>{var m=Ns(),l=m.firstChild,d=l.firstChild,S=d.nextSibling,y=S.nextSibling,A=y.nextSibling;return A.nextSibling,e.insert(S,()=>r().reasons.size),e.insert(l,()=>r().scanned,A),e.insert(m,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>T(null),get children(){return["Clear",Nn()]}}),null),m})()}),e.createComponent(o.Show,{get when(){return z().size>0},get children(){var r=Gn(),m=r.firstChild,l=m.firstChild;return e.insert(l,()=>z().size),e.insert(r,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:Xt,get children(){return["Open ",e.memo(()=>z().size),ot()]}}),null),e.insert(r,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"pin",onClick:Wt,get children(){return["Group",Fn()]}}),null),e.insert(r,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"circle-check",onClick:()=>{U([...z()],!0),q(new Set)},get children(){return["Done",Ps()]}}),null),e.insert(r,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"clock",onClick:()=>{U([...z()],!1),q(new Set)},get children(){return["TBC",As()]}}),null),e.insert(r,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>q(new Set),get children(){return["Clear",jn()]}}),null),r}}),(()=>{var r=Ms(),m=r.firstChild,l=m.nextSibling;return e.insert(m,e.createComponent(o.Show,{get when(){return O()},fallback:"Indexing…",children:d=>u?`Showing ${d().items.length} of ${d().total} matches (${d().indexedSessions} sessions · ${d().indexedPrompts} user prompts · ${te().size} done)`:`${d().items.length}/${d().total} · ${d().indexedPrompts} prompts · ${te().size} done`})),e.insert(l,e.createComponent(o.Show,{get when(){return Ne().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>pt(Ne().map(d=>d.sessionId)),get children(){return[e.memo(()=>Ne().every(d=>z().has(d.sessionId))?"None":"Select all"),Un()]}})}}),null),e.insert(l,e.createComponent(o.Show,{get when(){return ue()},get children(){return e.createComponent(s.Loader,{size:"small"})}}),null),r})(),e.createComponent(o.Show,{get when(){return ne()},children:r=>(()=>{var m=Fs();return m.firstChild,e.insert(m,r,null),m})()}),(()=>{var r=Ls(),m=r.firstChild,l=P;return typeof l=="function"?e.use(l,m):P=m,e.insert(m,e.createComponent(o.Show,{get when(){return!ue()||Ae().length>0},get fallback(){return(()=>{var d=Zt();return e.insert(d,e.createComponent(s.Loader,{size:"normal"})),d})()},get children(){return e.createComponent(o.Show,{get when(){return Ae().length>0},get fallback(){return js()},get children(){return[e.createComponent(o.For,{get each(){return _t()},children:d=>{const S=()=>le(d.key);return(()=>{var y=Xn(),A=y.firstChild,K=A.firstChild,G=K.firstChild,F=G.firstChild,re=G.nextSibling,I=re.nextSibling;return K.$$click=()=>{oe(`node:${d.key}`),It(d.key)},K.addEventListener("mouseenter",()=>oe(`node:${d.key}`)),e.insert(K,e.createComponent(s.Icon,{get name(){return S()?"chevron-down":"chevron-right"},size:"small"}),G),e.insert(G,()=>d.yy,F),e.insert(re,()=>d.fullYear),e.insert(I,()=>d.count),e.insert(y,e.createComponent(o.Show,{get when(){return S()},get children(){var B=en();return e.insert(B,e.createComponent(o.For,{get each(){return d.months},children:p=>{const c=()=>le(p.key);return(()=>{var $=Xn(),j=$.firstChild,k=j.firstChild,se=k.firstChild,Pt=se.firstChild,ut=se.nextSibling,At=ut.nextSibling;return k.$$click=()=>{oe(`node:${p.key}`),It(p.key)},k.addEventListener("mouseenter",()=>oe(`node:${p.key}`)),e.insert(k,e.createComponent(s.Icon,{get name(){return c()?"chevron-down":"chevron-right"},size:"small"}),se),e.insert(se,()=>p.key,Pt),e.insert(ut,()=>p.monthName),e.insert(At,()=>p.count),e.insert($,e.createComponent(o.Show,{get when(){return c()},get children(){var he=en();return e.insert(he,e.createComponent(o.For,{get each(){return p.days},children:J=>{const mt=()=>le(J.key),Jt=()=>J.items.map(gt=>gt.sessionId);return(()=>{var gt=Gs(),is=gt.firstChild,Mt=is.firstChild,tt=Mt.nextSibling,Qt=tt.firstChild,Dn=Qt.nextSibling,as=Dn.nextSibling;return Mt.addEventListener("change",()=>pt(Jt())),tt.$$click=()=>{oe(`node:${J.key}`),It(J.key)},tt.addEventListener("mouseenter",()=>oe(`node:${J.key}`)),e.insert(tt,e.createComponent(s.Icon,{get name(){return mt()?"chevron-down":"chevron-right"},size:"small"}),Qt),e.insert(Qt,()=>J.key),e.insert(Dn,()=>J.weekday),e.insert(as,()=>J.items.length),e.insert(gt,e.createComponent(o.Show,{get when(){return mt()},get children(){var ce=en();return e.insert(ce,e.createComponent(o.For,{get each(){return J.items},children:M=>{const ve=()=>bn(M.sessionId),ft=()=>es(M.lastModel),ht=()=>de(M.sessionId),ls=()=>{var be;return(be=ye())==null?void 0:be.reasons.get(M.sessionId)},cs=()=>({server:E(),id:M.sessionId,title:M.title,directory:M.directory});return(()=>{var be=Zs(),zn=be.firstChild,Pn=zn.firstChild,Bt=zn.nextSibling,An=Bt.firstChild,nt=An.firstChild,vt=nt.firstChild,ds=nt.nextSibling,De=An.nextSibling,Mn=De.firstChild,Me=Mn.nextSibling,ps=Me.firstChild,us=Bt.nextSibling,bt=us.firstChild,Bn=bt.firstChild;return be.$$contextmenu=w=>wn(w,cs()),be.addEventListener("mouseenter",()=>{oe(`ses:${M.sessionId}`),_e(M.sessionId)}),Pn.$$click=w=>{w.stopPropagation(),Ze(M.sessionId,w.shiftKey)},Bt.$$click=w=>{if(w.shiftKey||w.ctrlKey||w.metaKey){w.preventDefault(),Ze(M.sessionId,w.shiftKey);return}Ht(M)},e.insert(nt,e.createComponent(o.Show,{get when(){return ve()==="running"},get children(){var w=Wn();return w.firstChild,e.insert(w,e.createComponent(s.Icon,{name:"bolt",size:"small"}),null),w}}),vt),e.insert(nt,e.createComponent(o.Show,{get when(){return ve()==="attention"},get children(){var w=Us();return w.firstChild,e.insert(w,e.createComponent(s.Icon,{name:"circle-exclamation",size:"small"}),null),w}}),vt),e.insert(nt,e.createComponent(o.Show,{get when(){return ve()==="focused"},get children(){var w=Vn();return w.firstChild,e.insert(w,e.createComponent(s.Icon,{name:"status-active",size:"small"}),null),w}}),vt),e.insert(nt,e.createComponent(o.Show,{get when(){return ve()==="open"},get children(){var w=Ys();return w.firstChild,e.insert(w,e.createComponent(s.Icon,{name:"eye",size:"small"}),null),w}}),vt),e.insert(vt,()=>M.title),e.insert(ds,()=>Kt(M.timeUpdated)),e.insert(Mn,()=>Et(M.directory)),e.insert(De,e.createComponent(o.Show,{get when(){return ve()==="running"},get children(){return Hs()}}),Me),e.insert(De,e.createComponent(o.Show,{get when(){return ve()==="attention"},get children(){return Xs()}}),Me),e.insert(De,e.createComponent(o.Show,{get when(){return ve()==="focused"},get children(){return Jn()}}),Me),e.insert(De,e.createComponent(o.Show,{get when(){return ve()==="open"},get children(){return Ws()}}),Me),e.insert(De,e.createComponent(o.Show,{get when(){return ls()},children:w=>(()=>{var st=eo();return st.firstChild,e.insert(st,w,null),st})()}),Me),e.insert(De,e.createComponent(o.Show,{get when(){return ft()},get children(){var w=Qn();return e.insert(w,ft),e.effect(()=>e.setAttribute(w,"title",M.lastModel)),w}}),Me),e.insert(Me,()=>M.promptCount,ps),e.insert(De,e.createComponent(o.Show,{get when(){return M.archived},get children(){return Vs()}}),null),e.insert(De,e.createComponent(o.Show,{get when(){return M.outcome==="failed"},get children(){return Js()}}),null),e.insert(Bt,e.createComponent(o.Show,{get when(){return M.snippet},get children(){var w=Qs();return e.insert(w,()=>M.snippet),w}}),null),bt.$$click=w=>{w.stopPropagation(),U([M.sessionId],!ht())},e.insert(bt,e.createComponent(s.Icon,{get name(){return ht()?"circle-check":"clock"},size:"small"}),Bn),e.insert(Bn,()=>ht()?"Done":"TBC"),e.effect(w=>{var On,qn;var st=`ses:${M.sessionId}`,Tn=M.sessionId,Kn=Ie()===`ses:${M.sessionId}`||!((On=Ie())!=null&&On.startsWith("node:"))&&((qn=Qe())==null?void 0:qn.sessionId)===M.sessionId?"true":"false",En=z().has(M.sessionId)?"true":"false",Ln=`oss-status-btn ${ht()?"oss-status-done":""}`,Rn=ht()?"Marked Done — click to set To be continued":"To be continued — click to mark Done";return st!==w.e&&e.setAttribute(be,"data-nav-id",w.e=st),Tn!==w.t&&e.setAttribute(be,"data-session-id",w.t=Tn),Kn!==w.a&&e.setAttribute(be,"data-active",w.a=Kn),En!==w.o&&e.setAttribute(be,"data-checked",w.o=En),Ln!==w.i&&e.className(bt,w.i=Ln),Rn!==w.n&&e.setAttribute(bt,"title",w.n=Rn),w},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),e.effect(()=>Pn.checked=z().has(M.sessionId)),be})()}})),ce}}),null),e.effect(ce=>{var M=`Select all ${J.items.length} sessions on ${J.key}`,ve=`node:${J.key}`,ft=Ie()===`node:${J.key}`?"true":"false";return M!==ce.e&&e.setAttribute(Mt,"title",ce.e=M),ve!==ce.t&&e.setAttribute(tt,"data-nav-id",ce.t=ve),ft!==ce.a&&e.setAttribute(tt,"data-active",ce.a=ft),ce},{e:void 0,t:void 0,a:void 0}),e.effect(()=>Mt.checked=Jt().length>0&&Jt().every(ce=>z().has(ce))),gt})()}})),he}}),null),e.effect(he=>{var J=`node:${p.key}`,mt=Ie()===`node:${p.key}`?"true":"false";return J!==he.e&&e.setAttribute(k,"data-nav-id",he.e=J),mt!==he.t&&e.setAttribute(k,"data-active",he.t=mt),he},{e:void 0,t:void 0}),$})()}})),B}}),null),e.effect(B=>{var p=`node:${d.key}`,c=Ie()===`node:${d.key}`?"true":"false";return p!==B.e&&e.setAttribute(K,"data-nav-id",B.e=p),c!==B.t&&e.setAttribute(K,"data-active",B.t=c),B},{e:void 0,t:void 0}),y})()}}),e.createComponent(o.Show,{get when(){var d;return(((d=O())==null?void 0:d.total)??0)>Ae().length},get children(){var d=Ts();return e.insert(d,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"arrow-down-to-line",onClick:()=>L(S=>S+500),get children(){return["Load 500 more (",e.memo(()=>{var S;return(((S=O())==null?void 0:S.total)??0)-Ae().length})," remaining)",Bs()]}})),d}})]}})}})),e.insert(r,e.createComponent(o.Show,{get when(){return u&&ct()},get children(){var d=Es(),S=d.firstChild;return e.insert(S,()=>{var y;return((y=Qe())==null?void 0:y.title)??"Prompts"}),e.insert(d,e.createComponent(o.Show,{get when(){return!qt()},get fallback(){return(()=>{var y=Zt();return e.insert(y,e.createComponent(s.Loader,{size:"small"})),y})()},get children(){var y=Ks();return e.insert(y,e.createComponent(o.Show,{get when(){return gn().length>0},get fallback(){return to()},get children(){return e.createComponent(o.For,{get each(){return gn()},children:A=>(()=>{var K=no(),G=K.firstChild,F=G.nextSibling;return e.insert(G,()=>Kt(A.timeCreated)),e.insert(F,()=>A.text),K})()})}})),y}}),null),d}}),null),r})()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return g()==="openTabs"},get children(){return[(()=>{var r=Rs();return r.firstChild,e.insert(r,e.createComponent(o.Show,{get when(){return H().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>pt(H().map(m=>m.session.id)),get children(){return[e.memo(()=>H().every(m=>z().has(m.session.id))?"Unselect all":"Select all"),Un()]}})}}),null),r})(),e.createComponent(o.Show,{get when(){return z().size>0},get children(){var r=Gn(),m=r.firstChild,l=m.firstChild;return e.insert(l,()=>z().size),e.insert(r,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"pin",onClick:Wt,get children(){return["Bookmark group…",Fn()]}}),null),e.insert(r,e.createComponent(s.Button,{size:"small",variant:"danger",icon:"close",onClick:()=>{const d=z();for(const S of H())d.has(S.session.id)&&i.tabs.close(S.tabKey);q(new Set)},get children(){return["Close tabs",Yn()]}}),null),e.insert(r,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close-small",onClick:()=>q(new Set),get children(){return["Clear",jn()]}}),null),r}}),(()=>{var r=Hn(),m=P;return typeof m=="function"?e.use(m,r):P=r,e.insert(r,e.createComponent(o.Show,{get when(){return H().length>0},get fallback(){return so()},get children(){return e.createComponent(o.For,{get each(){return H()},children:l=>{const d=()=>bn(l.session.id),S=()=>de(l.session.id);return(()=>{var y=oo(),A=y.firstChild,K=A.firstChild,G=A.nextSibling,F=G.firstChild,re=F.firstChild,I=re.firstChild,B=F.nextSibling,p=B.firstChild,c=G.nextSibling,$=c.firstChild,j=$.firstChild;return y.$$contextmenu=k=>wn(k,l.session,l.tabKey),y.addEventListener("mouseenter",()=>{oe(`ses:${l.session.id}`),_e(l.session.id)}),K.$$click=k=>{k.stopPropagation(),Ze(l.session.id,k.shiftKey)},G.$$click=k=>{var se;if(k.shiftKey||k.ctrlKey||k.metaKey){k.preventDefault(),Ze(l.session.id,k.shiftKey);return}i.tabs.focus(l.tabKey),(se=n.onRequestClose)==null||se.call(n)},e.insert(re,e.createComponent(o.Show,{get when(){return d()==="running"},get children(){var k=Wn();return k.firstChild,e.insert(k,e.createComponent(s.Icon,{name:"bolt",size:"small"}),null),k}}),I),e.insert(re,e.createComponent(o.Show,{get when(){return l.active},get children(){var k=Vn();return k.firstChild,e.insert(k,e.createComponent(s.Icon,{name:"status-active",size:"small"}),null),k}}),I),e.insert(I,()=>l.session.title),e.insert(p,()=>Et(l.session.directory)),e.insert(B,e.createComponent(o.Show,{get when(){return l.active},get children(){return Jn()}}),null),e.insert(B,e.createComponent(o.Show,{get when(){return l.lastModel},get children(){var k=Qn();return e.insert(k,()=>es(l.lastModel)),e.effect(()=>e.setAttribute(k,"title",l.lastModel)),k}}),null),$.$$click=k=>{k.stopPropagation(),U([l.session.id],!S())},e.insert($,e.createComponent(s.Icon,{get name(){return S()?"circle-check":"clock"},size:"small"}),j),e.insert(j,()=>S()?"Done":"TBC"),e.effect(k=>{var se=`ses:${l.session.id}`,Pt=l.session.id,ut=Z()===l.session.id?"true":"false",At=z().has(l.session.id)?"true":"false",he=`oss-status-btn ${S()?"oss-status-done":""}`;return se!==k.e&&e.setAttribute(y,"data-nav-id",k.e=se),Pt!==k.t&&e.setAttribute(y,"data-session-id",k.t=Pt),ut!==k.a&&e.setAttribute(y,"data-active",k.a=ut),At!==k.o&&e.setAttribute(y,"data-checked",k.o=At),he!==k.i&&e.className($,k.i=he),k},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),e.effect(()=>K.checked=z().has(l.session.id)),y})()}})}})),r})()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return g()==="bookmarks"},get children(){var r=Hn(),m=P;return typeof m=="function"?e.use(m,r):P=r,e.insert(r,e.createComponent(o.Show,{get when(){return V().length>0},get fallback(){return ro()},get children(){return e.createComponent(o.For,{get each(){return V()},children:l=>(()=>{var d=uo(),S=d.firstChild,y=S.firstChild,A=y.firstChild,K=A.nextSibling,G=K.nextSibling,F=y.nextSibling,re=S.nextSibling;return d.addEventListener("mouseenter",()=>{oe(`grp:${l.id}`),fe(l.id)}),A.$$click=()=>{i.stores.bookmarks.update(I=>{const B=I.groups.find(p=>p.id===l.id);B&&(B.color=So(B.color))})},e.insert(K,()=>l.name),e.insert(G,()=>l.sessions.length),e.insert(F,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:()=>{var I;X(l.sessions,!1),(I=n.onRequestClose)==null||I.call(n)},get children(){return["Open",ot()]}}),null),e.insert(F,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"repeat",onClick:()=>{var I;X(l.sessions,!0),(I=n.onRequestClose)==null||I.call(n)},get children(){return["Replace",io()]}}),null),e.insert(F,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"close",get disabled(){return Te(l.sessions)===0},onClick:()=>we(l),get children(){return["Close (",e.memo(()=>Te(l.sessions)),")",Yn()]}}),null),e.insert(F,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"plus",onClick:()=>Ee(l.id,Q()),get children(){return["Add open",ao()]}}),null),e.insert(F,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"pencil-line",onClick:()=>{Je(l.id),Gt(l.name)},get children(){return["Rename",lo()]}}),null),e.insert(F,e.createComponent(s.Button,{size:"small",variant:"danger",icon:"trash",onClick:()=>{i.stores.bookmarks.update(I=>{I.groups=I.groups.filter(B=>B.id!==l.id)})},get children(){return["Delete",co()]}}),null),e.insert(d,e.createComponent(o.Show,{get when(){return vn()===l.id},get children(){var I=po(),B=I.firstChild;return e.insert(B,e.createComponent(s.TextInput,{label:"New group name",get value(){return jt()},onInput:Gt,onSubmit:p=>{const c=p.trim();c&&(i.stores.bookmarks.update($=>{const j=$.groups.find(k=>k.id===l.id);j&&(j.name=c,j.updatedAt=Date.now())}),Je(null))},autofocus:!0})),e.insert(I,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!jt().trim()},onClick:()=>{const p=jt().trim();p&&(i.stores.bookmarks.update(c=>{const $=c.groups.find(j=>j.id===l.id);$&&($.name=p,$.updatedAt=Date.now())}),Je(null))},get children(){return["Save",ot()]}}),null),e.insert(I,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Je(null),get children(){return["Cancel",Tt()]}}),null),I}}),re),e.insert(re,e.createComponent(o.For,{get each(){return l.sessions},children:I=>(()=>{var B=mo(),p=B.firstChild,c=p.firstChild,$=c.nextSibling;return p.$$click=()=>{var j;X([I],!1),(j=n.onRequestClose)==null||j.call(n)},e.insert(c,()=>I.title),e.insert($,()=>Et(I.directory)),e.insert(B,e.createComponent(s.IconButton,{icon:"close-small",label:"Remove from group",size:"small",variant:"ghost",onClick:()=>{i.stores.bookmarks.update(j=>{const k=j.groups.find(se=>se.id===l.id);k&&(k.sessions=k.sessions.filter(se=>se.id!==I.id),k.updatedAt=Date.now())})}}),null),B})()})),e.effect(I=>{var k;var B=`grp:${l.id}`,p=l.id,c=(ke()??((k=V()[0])==null?void 0:k.id))===l.id?"true":"false",$=tn(l.color),j=tn(l.color);return B!==I.e&&e.setAttribute(d,"data-nav-id",I.e=B),p!==I.t&&e.setAttribute(d,"data-group-id",I.t=p),c!==I.a&&e.setAttribute(d,"data-active",I.a=c),$!==I.o&&e.setStyleProperty(A,"background",I.o=$),j!==I.i&&e.setStyleProperty(re,"border-left-color",I.i=j),I},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),d})()})}})),r}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return u?rt():null},keyed:!0,children:r=>nn(r)}),null),t})()}const cn=n=>{var D,R,x;const s=i.sessions.current(),u=(n==null?void 0:n.id)??(s==null?void 0:s.id);if(!u){i.toast.show({variant:"default",title:"No active session to inspect"});return}const f=(D=i.servers.get(E()))==null?void 0:D.data,g=f==null?void 0:f.session.get(u),b=(n==null?void 0:n.title)??((R=g==null?void 0:g.title)==null?void 0:R.trim())??u,_=(n==null?void 0:n.directory)??(s==null?void 0:s.directory)??((x=g==null?void 0:g.location)==null?void 0:x.directory)??"",C=i.ui;i.dialogs.open(W=>{const[Y,He]=o.createSignal(!0),[Oe,L]=o.createSignal(null),[O,pe]=o.createSignal([]),[ue,Se]=o.createSignal("");i.client.rpc(yt).prompts({sessionId:u}).then(T=>{pe(T.prompts)}).catch(T=>{L(T instanceof Error?T.message:String(T))}).finally(()=>He(!1));const $e=o.createMemo(()=>{const T=ue().trim().toLowerCase(),ne=O();return T?ne.filter(ge=>ge.text.toLowerCase().includes(T)):ne}),me=()=>de(u);let ie;const at=T=>{if(!ie||!ie.isConnected)return;const ne=ie.closest('[data-slot="dialog-content"]');!ne||!(T.target instanceof Node)||ne.contains(T.target)||(T.stopImmediatePropagation(),queueMicrotask(()=>ie==null?void 0:ie.focus({preventScroll:!0})))},ye=T=>{!ie||!ie.isConnected||(T.preventDefault(),T.stopImmediatePropagation())};return document.addEventListener("focusin",at,!0),document.addEventListener("interactOutside.focusOutside",ye,!0),o.onCleanup(()=>{document.removeEventListener("focusin",at,!0),document.removeEventListener("interactOutside.focusOutside",ye,!0)}),e.createComponent(C.Dialog,{title:`Prompts: ${b}`,get description(){return _?`${Et(_)} · ${u}`:u},size:"large",get footer(){return(()=>{var T=fo(),ne=T.firstChild;return e.insert(ne,e.createComponent(C.Button,{size:"small",get variant(){return me()?"contrast":"neutral"},get icon(){return me()?"circle-check":"clock"},onClick:()=>U([u],!me()),get children(){return me()?"Marked Done":"To be continued"}}),null),e.insert(ne,e.createComponent(C.Button,{size:"small",variant:"ghost",icon:"copy",get disabled(){return O().length===0},onClick:()=>{const ge=O().map((Z,_e)=>`[#${_e+1} ${Kt(Z.timeCreated)}]
${Z.text}`).join(`

---

`);i.system.copy(ge),i.toast.show({variant:"success",title:"Copied all prompts"})},get children(){return["Copy all (",e.memo(()=>O().length),")"]}}),null),e.insert(T,e.createComponent(C.Button,{variant:"neutral",icon:"close",get onClick(){return W.close},get children(){return["Close",Tt()]}}),null),T})()},get children(){var T=go(),ne=T.firstChild,ge=ne.firstChild,Z=ge.nextSibling,_e=Z.firstChild,Ie=_e.nextSibling;Ie.nextSibling;var oe=ne.nextSibling,ke=ie;return typeof ke=="function"?e.use(ke,T):ie=T,e.insert(ge,e.createComponent(C.TextInput,{label:"Filter prompts",placeholder:"Filter user prompts in this session…",type:"search",get value(){return ue()},onInput:Se,autofocus:!0})),e.insert(Z,()=>$e().length,_e),e.insert(Z,()=>O().length,Ie),e.insert(T,e.createComponent(o.Show,{get when(){return Oe()},children:fe=>(()=>{var z=ho();return z.firstChild,e.insert(z,fe,null),z})()}),oe),e.insert(oe,e.createComponent(o.Show,{get when(){return!Y()},get fallback(){return(()=>{var fe=Zt();return e.insert(fe,e.createComponent(C.Loader,{size:"normal"})),fe})()},get children(){return e.createComponent(o.Show,{get when(){return $e().length>0},get fallback(){return vo()},get children(){return e.createComponent(o.For,{get each(){return $e()},children:(fe,z)=>(()=>{var q=bo(),lt=q.firstChild,Xe=lt.firstChild,ct=Xe.firstChild,dt=ct.nextSibling;dt.nextSibling;var qt=lt.nextSibling;return e.insert(Xe,()=>z()+1,dt),e.insert(Xe,()=>Kt(fe.timeCreated),null),e.insert(lt,e.createComponent(C.IconButton,{icon:"copy",label:"Copy prompt",size:"small",variant:"ghost",onClick:()=>{i.system.copy(fe.text),i.toast.show({variant:"success",title:"Copied prompt"})}}),null),e.insert(qt,()=>fe.text),q})()})}})}})),T}})})},Ye=(n="sessions",s)=>{Le&&(Le.close(),Le=void 0);const u=i.ui,f=i.dialogs.open(g=>{const[b,_]=o.createSignal(null);return o.onCleanup(()=>{Le===f&&(Le=void 0),xt=void 0}),e.createComponent(u.Dialog,{title:"All sessions, prompts & tab groups",description:"Browse YY/MM/DD history, mark Done/TBC, find unfinished sessions with an LLM, or right-click multi-selected tabs to bookmark into Chrome-style groups.",size:"x-large",get footer(){return(()=>{var C=ko(),D=C.firstChild,R=D.nextSibling;return e.insert(R,e.createComponent(o.Show,{get when(){var x;return((x=b())==null?void 0:x.viewMode())==="sessions"},get children(){return e.createComponent(u.Button,{variant:"ghost",icon:"comment",onClick:()=>{var x;return(x=b())==null?void 0:x.togglePrompts()},get children(){return[e.memo(()=>{var x;return(x=b())!=null&&x.showPrompts()?"Hide prompts":"Inspect prompts"}),yo()]}})}}),null),e.insert(R,e.createComponent(u.Button,{variant:"neutral",icon:"close",get onClick(){return g.close},get children(){return["Close",Tt()]}}),null),e.insert(R,e.createComponent(o.Show,{get when(){var x;return(((x=b())==null?void 0:x.checkedCount())??0)>0},get fallback(){return e.createComponent(o.Show,{get when(){var x;return((x=b())==null?void 0:x.viewMode())==="sessions"},get children(){return e.createComponent(u.Button,{variant:"contrast",icon:"arrow-up-right",get disabled(){var x;return!((x=b())!=null&&x.selectedItem())},onClick:()=>{var x;return(x=b())==null?void 0:x.openSelected()},get children(){return["Open session",ot()]}})}})},get children(){return e.createComponent(u.Button,{variant:"contrast",icon:"arrow-up-right",onClick:()=>{var x;return(x=b())==null?void 0:x.openChecked()},get children(){return["Open ",e.memo(()=>{var x;return(x=b())==null?void 0:x.checkedCount()})," selected",ot()]}})}}),null),C})()},get children(){return e.createComponent(ln,{variant:"dialog",initialView:n,initialBookmarkDraft:s,get onRequestClose(){return g.close},registerInlineTrigger:C=>{xt=C},renderFooterActions:C=>_(()=>C)})}})});Le=f},[Ot,dn]=o.createSignal(null),pn=()=>{var u;const n=document.querySelectorAll("main");for(const f of n){const g=f.parentElement;if(g&&g.classList.contains("flex-row")){g!==Ot()&&dn(g);return}}const s=(u=n[0])==null?void 0:u.parentElement;s&&s!==Ot()&&dn(s)},un=new MutationObserver(()=>pn());un.observe(document.body,{childList:!0,subtree:!0}),pn(),o.onCleanup(()=>un.disconnect());const ts=n=>{n.preventDefault();const s=n.clientX,u=i.stores.explorer.value.width,f=b=>{const _=Math.min(640,Math.max(260,u+(b.clientX-s)));i.stores.explorer.update(C=>{C.width=_})},g=()=>{window.removeEventListener("mousemove",f,!0),window.removeEventListener("mouseup",g,!0)};window.addEventListener("mousemove",f,!0),window.addEventListener("mouseup",g,!0)},wt=()=>{i.stores.explorer.update(n=>{n.open=!n.open})};i.add(ee.Slot,{at:"window.bottom",render:()=>[e.createComponent(o.Show,{get when(){return e.memo(()=>!i.dialogs.active())()?rt():null},keyed:!0,children:n=>nn(n)}),e.createComponent(o.Show,{get when(){return Ot()},keyed:!0,children:n=>e.createComponent(e.Portal,{mount:n,ref:s=>{s.className="oss-portal-left"},get children(){return e.createComponent(o.Show,{get when(){return i.stores.explorer.value.open},get fallback(){return(()=>{var s=wo();return s.$$click=wt,e.insert(s,e.createComponent(i.ui.Icon,{name:"chevron-double-right",size:"small"})),s})()},get children(){var s=xo(),u=s.firstChild,f=u.firstChild,g=f.firstChild,b=g.firstChild,_=g.nextSibling,C=u.nextSibling;return e.insert(g,e.createComponent(i.ui.Icon,{name:"calendar",size:"small"}),b),e.insert(_,e.createComponent(i.ui.IconButton,{icon:"outline-expand",label:"Open full dialog (Ctrl+Shift+K)",size:"small",variant:"ghost",onClick:()=>Ye("sessions")}),null),e.insert(_,e.createComponent(i.ui.IconButton,{icon:"chevron-left",label:"Collapse explorer (Ctrl+Shift+E)",size:"small",variant:"ghost",onClick:wt}),null),e.insert(u,e.createComponent(ln,{variant:"pane",registerInlineTrigger:D=>{Rt=D}}),null),C.$$mousedown=ts,e.effect(D=>e.setStyleProperty(s,"width",`${Math.min(640,Math.max(260,i.stores.explorer.value.width))}px`)),s}})}})})]}),i.add(ee.Command,()=>({id:"inspect-current-session",title:"Inspect prompts of current session",description:"View and search all user prompts sent in the active session",keywords:"prompts inspect current session history",section:"session",bind:"alt+i",editable:!0,enabled:!!i.sessions.current(),run:()=>cn()})),i.add(ee.Command,()=>({id:"toggle-explorer",title:"Toggle left session explorer",description:"Show or collapse the persistent left YY/MM/DD session explorer pane",keywords:"sidebar explorer left pane tree sessions",section:"navigation",bind:"mod+shift+e",featured:!0,run:wt})),i.add(ee.Command,()=>({id:"search",title:"Search all sessions & prompts",description:"Full-text search across all past sessions, user prompts, and bookmarked tab groups",keywords:"history past sessions prompts search fts unfinished",section:"navigation",bind:"mod+shift+k",slash:{name:"history"},featured:!0,run:()=>Ye("sessions")})),i.add(ee.Command,()=>({id:"bookmark-open-tabs",title:"Bookmark open sessions as tab group",description:"Save all currently open session tabs into a named Chrome-style tab group",keywords:"bookmark tab group save open sessions",section:"navigation",run:()=>Ye("bookmarks",Q())})),i.add(ee.Command,()=>({id:"open-bookmark-group",title:"Bookmarked tab groups (open or create)",description:"Open, create, rename, or manage saved Chrome-style tab groups",keywords:"bookmark tab group open create restore",section:"navigation",bind:"mod+shift+b",run:()=>{const n=i.stores.bookmarks.value.groups;Ye("bookmarks",n.length===0?Q():void 0)}})),i.add(ee.TitlebarItem,()=>({id:"explorer",icon:"layout-left",label:i.stores.explorer.value.open?"Hide explorer":"Explorer",title:"Toggle left session explorer pane (Ctrl+Shift+E)",pressed:i.stores.explorer.value.open,run:wt})),i.add(ee.TitlebarItem,()=>({id:"search",icon:"magnifying-glass",label:Re().size>0?`All sessions (${Re().size} tabs)`:"All sessions",title:"Search all past sessions, prompts & bookmarked tab groups (Ctrl+Shift+K)",run:()=>Ye(Re().size>0?"openTabs":"sessions")}))}});e.delegateEvents(["contextmenu","click","keydown","mousedown"]);exports.default=Po;
