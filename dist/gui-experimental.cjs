"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),N=require("effect"),Ne=require("electron"),o=require("solid-js"),oe=require("@opencode/plugin/gui"),Cs=require("@opencode/plugin/rpc"),wt=Cs.Rpc.define({id:"opencode-san.session-search",methods:{search:{input:{type:"object",properties:{query:{type:"string"},directory:{type:"string"},includeArchived:{type:"boolean"},includeEphemeral:{type:"boolean"},onlySessionIds:{type:"array",items:{type:"string"}},excludeSessionIds:{type:"array",items:{type:"string"}},limit:{type:"integer"},offset:{type:"integer"}},required:["query"],additionalProperties:!1},output:{type:"object",properties:{total:{type:"integer"},indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},items:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},title:{type:"string"},directory:{type:"string"},timeCreated:{type:"integer"},timeUpdated:{type:"integer"},archived:{type:"boolean"},outcome:{type:"string"},lastModel:{type:"string"},matchSource:{type:"string"},snippet:{type:"string"},promptCount:{type:"integer"}},required:["sessionId","title","directory","timeCreated","timeUpdated","archived","outcome","lastModel","matchSource","snippet","promptCount"],additionalProperties:!1}}},required:["total","indexedSessions","indexedPrompts","items"],additionalProperties:!1}},prompts:{input:{type:"object",properties:{sessionId:{type:"string"}},required:["sessionId"],additionalProperties:!1},output:{type:"object",properties:{sessionId:{type:"string"},prompts:{type:"array",items:{type:"object",properties:{messageId:{type:"string"},timeCreated:{type:"integer"},text:{type:"string"}},required:["messageId","timeCreated","text"],additionalProperties:!1}}},required:["sessionId","prompts"],additionalProperties:!1}},refresh:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},syncedMs:{type:"integer"}},required:["indexedSessions","indexedPrompts","syncedMs"],additionalProperties:!1}},findUnfinished:{input:{type:"object",properties:{excludeSessionIds:{type:"array",items:{type:"string"}},directory:{type:"string"},includeArchived:{type:"boolean"},limit:{type:"integer"}},additionalProperties:!1},output:{type:"object",properties:{scanned:{type:"integer"},model:{type:"string"},matches:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},reason:{type:"string"}},required:["sessionId","reason"],additionalProperties:!1}}},required:["scanned","model","matches"],additionalProperties:!1}}},events:{}});var Ss=e.template("<div class=oss-ctx-sep>"),$s=e.template("<div class=oss-ctx-label>Add to tab group"),_s=e.template("<button type=button class=oss-ctx-item><span>Open "),Is=e.template("<button type=button class=oss-ctx-item><span>Close <!> open tab(s)"),Ds=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label> <!> selected</div><button type=button class=oss-ctx-item><span>Bookmark to new tab group…</span></button><div class=oss-ctx-sep></div><button type=button class=oss-ctx-item><span>"),zs=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px;overflow:hidden><span class=oss-dot></span><span style=overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span></span><span style=opacity:0.6;font-size:11px>"),Ms=e.template("<span class=oss-kbd>Alt+1"),Bs=e.template("<span class=oss-kbd>Alt+2"),Ps=e.template("<span class=oss-kbd>Alt+3"),As=e.template("<span class=oss-kbd>Alt+B"),Xn=e.template("<span class=oss-kbd>Alt+U"),Ts=e.template("<span class=oss-kbd>Alt+S"),Ks=e.template("<span class=oss-kbd>Alt+P"),Es=e.template("<span class=oss-kbd>Alt+H"),Ls=e.template("<span class=oss-kbd>Alt+E"),Rs=e.template("<span class=oss-kbd>Ctrl+R"),qs=e.template("<div class=oss-toolbar><div class=oss-search-wrap></div><div class=oss-controls>"),at=e.template("<span class=oss-kbd>Enter"),Vn=e.template("<span class=oss-kbd>Alt+G"),Ns=e.template("<span class=oss-kbd>Alt+M"),Fs=e.template("<span class=oss-kbd>Alt+T"),Jn=e.template("<span class=oss-kbd>Alt+0"),Qn=e.template("<div class=oss-bulk-bar><span><strong></strong> selected"),Zn=e.template("<span class=oss-kbd>Ctrl+A"),Os=e.template("<div class=oss-meta-bar><span></span><div style=display:flex;align-items:center;gap:6px>"),js=e.template("<span class=oss-kbd>Alt+L"),Gs=e.template("<div class=oss-footer-row>"),Us=e.template("<div class=oss-preview-list>"),Ys=e.template("<div class=oss-preview><div style=font-size:12px;font-weight:600>"),Ws=e.template("<div class=oss-body><div class=oss-list tabindex=-1>"),Hs=e.template("<div class=oss-meta-bar><span>Select multiple &amp; <strong>right-click</strong> to bookmark into a group."),es=e.template("<span class=oss-kbd>Alt+C"),ts=e.template("<div class=oss-list tabindex=-1>"),Ct=e.template("<span class=oss-kbd>Esc"),Xs=e.template('<div class=oss-toolbar><div class="oss-search-wrap oss-bookmark-search-wrap"></div><div class=oss-controls>'),Vs=e.template("<div tabindex=-1><div class=oss-nav-tabs><div class=oss-nav-pills>"),Js=e.template("<div class=oss-inline-box><span style=font-size:12px;font-weight:600>Save <!> session(s):</span><div class=oss-inline-input-wrap>"),Qs=e.template("<div class=oss-llm-bar><span>LLM: <strong></strong> unfinished (<!> scanned)"),Zs=e.template("<div class=oss-empty>Failed: "),qt=e.template("<div class=oss-empty>"),eo=e.template("<div class=oss-empty>No sessions matched the current filter."),rn=e.template("<div class=oss-tree-children>"),ns=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label>/</span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),to=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><input type=checkbox class=oss-check><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label></span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),ss=e.template('<span class=oss-active-icon title="Running right now"><span class="oss-dot oss-dot-running">'),no=e.template('<span class=oss-active-icon title="Needs approval or input"><span class="oss-dot oss-dot-attention">'),os=e.template('<span class=oss-active-icon title="Current active tab"><span class="oss-dot oss-dot-open">'),so=e.template('<span class=oss-active-icon title="Open in a tab"><span class="oss-dot oss-dot-open">'),oo=e.template('<span class="oss-badge oss-badge-running">running'),ro=e.template('<span class="oss-badge oss-badge-attention">needs input'),rs=e.template('<span class="oss-badge oss-badge-open">current'),io=e.template('<span class="oss-badge oss-badge-open">open'),is=e.template('<span class="oss-badge oss-badge-model">'),ao=e.template("<span class=oss-badge>archived"),lo=e.template("<span class=oss-badge>failed"),co=e.template("<div class=oss-snippet>"),po=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div><span class=oss-row-date></span></div><div class=oss-row-sub><span class=oss-dir></span><span class=oss-badge>p</span></div></button><div class=oss-row-actions><button type=button><span>"),uo=e.template('<span class="oss-badge oss-badge-llm">LLM: '),mo=e.template("<div class=oss-empty>No user prompts recorded."),fo=e.template("<div class=oss-prompt-card><div class=oss-prompt-time></div><div>"),ho=e.template("<div class=oss-empty>No session tabs currently open."),go=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div></div><div class=oss-row-sub><span class=oss-dir></span></div></button><div class=oss-row-actions><button type=button><span>"),vo=e.template("<span class=oss-kbd>Shift+Enter"),bo=e.template("<span class=oss-kbd>Alt+="),ko=e.template("<span class=oss-kbd>F2"),yo=e.template("<span class=oss-kbd>Del"),xo=e.template("<div class=oss-inline-box><div class=oss-inline-input-wrap>"),wo=e.template('<div class=oss-group-card><div class=oss-group-hdr><div class=oss-group-title-row><button type=button class=oss-group-pill title="Cycle group color"></button><strong style=font-size:13px></strong><span class=oss-badge></span></div><div style=display:flex;gap:4px;flex-wrap:wrap></div></div><div class=oss-group-items>'),Co=e.template("<div class=oss-group-item><button type=button class=oss-group-item-btn><span style=font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span><span class=oss-dir style=font-size:10.5px;opacity:0.65>"),So=e.template("<div class=oss-root tabindex=-1><div class=oss-toolbar><div class=oss-search-wrap></div><span style=font-size:12px;opacity:0.7> / <!> prompts</span></div><div class=oss-preview-list>"),$o=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><div style=display:flex;gap:6px>"),_o=e.template("<div class=oss-empty>Failed to load prompts: "),Io=e.template("<div class=oss-empty>No matching prompts in this session."),Do=e.template("<div class=oss-prompt-card><div class=oss-prompt-time style=display:flex;justify-content:space-between;align-items:center><span>#<!> · </span></div><div>"),zo=e.template("<span class=oss-kbd>Alt+I"),Mo=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><span style=font-size:12px;opacity:0.68>↑/↓ navigate · ←/→ expand/collapse · Space check · Enter open · Ctrl+F find · Esc clear</span><div style=display:flex;gap:8px>"),Bo=e.template('<aside class=oss-explorer-aside><div class=oss-explorer-inner><div class=oss-explorer-hdr><span class=oss-explorer-title><span>Session Explorer</span></span><div style=display:flex;align-items:center;gap:2px></div></div></div><div class=oss-explorer-resizer title="Drag to resize">'),Po=e.template('<button type=button class=oss-explorer-rail title="Expand left Session Explorer (Ctrl+Shift+E)">');const Ao=`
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
`,Fe=[{id:"blue",label:"Steel",hex:"#3b82f6"},{id:"green",label:"Sage",hex:"#22c55e"},{id:"orange",label:"Copper",hex:"#f97316"},{id:"purple",label:"Iris",hex:"#8b5cf6"},{id:"pink",label:"Rose",hex:"#ec4899"},{id:"amber",label:"Amber",hex:"#eab308"}];function an(r){var M;return((M=Fe.find(X=>X.id===r))==null?void 0:M.hex)??Fe[0].hex}function To(r){const M=Fe.findIndex(X=>X.id===r);return Fe[(M+1)%Fe.length].id}const Ko=N.Schema.Struct({server:N.Schema.String,id:N.Schema.String}),Eo=N.Schema.Struct({server:N.Schema.String,id:N.Schema.String,title:N.Schema.String,directory:N.Schema.String}),Lo=N.Schema.Struct({id:N.Schema.String,name:N.Schema.String,color:N.Schema.String,updatedAt:N.Schema.Number,sessions:N.Schema.Array(Eo)}),Ro=oe.Plugin.define({stores:{sessionTabs:oe.Store.global(N.Schema.Struct({open:N.Schema.Array(Ko),activeId:N.Schema.String}),{open:[],activeId:""}),bookmarks:oe.Store.global(N.Schema.Struct({groups:N.Schema.Array(Lo)}),{groups:[]}),doneSessions:oe.Store.global(N.Schema.Struct({ids:N.Schema.Array(N.Schema.String)}),{ids:[]}),explorer:oe.Store.global(N.Schema.Struct({open:N.Schema.Boolean,width:N.Schema.Number}),{open:!0,width:360})}});function as(r){return String(r).padStart(2,"0")}function qo(r){const M=new Map;for(const Y of r){const F=new Date(Y.timeUpdated||Y.timeCreated),te=String(F.getFullYear()),j=te.slice(-2),G=as(F.getMonth()+1),De=as(F.getDate()),le=j,Ce=`${j}/${G}`,Oe=`${j}/${G}/${De}`;let ne=M.get(le);ne||(ne={yy:j,fullYear:te,months:new Map,count:0},M.set(le,ne)),ne.count++;let Se=ne.months.get(Ce);if(!Se){const Te=F.toLocaleDateString(void 0,{month:"short"});Se={mm:G,monthName:Te,days:new Map,count:0},ne.months.set(Ce,Se)}Se.count++;let Ae=Se.days.get(Oe);if(!Ae){const Te=F.toLocaleDateString(void 0,{weekday:"short"});Ae={dd:De,weekday:Te,items:[]},Se.days.set(Oe,Ae)}Ae.items.push(Y)}const X=[];for(const[Y,F]of M){const te=[];for(const[j,G]of F.months){const De=[];for(const[le,Ce]of G.days)De.push({key:le,dd:Ce.dd,weekday:Ce.weekday,items:Ce.items});te.push({key:j,mm:G.mm,monthName:G.monthName,days:De,count:G.count})}X.push({key:Y,yy:F.yy,fullYear:F.fullYear,months:te,count:F.count})}return X}function Nt(r){if(!r)return"";const M=new Date(r),X=new Date;return M.getFullYear()===X.getFullYear()&&M.getMonth()===X.getMonth()&&M.getDate()===X.getDate()?M.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):M.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function Ft(r){return r.replace(/^\/home\/[^/]+/,"~")}function ls(r){if(!r)return"";const M=r.indexOf("/");return M>=0?r.slice(M+1):r}function No(r,M,X){const Y=M.trim().toLowerCase().split(/\s+/).filter(Boolean);if(Y.length===0)return!0;const F=X?`${r.name} ${r.sessions.map(te=>te.title).join(" ")}`.toLowerCase():r.name.toLowerCase();return Y.every(te=>F.includes(te))}const Fo=oe.Plugin.define({...Ro,setup(r){r.add(oe.Style,Ao);const M=()=>r.servers.list().find(n=>{var s;return(s=r.servers.get(n))==null?void 0:s.builtin})??"sidecar",X=o.createMemo(()=>new Set(r.stores.doneSessions.value.ids)),Y=n=>X().has(n),F=(n,s)=>{n.length!==0&&r.stores.doneSessions.update(d=>{const g=new Set(d.ids);for(const f of n)s?g.add(f):g.delete(f);d.ids=[...g]})};let te=!1,j="";o.createEffect(()=>{if(!r.layout.ready()||!r.stores.sessionTabs.ready()||r.servers.list().length===0)return;const s=r.tabs.list();if(!te){te=!0;const b=r.stores.sessionTabs.value;if(b.open.length>0){const $=new Set(s.map(I=>{var R;return(R=I.session)==null?void 0:R.id}).filter(I=>!!I)),w=M();for(const I of b.open){if($.has(I.id))continue;const R=r.servers.get(I.server)?I.server:w;r.tabs.open({server:R,id:I.id},{focus:b.activeId===I.id})}return}}const d=[];let g="";for(const b of s)b.session&&(d.push({server:b.session.server.id,id:b.session.id}),b.active&&(g=b.session.id));const f=JSON.stringify({open:d,activeId:g});f!==j&&(j=f,r.stores.sessionTabs.set({open:d,activeId:g}))});const G=(n,s=!1)=>{if(n.length===0)return;const d=M();if(s){const g=new Set(n.map(f=>f.id));for(const f of r.tabs.list())f.session&&!g.has(f.session.id)&&r.tabs.close(f.key)}n.forEach((g,f)=>{const b=g.server&&r.servers.get(g.server)?g.server:d;r.tabs.open({server:b,id:g.id},{focus:f===n.length-1})})},De=o.createMemo(()=>{const n=new Set;for(const s of r.tabs.list())s.session&&n.add(s.session.id);return n}),le=n=>{const s=De();let d=0;for(const g of n)s.has(g.id)&&d++;return d},Ce=n=>{const s=new Set(n.sessions.map(g=>g.id));let d=0;for(const g of r.tabs.list())g.session&&s.has(g.session.id)&&(r.tabs.close(g.key),d++);r.toast.show({variant:d>0?"success":"default",title:d>0?`Closed ${d} tab(s) from "${n.name}"`:`No open tabs in "${n.name}"`})},Oe=n=>{var g,f,b,$,w;if(!n.session)return;const s=((g=r.servers.get(n.session.server.id))==null?void 0:g.data)??((f=r.servers.get(M()))==null?void 0:f.data),d=s==null?void 0:s.session.get(n.session.id);return{server:n.session.server.id,id:n.session.id,title:((b=d==null?void 0:d.title)==null?void 0:b.trim())||n.session.id,directory:(($=n.session.location)==null?void 0:$.directory)||((w=d==null?void 0:d.location)==null?void 0:w.directory)||""}},ne=()=>{const n=[],s=new Set;for(const d of r.tabs.list()){const g=Oe(d);!g||s.has(g.id)||(s.add(g.id),n.push(g))}return n},Se=n=>{if(n.length===0)return"Tab group";const s=new Set(n.map(d=>d.directory).filter(Boolean));if(s.size===1){const g=[...s][0].split("/").filter(Boolean).pop();if(g)return g}return n[0].title.slice(0,40)||"Tab group"},Ae=(n,s)=>{const d=n.trim();if(!d||s.length===0)return!1;const g=Fe[r.stores.bookmarks.value.groups.length%Fe.length].id,f={id:`grp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:d,color:g,updatedAt:Date.now(),sessions:s.map(b=>({...b}))};return r.stores.bookmarks.update(b=>{b.groups.unshift(f)}),r.toast.show({variant:"success",title:`Saved tab group "${f.name}"`,description:`${s.length} session${s.length===1?"":"s"}`}),!0},Te=(n,s)=>{if(s.length===0)return;let d="",g=0;r.stores.bookmarks.update(f=>{const b=f.groups.find(w=>w.id===n);if(!b)return;d=b.name;const $=new Set(b.sessions.map(w=>w.id));for(const w of s)$.has(w.id)||(b.sessions.push({...w}),$.add(w.id),g++);b.updatedAt=Date.now()}),d&&r.toast.show({variant:"success",title:`Updated "${d}"`,description:g>0?`Added ${g} session(s)`:"All selected sessions were already in this group"})},[lt,Ot]=o.createSignal(null),ze=()=>Ot(null);let je,Ge,ct;const ln=n=>{const s=r.stores.bookmarks.value.groups,d=n.sessions.length,g=n.sessions.every($=>Y($.id)),f=Math.min(n.x,Math.max(8,window.innerWidth-270)),b=Math.min(n.y,Math.max(8,window.innerHeight-320));return(()=>{var $=Ds(),w=$.firstChild,I=w.firstChild,R=I.nextSibling;R.nextSibling;var C=w.nextSibling;C.firstChild;var se=C.nextSibling,Q=se.nextSibling,We=Q.firstChild;return $.$$contextmenu=A=>A.preventDefault(),e.setStyleProperty($,"left",`${f}px`),e.setStyleProperty($,"top",`${b}px`),e.insert(w,d,I),e.insert(w,d===1?"session":"sessions",R),C.$$click=()=>{const A=n.sessions,U=n.onDone;ze(),n.source==="dialog"&&r.dialogs.active()&&Ge?Ge(A,U):(n.source==="pane"||r.stores.explorer.value.open)&&ct?ct(A,U):(Ye("bookmarks",A),U==null||U())},e.insert(C,e.createComponent(r.ui.Icon,{name:"plus",size:"small"}),null),e.insert($,e.createComponent(o.Show,{get when(){return s.length>0},get children(){return[Ss(),$s(),e.createComponent(o.For,{each:s,children:A=>(()=>{var U=zs(),W=U.firstChild,xe=W.firstChild,we=xe.nextSibling,$e=W.nextSibling;return U.$$click=()=>{var ce;Te(A.id,n.sessions),(ce=n.onDone)==null||ce.call(n),ze()},e.insert(we,()=>A.name),e.insert($e,()=>A.sessions.length),e.effect(ce=>e.setStyleProperty(xe,"background",an(A.color))),U})()})]}}),se),e.insert($,e.createComponent(o.Show,{get when(){return n.showOpenAction},get children(){var A=_s(),U=A.firstChild;return U.firstChild,A.$$click=()=>{var W;G(n.sessions,!1),(W=n.onDone)==null||W.call(n),ze()},e.insert(U,d>1?`${d} sessions`:"session",null),A}}),Q),e.insert($,e.createComponent(o.Show,{get when(){return e.memo(()=>!!(n.showCloseTabsAction&&n.tabKeys))()&&n.tabKeys.length>0},get children(){var A=Is(),U=A.firstChild,W=U.firstChild,xe=W.nextSibling;return xe.nextSibling,A.$$click=()=>{var we;for(const $e of n.tabKeys??[])r.tabs.close($e);(we=n.onDone)==null||we.call(n),ze()},e.insert(U,()=>n.tabKeys.length,xe),A}}),Q),Q.$$click=()=>{F(n.sessions.map(A=>A.id),!g),ze()},e.insert(We,g?"Mark as To be continued":"Mark as Done"),$})()},[Ke,Ue]=o.createSignal(new Set);let dt;o.createEffect(()=>{const n=Ke();document.querySelectorAll("[data-titlebar-tab-slot][data-tab-key]").forEach(d=>{const g=d.dataset.tabKey;g&&n.has(g)?d.setAttribute("data-oss-tab-selected","true"):d.removeAttribute("data-oss-tab-selected")})});const cn=n=>{var d;const s=n.target;lt()&&!((d=s==null?void 0:s.closest)!=null&&d.call(s,".oss-ctx-menu"))&&ze()},dn=n=>{var f,b,$;if(n.button!==0)return;const s=n.target,d=(f=s==null?void 0:s.closest)==null?void 0:f.call(s,"[data-titlebar-tab-slot][data-tab-key]");if(!d){Ke().size>0&&!((b=s==null?void 0:s.closest)!=null&&b.call(s,".oss-ctx-menu"))&&Ue(new Set);return}const g=d.dataset.tabKey;if(g)if(n.ctrlKey||n.metaKey)n.preventDefault(),n.stopPropagation(),Ue(w=>{const I=new Set(w);return I.has(g)?I.delete(g):I.add(g),I}),dt=g;else if(n.shiftKey){n.preventDefault(),n.stopPropagation();const w=r.tabs.list().map(se=>se.key),I=dt??(($=r.tabs.list().find(se=>se.active))==null?void 0:$.key)??g,R=w.indexOf(I),C=w.indexOf(g);if(R!==-1&&C!==-1){const[se,Q]=R<=C?[R,C]:[C,R];Ue(new Set(w.slice(se,Q+1)))}else Ue(new Set([g]));dt=g}else Ke().size>0&&Ue(new Set),dt=g},pn=n=>{var R;const s=n.target,d=(R=s==null?void 0:s.closest)==null?void 0:R.call(s,"[data-titlebar-tab-slot][data-tab-key]");if(!d)return;const g=d.dataset.tabKey;if(!g)return;const f=Ke(),b=f.size>0&&f.has(g)?[...f]:n.ctrlKey||n.metaKey||n.shiftKey?[g]:[];if(b.length===0)return;const $=new Map(r.tabs.list().map(C=>[C.key,C])),w=[],I=[];for(const C of b){const se=$.get(C),Q=se?Oe(se):void 0;Q&&(w.push(Q),I.push(C))}w.length!==0&&(n.preventDefault(),n.stopPropagation(),Ot({x:n.clientX,y:n.clientY,source:"tabbar",sessions:w,tabKeys:I,showCloseTabsAction:!0,onDone:()=>Ue(new Set)}))},un=n=>{n.key==="Escape"&&lt()&&ze()};document.addEventListener("pointerdown",cn,!0),document.addEventListener("click",dn,!0),document.addEventListener("contextmenu",pn,!0),document.addEventListener("keydown",un,!0),o.onCleanup(()=>{document.removeEventListener("pointerdown",cn,!0),document.removeEventListener("click",dn,!0),document.removeEventListener("contextmenu",pn,!0),document.removeEventListener("keydown",un,!0)});function mn(n){var Tn,Kn;const s=r.ui,d=n.variant==="dialog",g=()=>{var t;return(t=r.sessions.current())==null?void 0:t.directory},[f,b]=o.createSignal(n.initialView??"sessions"),[$,w]=o.createSignal(""),[I,R]=o.createSignal(""),[C,se]=o.createSignal(!1),[Q,We]=o.createSignal(!1),[A,U]=o.createSignal(!1),[W,xe]=o.createSignal("tbc"),[we,$e]=o.createSignal(500),[ce,He]=o.createSignal(null),[de,pt]=o.createSignal(!0),[$t,T]=o.createSignal(!1),[re,_e]=o.createSignal(!1),[ie,Me]=o.createSignal(null),[_t,Ee]=o.createSignal(null),[ve,pe]=o.createSignal(void 0),[me,ue]=o.createSignal(void 0),[Xe,Ve]=o.createSignal(void 0),[B,q]=o.createSignal(new Set),[Gt,bn]=o.createSignal(void 0),[Ut,kn]=o.createSignal(!1),[ds,yn]=o.createSignal(!1),[xn,Yt]=o.createSignal([]),[ps,Je]=o.createSignal({}),[Wt,wn]=o.createSignal("auto"),[Cn,ut]=o.createSignal(n.initialBookmarkDraft&&n.initialBookmarkDraft.length>0?{sessions:n.initialBookmarkDraft}:null),[Ht,Sn]=o.createSignal(n.initialBookmarkDraft&&n.initialBookmarkDraft.length>0?Se(n.initialBookmarkDraft):""),[$n,Qe]=o.createSignal(null),[Xt,Vt]=o.createSignal("");let fe,D,mt,Le=null,It=0,Dt=0;const us=()=>{queueMicrotask(()=>{const t=mt==null?void 0:mt.querySelector("input");t==null||t.focus({preventScroll:!0}),t==null||t.select()})},Ze=(t,i)=>{if(t.length===0){r.toast.show({variant:"default",title:"No sessions selected to bookmark"});return}Sn(Se(t)),ut({sessions:t,onSaved:i}),us()};(Tn=n.registerInlineTrigger)==null||Tn.call(n,Ze),o.onCleanup(()=>{d&&Ge===Ze?Ge=void 0:!d&&ct===Ze&&(ct=void 0)});const ms=o.createMemo(()=>{var l;const t=r.servers.get(M()),i=t==null?void 0:t.data,h=new Set,v=new Set;if(i){for(const p of i.session.active())h.add(i.session.root(p));for(const p of i.session.permission.sessions())v.add(i.session.root(p));for(const p of i.session.form.sessions())v.add(i.session.root(p))}const a=new Set;let m;for(const p of r.tabs.list()){const S=(l=p.session)==null?void 0:l.id;if(!S)continue;const k=i?i.session.root(S):S;a.add(k),p.active&&(m=k)}return{runningRoots:h,attentionRoots:v,openTabs:a,focusedSessionId:m}}),_n=t=>{const i=ms();return i.attentionRoots.has(t)?"attention":i.runningRoots.has(t)?"running":i.focusedSessionId===t?"focused":i.openTabs.has(t)?"open":"idle"},Be=o.createMemo(()=>{var t;return((t=ce())==null?void 0:t.items)??[]}),zt=o.createMemo(()=>qo(Be())),Mt=o.createMemo(()=>r.stores.bookmarks.value.groups),Bt=o.createMemo(()=>Mt().filter(t=>No(t,I(),C()))),et=()=>{const t=Bt(),i=Xe();return(i?t.find(h=>h.id===i):void 0)??t[0]},Z=o.createMemo(()=>{var v;const t=M(),i=(v=r.servers.get(t))==null?void 0:v.data,h=[];for(const a of r.tabs.list()){const m=Oe(a);if(!m)continue;const l=i==null?void 0:i.session.get(m.id),p=l==null?void 0:l.model,S=p?`${p.providerID}/${p.id}`:"";h.push({tabKey:a.key,session:m,active:a.active,lastModel:S})}return h}),fs=o.createMemo(()=>{const t=new Set,i=zt();if(i.length===0)return t;const h=i[0];if(t.add(h.key),h.months.length>0){const v=h.months[0];t.add(v.key);for(const a of v.days.slice(0,2))t.add(a.key)}return t}),he=t=>{const i=ps()[t];if(i!==void 0)return i;if($().trim().length>0||ie()!==null)return!0;const h=Wt();return h==="expanded"?!0:h==="collapsed"?!1:fs().has(t)},Pt=t=>{const i=!he(t);Je(h=>({...h,[t]:i}))},Re=o.createMemo(()=>{const t=[];for(const i of zt())if(he(i.key)){for(const h of i.months)if(he(h.key))for(const v of h.days)he(v.key)&&t.push(...v.items)}return t}),tt=o.createMemo(()=>{const t=ve(),i=Re();return(t?i.find(h=>h.sessionId===t):void 0)??i[0]??Be()[0]}),Jt=o.createMemo(()=>{const t=B(),i=M();return f()==="openTabs"?Z().filter(h=>t.has(h.session.id)).map(h=>h.session):Be().filter(h=>t.has(h.sessionId)).map(h=>({server:i,id:h.sessionId,title:h.title,directory:h.directory}))}),nt=(t,i=!1)=>{const h=f()==="openTabs"?Z().map(a=>a.session.id):Re().map(a=>a.sessionId),v=Gt();if(i&&v&&v!==t){const a=h.indexOf(v),m=h.indexOf(t);if(a!==-1&&m!==-1){const[l,p]=a<=m?[a,m]:[m,a];q(S=>{const k=new Set(S);for(const P of h.slice(l,p+1))k.add(P);return k}),bn(t);return}}q(a=>{const m=new Set(a);return m.has(t)?m.delete(t):m.add(t),m}),bn(t)},ft=t=>{t.length!==0&&q(i=>{const h=new Set(i);if(t.every(a=>h.has(a)))for(const a of t)h.delete(a);else for(const a of t)h.add(a);return h})},In=async(t,i,h,v,a,m,l)=>{var S;const p=++It;pt(!0),Ee(null);try{const k=g(),P=m?[...m.reasons.keys()]:v==="done"?a:void 0,E=!m&&v==="tbc"?a:void 0,u=await r.client.rpc(wt).search({query:t,directory:i&&k?k:void 0,includeArchived:h,onlySessionIds:P,excludeSessionIds:E,limit:l,offset:0});if(p!==It)return;He(u),(!ve()||!u.items.some(c=>c.sessionId===ve()))&&pe((S=u.items[0])==null?void 0:S.sessionId)}catch(k){if(p!==It)return;Ee(k instanceof Error?k.message:String(k))}finally{p===It&&pt(!1)}};let Qt;o.createEffect(()=>{const t=$(),i=Q(),h=A(),v=W(),a=r.stores.doneSessions.value.ids,m=ie(),l=we();r.tabs.list().length,clearTimeout(Qt),Qt=setTimeout(()=>{In(t,i,h,v,a,m,l)},t?110:0)}),o.onCleanup(()=>clearTimeout(Qt)),o.createEffect(()=>{const t=Ut(),i=tt();if(!t||!i||f()!=="sessions"){Yt([]);return}const h=++Dt;yn(!0),r.client.rpc(wt).prompts({sessionId:i.sessionId}).then(v=>{if(h!==Dt)return;Yt(v.prompts)}).catch(()=>{h===Dt&&Yt([])}).finally(()=>{h===Dt&&yn(!1)})});const Zt=t=>{var h;const i=t??tt();i&&(G([{id:i.sessionId}]),(h=n.onRequestClose)==null||h.call(n))},en=()=>{var i;const t=Jt();t.length!==0&&(G(t),d||q(new Set),(i=n.onRequestClose)==null||i.call(n))},tn=()=>{const t=Jt();t.length!==0&&Ze(t,()=>q(new Set))},Dn=async()=>{T(!0);try{await r.client.rpc(wt).refresh({}),await In($(),Q(),A(),W(),r.stores.doneSessions.value.ids,ie(),we())}finally{T(!1)}},zn=async()=>{_e(!0),Ee(null);try{const t=g(),i=await r.client.rpc(wt).findUnfinished({excludeSessionIds:r.stores.doneSessions.value.ids,directory:Q()&&t?t:void 0,includeArchived:A(),limit:120}),h=new Map;for(const v of i.matches)h.set(v.sessionId,v.reason);Me({scanned:i.scanned,model:i.model,reasons:h}),b("sessions")}catch(t){Ee(t instanceof Error?t.message:String(t))}finally{_e(!1)}},Mn=(t,i,h)=>{t.preventDefault(),t.stopPropagation();const v=B();let a,m;v.size>0&&v.has(i.id)?(a=Jt(),f()==="openTabs"&&(m=Z().filter(l=>v.has(l.session.id)).map(l=>l.tabKey))):(a=[i],h&&(m=[h])),Ot({x:t.clientX,y:t.clientY,source:d?"dialog":"pane",sessions:a,tabKeys:m,showOpenAction:f()==="sessions",showCloseTabsAction:f()==="openTabs",onDone:()=>q(new Set)})},Bn=o.createMemo(()=>{const t=[];for(const i of zt()){const h=`node:${i.key}`,v=i.months.flatMap(m=>m.days.flatMap(l=>l.items.map(p=>p.sessionId))),a=i.months[0]?`node:${i.months[0].key}`:void 0;if(t.push({navId:h,kind:"node",nodeKey:i.key,parentNavId:void 0,firstChildNavId:a,sessionIds:v}),!!he(i.key))for(const m of i.months){const l=`node:${m.key}`,p=m.days.flatMap(k=>k.items.map(P=>P.sessionId)),S=m.days[0]?`node:${m.days[0].key}`:void 0;if(t.push({navId:l,kind:"node",nodeKey:m.key,parentNavId:h,firstChildNavId:S,sessionIds:p}),!!he(m.key))for(const k of m.days){const P=`node:${k.key}`,E=k.items.map(c=>c.sessionId),u=k.items[0]?`ses:${k.items[0].sessionId}`:void 0;if(t.push({navId:P,kind:"node",nodeKey:k.key,parentNavId:l,firstChildNavId:u,sessionIds:E}),!!he(k.key))for(const c of k.items)t.push({navId:`ses:${c.sessionId}`,kind:"session",sessionId:c.sessionId,parentNavId:P,sessionIds:[c.sessionId]})}}}return t}),At=o.createMemo(()=>new Map(Bn().map(t=>[t.navId,t]))),Tt=o.createMemo(()=>f()==="sessions"?Bn().map(t=>t.navId):f()==="openTabs"?Z().map(t=>`ses:${t.session.id}`):f()==="bookmarks"?Bt().map(t=>`grp:${t.id}`):[]),qe=t=>{var i;ue(t),t.startsWith("ses:")?pe(t.slice(4)):t.startsWith("grp:")&&Ve(t.slice(4)),(i=D==null?void 0:D.querySelector(`[data-nav-id="${t}"]`))==null||i.scrollIntoView({block:"nearest"})},st=()=>{const t=me(),i=Tt();if(t&&i.includes(t))return t;if(f()==="bookmarks"){const v=Xe();return v&&i.includes(`grp:${v}`)?`grp:${v}`:void 0}const h=ve();return h&&i.includes(`ses:${h}`)?`ses:${h}`:void 0},hs=t=>{if(!D)return;const i=D.getBoundingClientRect(),v=Array.from(D.querySelectorAll("[data-nav-id]")).filter(p=>{const S=p.getBoundingClientRect();return S.bottom>i.top+6&&S.top<i.bottom-6});if(v.length===0)return;const a=v.filter(p=>{const S=p.getBoundingClientRect();return S.top>=i.top-2&&S.bottom<=i.bottom+2}),m=a.length>0?a:v,l=t==="first"?m[0]:m[m.length-1];return(l==null?void 0:l.getAttribute("data-nav-id"))??void 0},Pn=t=>{if(!t||!D)return!1;const i=D.querySelector(`[data-nav-id="${t}"]`);if(!i)return!1;const h=D.getBoundingClientRect(),v=i.getBoundingClientRect();return v.bottom>h.top+4&&v.top<h.bottom-4},An=t=>{const i=Tt();if(i.length===0)return;const h=document.activeElement;h&&(h.tagName==="INPUT"||h.tagName==="TEXTAREA")&&(D==null||D.focus({preventScroll:!0}));const v=st(),a=t>0&&Le==="down"||t>0&&!Pn(v)?"first":t<0&&Le==="up"||t<0&&!Pn(v)?"last":null;if(Le=null,a){const p=hs(a);if(p){qe(p);return}}const m=v?i.indexOf(v):-1,l=m===-1?t>0?0:i.length-1:(m+t+i.length)%i.length;qe(i[l])},nn=t=>{var m,l,p,S,k,P,E;const i=t.target,h=(i==null?void 0:i.tagName)==="INPUT"&&i.type!=="checkbox"&&i.type!=="button",v=(i==null?void 0:i.tagName)==="TEXTAREA",a=h||v;if(t.key==="Escape"){if(lt()){t.preventDefault(),t.stopPropagation(),ze();return}if(Cn()){t.preventDefault(),t.stopPropagation(),ut(null);return}if($n()){t.preventDefault(),t.stopPropagation(),Qe(null);return}if(f()==="bookmarks"&&I().trim().length>0){t.preventDefault(),t.stopPropagation(),R("");return}if($().trim().length>0){t.preventDefault(),t.stopPropagation(),w("");return}return}if(!((m=i==null?void 0:i.closest)!=null&&m.call(i,".oss-inline-box"))){if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="f"){t.preventDefault(),t.stopPropagation();const u=fe==null?void 0:fe.querySelector(".oss-search-wrap input");u==null||u.focus(),u==null||u.select();return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="r"){t.preventDefault(),t.stopPropagation(),Dn();return}if(t.altKey&&!t.ctrlKey&&!t.metaKey){const u=t.key.toLowerCase();if(u==="1"){t.preventDefault(),t.stopPropagation(),q(new Set),b("sessions");return}if(u==="2"){t.preventDefault(),t.stopPropagation(),q(new Set),b("openTabs");return}if(u==="3"){t.preventDefault(),t.stopPropagation(),q(new Set),b("bookmarks");return}if(u==="w"){t.preventDefault(),t.stopPropagation(),q(new Set),b(c=>c==="sessions"?"openTabs":c==="openTabs"?"bookmarks":"sessions");return}if(u==="b"){t.preventDefault(),t.stopPropagation(),Ze(ne());return}if(u==="u"){t.preventDefault(),t.stopPropagation(),ie()?Me(null):zn();return}if(u==="l"&&f()==="sessions"){(((l=ce())==null?void 0:l.total)??0)>Be().length&&(t.preventDefault(),t.stopPropagation(),$e(c=>c+500));return}if(u==="s"){t.preventDefault(),t.stopPropagation(),xe(c=>c==="tbc"?"all":c==="all"?"done":"tbc");return}if(u==="p"&&g()){t.preventDefault(),t.stopPropagation(),We(c=>!c);return}if(u==="h"){t.preventDefault(),t.stopPropagation(),U(c=>!c);return}if(u==="e"){t.preventDefault(),t.stopPropagation(),Je({}),wn(c=>c==="expanded"?"collapsed":"expanded");return}if(u==="i"&&f()==="sessions"){if(t.preventDefault(),t.stopPropagation(),d)kn(c=>!c);else{const c=tt();c&&fn({id:c.sessionId,title:c.title,directory:c.directory})}return}if(u==="g"&&B().size>0){t.preventDefault(),t.stopPropagation(),tn();return}if(u==="m"&&B().size>0){t.preventDefault(),t.stopPropagation(),F([...B()],!0),q(new Set);return}if(u==="t"&&B().size>0){t.preventDefault(),t.stopPropagation(),F([...B()],!1),q(new Set);return}if(u==="c"){if(f()==="bookmarks"){const c=et();c&&(t.preventDefault(),t.stopPropagation(),Ce(c));return}if(f()==="openTabs"&&B().size>0){t.preventDefault(),t.stopPropagation();const c=B();for(const O of Z())c.has(O.session.id)&&r.tabs.close(O.tabKey);q(new Set);return}}if((u==="="||u==="+")&&f()==="bookmarks"){const c=et();c&&(t.preventDefault(),t.stopPropagation(),Te(c.id,ne()));return}if(u==="0"&&B().size>0){t.preventDefault(),t.stopPropagation(),q(new Set);return}}if(t.key==="F2"&&f()==="bookmarks"){const u=et();u&&(t.preventDefault(),t.stopPropagation(),Qe(u.id),Vt(u.name));return}if(t.key==="Delete"&&!a&&f()==="bookmarks"){const u=et();u&&(t.preventDefault(),t.stopPropagation(),r.stores.bookmarks.update(c=>{c.groups=c.groups.filter(O=>O.id!==u.id)}));return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="a"&&!a){const u=f()==="sessions"?Re().map(c=>c.sessionId):f()==="openTabs"?Z().map(c=>c.session.id):[];u.length>0&&(t.preventDefault(),t.stopPropagation(),ft(u));return}if(t.key==="ArrowLeft"&&!a&&f()==="sessions"){const u=st(),c=u?At().get(u):void 0;if(!c)return;t.preventDefault(),t.stopPropagation(),c.kind==="node"&&c.nodeKey&&he(c.nodeKey)?Je(O=>({...O,[c.nodeKey]:!1})):c.parentNavId&&qe(c.parentNavId);return}if(t.key==="ArrowRight"&&!a&&f()==="sessions"){const u=st(),c=u?At().get(u):void 0;if(!c)return;t.preventDefault(),t.stopPropagation(),c.kind==="node"&&c.nodeKey&&(he(c.nodeKey)?c.firstChildNavId&&qe(c.firstChildNavId):Je(O=>({...O,[c.nodeKey]:!0})));return}if(t.key==="PageDown"){if(D){t.preventDefault(),t.stopPropagation();const u=Math.max(100,D.clientHeight-40);D.scrollTop=Math.min(D.scrollHeight-D.clientHeight,D.scrollTop+u),Le="down";const c=document.activeElement;c&&(c.tagName==="INPUT"||c.tagName==="TEXTAREA")&&D.focus({preventScroll:!0})}return}if(t.key==="PageUp"){if(D){t.preventDefault(),t.stopPropagation();const u=Math.max(100,D.clientHeight-40);D.scrollTop=Math.max(0,D.scrollTop-u),Le="up";const c=document.activeElement;c&&(c.tagName==="INPUT"||c.tagName==="TEXTAREA")&&D.focus({preventScroll:!0})}return}if(t.key==="ArrowDown"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="n"){t.preventDefault(),t.stopPropagation(),An(1);return}if(t.key==="ArrowUp"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="p"){t.preventDefault(),t.stopPropagation(),An(-1);return}if(t.key==="Home"&&!a){const u=Tt();u.length>0&&(t.preventDefault(),t.stopPropagation(),Le=null,qe(u[0]));return}if(t.key==="End"&&!a){const u=Tt();u.length>0&&(t.preventDefault(),t.stopPropagation(),Le=null,qe(u[u.length-1]));return}if(t.code==="Space"&&(!a||t.ctrlKey||t.metaKey)){if(f()==="sessions"){const u=st(),c=u?At().get(u):void 0;if((c==null?void 0:c.kind)==="node"){t.preventDefault(),t.stopPropagation(),ft(c.sessionIds);return}const O=(c==null?void 0:c.sessionId)??ve()??((p=Re()[0])==null?void 0:p.sessionId);O&&(t.preventDefault(),t.stopPropagation(),nt(O,t.shiftKey));return}if(f()==="openTabs"){const u=st(),c=u!=null&&u.startsWith("ses:")?u.slice(4):ve()??((S=Z()[0])==null?void 0:S.session.id);c&&(t.preventDefault(),t.stopPropagation(),nt(c,t.shiftKey))}return}if(t.key==="Enter"&&!t.isComposing){if(t.preventDefault(),t.stopPropagation(),f()==="bookmarks"){const u=et();u&&(G(u.sessions,t.shiftKey),(k=n.onRequestClose)==null||k.call(n));return}if(f()==="sessions"){const u=st(),c=u?At().get(u):void 0;if((c==null?void 0:c.kind)==="node"&&c.nodeKey&&B().size===0){Pt(c.nodeKey);return}}if(B().size>0)en();else if(f()==="openTabs"){const u=ve()??((P=Z()[0])==null?void 0:P.session.id),c=Z().find(O=>O.session.id===u);c&&(r.tabs.focus(c.tabKey),(E=n.onRequestClose)==null||E.call(n))}else Zt()}}};if(d){document.addEventListener("keydown",nn,!0),o.onCleanup(()=>document.removeEventListener("keydown",nn,!0));const t=()=>{if(!fe||!fe.isConnected)return!1;const v=fe.closest("[data-dialog-layer]");if(!v)return!1;const a=document.querySelectorAll("[data-dialog-layer]");return a.length>0&&a[a.length-1]===v},i=v=>{if(!t())return;const a=fe==null?void 0:fe.closest('[data-slot="dialog-content"]');if(!a)return;const m=v.target;m instanceof Node&&(a.contains(m)||m instanceof Element&&m.closest(".oss-ctx-menu"))||(v.stopImmediatePropagation(),queueMicrotask(()=>{if(!t())return;const l=(D&&D.isConnected?D:fe)??a.querySelector("input, button");l==null||l.focus({preventScroll:!0})}))},h=v=>{t()&&(v.preventDefault(),v.stopImmediatePropagation())};document.addEventListener("focusin",i,!0),document.addEventListener("interactOutside.focusOutside",h,!0),o.onCleanup(()=>{document.removeEventListener("focusin",i,!0),document.removeEventListener("interactOutside.focusOutside",h,!0)})}return(Kn=n.renderFooterActions)==null||Kn.call(n,{viewMode:f,checkedCount:()=>B().size,selectedItem:tt,showPrompts:Ut,togglePrompts:()=>kn(t=>!t),openSelected:()=>Zt(),openChecked:en}),(()=>{var t=Vs(),i=t.firstChild,h=i.firstChild;e.addEventListener(t,"keydown",d?void 0:nn,!0);var v=fe;return typeof v=="function"?e.use(v,t):fe=t,e.className(t,d?"oss-root":"oss-pane-root"),e.insert(h,e.createComponent(s.Button,{size:"small",get variant(){return f()==="sessions"?"contrast":"ghost"},icon:"calendar",onClick:()=>{q(new Set),b("sessions")},get children(){return[d?"Sessions (YY/MM/DD)":"Sessions",Ms()]}}),null),e.insert(h,e.createComponent(s.Button,{size:"small",get variant(){return f()==="openTabs"?"contrast":"ghost"},icon:"sessions-stack",onClick:()=>{q(new Set),b("openTabs")},get children(){return[e.memo(()=>d?`Open tabs (${Z().length})`:`Open (${Z().length})`),Bs()]}}),null),e.insert(h,e.createComponent(s.Button,{size:"small",get variant(){return f()==="bookmarks"?"contrast":"ghost"},icon:"pin",onClick:()=>{q(new Set),b("bookmarks")},get children(){return[e.memo(()=>d?`Bookmarked tab groups (${Mt().length})`:`Groups (${Mt().length})`),Ps()]}}),null),e.insert(i,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"plus",onClick:()=>Ze(ne()),get children(){return[e.memo(()=>d?`Bookmark all open (${ne().length})`:`Bookmark (${ne().length})`),As()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return Cn()},children:a=>(()=>{var m=Js(),l=m.firstChild,p=l.firstChild,S=p.nextSibling;S.nextSibling;var k=l.nextSibling,P=mt;return typeof P=="function"?e.use(P,m):mt=m,e.insert(l,()=>a().sessions.length,S),e.insert(k,e.createComponent(s.TextInput,{label:"Tab group name",placeholder:"Group name (e.g. vedAH-svara)",get value(){return Ht()},onInput:Sn,onSubmit:E=>{var u,c;Ae(E,a().sessions)&&((c=(u=a()).onSaved)==null||c.call(u),ut(null))},autofocus:!0})),e.insert(m,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!Ht().trim()},onClick:()=>{var E,u;Ae(Ht(),a().sessions)&&((u=(E=a()).onSaved)==null||u.call(E),ut(null))},get children(){return["Save",at()]}}),null),e.insert(m,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>ut(null),get children(){return["Cancel",Ct()]}}),null),m})()}),null),e.insert(t,e.createComponent(o.Show,{get when(){return f()==="sessions"},get children(){return[(()=>{var a=qs(),m=a.firstChild,l=m.nextSibling;return e.insert(m,e.createComponent(s.TextInput,{label:"Search sessions and prompts",placeholder:d?"Search titles, prompts, folder, or ses_... ID (Ctrl+F)":"Search titles & prompts… (Ctrl+F)",type:"search",get value(){return $()},onInput:p=>{Je({}),$e(500),w(p)},autofocus:d})),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return ie()?"contrast":"neutral"},icon:"bolt",get busy(){return re()},onClick:()=>void zn(),get children(){return[d?"Find unfinished (LLM)":"Unfinished",Xn()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return W()==="tbc"?"contrast":"neutral"},icon:"checklist",onClick:()=>xe(p=>p==="tbc"?"all":p==="all"?"done":"tbc"),get children(){return[e.memo(()=>e.memo(()=>W()==="tbc")()?"TBC":W()==="done"?"Done":"All"),Ts()]}}),null),e.insert(l,e.createComponent(o.Show,{get when(){return g()},get children(){return e.createComponent(s.Button,{size:"small",get variant(){return Q()?"contrast":"neutral"},icon:"folder",onClick:()=>We(p=>!p),get children(){return[e.memo(()=>Q()?"Folder":"All dirs"),Ks()]}})}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return A()?"contrast":"neutral"},icon:"archive",onClick:()=>U(p=>!p),get children(){return[e.memo(()=>A()?"Arch: on":"Arch: off"),Es()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",variant:"ghost",get icon(){return Wt()==="expanded"?"collapse":"expand"},onClick:()=>{Je({}),wn(p=>p==="expanded"?"collapsed":"expanded")},get children(){return[e.memo(()=>Wt()==="expanded"?"Collapse":"Expand"),Ls()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"refresh",get busy(){return $t()},onClick:()=>void Dn(),get children(){return[d?"Refresh":"",Rs()]}}),null),a})(),e.createComponent(o.Show,{get when(){return ie()},children:a=>(()=>{var m=Qs(),l=m.firstChild,p=l.firstChild,S=p.nextSibling,k=S.nextSibling,P=k.nextSibling;return P.nextSibling,e.insert(S,()=>a().reasons.size),e.insert(l,()=>a().scanned,P),e.insert(m,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Me(null),get children(){return["Clear",Xn()]}}),null),m})()}),e.createComponent(o.Show,{get when(){return B().size>0},get children(){var a=Qn(),m=a.firstChild,l=m.firstChild;return e.insert(l,()=>B().size),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:en,get children(){return["Open ",e.memo(()=>B().size),at()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"pin",onClick:tn,get children(){return["Group",Vn()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"circle-check",onClick:()=>{F([...B()],!0),q(new Set)},get children(){return["Done",Ns()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"clock",onClick:()=>{F([...B()],!1),q(new Set)},get children(){return["TBC",Fs()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>q(new Set),get children(){return["Clear",Jn()]}}),null),a}}),(()=>{var a=Os(),m=a.firstChild,l=m.nextSibling;return e.insert(m,e.createComponent(o.Show,{get when(){return ce()},fallback:"Indexing…",children:p=>d?`Showing ${p().items.length} of ${p().total} matches (${p().indexedSessions} sessions · ${p().indexedPrompts} user prompts · ${X().size} done)`:`${p().items.length}/${p().total} · ${p().indexedPrompts} prompts · ${X().size} done`})),e.insert(l,e.createComponent(o.Show,{get when(){return Re().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>ft(Re().map(p=>p.sessionId)),get children(){return[e.memo(()=>Re().every(p=>B().has(p.sessionId))?"None":"Select all"),Zn()]}})}}),null),e.insert(l,e.createComponent(o.Show,{get when(){return de()},get children(){return e.createComponent(s.Loader,{size:"small"})}}),null),a})(),e.createComponent(o.Show,{get when(){return _t()},children:a=>(()=>{var m=Zs();return m.firstChild,e.insert(m,a,null),m})()}),(()=>{var a=Ws(),m=a.firstChild,l=D;return typeof l=="function"?e.use(l,m):D=m,e.insert(m,e.createComponent(o.Show,{get when(){return!de()||Be().length>0},get fallback(){return(()=>{var p=qt();return e.insert(p,e.createComponent(s.Loader,{size:"normal"})),p})()},get children(){return e.createComponent(o.Show,{get when(){return Be().length>0},get fallback(){return eo()},get children(){return[e.createComponent(o.For,{get each(){return zt()},children:p=>{const S=()=>he(p.key);return(()=>{var k=ns(),P=k.firstChild,E=P.firstChild,u=E.firstChild,c=u.firstChild,O=u.nextSibling,_=O.nextSibling;return E.$$click=()=>{ue(`node:${p.key}`),Pt(p.key)},E.addEventListener("mouseenter",()=>ue(`node:${p.key}`)),e.insert(E,e.createComponent(s.Icon,{get name(){return S()?"chevron-down":"chevron-right"},size:"small"}),u),e.insert(u,()=>p.yy,c),e.insert(O,()=>p.fullYear),e.insert(_,()=>p.count),e.insert(k,e.createComponent(o.Show,{get when(){return S()},get children(){var L=rn();return e.insert(L,e.createComponent(o.For,{get each(){return p.months},children:K=>{const V=()=>he(K.key);return(()=>{var H=ns(),J=H.firstChild,y=J.firstChild,ae=y.firstChild,Kt=ae.firstChild,ht=ae.nextSibling,Et=ht.nextSibling;return y.$$click=()=>{ue(`node:${K.key}`),Pt(K.key)},y.addEventListener("mouseenter",()=>ue(`node:${K.key}`)),e.insert(y,e.createComponent(s.Icon,{get name(){return V()?"chevron-down":"chevron-right"},size:"small"}),ae),e.insert(ae,()=>K.key,Kt),e.insert(ht,()=>K.monthName),e.insert(Et,()=>K.count),e.insert(H,e.createComponent(o.Show,{get when(){return V()},get children(){var be=rn();return e.insert(be,e.createComponent(o.For,{get each(){return K.days},children:ee=>{const gt=()=>he(ee.key),sn=()=>ee.items.map(vt=>vt.sessionId);return(()=>{var vt=to(),gs=vt.firstChild,Lt=gs.firstChild,ot=Lt.nextSibling,on=ot.firstChild,En=on.nextSibling,vs=En.nextSibling;return Lt.addEventListener("change",()=>ft(sn())),ot.$$click=()=>{ue(`node:${ee.key}`),Pt(ee.key)},ot.addEventListener("mouseenter",()=>ue(`node:${ee.key}`)),e.insert(ot,e.createComponent(s.Icon,{get name(){return gt()?"chevron-down":"chevron-right"},size:"small"}),on),e.insert(on,()=>ee.key),e.insert(En,()=>ee.weekday),e.insert(vs,()=>ee.items.length),e.insert(vt,e.createComponent(o.Show,{get when(){return gt()},get children(){var ge=rn();return e.insert(ge,e.createComponent(o.For,{get each(){return ee.items},children:z=>{const ke=()=>_n(z.sessionId),bt=()=>ls(z.lastModel),kt=()=>Y(z.sessionId),bs=()=>{var ye;return(ye=ie())==null?void 0:ye.reasons.get(z.sessionId)},ks=()=>({server:M(),id:z.sessionId,title:z.title,directory:z.directory});return(()=>{var ye=po(),Ln=ye.firstChild,Rn=Ln.firstChild,Rt=Ln.nextSibling,qn=Rt.firstChild,rt=qn.firstChild,yt=rt.firstChild,ys=rt.nextSibling,Ie=qn.nextSibling,Nn=Ie.firstChild,Pe=Nn.nextSibling,xs=Pe.firstChild,ws=Rt.nextSibling,xt=ws.firstChild,Fn=xt.firstChild;return ye.$$contextmenu=x=>Mn(x,ks()),ye.addEventListener("mouseenter",()=>{ue(`ses:${z.sessionId}`),pe(z.sessionId)}),Rn.$$click=x=>{x.stopPropagation(),nt(z.sessionId,x.shiftKey)},Rt.$$click=x=>{if(x.shiftKey||x.ctrlKey||x.metaKey){x.preventDefault(),nt(z.sessionId,x.shiftKey);return}Zt(z)},e.insert(rt,e.createComponent(o.Show,{get when(){return ke()==="running"},get children(){var x=ss();return x.firstChild,e.insert(x,e.createComponent(s.Icon,{name:"bolt",size:"small"}),null),x}}),yt),e.insert(rt,e.createComponent(o.Show,{get when(){return ke()==="attention"},get children(){var x=no();return x.firstChild,e.insert(x,e.createComponent(s.Icon,{name:"circle-exclamation",size:"small"}),null),x}}),yt),e.insert(rt,e.createComponent(o.Show,{get when(){return ke()==="focused"},get children(){var x=os();return x.firstChild,e.insert(x,e.createComponent(s.Icon,{name:"status-active",size:"small"}),null),x}}),yt),e.insert(rt,e.createComponent(o.Show,{get when(){return ke()==="open"},get children(){var x=so();return x.firstChild,e.insert(x,e.createComponent(s.Icon,{name:"eye",size:"small"}),null),x}}),yt),e.insert(yt,()=>z.title),e.insert(ys,()=>Nt(z.timeUpdated)),e.insert(Nn,()=>Ft(z.directory)),e.insert(Ie,e.createComponent(o.Show,{get when(){return ke()==="running"},get children(){return oo()}}),Pe),e.insert(Ie,e.createComponent(o.Show,{get when(){return ke()==="attention"},get children(){return ro()}}),Pe),e.insert(Ie,e.createComponent(o.Show,{get when(){return ke()==="focused"},get children(){return rs()}}),Pe),e.insert(Ie,e.createComponent(o.Show,{get when(){return ke()==="open"},get children(){return io()}}),Pe),e.insert(Ie,e.createComponent(o.Show,{get when(){return bs()},children:x=>(()=>{var it=uo();return it.firstChild,e.insert(it,x,null),it})()}),Pe),e.insert(Ie,e.createComponent(o.Show,{get when(){return bt()},get children(){var x=is();return e.insert(x,bt),e.effect(()=>e.setAttribute(x,"title",z.lastModel)),x}}),Pe),e.insert(Pe,()=>z.promptCount,xs),e.insert(Ie,e.createComponent(o.Show,{get when(){return z.archived},get children(){return ao()}}),null),e.insert(Ie,e.createComponent(o.Show,{get when(){return z.outcome==="failed"},get children(){return lo()}}),null),e.insert(Rt,e.createComponent(o.Show,{get when(){return z.snippet},get children(){var x=co();return e.insert(x,()=>z.snippet),x}}),null),xt.$$click=x=>{x.stopPropagation(),F([z.sessionId],!kt())},e.insert(xt,e.createComponent(s.Icon,{get name(){return kt()?"circle-check":"clock"},size:"small"}),Fn),e.insert(Fn,()=>kt()?"Done":"TBC"),e.effect(x=>{var Wn,Hn;var it=`ses:${z.sessionId}`,On=z.sessionId,jn=me()===`ses:${z.sessionId}`||!((Wn=me())!=null&&Wn.startsWith("node:"))&&((Hn=tt())==null?void 0:Hn.sessionId)===z.sessionId?"true":"false",Gn=B().has(z.sessionId)?"true":"false",Un=`oss-status-btn ${kt()?"oss-status-done":""}`,Yn=kt()?"Marked Done — click to set To be continued":"To be continued — click to mark Done";return it!==x.e&&e.setAttribute(ye,"data-nav-id",x.e=it),On!==x.t&&e.setAttribute(ye,"data-session-id",x.t=On),jn!==x.a&&e.setAttribute(ye,"data-active",x.a=jn),Gn!==x.o&&e.setAttribute(ye,"data-checked",x.o=Gn),Un!==x.i&&e.className(xt,x.i=Un),Yn!==x.n&&e.setAttribute(xt,"title",x.n=Yn),x},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),e.effect(()=>Rn.checked=B().has(z.sessionId)),ye})()}})),ge}}),null),e.effect(ge=>{var z=`Select all ${ee.items.length} sessions on ${ee.key}`,ke=`node:${ee.key}`,bt=me()===`node:${ee.key}`?"true":"false";return z!==ge.e&&e.setAttribute(Lt,"title",ge.e=z),ke!==ge.t&&e.setAttribute(ot,"data-nav-id",ge.t=ke),bt!==ge.a&&e.setAttribute(ot,"data-active",ge.a=bt),ge},{e:void 0,t:void 0,a:void 0}),e.effect(()=>Lt.checked=sn().length>0&&sn().every(ge=>B().has(ge))),vt})()}})),be}}),null),e.effect(be=>{var ee=`node:${K.key}`,gt=me()===`node:${K.key}`?"true":"false";return ee!==be.e&&e.setAttribute(y,"data-nav-id",be.e=ee),gt!==be.t&&e.setAttribute(y,"data-active",be.t=gt),be},{e:void 0,t:void 0}),H})()}})),L}}),null),e.effect(L=>{var K=`node:${p.key}`,V=me()===`node:${p.key}`?"true":"false";return K!==L.e&&e.setAttribute(E,"data-nav-id",L.e=K),V!==L.t&&e.setAttribute(E,"data-active",L.t=V),L},{e:void 0,t:void 0}),k})()}}),e.createComponent(o.Show,{get when(){var p;return(((p=ce())==null?void 0:p.total)??0)>Be().length},get children(){var p=Gs();return e.insert(p,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"arrow-down-to-line",onClick:()=>$e(S=>S+500),get children(){return["Load 500 more (",e.memo(()=>{var S;return(((S=ce())==null?void 0:S.total)??0)-Be().length})," remaining)",js()]}})),p}})]}})}})),e.insert(a,e.createComponent(o.Show,{get when(){return d&&Ut()},get children(){var p=Ys(),S=p.firstChild;return e.insert(S,()=>{var k;return((k=tt())==null?void 0:k.title)??"Prompts"}),e.insert(p,e.createComponent(o.Show,{get when(){return!ds()},get fallback(){return(()=>{var k=qt();return e.insert(k,e.createComponent(s.Loader,{size:"small"})),k})()},get children(){var k=Us();return e.insert(k,e.createComponent(o.Show,{get when(){return xn().length>0},get fallback(){return mo()},get children(){return e.createComponent(o.For,{get each(){return xn()},children:P=>(()=>{var E=fo(),u=E.firstChild,c=u.nextSibling;return e.insert(u,()=>Nt(P.timeCreated)),e.insert(c,()=>P.text),E})()})}})),k}}),null),p}}),null),a})()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return f()==="openTabs"},get children(){return[(()=>{var a=Hs();return a.firstChild,e.insert(a,e.createComponent(o.Show,{get when(){return Z().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>ft(Z().map(m=>m.session.id)),get children(){return[e.memo(()=>Z().every(m=>B().has(m.session.id))?"Unselect all":"Select all"),Zn()]}})}}),null),a})(),e.createComponent(o.Show,{get when(){return B().size>0},get children(){var a=Qn(),m=a.firstChild,l=m.firstChild;return e.insert(l,()=>B().size),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"pin",onClick:tn,get children(){return["Bookmark group…",Vn()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"danger",icon:"close",onClick:()=>{const p=B();for(const S of Z())p.has(S.session.id)&&r.tabs.close(S.tabKey);q(new Set)},get children(){return["Close tabs",es()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close-small",onClick:()=>q(new Set),get children(){return["Clear",Jn()]}}),null),a}}),(()=>{var a=ts(),m=D;return typeof m=="function"?e.use(m,a):D=a,e.insert(a,e.createComponent(o.Show,{get when(){return Z().length>0},get fallback(){return ho()},get children(){return e.createComponent(o.For,{get each(){return Z()},children:l=>{const p=()=>_n(l.session.id),S=()=>Y(l.session.id);return(()=>{var k=go(),P=k.firstChild,E=P.firstChild,u=P.nextSibling,c=u.firstChild,O=c.firstChild,_=O.firstChild,L=c.nextSibling,K=L.firstChild,V=u.nextSibling,H=V.firstChild,J=H.firstChild;return k.$$contextmenu=y=>Mn(y,l.session,l.tabKey),k.addEventListener("mouseenter",()=>{ue(`ses:${l.session.id}`),pe(l.session.id)}),E.$$click=y=>{y.stopPropagation(),nt(l.session.id,y.shiftKey)},u.$$click=y=>{var ae;if(y.shiftKey||y.ctrlKey||y.metaKey){y.preventDefault(),nt(l.session.id,y.shiftKey);return}r.tabs.focus(l.tabKey),(ae=n.onRequestClose)==null||ae.call(n)},e.insert(O,e.createComponent(o.Show,{get when(){return p()==="running"},get children(){var y=ss();return y.firstChild,e.insert(y,e.createComponent(s.Icon,{name:"bolt",size:"small"}),null),y}}),_),e.insert(O,e.createComponent(o.Show,{get when(){return l.active},get children(){var y=os();return y.firstChild,e.insert(y,e.createComponent(s.Icon,{name:"status-active",size:"small"}),null),y}}),_),e.insert(_,()=>l.session.title),e.insert(K,()=>Ft(l.session.directory)),e.insert(L,e.createComponent(o.Show,{get when(){return l.active},get children(){return rs()}}),null),e.insert(L,e.createComponent(o.Show,{get when(){return l.lastModel},get children(){var y=is();return e.insert(y,()=>ls(l.lastModel)),e.effect(()=>e.setAttribute(y,"title",l.lastModel)),y}}),null),H.$$click=y=>{y.stopPropagation(),F([l.session.id],!S())},e.insert(H,e.createComponent(s.Icon,{get name(){return S()?"circle-check":"clock"},size:"small"}),J),e.insert(J,()=>S()?"Done":"TBC"),e.effect(y=>{var ae=`ses:${l.session.id}`,Kt=l.session.id,ht=ve()===l.session.id?"true":"false",Et=B().has(l.session.id)?"true":"false",be=`oss-status-btn ${S()?"oss-status-done":""}`;return ae!==y.e&&e.setAttribute(k,"data-nav-id",y.e=ae),Kt!==y.t&&e.setAttribute(k,"data-session-id",y.t=Kt),ht!==y.a&&e.setAttribute(k,"data-active",y.a=ht),Et!==y.o&&e.setAttribute(k,"data-checked",y.o=Et),be!==y.i&&e.className(H,y.i=be),y},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),e.effect(()=>E.checked=B().has(l.session.id)),k})()}})}})),a})()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return f()==="bookmarks"},get children(){return[(()=>{var a=Xs(),m=a.firstChild,l=m.nextSibling;return e.insert(m,e.createComponent(s.TextInput,{label:"Filter bookmarked tab groups",placeholder:d?"Filter bookmarks by words in title… (Ctrl+F)":"Filter bookmarks by title…",type:"search",get value(){return I()},onInput:R,get autofocus(){return d&&f()==="bookmarks"}})),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return C()?"contrast":"neutral"},icon:"magnifying-glass",onClick:()=>se(p=>!p),get children(){return C()?"Title + sessions":"Title only"}}),null),e.insert(l,e.createComponent(o.Show,{get when(){return I().trim().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>R(""),get children(){return["Clear",Ct()]}})}}),null),a})(),(()=>{var a=ts(),m=D;return typeof m=="function"?e.use(m,a):D=a,e.insert(a,e.createComponent(o.Show,{get when(){return Bt().length>0},get fallback(){return(()=>{var l=qt();return e.insert(l,(()=>{var p=e.memo(()=>Mt().length===0);return()=>p()?'No bookmarked tab groups yet. Click "Bookmark" above, or select rows and right-click.':`No bookmarked tab groups match "${I().trim()}".`})()),l})()},get children(){return e.createComponent(o.For,{get each(){return Bt()},children:l=>(()=>{var p=wo(),S=p.firstChild,k=S.firstChild,P=k.firstChild,E=P.nextSibling,u=E.nextSibling,c=k.nextSibling,O=S.nextSibling;return p.addEventListener("mouseenter",()=>{ue(`grp:${l.id}`),Ve(l.id)}),P.$$click=()=>{r.stores.bookmarks.update(_=>{const L=_.groups.find(K=>K.id===l.id);L&&(L.color=To(L.color))})},e.insert(E,()=>l.name),e.insert(u,()=>l.sessions.length),e.insert(c,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:()=>{var _;G(l.sessions,!1),(_=n.onRequestClose)==null||_.call(n)},get children(){return["Open",at()]}}),null),e.insert(c,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"repeat",onClick:()=>{var _;G(l.sessions,!0),(_=n.onRequestClose)==null||_.call(n)},get children(){return["Replace",vo()]}}),null),e.insert(c,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"close",get disabled(){return le(l.sessions)===0},onClick:()=>Ce(l),get children(){return["Close (",e.memo(()=>le(l.sessions)),")",es()]}}),null),e.insert(c,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"plus",onClick:()=>Te(l.id,ne()),get children(){return["Add open",bo()]}}),null),e.insert(c,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"pencil-line",onClick:()=>{Qe(l.id),Vt(l.name)},get children(){return["Rename",ko()]}}),null),e.insert(c,e.createComponent(s.Button,{size:"small",variant:"danger",icon:"trash",onClick:()=>{r.stores.bookmarks.update(_=>{_.groups=_.groups.filter(L=>L.id!==l.id)})},get children(){return["Delete",yo()]}}),null),e.insert(p,e.createComponent(o.Show,{get when(){return $n()===l.id},get children(){var _=xo(),L=_.firstChild;return e.insert(L,e.createComponent(s.TextInput,{label:"New group name",get value(){return Xt()},onInput:Vt,onSubmit:K=>{const V=K.trim();V&&(r.stores.bookmarks.update(H=>{const J=H.groups.find(y=>y.id===l.id);J&&(J.name=V,J.updatedAt=Date.now())}),Qe(null))},autofocus:!0})),e.insert(_,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!Xt().trim()},onClick:()=>{const K=Xt().trim();K&&(r.stores.bookmarks.update(V=>{const H=V.groups.find(J=>J.id===l.id);H&&(H.name=K,H.updatedAt=Date.now())}),Qe(null))},get children(){return["Save",at()]}}),null),e.insert(_,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Qe(null),get children(){return["Cancel",Ct()]}}),null),_}}),O),e.insert(O,e.createComponent(o.For,{get each(){return l.sessions},children:_=>(()=>{var L=Co(),K=L.firstChild,V=K.firstChild,H=V.nextSibling;return K.$$click=()=>{var J;G([_],!1),(J=n.onRequestClose)==null||J.call(n)},e.insert(V,()=>_.title),e.insert(H,()=>Ft(_.directory)),e.insert(L,e.createComponent(s.IconButton,{icon:"close-small",label:"Remove from group",size:"small",variant:"ghost",onClick:()=>{r.stores.bookmarks.update(J=>{const y=J.groups.find(ae=>ae.id===l.id);y&&(y.sessions=y.sessions.filter(ae=>ae.id!==_.id),y.updatedAt=Date.now())})}}),null),L})()})),e.effect(_=>{var y;var L=`grp:${l.id}`,K=l.id,V=((y=et())==null?void 0:y.id)===l.id?"true":"false",H=an(l.color),J=an(l.color);return L!==_.e&&e.setAttribute(p,"data-nav-id",_.e=L),K!==_.t&&e.setAttribute(p,"data-group-id",_.t=K),V!==_.a&&e.setAttribute(p,"data-active",_.a=V),H!==_.o&&e.setStyleProperty(P,"background",_.o=H),J!==_.i&&e.setStyleProperty(O,"border-left-color",_.i=J),_},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),p})()})}})),a})()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return d?lt():null},keyed:!0,children:a=>ln(a)}),null),t})()}const fn=n=>{var I,R,C;const s=r.sessions.current(),d=(n==null?void 0:n.id)??(s==null?void 0:s.id);if(!d){r.toast.show({variant:"default",title:"No active session to inspect"});return}const g=(I=r.servers.get(M()))==null?void 0:I.data,f=g==null?void 0:g.session.get(d),b=(n==null?void 0:n.title)??((R=f==null?void 0:f.title)==null?void 0:R.trim())??d,$=(n==null?void 0:n.directory)??(s==null?void 0:s.directory)??((C=f==null?void 0:f.location)==null?void 0:C.directory)??"",w=r.ui;r.dialogs.open(se=>{const[Q,We]=o.createSignal(!0),[A,U]=o.createSignal(null),[W,xe]=o.createSignal([]),[we,$e]=o.createSignal("");r.client.rpc(wt).prompts({sessionId:d}).then(T=>{xe(T.prompts)}).catch(T=>{U(T instanceof Error?T.message:String(T))}).finally(()=>We(!1));const ce=o.createMemo(()=>{const T=we().trim().toLowerCase(),re=W();return T?re.filter(_e=>_e.text.toLowerCase().includes(T)):re}),He=()=>Y(d);let de;const pt=T=>{if(!de||!de.isConnected)return;const re=de.closest('[data-slot="dialog-content"]');!re||!(T.target instanceof Node)||re.contains(T.target)||(T.stopImmediatePropagation(),queueMicrotask(()=>de==null?void 0:de.focus({preventScroll:!0})))},$t=T=>{!de||!de.isConnected||(T.preventDefault(),T.stopImmediatePropagation())};return document.addEventListener("focusin",pt,!0),document.addEventListener("interactOutside.focusOutside",$t,!0),o.onCleanup(()=>{document.removeEventListener("focusin",pt,!0),document.removeEventListener("interactOutside.focusOutside",$t,!0)}),e.createComponent(w.Dialog,{title:`Prompts: ${b}`,get description(){return $?`${Ft($)} · ${d}`:d},size:"large",get footer(){return(()=>{var T=$o(),re=T.firstChild;return e.insert(re,e.createComponent(w.Button,{size:"small",get variant(){return He()?"contrast":"neutral"},get icon(){return He()?"circle-check":"clock"},onClick:()=>F([d],!He()),get children(){return He()?"Marked Done":"To be continued"}}),null),e.insert(re,e.createComponent(w.Button,{size:"small",variant:"ghost",icon:"copy",get disabled(){return W().length===0},onClick:()=>{const _e=W().map((ie,Me)=>`[#${Me+1} ${Nt(ie.timeCreated)}]
${ie.text}`).join(`

---

`);r.system.copy(_e),r.toast.show({variant:"success",title:"Copied all prompts"})},get children(){return["Copy all (",e.memo(()=>W().length),")"]}}),null),e.insert(T,e.createComponent(w.Button,{variant:"neutral",icon:"close",get onClick(){return se.close},get children(){return["Close",Ct()]}}),null),T})()},get children(){var T=So(),re=T.firstChild,_e=re.firstChild,ie=_e.nextSibling,Me=ie.firstChild,_t=Me.nextSibling;_t.nextSibling;var Ee=re.nextSibling,ve=de;return typeof ve=="function"?e.use(ve,T):de=T,e.insert(_e,e.createComponent(w.TextInput,{label:"Filter prompts",placeholder:"Filter user prompts in this session…",type:"search",get value(){return we()},onInput:$e,autofocus:!0})),e.insert(ie,()=>ce().length,Me),e.insert(ie,()=>W().length,_t),e.insert(T,e.createComponent(o.Show,{get when(){return A()},children:pe=>(()=>{var me=_o();return me.firstChild,e.insert(me,pe,null),me})()}),Ee),e.insert(Ee,e.createComponent(o.Show,{get when(){return!Q()},get fallback(){return(()=>{var pe=qt();return e.insert(pe,e.createComponent(w.Loader,{size:"normal"})),pe})()},get children(){return e.createComponent(o.Show,{get when(){return ce().length>0},get fallback(){return Io()},get children(){return e.createComponent(o.For,{get each(){return ce()},children:(pe,me)=>(()=>{var ue=Do(),Xe=ue.firstChild,Ve=Xe.firstChild,B=Ve.firstChild,q=B.nextSibling;q.nextSibling;var Gt=Xe.nextSibling;return e.insert(Ve,()=>me()+1,q),e.insert(Ve,()=>Nt(pe.timeCreated),null),e.insert(Xe,e.createComponent(w.IconButton,{icon:"copy",label:"Copy prompt",size:"small",variant:"ghost",onClick:()=>{r.system.copy(pe.text),r.toast.show({variant:"success",title:"Copied prompt"})}}),null),e.insert(Gt,()=>pe.text),ue})()})}})}})),T}})})},Ye=(n="sessions",s)=>{je&&(je.close(),je=void 0);const d=r.ui,g=r.dialogs.open(f=>{const[b,$]=o.createSignal(null);return o.onCleanup(()=>{je===g&&(je=void 0),Ge=void 0}),e.createComponent(d.Dialog,{title:"All sessions, prompts & tab groups",description:"Browse YY/MM/DD history, mark Done/TBC, find unfinished sessions with an LLM, or right-click multi-selected tabs to bookmark into Chrome-style groups.",size:"x-large",get footer(){return(()=>{var w=Mo(),I=w.firstChild,R=I.nextSibling;return e.insert(R,e.createComponent(o.Show,{get when(){var C;return((C=b())==null?void 0:C.viewMode())==="sessions"},get children(){return e.createComponent(d.Button,{variant:"ghost",icon:"comment",onClick:()=>{var C;return(C=b())==null?void 0:C.togglePrompts()},get children(){return[e.memo(()=>{var C;return(C=b())!=null&&C.showPrompts()?"Hide prompts":"Inspect prompts"}),zo()]}})}}),null),e.insert(R,e.createComponent(d.Button,{variant:"neutral",icon:"close",get onClick(){return f.close},get children(){return["Close",Ct()]}}),null),e.insert(R,e.createComponent(o.Show,{get when(){var C;return(((C=b())==null?void 0:C.checkedCount())??0)>0},get fallback(){return e.createComponent(o.Show,{get when(){var C;return((C=b())==null?void 0:C.viewMode())==="sessions"},get children(){return e.createComponent(d.Button,{variant:"contrast",icon:"arrow-up-right",get disabled(){var C;return!((C=b())!=null&&C.selectedItem())},onClick:()=>{var C;return(C=b())==null?void 0:C.openSelected()},get children(){return["Open session",at()]}})}})},get children(){return e.createComponent(d.Button,{variant:"contrast",icon:"arrow-up-right",onClick:()=>{var C;return(C=b())==null?void 0:C.openChecked()},get children(){return["Open ",e.memo(()=>{var C;return(C=b())==null?void 0:C.checkedCount()})," selected",at()]}})}}),null),w})()},get children(){return e.createComponent(mn,{variant:"dialog",initialView:n,initialBookmarkDraft:s,get onRequestClose(){return f.close},registerInlineTrigger:w=>{Ge=w},renderFooterActions:w=>$(()=>w)})}})});je=g},[jt,hn]=o.createSignal(null),gn=()=>{var d;const n=document.querySelectorAll("main");for(const g of n){const f=g.parentElement;if(f&&f.classList.contains("flex-row")){f!==jt()&&hn(f);return}}const s=(d=n[0])==null?void 0:d.parentElement;s&&s!==jt()&&hn(s)},vn=new MutationObserver(()=>gn());vn.observe(document.body,{childList:!0,subtree:!0}),gn(),o.onCleanup(()=>vn.disconnect());const cs=n=>{n.preventDefault();const s=n.clientX,d=r.stores.explorer.value.width,g=b=>{const $=Math.min(640,Math.max(260,d+(b.clientX-s)));r.stores.explorer.update(w=>{w.width=$})},f=()=>{window.removeEventListener("mousemove",g,!0),window.removeEventListener("mouseup",f,!0)};window.addEventListener("mousemove",g,!0),window.addEventListener("mouseup",f,!0)},St=()=>{r.stores.explorer.update(n=>{n.open=!n.open})};r.add(oe.Slot,{at:"window.bottom",render:()=>[e.createComponent(o.Show,{get when(){return e.memo(()=>!r.dialogs.active())()?lt():null},keyed:!0,children:n=>ln(n)}),e.createComponent(o.Show,{get when(){return jt()},keyed:!0,children:n=>e.createComponent(e.Portal,{mount:n,ref:s=>{s.className="oss-portal-left"},get children(){return e.createComponent(o.Show,{get when(){return r.stores.explorer.value.open},get fallback(){return(()=>{var s=Po();return s.$$click=St,e.insert(s,e.createComponent(r.ui.Icon,{name:"chevron-double-right",size:"small"})),s})()},get children(){var s=Bo(),d=s.firstChild,g=d.firstChild,f=g.firstChild,b=f.firstChild,$=f.nextSibling,w=d.nextSibling;return e.insert(f,e.createComponent(r.ui.Icon,{name:"calendar",size:"small"}),b),e.insert($,e.createComponent(r.ui.IconButton,{icon:"outline-expand",label:"Open full dialog (Ctrl+Shift+K)",size:"small",variant:"ghost",onClick:()=>Ye("sessions")}),null),e.insert($,e.createComponent(r.ui.IconButton,{icon:"chevron-left",label:"Collapse explorer (Ctrl+Shift+E)",size:"small",variant:"ghost",onClick:St}),null),e.insert(d,e.createComponent(mn,{variant:"pane",registerInlineTrigger:I=>{ct=I}}),null),w.$$mousedown=cs,e.effect(I=>e.setStyleProperty(s,"width",`${Math.min(640,Math.max(260,r.stores.explorer.value.width))}px`)),s}})}})})]}),r.add(oe.Command,()=>({id:"inspect-current-session",title:"Inspect prompts of current session",description:"View and search all user prompts sent in the active session",keywords:"prompts inspect current session history",section:"session",bind:"alt+i",editable:!0,enabled:!!r.sessions.current(),run:()=>fn()})),r.add(oe.Command,()=>({id:"toggle-explorer",title:"Toggle left session explorer",description:"Show or collapse the persistent left YY/MM/DD session explorer pane",keywords:"sidebar explorer left pane tree sessions",section:"navigation",bind:"mod+shift+e",featured:!0,run:St})),r.add(oe.Command,()=>({id:"search",title:"Search all sessions & prompts",description:"Full-text search across all past sessions, user prompts, and bookmarked tab groups",keywords:"history past sessions prompts search fts unfinished",section:"navigation",bind:"mod+shift+k",slash:{name:"history"},featured:!0,run:()=>Ye("sessions")})),r.add(oe.Command,()=>({id:"bookmark-open-tabs",title:"Bookmark open sessions as tab group",description:"Save all currently open session tabs into a named Chrome-style tab group",keywords:"bookmark tab group save open sessions",section:"navigation",run:()=>Ye("bookmarks",ne())})),r.add(oe.Command,()=>({id:"open-bookmark-group",title:"Bookmarked tab groups (open or create)",description:"Open, create, rename, or manage saved Chrome-style tab groups",keywords:"bookmark tab group open create restore",section:"navigation",bind:"mod+shift+b",run:()=>{const n=r.stores.bookmarks.value.groups;Ye("bookmarks",n.length===0?ne():void 0)}})),r.add(oe.TitlebarItem,()=>({id:"explorer",icon:"layout-left",label:r.stores.explorer.value.open?"Hide explorer":"Explorer",title:"Toggle left session explorer pane (Ctrl+Shift+E)",pressed:r.stores.explorer.value.open,run:St})),r.add(oe.TitlebarItem,()=>({id:"search",icon:"magnifying-glass",label:Ke().size>0?`All sessions (${Ke().size} tabs)`:"All sessions",title:"Search all past sessions, prompts & bookmarked tab groups (Ctrl+Shift+K)",run:()=>Ye(Ke().size>0?"openTabs":"sessions")}))},main(r){if(process.platform==="darwin")return;const M=Ne.Menu.getApplicationMenu(),X=Ne.Menu.buildFromTemplate([{label:"View",submenu:[{role:"reload",accelerator:"Ctrl+R"},{role:"toggleDevTools",accelerator:"Ctrl+Shift+I"},{role:"togglefullscreen",accelerator:"F11"}]}]);Ne.Menu.setApplicationMenu(X);const Y=new Map,F=j=>{if(j.isDestroyed()||Y.has(j))return;j.setMenuBarVisibility(!1);const G=(De,le)=>{le.control&&!le.meta&&!le.alt&&!le.shift&&le.key.toLowerCase()==="w"&&j.webContents.setIgnoreMenuShortcuts(!0)};j.webContents.on("before-input-event",G),Y.set(j,()=>{j.isDestroyed()||j.webContents.off("before-input-event",G)})};for(const j of Ne.BrowserWindow.getAllWindows())F(j);const te=(j,G)=>F(G);Ne.app.on("browser-window-created",te),r.log.write("info","opencode-san main: disabled Electron default Ctrl+W window-close accelerator"),r.onCleanup(()=>{Ne.app.off("browser-window-created",te);for(const j of Y.values())j();Y.clear(),Ne.Menu.setApplicationMenu(M)})}});e.delegateEvents(["contextmenu","click","keydown","mousedown"]);exports.default=Fo;
