"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),F=require("effect"),Ne=require("electron"),o=require("solid-js"),re=require("@opencode/plugin/gui"),Cs=require("@opencode/plugin/rpc"),wt=Cs.Rpc.define({id:"opencode-san.session-search",methods:{search:{input:{type:"object",properties:{query:{type:"string"},directory:{type:"string"},includeArchived:{type:"boolean"},includeEphemeral:{type:"boolean"},onlySessionIds:{type:"array",items:{type:"string"}},excludeSessionIds:{type:"array",items:{type:"string"}},limit:{type:"integer"},offset:{type:"integer"}},required:["query"],additionalProperties:!1},output:{type:"object",properties:{total:{type:"integer"},indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},items:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},title:{type:"string"},directory:{type:"string"},timeCreated:{type:"integer"},timeUpdated:{type:"integer"},archived:{type:"boolean"},outcome:{type:"string"},lastModel:{type:"string"},matchSource:{type:"string"},snippet:{type:"string"},promptCount:{type:"integer"}},required:["sessionId","title","directory","timeCreated","timeUpdated","archived","outcome","lastModel","matchSource","snippet","promptCount"],additionalProperties:!1}}},required:["total","indexedSessions","indexedPrompts","items"],additionalProperties:!1}},prompts:{input:{type:"object",properties:{sessionId:{type:"string"}},required:["sessionId"],additionalProperties:!1},output:{type:"object",properties:{sessionId:{type:"string"},prompts:{type:"array",items:{type:"object",properties:{messageId:{type:"string"},timeCreated:{type:"integer"},text:{type:"string"}},required:["messageId","timeCreated","text"],additionalProperties:!1}}},required:["sessionId","prompts"],additionalProperties:!1}},refresh:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},syncedMs:{type:"integer"}},required:["indexedSessions","indexedPrompts","syncedMs"],additionalProperties:!1}},findUnfinished:{input:{type:"object",properties:{excludeSessionIds:{type:"array",items:{type:"string"}},directory:{type:"string"},includeArchived:{type:"boolean"},limit:{type:"integer"}},additionalProperties:!1},output:{type:"object",properties:{scanned:{type:"integer"},model:{type:"string"},matches:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},reason:{type:"string"}},required:["sessionId","reason"],additionalProperties:!1}}},required:["scanned","model","matches"],additionalProperties:!1}}},events:{}});var Ss=e.template("<div class=oss-ctx-sep>"),$s=e.template("<div class=oss-ctx-label>Add to tab group"),_s=e.template("<button type=button class=oss-ctx-item><span>Open "),Is=e.template("<button type=button class=oss-ctx-item><span>Close <!> open tab(s)"),Ds=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label> <!> selected</div><button type=button class=oss-ctx-item><span>Bookmark to new tab group…</span></button><div class=oss-ctx-sep></div><button type=button class=oss-ctx-item><span>"),zs=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px;overflow:hidden><span class=oss-dot></span><span style=overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span></span><span style=opacity:0.6;font-size:11px>"),Ms=e.template("<span class=oss-kbd>Alt+1"),Ps=e.template("<span class=oss-kbd>Alt+2"),Bs=e.template("<span class=oss-kbd>Alt+3"),As=e.template("<span class=oss-kbd>Alt+B"),Xn=e.template("<span class=oss-kbd>Alt+U"),Ts=e.template("<span class=oss-kbd>Alt+S"),Ks=e.template("<span class=oss-kbd>Alt+P"),Es=e.template("<span class=oss-kbd>Alt+H"),Ls=e.template("<span class=oss-kbd>Alt+E"),Rs=e.template("<span class=oss-kbd>Ctrl+R"),qs=e.template("<div class=oss-toolbar><div class=oss-search-wrap></div><div class=oss-controls>"),at=e.template("<span class=oss-kbd>Enter"),Vn=e.template("<span class=oss-kbd>Alt+G"),Ns=e.template("<span class=oss-kbd>Alt+M"),Fs=e.template("<span class=oss-kbd>Alt+T"),Jn=e.template("<span class=oss-kbd>Alt+0"),Qn=e.template("<div class=oss-bulk-bar><span><strong></strong> selected"),Zn=e.template("<span class=oss-kbd>Ctrl+A"),Os=e.template("<div class=oss-meta-bar><span></span><div style=display:flex;align-items:center;gap:6px>"),js=e.template("<span class=oss-kbd>Alt+L"),Gs=e.template("<div class=oss-footer-row>"),Us=e.template("<div class=oss-preview-list>"),Ys=e.template("<div class=oss-preview><div style=font-size:12px;font-weight:600>"),Ws=e.template("<div class=oss-body><div class=oss-list tabindex=-1>"),Hs=e.template("<div class=oss-meta-bar><span>Select multiple &amp; <strong>right-click</strong> to bookmark into a group."),es=e.template("<span class=oss-kbd>Alt+C"),ts=e.template("<div class=oss-list tabindex=-1>"),Ct=e.template("<span class=oss-kbd>Esc"),Xs=e.template('<div class=oss-toolbar><div class="oss-search-wrap oss-bookmark-search-wrap"></div><div class=oss-controls>'),Vs=e.template("<div tabindex=-1><div class=oss-nav-tabs><div class=oss-nav-pills>"),Js=e.template("<div class=oss-inline-box><span style=font-size:12px;font-weight:600>Save <!> session(s):</span><div class=oss-inline-input-wrap>"),Qs=e.template("<div class=oss-llm-bar><span>LLM: <strong></strong> unfinished (<!> scanned)"),Zs=e.template("<div class=oss-empty>Failed: "),qt=e.template("<div class=oss-empty>"),eo=e.template("<div class=oss-empty>No sessions matched the current filter."),rn=e.template("<div class=oss-tree-children>"),ns=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label>/</span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),to=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><input type=checkbox class=oss-check><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label></span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),ss=e.template('<span class=oss-active-icon title="Running right now"><span class="oss-dot oss-dot-running">'),no=e.template('<span class=oss-active-icon title="Needs approval or input"><span class="oss-dot oss-dot-attention">'),os=e.template('<span class=oss-active-icon title="Current active tab"><span class="oss-dot oss-dot-open">'),so=e.template('<span class=oss-active-icon title="Open in a tab"><span class="oss-dot oss-dot-open">'),oo=e.template('<span class="oss-badge oss-badge-running">running'),ro=e.template('<span class="oss-badge oss-badge-attention">needs input'),rs=e.template('<span class="oss-badge oss-badge-open">current'),io=e.template('<span class="oss-badge oss-badge-open">open'),is=e.template('<span class="oss-badge oss-badge-model">'),ao=e.template("<span class=oss-badge>archived"),lo=e.template("<span class=oss-badge>failed"),co=e.template("<div class=oss-snippet>"),po=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div><span class=oss-row-date></span></div><div class=oss-row-sub><span class=oss-dir></span><span class=oss-badge>p</span></div></button><div class=oss-row-actions><button type=button><span>"),uo=e.template('<span class="oss-badge oss-badge-llm">LLM: '),mo=e.template("<div class=oss-empty>No user prompts recorded."),fo=e.template("<div class=oss-prompt-card><div class=oss-prompt-time></div><div>"),go=e.template("<div class=oss-empty>No session tabs currently open."),ho=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div></div><div class=oss-row-sub><span class=oss-dir></span></div></button><div class=oss-row-actions><button type=button><span>"),vo=e.template("<span class=oss-kbd>Shift+Enter"),bo=e.template("<span class=oss-kbd>Alt+="),ko=e.template("<span class=oss-kbd>F2"),yo=e.template("<span class=oss-kbd>Del"),xo=e.template("<div class=oss-inline-box><div class=oss-inline-input-wrap>"),wo=e.template('<div class=oss-group-card><div class=oss-group-hdr><div class=oss-group-title-row><button type=button class=oss-group-pill title="Cycle group color"></button><strong style=font-size:13px></strong><span class=oss-badge></span></div><div style=display:flex;gap:4px;flex-wrap:wrap></div></div><div class=oss-group-items>'),Co=e.template("<div class=oss-group-item><button type=button class=oss-group-item-btn><span style=font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span><span class=oss-dir style=font-size:10.5px;opacity:0.65>"),So=e.template("<div class=oss-root tabindex=-1><div class=oss-toolbar><div class=oss-search-wrap></div><span style=font-size:12px;opacity:0.7> / <!> prompts</span></div><div class=oss-preview-list>"),$o=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><div style=display:flex;gap:6px>"),_o=e.template("<div class=oss-empty>Failed to load prompts: "),Io=e.template("<div class=oss-empty>No matching prompts in this session."),Do=e.template("<div class=oss-prompt-card><div class=oss-prompt-time style=display:flex;justify-content:space-between;align-items:center><span>#<!> · </span></div><div>"),zo=e.template("<span class=oss-kbd>Alt+I"),Mo=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><span style=font-size:12px;opacity:0.68>↑/↓ navigate · Ctrl+Tab tabs · Space check · Enter open · Ctrl+F find · Esc clear</span><div style=display:flex;gap:8px>"),Po=e.template('<aside class=oss-explorer-aside><div class=oss-explorer-inner><div class=oss-explorer-hdr><span class=oss-explorer-title><span>Session Explorer</span></span><div style=display:flex;align-items:center;gap:2px></div></div></div><div class=oss-explorer-resizer title="Drag to resize">'),Bo=e.template('<button type=button class=oss-explorer-rail title="Expand left Session Explorer (Ctrl+Shift+E)">');const Ao=`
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
`,Fe=[{id:"blue",label:"Steel",hex:"#3b82f6"},{id:"green",label:"Sage",hex:"#22c55e"},{id:"orange",label:"Copper",hex:"#f97316"},{id:"purple",label:"Iris",hex:"#8b5cf6"},{id:"pink",label:"Rose",hex:"#ec4899"},{id:"amber",label:"Amber",hex:"#eab308"}];function an(r){var M;return((M=Fe.find(X=>X.id===r))==null?void 0:M.hex)??Fe[0].hex}function To(r){const M=Fe.findIndex(X=>X.id===r);return Fe[(M+1)%Fe.length].id}const Ko=F.Schema.Struct({server:F.Schema.String,id:F.Schema.String}),Eo=F.Schema.Struct({server:F.Schema.String,id:F.Schema.String,title:F.Schema.String,directory:F.Schema.String}),Lo=F.Schema.Struct({id:F.Schema.String,name:F.Schema.String,color:F.Schema.String,updatedAt:F.Schema.Number,sessions:F.Schema.Array(Eo)}),Ro=re.Plugin.define({stores:{sessionTabs:re.Store.global(F.Schema.Struct({open:F.Schema.Array(Ko),activeId:F.Schema.String}),{open:[],activeId:""}),bookmarks:re.Store.global(F.Schema.Struct({groups:F.Schema.Array(Lo)}),{groups:[]}),doneSessions:re.Store.global(F.Schema.Struct({ids:F.Schema.Array(F.Schema.String)}),{ids:[]}),explorer:re.Store.global(F.Schema.Struct({open:F.Schema.Boolean,width:F.Schema.Number}),{open:!0,width:360})}});function as(r){return String(r).padStart(2,"0")}function qo(r){const M=new Map;for(const Y of r){const O=new Date(Y.timeUpdated||Y.timeCreated),te=String(O.getFullYear()),j=te.slice(-2),G=as(O.getMonth()+1),De=as(O.getDate()),ce=j,Ce=`${j}/${G}`,Oe=`${j}/${G}/${De}`;let ne=M.get(ce);ne||(ne={yy:j,fullYear:te,months:new Map,count:0},M.set(ce,ne)),ne.count++;let Se=ne.months.get(Ce);if(!Se){const Te=O.toLocaleDateString(void 0,{month:"short"});Se={mm:G,monthName:Te,days:new Map,count:0},ne.months.set(Ce,Se)}Se.count++;let Ae=Se.days.get(Oe);if(!Ae){const Te=O.toLocaleDateString(void 0,{weekday:"short"});Ae={dd:De,weekday:Te,items:[]},Se.days.set(Oe,Ae)}Ae.items.push(Y)}const X=[];for(const[Y,O]of M){const te=[];for(const[j,G]of O.months){const De=[];for(const[ce,Ce]of G.days)De.push({key:ce,dd:Ce.dd,weekday:Ce.weekday,items:Ce.items});te.push({key:j,mm:G.mm,monthName:G.monthName,days:De,count:G.count})}X.push({key:Y,yy:O.yy,fullYear:O.fullYear,months:te,count:O.count})}return X}function Nt(r){if(!r)return"";const M=new Date(r),X=new Date;return M.getFullYear()===X.getFullYear()&&M.getMonth()===X.getMonth()&&M.getDate()===X.getDate()?M.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):M.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function Ft(r){return r.replace(/^\/home\/[^/]+/,"~")}function ls(r){if(!r)return"";const M=r.indexOf("/");return M>=0?r.slice(M+1):r}function No(r,M,X){const Y=M.trim().toLowerCase().split(/\s+/).filter(Boolean);if(Y.length===0)return!0;const O=X?`${r.name} ${r.sessions.map(te=>te.title).join(" ")}`.toLowerCase():r.name.toLowerCase();return Y.every(te=>O.includes(te))}const Fo=re.Plugin.define({...Ro,setup(r){r.add(re.Style,Ao);const M=()=>r.servers.list().find(n=>{var s;return(s=r.servers.get(n))==null?void 0:s.builtin})??"sidecar",X=o.createMemo(()=>new Set(r.stores.doneSessions.value.ids)),Y=n=>X().has(n),O=(n,s)=>{n.length!==0&&r.stores.doneSessions.update(c=>{const h=new Set(c.ids);for(const f of n)s?h.add(f):h.delete(f);c.ids=[...h]})};let te=!1,j="";o.createEffect(()=>{if(!r.layout.ready()||!r.stores.sessionTabs.ready()||r.servers.list().length===0)return;const s=r.tabs.list();if(!te){te=!0;const b=r.stores.sessionTabs.value;if(b.open.length>0){const _=new Set(s.map(I=>{var q;return(q=I.session)==null?void 0:q.id}).filter(I=>!!I)),C=M();for(const I of b.open){if(_.has(I.id))continue;const q=r.servers.get(I.server)?I.server:C;r.tabs.open({server:q,id:I.id},{focus:b.activeId===I.id})}return}}const c=[];let h="";for(const b of s)b.session&&(c.push({server:b.session.server.id,id:b.session.id}),b.active&&(h=b.session.id));const f=JSON.stringify({open:c,activeId:h});f!==j&&(j=f,r.stores.sessionTabs.set({open:c,activeId:h}))});const G=(n,s=!1)=>{if(n.length===0)return;const c=M();if(s){const h=new Set(n.map(f=>f.id));for(const f of r.tabs.list())f.session&&!h.has(f.session.id)&&r.tabs.close(f.key)}n.forEach((h,f)=>{const b=h.server&&r.servers.get(h.server)?h.server:c;r.tabs.open({server:b,id:h.id},{focus:f===n.length-1})})},De=o.createMemo(()=>{const n=new Set;for(const s of r.tabs.list())s.session&&n.add(s.session.id);return n}),ce=n=>{const s=De();let c=0;for(const h of n)s.has(h.id)&&c++;return c},Ce=n=>{const s=new Set(n.sessions.map(h=>h.id));let c=0;for(const h of r.tabs.list())h.session&&s.has(h.session.id)&&(r.tabs.close(h.key),c++);r.toast.show({variant:c>0?"success":"default",title:c>0?`Closed ${c} tab(s) from "${n.name}"`:`No open tabs in "${n.name}"`})},Oe=n=>{var h,f,b,_,C;if(!n.session)return;const s=((h=r.servers.get(n.session.server.id))==null?void 0:h.data)??((f=r.servers.get(M()))==null?void 0:f.data),c=s==null?void 0:s.session.get(n.session.id);return{server:n.session.server.id,id:n.session.id,title:((b=c==null?void 0:c.title)==null?void 0:b.trim())||n.session.id,directory:((_=n.session.location)==null?void 0:_.directory)||((C=c==null?void 0:c.location)==null?void 0:C.directory)||""}},ne=()=>{const n=[],s=new Set;for(const c of r.tabs.list()){const h=Oe(c);!h||s.has(h.id)||(s.add(h.id),n.push(h))}return n},Se=n=>{if(n.length===0)return"Tab group";const s=new Set(n.map(c=>c.directory).filter(Boolean));if(s.size===1){const h=[...s][0].split("/").filter(Boolean).pop();if(h)return h}return n[0].title.slice(0,40)||"Tab group"},Ae=(n,s)=>{const c=n.trim();if(!c||s.length===0)return!1;const h=Fe[r.stores.bookmarks.value.groups.length%Fe.length].id,f={id:`grp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:c,color:h,updatedAt:Date.now(),sessions:s.map(b=>({...b}))};return r.stores.bookmarks.update(b=>{b.groups.unshift(f)}),r.toast.show({variant:"success",title:`Saved tab group "${f.name}"`,description:`${s.length} session${s.length===1?"":"s"}`}),!0},Te=(n,s)=>{if(s.length===0)return;let c="",h=0;r.stores.bookmarks.update(f=>{const b=f.groups.find(C=>C.id===n);if(!b)return;c=b.name;const _=new Set(b.sessions.map(C=>C.id));for(const C of s)_.has(C.id)||(b.sessions.push({...C}),_.add(C.id),h++);b.updatedAt=Date.now()}),c&&r.toast.show({variant:"success",title:`Updated "${c}"`,description:h>0?`Added ${h} session(s)`:"All selected sessions were already in this group"})},[lt,Ot]=o.createSignal(null),ze=()=>Ot(null);let je,Ge,ct;const ln=n=>{const s=r.stores.bookmarks.value.groups,c=n.sessions.length,h=n.sessions.every(_=>Y(_.id)),f=Math.min(n.x,Math.max(8,window.innerWidth-270)),b=Math.min(n.y,Math.max(8,window.innerHeight-320));return(()=>{var _=Ds(),C=_.firstChild,I=C.firstChild,q=I.nextSibling;q.nextSibling;var S=C.nextSibling;S.firstChild;var se=S.nextSibling,Q=se.nextSibling,We=Q.firstChild;return _.$$contextmenu=T=>T.preventDefault(),e.setStyleProperty(_,"left",`${f}px`),e.setStyleProperty(_,"top",`${b}px`),e.insert(C,c,I),e.insert(C,c===1?"session":"sessions",q),S.$$click=()=>{const T=n.sessions,U=n.onDone;ze(),n.source==="dialog"&&r.dialogs.active()&&Ge?Ge(T,U):(n.source==="pane"||r.stores.explorer.value.open)&&ct?ct(T,U):(Ye("bookmarks",T),U==null||U())},e.insert(S,e.createComponent(r.ui.Icon,{name:"plus",size:"small"}),null),e.insert(_,e.createComponent(o.Show,{get when(){return s.length>0},get children(){return[Ss(),$s(),e.createComponent(o.For,{each:s,children:T=>(()=>{var U=zs(),W=U.firstChild,xe=W.firstChild,we=xe.nextSibling,$e=W.nextSibling;return U.$$click=()=>{var de;Te(T.id,n.sessions),(de=n.onDone)==null||de.call(n),ze()},e.insert(we,()=>T.name),e.insert($e,()=>T.sessions.length),e.effect(de=>e.setStyleProperty(xe,"background",an(T.color))),U})()})]}}),se),e.insert(_,e.createComponent(o.Show,{get when(){return n.showOpenAction},get children(){var T=_s(),U=T.firstChild;return U.firstChild,T.$$click=()=>{var W;G(n.sessions,!1),(W=n.onDone)==null||W.call(n),ze()},e.insert(U,c>1?`${c} sessions`:"session",null),T}}),Q),e.insert(_,e.createComponent(o.Show,{get when(){return e.memo(()=>!!(n.showCloseTabsAction&&n.tabKeys))()&&n.tabKeys.length>0},get children(){var T=Is(),U=T.firstChild,W=U.firstChild,xe=W.nextSibling;return xe.nextSibling,T.$$click=()=>{var we;for(const $e of n.tabKeys??[])r.tabs.close($e);(we=n.onDone)==null||we.call(n),ze()},e.insert(U,()=>n.tabKeys.length,xe),T}}),Q),Q.$$click=()=>{O(n.sessions.map(T=>T.id),!h),ze()},e.insert(We,h?"Mark as To be continued":"Mark as Done"),_})()},[Ke,Ue]=o.createSignal(new Set);let dt;o.createEffect(()=>{const n=Ke();document.querySelectorAll("[data-titlebar-tab-slot][data-tab-key]").forEach(c=>{const h=c.dataset.tabKey;h&&n.has(h)?c.setAttribute("data-oss-tab-selected","true"):c.removeAttribute("data-oss-tab-selected")})});const cn=n=>{var c;const s=n.target;lt()&&!((c=s==null?void 0:s.closest)!=null&&c.call(s,".oss-ctx-menu"))&&ze()},dn=n=>{var f,b,_;if(n.button!==0)return;const s=n.target,c=(f=s==null?void 0:s.closest)==null?void 0:f.call(s,"[data-titlebar-tab-slot][data-tab-key]");if(!c){Ke().size>0&&!((b=s==null?void 0:s.closest)!=null&&b.call(s,".oss-ctx-menu"))&&Ue(new Set);return}const h=c.dataset.tabKey;if(h)if(n.ctrlKey||n.metaKey)n.preventDefault(),n.stopPropagation(),Ue(C=>{const I=new Set(C);return I.has(h)?I.delete(h):I.add(h),I}),dt=h;else if(n.shiftKey){n.preventDefault(),n.stopPropagation();const C=r.tabs.list().map(se=>se.key),I=dt??((_=r.tabs.list().find(se=>se.active))==null?void 0:_.key)??h,q=C.indexOf(I),S=C.indexOf(h);if(q!==-1&&S!==-1){const[se,Q]=q<=S?[q,S]:[S,q];Ue(new Set(C.slice(se,Q+1)))}else Ue(new Set([h]));dt=h}else Ke().size>0&&Ue(new Set),dt=h},pn=n=>{var q;const s=n.target,c=(q=s==null?void 0:s.closest)==null?void 0:q.call(s,"[data-titlebar-tab-slot][data-tab-key]");if(!c)return;const h=c.dataset.tabKey;if(!h)return;const f=Ke(),b=f.size>0&&f.has(h)?[...f]:n.ctrlKey||n.metaKey||n.shiftKey?[h]:[];if(b.length===0)return;const _=new Map(r.tabs.list().map(S=>[S.key,S])),C=[],I=[];for(const S of b){const se=_.get(S),Q=se?Oe(se):void 0;Q&&(C.push(Q),I.push(S))}C.length!==0&&(n.preventDefault(),n.stopPropagation(),Ot({x:n.clientX,y:n.clientY,source:"tabbar",sessions:C,tabKeys:I,showCloseTabsAction:!0,onDone:()=>Ue(new Set)}))},un=n=>{n.key==="Escape"&&lt()&&ze()};document.addEventListener("pointerdown",cn,!0),document.addEventListener("click",dn,!0),document.addEventListener("contextmenu",pn,!0),document.addEventListener("keydown",un,!0),o.onCleanup(()=>{document.removeEventListener("pointerdown",cn,!0),document.removeEventListener("click",dn,!0),document.removeEventListener("contextmenu",pn,!0),document.removeEventListener("keydown",un,!0)});function mn(n){var Tn,Kn;const s=r.ui,c=n.variant==="dialog",h=()=>{var t;return(t=r.sessions.current())==null?void 0:t.directory},[f,b]=o.createSignal(n.initialView??"sessions"),[_,C]=o.createSignal(""),[I,q]=o.createSignal(""),[S,se]=o.createSignal(!1),[Q,We]=o.createSignal(!1),[T,U]=o.createSignal(!1),[W,xe]=o.createSignal("tbc"),[we,$e]=o.createSignal(500),[de,He]=o.createSignal(null),[pe,pt]=o.createSignal(!0),[$t,K]=o.createSignal(!1),[ie,_e]=o.createSignal(!1),[ae,Me]=o.createSignal(null),[_t,Ee]=o.createSignal(null),[ve,ue]=o.createSignal(void 0),[fe,me]=o.createSignal(void 0),[Xe,Ve]=o.createSignal(void 0),[P,N]=o.createSignal(new Set),[Gt,bn]=o.createSignal(void 0),[Ut,kn]=o.createSignal(!1),[ds,yn]=o.createSignal(!1),[xn,Yt]=o.createSignal([]),[ps,Je]=o.createSignal({}),[Wt,wn]=o.createSignal("auto"),[Cn,ut]=o.createSignal(n.initialBookmarkDraft&&n.initialBookmarkDraft.length>0?{sessions:n.initialBookmarkDraft}:null),[Ht,Sn]=o.createSignal(n.initialBookmarkDraft&&n.initialBookmarkDraft.length>0?Se(n.initialBookmarkDraft):""),[$n,Qe]=o.createSignal(null),[Xt,Vt]=o.createSignal("");let oe,D,mt,Le=null,It=0,Dt=0;const us=()=>{queueMicrotask(()=>{const t=mt==null?void 0:mt.querySelector("input");t==null||t.focus({preventScroll:!0}),t==null||t.select()})},Ze=(t,i)=>{if(t.length===0){r.toast.show({variant:"default",title:"No sessions selected to bookmark"});return}Sn(Se(t)),ut({sessions:t,onSaved:i}),us()};(Tn=n.registerInlineTrigger)==null||Tn.call(n,Ze),o.onCleanup(()=>{c&&Ge===Ze?Ge=void 0:!c&&ct===Ze&&(ct=void 0)});const ms=o.createMemo(()=>{var l;const t=r.servers.get(M()),i=t==null?void 0:t.data,g=new Set,v=new Set;if(i){for(const d of i.session.active())g.add(i.session.root(d));for(const d of i.session.permission.sessions())v.add(i.session.root(d));for(const d of i.session.form.sessions())v.add(i.session.root(d))}const a=new Set;let m;for(const d of r.tabs.list()){const $=(l=d.session)==null?void 0:l.id;if(!$)continue;const k=i?i.session.root($):$;a.add(k),d.active&&(m=k)}return{runningRoots:g,attentionRoots:v,openTabs:a,focusedSessionId:m}}),_n=t=>{const i=ms();return i.attentionRoots.has(t)?"attention":i.runningRoots.has(t)?"running":i.focusedSessionId===t?"focused":i.openTabs.has(t)?"open":"idle"},Pe=o.createMemo(()=>{var t;return((t=de())==null?void 0:t.items)??[]}),zt=o.createMemo(()=>qo(Pe())),Mt=o.createMemo(()=>r.stores.bookmarks.value.groups),Pt=o.createMemo(()=>Mt().filter(t=>No(t,I(),S()))),et=()=>{const t=Pt(),i=Xe();return(i?t.find(g=>g.id===i):void 0)??t[0]},Z=o.createMemo(()=>{var v;const t=M(),i=(v=r.servers.get(t))==null?void 0:v.data,g=[];for(const a of r.tabs.list()){const m=Oe(a);if(!m)continue;const l=i==null?void 0:i.session.get(m.id),d=l==null?void 0:l.model,$=d?`${d.providerID}/${d.id}`:"";g.push({tabKey:a.key,session:m,active:a.active,lastModel:$})}return g}),fs=o.createMemo(()=>{const t=new Set,i=zt();if(i.length===0)return t;const g=i[0];if(t.add(g.key),g.months.length>0){const v=g.months[0];t.add(v.key);for(const a of v.days.slice(0,2))t.add(a.key)}return t}),ge=t=>{const i=ps()[t];if(i!==void 0)return i;if(_().trim().length>0||ae()!==null)return!0;const g=Wt();return g==="expanded"?!0:g==="collapsed"?!1:fs().has(t)},Bt=t=>{const i=!ge(t);Je(g=>({...g,[t]:i}))},Re=o.createMemo(()=>{const t=[];for(const i of zt())if(ge(i.key)){for(const g of i.months)if(ge(g.key))for(const v of g.days)ge(v.key)&&t.push(...v.items)}return t}),tt=o.createMemo(()=>{const t=ve(),i=Re();return(t?i.find(g=>g.sessionId===t):void 0)??i[0]??Pe()[0]}),Jt=o.createMemo(()=>{const t=P(),i=M();return f()==="openTabs"?Z().filter(g=>t.has(g.session.id)).map(g=>g.session):Pe().filter(g=>t.has(g.sessionId)).map(g=>({server:i,id:g.sessionId,title:g.title,directory:g.directory}))}),nt=(t,i=!1)=>{const g=f()==="openTabs"?Z().map(a=>a.session.id):Re().map(a=>a.sessionId),v=Gt();if(i&&v&&v!==t){const a=g.indexOf(v),m=g.indexOf(t);if(a!==-1&&m!==-1){const[l,d]=a<=m?[a,m]:[m,a];N($=>{const k=new Set($);for(const A of g.slice(l,d+1))k.add(A);return k}),bn(t);return}}N(a=>{const m=new Set(a);return m.has(t)?m.delete(t):m.add(t),m}),bn(t)},ft=t=>{t.length!==0&&N(i=>{const g=new Set(i);if(t.every(a=>g.has(a)))for(const a of t)g.delete(a);else for(const a of t)g.add(a);return g})},In=async(t,i,g,v,a,m,l)=>{var $;const d=++It;pt(!0),Ee(null);try{const k=h(),A=m?[...m.reasons.keys()]:v==="done"?a:void 0,R=!m&&v==="tbc"?a:void 0,E=await r.client.rpc(wt).search({query:t,directory:i&&k?k:void 0,includeArchived:g,onlySessionIds:A,excludeSessionIds:R,limit:l,offset:0});if(d!==It)return;He(E),(!ve()||!E.items.some(p=>p.sessionId===ve()))&&ue(($=E.items[0])==null?void 0:$.sessionId)}catch(k){if(d!==It)return;Ee(k instanceof Error?k.message:String(k))}finally{d===It&&pt(!1)}};let Qt;o.createEffect(()=>{const t=_(),i=Q(),g=T(),v=W(),a=r.stores.doneSessions.value.ids,m=ae(),l=we();r.tabs.list().length,clearTimeout(Qt),Qt=setTimeout(()=>{In(t,i,g,v,a,m,l)},t?110:0)}),o.onCleanup(()=>clearTimeout(Qt)),o.createEffect(()=>{const t=Ut(),i=tt();if(!t||!i||f()!=="sessions"){Yt([]);return}const g=++Dt;yn(!0),r.client.rpc(wt).prompts({sessionId:i.sessionId}).then(v=>{if(g!==Dt)return;Yt(v.prompts)}).catch(()=>{g===Dt&&Yt([])}).finally(()=>{g===Dt&&yn(!1)})});const Zt=t=>{var g;const i=t??tt();i&&(G([{id:i.sessionId}]),(g=n.onRequestClose)==null||g.call(n))},en=()=>{var i;const t=Jt();t.length!==0&&(G(t),c||N(new Set),(i=n.onRequestClose)==null||i.call(n))},tn=()=>{const t=Jt();t.length!==0&&Ze(t,()=>N(new Set))},Dn=async()=>{K(!0);try{await r.client.rpc(wt).refresh({}),await In(_(),Q(),T(),W(),r.stores.doneSessions.value.ids,ae(),we())}finally{K(!1)}},zn=async()=>{_e(!0),Ee(null);try{const t=h(),i=await r.client.rpc(wt).findUnfinished({excludeSessionIds:r.stores.doneSessions.value.ids,directory:Q()&&t?t:void 0,includeArchived:T(),limit:120}),g=new Map;for(const v of i.matches)g.set(v.sessionId,v.reason);Me({scanned:i.scanned,model:i.model,reasons:g}),b("sessions")}catch(t){Ee(t instanceof Error?t.message:String(t))}finally{_e(!1)}},Mn=(t,i,g)=>{t.preventDefault(),t.stopPropagation();const v=P();let a,m;v.size>0&&v.has(i.id)?(a=Jt(),f()==="openTabs"&&(m=Z().filter(l=>v.has(l.session.id)).map(l=>l.tabKey))):(a=[i],g&&(m=[g])),Ot({x:t.clientX,y:t.clientY,source:c?"dialog":"pane",sessions:a,tabKeys:m,showOpenAction:f()==="sessions",showCloseTabsAction:f()==="openTabs",onDone:()=>N(new Set)})},Pn=o.createMemo(()=>{const t=[];for(const i of zt()){const g=`node:${i.key}`,v=i.months.flatMap(m=>m.days.flatMap(l=>l.items.map(d=>d.sessionId))),a=i.months[0]?`node:${i.months[0].key}`:void 0;if(t.push({navId:g,kind:"node",nodeKey:i.key,parentNavId:void 0,firstChildNavId:a,sessionIds:v}),!!ge(i.key))for(const m of i.months){const l=`node:${m.key}`,d=m.days.flatMap(k=>k.items.map(A=>A.sessionId)),$=m.days[0]?`node:${m.days[0].key}`:void 0;if(t.push({navId:l,kind:"node",nodeKey:m.key,parentNavId:g,firstChildNavId:$,sessionIds:d}),!!ge(m.key))for(const k of m.days){const A=`node:${k.key}`,R=k.items.map(p=>p.sessionId),E=k.items[0]?`ses:${k.items[0].sessionId}`:void 0;if(t.push({navId:A,kind:"node",nodeKey:k.key,parentNavId:l,firstChildNavId:E,sessionIds:R}),!!ge(k.key))for(const p of k.items)t.push({navId:`ses:${p.sessionId}`,kind:"session",sessionId:p.sessionId,parentNavId:A,sessionIds:[p.sessionId]})}}}return t}),At=o.createMemo(()=>new Map(Pn().map(t=>[t.navId,t]))),Tt=o.createMemo(()=>f()==="sessions"?Pn().map(t=>t.navId):f()==="openTabs"?Z().map(t=>`ses:${t.session.id}`):f()==="bookmarks"?Pt().map(t=>`grp:${t.id}`):[]),qe=t=>{var i;me(t),t.startsWith("ses:")?ue(t.slice(4)):t.startsWith("grp:")&&Ve(t.slice(4)),(i=D==null?void 0:D.querySelector(`[data-nav-id="${t}"]`))==null||i.scrollIntoView({block:"nearest"})},st=()=>{const t=fe(),i=Tt();if(t&&i.includes(t))return t;if(f()==="bookmarks"){const v=Xe();return v&&i.includes(`grp:${v}`)?`grp:${v}`:void 0}const g=ve();return g&&i.includes(`ses:${g}`)?`ses:${g}`:void 0},gs=t=>{if(!D)return;const i=D.getBoundingClientRect(),v=Array.from(D.querySelectorAll("[data-nav-id]")).filter(d=>{const $=d.getBoundingClientRect();return $.bottom>i.top+6&&$.top<i.bottom-6});if(v.length===0)return;const a=v.filter(d=>{const $=d.getBoundingClientRect();return $.top>=i.top-2&&$.bottom<=i.bottom+2}),m=a.length>0?a:v,l=t==="first"?m[0]:m[m.length-1];return(l==null?void 0:l.getAttribute("data-nav-id"))??void 0},Bn=t=>{if(!t||!D)return!1;const i=D.querySelector(`[data-nav-id="${t}"]`);if(!i)return!1;const g=D.getBoundingClientRect(),v=i.getBoundingClientRect();return v.bottom>g.top+4&&v.top<g.bottom-4},An=t=>{const i=Tt();if(i.length===0)return;const g=document.activeElement;g&&(g.tagName==="INPUT"||g.tagName==="TEXTAREA")&&(D==null||D.focus({preventScroll:!0}));const v=st(),a=t>0&&Le==="down"||t>0&&!Bn(v)?"first":t<0&&Le==="up"||t<0&&!Bn(v)?"last":null;if(Le=null,a){const d=gs(a);if(d){qe(d);return}}const m=v?i.indexOf(v):-1,l=m===-1?t>0?0:i.length-1:(m+t+i.length)%i.length;qe(i[l])},nn=t=>{var m,l,d,$,k,A,R,E;const i=t.target,g=(i==null?void 0:i.tagName)==="INPUT"&&i.type!=="checkbox"&&i.type!=="button",v=(i==null?void 0:i.tagName)==="TEXTAREA",a=g||v;if(t.key==="Escape"){if(lt()){t.preventDefault(),t.stopPropagation(),ze();return}if(Cn()){t.preventDefault(),t.stopPropagation(),ut(null);return}if($n()){t.preventDefault(),t.stopPropagation(),Qe(null);return}if(f()==="bookmarks"&&I().trim().length>0){t.preventDefault(),t.stopPropagation(),q("");return}if(_().trim().length>0){t.preventDefault(),t.stopPropagation(),C("");return}return}if(!((m=i==null?void 0:i.closest)!=null&&m.call(i,".oss-inline-box"))){if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="f"){t.preventDefault(),t.stopPropagation();const p=oe==null?void 0:oe.querySelector(".oss-search-wrap input");p==null||p.focus(),p==null||p.select();return}if(t.ctrlKey&&!t.altKey&&!t.metaKey&&t.key==="Tab"){t.preventDefault(),t.stopPropagation(),(l=t.stopImmediatePropagation)==null||l.call(t);const p=["sessions","openTabs","bookmarks"],u=p.indexOf(f()),y=p[(u+(t.shiftKey?-1:1)+p.length)%p.length];N(new Set),b(y),queueMicrotask(()=>{if(!oe)return;const B=document.activeElement;(!B||!oe.contains(B))&&(D??oe).focus({preventScroll:!0})});return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="r"){t.preventDefault(),t.stopPropagation(),Dn();return}if(t.altKey&&!t.ctrlKey&&!t.metaKey){const p=t.key.toLowerCase();if(p==="1"){t.preventDefault(),t.stopPropagation(),N(new Set),b("sessions");return}if(p==="2"){t.preventDefault(),t.stopPropagation(),N(new Set),b("openTabs");return}if(p==="3"){t.preventDefault(),t.stopPropagation(),N(new Set),b("bookmarks");return}if(p==="w"){t.preventDefault(),t.stopPropagation(),N(new Set),b(u=>u==="sessions"?"openTabs":u==="openTabs"?"bookmarks":"sessions");return}if(p==="b"){t.preventDefault(),t.stopPropagation(),Ze(ne());return}if(p==="u"){t.preventDefault(),t.stopPropagation(),ae()?Me(null):zn();return}if(p==="l"&&f()==="sessions"){(((d=de())==null?void 0:d.total)??0)>Pe().length&&(t.preventDefault(),t.stopPropagation(),$e(u=>u+500));return}if(p==="s"){t.preventDefault(),t.stopPropagation(),xe(u=>u==="tbc"?"all":u==="all"?"done":"tbc");return}if(p==="p"&&h()){t.preventDefault(),t.stopPropagation(),We(u=>!u);return}if(p==="h"){t.preventDefault(),t.stopPropagation(),U(u=>!u);return}if(p==="e"){t.preventDefault(),t.stopPropagation(),Je({}),wn(u=>u==="expanded"?"collapsed":"expanded");return}if(p==="i"&&f()==="sessions"){if(t.preventDefault(),t.stopPropagation(),c)kn(u=>!u);else{const u=tt();u&&fn({id:u.sessionId,title:u.title,directory:u.directory})}return}if(p==="g"&&P().size>0){t.preventDefault(),t.stopPropagation(),tn();return}if(p==="m"&&P().size>0){t.preventDefault(),t.stopPropagation(),O([...P()],!0),N(new Set);return}if(p==="t"&&P().size>0){t.preventDefault(),t.stopPropagation(),O([...P()],!1),N(new Set);return}if(p==="c"){if(f()==="bookmarks"){const u=et();u&&(t.preventDefault(),t.stopPropagation(),Ce(u));return}if(f()==="openTabs"&&P().size>0){t.preventDefault(),t.stopPropagation();const u=P();for(const y of Z())u.has(y.session.id)&&r.tabs.close(y.tabKey);N(new Set);return}}if((p==="="||p==="+")&&f()==="bookmarks"){const u=et();u&&(t.preventDefault(),t.stopPropagation(),Te(u.id,ne()));return}if(p==="0"&&P().size>0){t.preventDefault(),t.stopPropagation(),N(new Set);return}}if(t.key==="F2"&&f()==="bookmarks"){const p=et();p&&(t.preventDefault(),t.stopPropagation(),Qe(p.id),Vt(p.name));return}if(t.key==="Delete"&&!a&&f()==="bookmarks"){const p=et();p&&(t.preventDefault(),t.stopPropagation(),r.stores.bookmarks.update(u=>{u.groups=u.groups.filter(y=>y.id!==p.id)}));return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="a"&&!a){const p=f()==="sessions"?Re().map(u=>u.sessionId):f()==="openTabs"?Z().map(u=>u.session.id):[];p.length>0&&(t.preventDefault(),t.stopPropagation(),ft(p));return}if(t.key==="ArrowLeft"&&!a&&f()==="sessions"){const p=st(),u=p?At().get(p):void 0;if(!u)return;t.preventDefault(),t.stopPropagation(),u.kind==="node"&&u.nodeKey&&ge(u.nodeKey)?Je(y=>({...y,[u.nodeKey]:!1})):u.parentNavId&&qe(u.parentNavId);return}if(t.key==="ArrowRight"&&!a&&f()==="sessions"){const p=st(),u=p?At().get(p):void 0;if(!u)return;t.preventDefault(),t.stopPropagation(),u.kind==="node"&&u.nodeKey&&(ge(u.nodeKey)?u.firstChildNavId&&qe(u.firstChildNavId):Je(y=>({...y,[u.nodeKey]:!0})));return}if(t.key==="PageDown"){if(D){t.preventDefault(),t.stopPropagation();const p=Math.max(100,D.clientHeight-40);D.scrollTop=Math.min(D.scrollHeight-D.clientHeight,D.scrollTop+p),Le="down";const u=document.activeElement;u&&(u.tagName==="INPUT"||u.tagName==="TEXTAREA")&&D.focus({preventScroll:!0})}return}if(t.key==="PageUp"){if(D){t.preventDefault(),t.stopPropagation();const p=Math.max(100,D.clientHeight-40);D.scrollTop=Math.max(0,D.scrollTop-p),Le="up";const u=document.activeElement;u&&(u.tagName==="INPUT"||u.tagName==="TEXTAREA")&&D.focus({preventScroll:!0})}return}if(t.key==="ArrowDown"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="n"){t.preventDefault(),t.stopPropagation(),An(1);return}if(t.key==="ArrowUp"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="p"){t.preventDefault(),t.stopPropagation(),An(-1);return}if(t.key==="Home"&&!a){const p=Tt();p.length>0&&(t.preventDefault(),t.stopPropagation(),Le=null,qe(p[0]));return}if(t.key==="End"&&!a){const p=Tt();p.length>0&&(t.preventDefault(),t.stopPropagation(),Le=null,qe(p[p.length-1]));return}if(t.code==="Space"&&(!a||t.ctrlKey||t.metaKey)){if(f()==="sessions"){const p=st(),u=p?At().get(p):void 0;if((u==null?void 0:u.kind)==="node"){t.preventDefault(),t.stopPropagation(),ft(u.sessionIds);return}const y=(u==null?void 0:u.sessionId)??ve()??(($=Re()[0])==null?void 0:$.sessionId);y&&(t.preventDefault(),t.stopPropagation(),nt(y,t.shiftKey));return}if(f()==="openTabs"){const p=st(),u=p!=null&&p.startsWith("ses:")?p.slice(4):ve()??((k=Z()[0])==null?void 0:k.session.id);u&&(t.preventDefault(),t.stopPropagation(),nt(u,t.shiftKey))}return}if(t.key==="Enter"&&!t.isComposing){if(t.preventDefault(),t.stopPropagation(),f()==="bookmarks"){const p=et();p&&(G(p.sessions,t.shiftKey),(A=n.onRequestClose)==null||A.call(n));return}if(f()==="sessions"){const p=st(),u=p?At().get(p):void 0;if((u==null?void 0:u.kind)==="node"&&u.nodeKey&&P().size===0){Bt(u.nodeKey);return}}if(P().size>0)en();else if(f()==="openTabs"){const p=ve()??((R=Z()[0])==null?void 0:R.session.id),u=Z().find(y=>y.session.id===p);u&&(r.tabs.focus(u.tabKey),(E=n.onRequestClose)==null||E.call(n))}else Zt()}}};if(c){document.addEventListener("keydown",nn,!0),o.onCleanup(()=>document.removeEventListener("keydown",nn,!0));const t=()=>{if(!oe||!oe.isConnected)return!1;const v=oe.closest("[data-dialog-layer]");if(!v)return!1;const a=document.querySelectorAll("[data-dialog-layer]");return a.length>0&&a[a.length-1]===v},i=v=>{if(!t())return;const a=oe==null?void 0:oe.closest('[data-slot="dialog-content"]');if(!a)return;const m=v.target;m instanceof Node&&(a.contains(m)||m instanceof Element&&m.closest(".oss-ctx-menu"))||(v.stopImmediatePropagation(),queueMicrotask(()=>{if(!t())return;const l=(D&&D.isConnected?D:oe)??a.querySelector("input, button");l==null||l.focus({preventScroll:!0})}))},g=v=>{t()&&(v.preventDefault(),v.stopImmediatePropagation())};document.addEventListener("focusin",i,!0),document.addEventListener("interactOutside.focusOutside",g,!0),o.onCleanup(()=>{document.removeEventListener("focusin",i,!0),document.removeEventListener("interactOutside.focusOutside",g,!0)})}return(Kn=n.renderFooterActions)==null||Kn.call(n,{viewMode:f,checkedCount:()=>P().size,selectedItem:tt,showPrompts:Ut,togglePrompts:()=>kn(t=>!t),openSelected:()=>Zt(),openChecked:en}),(()=>{var t=Vs(),i=t.firstChild,g=i.firstChild;e.addEventListener(t,"keydown",c?void 0:nn,!0);var v=oe;return typeof v=="function"?e.use(v,t):oe=t,e.className(t,c?"oss-root":"oss-pane-root"),e.insert(g,e.createComponent(s.Button,{size:"small",get variant(){return f()==="sessions"?"contrast":"ghost"},icon:"calendar",onClick:()=>{N(new Set),b("sessions")},get children(){return[c?"Sessions (YY/MM/DD)":"Sessions",Ms()]}}),null),e.insert(g,e.createComponent(s.Button,{size:"small",get variant(){return f()==="openTabs"?"contrast":"ghost"},icon:"sessions-stack",onClick:()=>{N(new Set),b("openTabs")},get children(){return[e.memo(()=>c?`Open tabs (${Z().length})`:`Open (${Z().length})`),Ps()]}}),null),e.insert(g,e.createComponent(s.Button,{size:"small",get variant(){return f()==="bookmarks"?"contrast":"ghost"},icon:"pin",onClick:()=>{N(new Set),b("bookmarks")},get children(){return[e.memo(()=>c?`Bookmarked tab groups (${Mt().length})`:`Groups (${Mt().length})`),Bs()]}}),null),e.insert(i,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"plus",onClick:()=>Ze(ne()),get children(){return[e.memo(()=>c?`Bookmark all open (${ne().length})`:`Bookmark (${ne().length})`),As()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return Cn()},children:a=>(()=>{var m=Js(),l=m.firstChild,d=l.firstChild,$=d.nextSibling;$.nextSibling;var k=l.nextSibling,A=mt;return typeof A=="function"?e.use(A,m):mt=m,e.insert(l,()=>a().sessions.length,$),e.insert(k,e.createComponent(s.TextInput,{label:"Tab group name",placeholder:"Group name (e.g. vedAH-svara)",get value(){return Ht()},onInput:Sn,onSubmit:R=>{var E,p;Ae(R,a().sessions)&&((p=(E=a()).onSaved)==null||p.call(E),ut(null))},autofocus:!0})),e.insert(m,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!Ht().trim()},onClick:()=>{var R,E;Ae(Ht(),a().sessions)&&((E=(R=a()).onSaved)==null||E.call(R),ut(null))},get children(){return["Save",at()]}}),null),e.insert(m,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>ut(null),get children(){return["Cancel",Ct()]}}),null),m})()}),null),e.insert(t,e.createComponent(o.Show,{get when(){return f()==="sessions"},get children(){return[(()=>{var a=qs(),m=a.firstChild,l=m.nextSibling;return e.insert(m,e.createComponent(s.TextInput,{label:"Search sessions and prompts",placeholder:c?"Search titles, prompts, folder, or ses_... ID (Ctrl+F)":"Search titles & prompts… (Ctrl+F)",type:"search",get value(){return _()},onInput:d=>{Je({}),$e(500),C(d)},autofocus:c})),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return ae()?"contrast":"neutral"},icon:"bolt",get busy(){return ie()},onClick:()=>void zn(),get children(){return[c?"Find unfinished (LLM)":"Unfinished",Xn()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return W()==="tbc"?"contrast":"neutral"},icon:"checklist",onClick:()=>xe(d=>d==="tbc"?"all":d==="all"?"done":"tbc"),get children(){return[e.memo(()=>e.memo(()=>W()==="tbc")()?"TBC":W()==="done"?"Done":"All"),Ts()]}}),null),e.insert(l,e.createComponent(o.Show,{get when(){return h()},get children(){return e.createComponent(s.Button,{size:"small",get variant(){return Q()?"contrast":"neutral"},icon:"folder",onClick:()=>We(d=>!d),get children(){return[e.memo(()=>Q()?"Folder":"All dirs"),Ks()]}})}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return T()?"contrast":"neutral"},icon:"archive",onClick:()=>U(d=>!d),get children(){return[e.memo(()=>T()?"Arch: on":"Arch: off"),Es()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",variant:"ghost",get icon(){return Wt()==="expanded"?"collapse":"expand"},onClick:()=>{Je({}),wn(d=>d==="expanded"?"collapsed":"expanded")},get children(){return[e.memo(()=>Wt()==="expanded"?"Collapse":"Expand"),Ls()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"refresh",get busy(){return $t()},onClick:()=>void Dn(),get children(){return[c?"Refresh":"",Rs()]}}),null),a})(),e.createComponent(o.Show,{get when(){return ae()},children:a=>(()=>{var m=Qs(),l=m.firstChild,d=l.firstChild,$=d.nextSibling,k=$.nextSibling,A=k.nextSibling;return A.nextSibling,e.insert($,()=>a().reasons.size),e.insert(l,()=>a().scanned,A),e.insert(m,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Me(null),get children(){return["Clear",Xn()]}}),null),m})()}),e.createComponent(o.Show,{get when(){return P().size>0},get children(){var a=Qn(),m=a.firstChild,l=m.firstChild;return e.insert(l,()=>P().size),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:en,get children(){return["Open ",e.memo(()=>P().size),at()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"pin",onClick:tn,get children(){return["Group",Vn()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"circle-check",onClick:()=>{O([...P()],!0),N(new Set)},get children(){return["Done",Ns()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"clock",onClick:()=>{O([...P()],!1),N(new Set)},get children(){return["TBC",Fs()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>N(new Set),get children(){return["Clear",Jn()]}}),null),a}}),(()=>{var a=Os(),m=a.firstChild,l=m.nextSibling;return e.insert(m,e.createComponent(o.Show,{get when(){return de()},fallback:"Indexing…",children:d=>c?`Showing ${d().items.length} of ${d().total} matches (${d().indexedSessions} sessions · ${d().indexedPrompts} user prompts · ${X().size} done)`:`${d().items.length}/${d().total} · ${d().indexedPrompts} prompts · ${X().size} done`})),e.insert(l,e.createComponent(o.Show,{get when(){return Re().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>ft(Re().map(d=>d.sessionId)),get children(){return[e.memo(()=>Re().every(d=>P().has(d.sessionId))?"None":"Select all"),Zn()]}})}}),null),e.insert(l,e.createComponent(o.Show,{get when(){return pe()},get children(){return e.createComponent(s.Loader,{size:"small"})}}),null),a})(),e.createComponent(o.Show,{get when(){return _t()},children:a=>(()=>{var m=Zs();return m.firstChild,e.insert(m,a,null),m})()}),(()=>{var a=Ws(),m=a.firstChild,l=D;return typeof l=="function"?e.use(l,m):D=m,e.insert(m,e.createComponent(o.Show,{get when(){return!pe()||Pe().length>0},get fallback(){return(()=>{var d=qt();return e.insert(d,e.createComponent(s.Loader,{size:"normal"})),d})()},get children(){return e.createComponent(o.Show,{get when(){return Pe().length>0},get fallback(){return eo()},get children(){return[e.createComponent(o.For,{get each(){return zt()},children:d=>{const $=()=>ge(d.key);return(()=>{var k=ns(),A=k.firstChild,R=A.firstChild,E=R.firstChild,p=E.firstChild,u=E.nextSibling,y=u.nextSibling;return R.$$click=()=>{me(`node:${d.key}`),Bt(d.key)},R.addEventListener("mouseenter",()=>me(`node:${d.key}`)),e.insert(R,e.createComponent(s.Icon,{get name(){return $()?"chevron-down":"chevron-right"},size:"small"}),E),e.insert(E,()=>d.yy,p),e.insert(u,()=>d.fullYear),e.insert(y,()=>d.count),e.insert(k,e.createComponent(o.Show,{get when(){return $()},get children(){var B=rn();return e.insert(B,e.createComponent(o.For,{get each(){return d.months},children:L=>{const V=()=>ge(L.key);return(()=>{var H=ns(),J=H.firstChild,x=J.firstChild,le=x.firstChild,Kt=le.firstChild,gt=le.nextSibling,Et=gt.nextSibling;return x.$$click=()=>{me(`node:${L.key}`),Bt(L.key)},x.addEventListener("mouseenter",()=>me(`node:${L.key}`)),e.insert(x,e.createComponent(s.Icon,{get name(){return V()?"chevron-down":"chevron-right"},size:"small"}),le),e.insert(le,()=>L.key,Kt),e.insert(gt,()=>L.monthName),e.insert(Et,()=>L.count),e.insert(H,e.createComponent(o.Show,{get when(){return V()},get children(){var be=rn();return e.insert(be,e.createComponent(o.For,{get each(){return L.days},children:ee=>{const ht=()=>ge(ee.key),sn=()=>ee.items.map(vt=>vt.sessionId);return(()=>{var vt=to(),hs=vt.firstChild,Lt=hs.firstChild,ot=Lt.nextSibling,on=ot.firstChild,En=on.nextSibling,vs=En.nextSibling;return Lt.addEventListener("change",()=>ft(sn())),ot.$$click=()=>{me(`node:${ee.key}`),Bt(ee.key)},ot.addEventListener("mouseenter",()=>me(`node:${ee.key}`)),e.insert(ot,e.createComponent(s.Icon,{get name(){return ht()?"chevron-down":"chevron-right"},size:"small"}),on),e.insert(on,()=>ee.key),e.insert(En,()=>ee.weekday),e.insert(vs,()=>ee.items.length),e.insert(vt,e.createComponent(o.Show,{get when(){return ht()},get children(){var he=rn();return e.insert(he,e.createComponent(o.For,{get each(){return ee.items},children:z=>{const ke=()=>_n(z.sessionId),bt=()=>ls(z.lastModel),kt=()=>Y(z.sessionId),bs=()=>{var ye;return(ye=ae())==null?void 0:ye.reasons.get(z.sessionId)},ks=()=>({server:M(),id:z.sessionId,title:z.title,directory:z.directory});return(()=>{var ye=po(),Ln=ye.firstChild,Rn=Ln.firstChild,Rt=Ln.nextSibling,qn=Rt.firstChild,rt=qn.firstChild,yt=rt.firstChild,ys=rt.nextSibling,Ie=qn.nextSibling,Nn=Ie.firstChild,Be=Nn.nextSibling,xs=Be.firstChild,ws=Rt.nextSibling,xt=ws.firstChild,Fn=xt.firstChild;return ye.$$contextmenu=w=>Mn(w,ks()),ye.addEventListener("mouseenter",()=>{me(`ses:${z.sessionId}`),ue(z.sessionId)}),Rn.$$click=w=>{w.stopPropagation(),nt(z.sessionId,w.shiftKey)},Rt.$$click=w=>{if(w.shiftKey||w.ctrlKey||w.metaKey){w.preventDefault(),nt(z.sessionId,w.shiftKey);return}Zt(z)},e.insert(rt,e.createComponent(o.Show,{get when(){return ke()==="running"},get children(){var w=ss();return w.firstChild,e.insert(w,e.createComponent(s.Icon,{name:"bolt",size:"small"}),null),w}}),yt),e.insert(rt,e.createComponent(o.Show,{get when(){return ke()==="attention"},get children(){var w=no();return w.firstChild,e.insert(w,e.createComponent(s.Icon,{name:"circle-exclamation",size:"small"}),null),w}}),yt),e.insert(rt,e.createComponent(o.Show,{get when(){return ke()==="focused"},get children(){var w=os();return w.firstChild,e.insert(w,e.createComponent(s.Icon,{name:"status-active",size:"small"}),null),w}}),yt),e.insert(rt,e.createComponent(o.Show,{get when(){return ke()==="open"},get children(){var w=so();return w.firstChild,e.insert(w,e.createComponent(s.Icon,{name:"eye",size:"small"}),null),w}}),yt),e.insert(yt,()=>z.title),e.insert(ys,()=>Nt(z.timeUpdated)),e.insert(Nn,()=>Ft(z.directory)),e.insert(Ie,e.createComponent(o.Show,{get when(){return ke()==="running"},get children(){return oo()}}),Be),e.insert(Ie,e.createComponent(o.Show,{get when(){return ke()==="attention"},get children(){return ro()}}),Be),e.insert(Ie,e.createComponent(o.Show,{get when(){return ke()==="focused"},get children(){return rs()}}),Be),e.insert(Ie,e.createComponent(o.Show,{get when(){return ke()==="open"},get children(){return io()}}),Be),e.insert(Ie,e.createComponent(o.Show,{get when(){return bs()},children:w=>(()=>{var it=uo();return it.firstChild,e.insert(it,w,null),it})()}),Be),e.insert(Ie,e.createComponent(o.Show,{get when(){return bt()},get children(){var w=is();return e.insert(w,bt),e.effect(()=>e.setAttribute(w,"title",z.lastModel)),w}}),Be),e.insert(Be,()=>z.promptCount,xs),e.insert(Ie,e.createComponent(o.Show,{get when(){return z.archived},get children(){return ao()}}),null),e.insert(Ie,e.createComponent(o.Show,{get when(){return z.outcome==="failed"},get children(){return lo()}}),null),e.insert(Rt,e.createComponent(o.Show,{get when(){return z.snippet},get children(){var w=co();return e.insert(w,()=>z.snippet),w}}),null),xt.$$click=w=>{w.stopPropagation(),O([z.sessionId],!kt())},e.insert(xt,e.createComponent(s.Icon,{get name(){return kt()?"circle-check":"clock"},size:"small"}),Fn),e.insert(Fn,()=>kt()?"Done":"TBC"),e.effect(w=>{var Wn,Hn;var it=`ses:${z.sessionId}`,On=z.sessionId,jn=fe()===`ses:${z.sessionId}`||!((Wn=fe())!=null&&Wn.startsWith("node:"))&&((Hn=tt())==null?void 0:Hn.sessionId)===z.sessionId?"true":"false",Gn=P().has(z.sessionId)?"true":"false",Un=`oss-status-btn ${kt()?"oss-status-done":""}`,Yn=kt()?"Marked Done — click to set To be continued":"To be continued — click to mark Done";return it!==w.e&&e.setAttribute(ye,"data-nav-id",w.e=it),On!==w.t&&e.setAttribute(ye,"data-session-id",w.t=On),jn!==w.a&&e.setAttribute(ye,"data-active",w.a=jn),Gn!==w.o&&e.setAttribute(ye,"data-checked",w.o=Gn),Un!==w.i&&e.className(xt,w.i=Un),Yn!==w.n&&e.setAttribute(xt,"title",w.n=Yn),w},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),e.effect(()=>Rn.checked=P().has(z.sessionId)),ye})()}})),he}}),null),e.effect(he=>{var z=`Select all ${ee.items.length} sessions on ${ee.key}`,ke=`node:${ee.key}`,bt=fe()===`node:${ee.key}`?"true":"false";return z!==he.e&&e.setAttribute(Lt,"title",he.e=z),ke!==he.t&&e.setAttribute(ot,"data-nav-id",he.t=ke),bt!==he.a&&e.setAttribute(ot,"data-active",he.a=bt),he},{e:void 0,t:void 0,a:void 0}),e.effect(()=>Lt.checked=sn().length>0&&sn().every(he=>P().has(he))),vt})()}})),be}}),null),e.effect(be=>{var ee=`node:${L.key}`,ht=fe()===`node:${L.key}`?"true":"false";return ee!==be.e&&e.setAttribute(x,"data-nav-id",be.e=ee),ht!==be.t&&e.setAttribute(x,"data-active",be.t=ht),be},{e:void 0,t:void 0}),H})()}})),B}}),null),e.effect(B=>{var L=`node:${d.key}`,V=fe()===`node:${d.key}`?"true":"false";return L!==B.e&&e.setAttribute(R,"data-nav-id",B.e=L),V!==B.t&&e.setAttribute(R,"data-active",B.t=V),B},{e:void 0,t:void 0}),k})()}}),e.createComponent(o.Show,{get when(){var d;return(((d=de())==null?void 0:d.total)??0)>Pe().length},get children(){var d=Gs();return e.insert(d,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"arrow-down-to-line",onClick:()=>$e($=>$+500),get children(){return["Load 500 more (",e.memo(()=>{var $;return((($=de())==null?void 0:$.total)??0)-Pe().length})," remaining)",js()]}})),d}})]}})}})),e.insert(a,e.createComponent(o.Show,{get when(){return c&&Ut()},get children(){var d=Ys(),$=d.firstChild;return e.insert($,()=>{var k;return((k=tt())==null?void 0:k.title)??"Prompts"}),e.insert(d,e.createComponent(o.Show,{get when(){return!ds()},get fallback(){return(()=>{var k=qt();return e.insert(k,e.createComponent(s.Loader,{size:"small"})),k})()},get children(){var k=Us();return e.insert(k,e.createComponent(o.Show,{get when(){return xn().length>0},get fallback(){return mo()},get children(){return e.createComponent(o.For,{get each(){return xn()},children:A=>(()=>{var R=fo(),E=R.firstChild,p=E.nextSibling;return e.insert(E,()=>Nt(A.timeCreated)),e.insert(p,()=>A.text),R})()})}})),k}}),null),d}}),null),a})()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return f()==="openTabs"},get children(){return[(()=>{var a=Hs();return a.firstChild,e.insert(a,e.createComponent(o.Show,{get when(){return Z().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>ft(Z().map(m=>m.session.id)),get children(){return[e.memo(()=>Z().every(m=>P().has(m.session.id))?"Unselect all":"Select all"),Zn()]}})}}),null),a})(),e.createComponent(o.Show,{get when(){return P().size>0},get children(){var a=Qn(),m=a.firstChild,l=m.firstChild;return e.insert(l,()=>P().size),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"pin",onClick:tn,get children(){return["Bookmark group…",Vn()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"danger",icon:"close",onClick:()=>{const d=P();for(const $ of Z())d.has($.session.id)&&r.tabs.close($.tabKey);N(new Set)},get children(){return["Close tabs",es()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close-small",onClick:()=>N(new Set),get children(){return["Clear",Jn()]}}),null),a}}),(()=>{var a=ts(),m=D;return typeof m=="function"?e.use(m,a):D=a,e.insert(a,e.createComponent(o.Show,{get when(){return Z().length>0},get fallback(){return go()},get children(){return e.createComponent(o.For,{get each(){return Z()},children:l=>{const d=()=>_n(l.session.id),$=()=>Y(l.session.id);return(()=>{var k=ho(),A=k.firstChild,R=A.firstChild,E=A.nextSibling,p=E.firstChild,u=p.firstChild,y=u.firstChild,B=p.nextSibling,L=B.firstChild,V=E.nextSibling,H=V.firstChild,J=H.firstChild;return k.$$contextmenu=x=>Mn(x,l.session,l.tabKey),k.addEventListener("mouseenter",()=>{me(`ses:${l.session.id}`),ue(l.session.id)}),R.$$click=x=>{x.stopPropagation(),nt(l.session.id,x.shiftKey)},E.$$click=x=>{var le;if(x.shiftKey||x.ctrlKey||x.metaKey){x.preventDefault(),nt(l.session.id,x.shiftKey);return}r.tabs.focus(l.tabKey),(le=n.onRequestClose)==null||le.call(n)},e.insert(u,e.createComponent(o.Show,{get when(){return d()==="running"},get children(){var x=ss();return x.firstChild,e.insert(x,e.createComponent(s.Icon,{name:"bolt",size:"small"}),null),x}}),y),e.insert(u,e.createComponent(o.Show,{get when(){return l.active},get children(){var x=os();return x.firstChild,e.insert(x,e.createComponent(s.Icon,{name:"status-active",size:"small"}),null),x}}),y),e.insert(y,()=>l.session.title),e.insert(L,()=>Ft(l.session.directory)),e.insert(B,e.createComponent(o.Show,{get when(){return l.active},get children(){return rs()}}),null),e.insert(B,e.createComponent(o.Show,{get when(){return l.lastModel},get children(){var x=is();return e.insert(x,()=>ls(l.lastModel)),e.effect(()=>e.setAttribute(x,"title",l.lastModel)),x}}),null),H.$$click=x=>{x.stopPropagation(),O([l.session.id],!$())},e.insert(H,e.createComponent(s.Icon,{get name(){return $()?"circle-check":"clock"},size:"small"}),J),e.insert(J,()=>$()?"Done":"TBC"),e.effect(x=>{var le=`ses:${l.session.id}`,Kt=l.session.id,gt=ve()===l.session.id?"true":"false",Et=P().has(l.session.id)?"true":"false",be=`oss-status-btn ${$()?"oss-status-done":""}`;return le!==x.e&&e.setAttribute(k,"data-nav-id",x.e=le),Kt!==x.t&&e.setAttribute(k,"data-session-id",x.t=Kt),gt!==x.a&&e.setAttribute(k,"data-active",x.a=gt),Et!==x.o&&e.setAttribute(k,"data-checked",x.o=Et),be!==x.i&&e.className(H,x.i=be),x},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),e.effect(()=>R.checked=P().has(l.session.id)),k})()}})}})),a})()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return f()==="bookmarks"},get children(){return[(()=>{var a=Xs(),m=a.firstChild,l=m.nextSibling;return e.insert(m,e.createComponent(s.TextInput,{label:"Filter bookmarked tab groups",placeholder:c?"Filter bookmarks by words in title… (Ctrl+F)":"Filter bookmarks by title…",type:"search",get value(){return I()},onInput:q,get autofocus(){return c&&f()==="bookmarks"}})),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return S()?"contrast":"neutral"},icon:"magnifying-glass",onClick:()=>se(d=>!d),get children(){return S()?"Title + sessions":"Title only"}}),null),e.insert(l,e.createComponent(o.Show,{get when(){return I().trim().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>q(""),get children(){return["Clear",Ct()]}})}}),null),a})(),(()=>{var a=ts(),m=D;return typeof m=="function"?e.use(m,a):D=a,e.insert(a,e.createComponent(o.Show,{get when(){return Pt().length>0},get fallback(){return(()=>{var l=qt();return e.insert(l,(()=>{var d=e.memo(()=>Mt().length===0);return()=>d()?'No bookmarked tab groups yet. Click "Bookmark" above, or select rows and right-click.':`No bookmarked tab groups match "${I().trim()}".`})()),l})()},get children(){return e.createComponent(o.For,{get each(){return Pt()},children:l=>(()=>{var d=wo(),$=d.firstChild,k=$.firstChild,A=k.firstChild,R=A.nextSibling,E=R.nextSibling,p=k.nextSibling,u=$.nextSibling;return d.addEventListener("mouseenter",()=>{me(`grp:${l.id}`),Ve(l.id)}),A.$$click=()=>{r.stores.bookmarks.update(y=>{const B=y.groups.find(L=>L.id===l.id);B&&(B.color=To(B.color))})},e.insert(R,()=>l.name),e.insert(E,()=>l.sessions.length),e.insert(p,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:()=>{var y;G(l.sessions,!1),(y=n.onRequestClose)==null||y.call(n)},get children(){return["Open",at()]}}),null),e.insert(p,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"repeat",onClick:()=>{var y;G(l.sessions,!0),(y=n.onRequestClose)==null||y.call(n)},get children(){return["Replace",vo()]}}),null),e.insert(p,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"close",get disabled(){return ce(l.sessions)===0},onClick:()=>Ce(l),get children(){return["Close (",e.memo(()=>ce(l.sessions)),")",es()]}}),null),e.insert(p,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"plus",onClick:()=>Te(l.id,ne()),get children(){return["Add open",bo()]}}),null),e.insert(p,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"pencil-line",onClick:()=>{Qe(l.id),Vt(l.name)},get children(){return["Rename",ko()]}}),null),e.insert(p,e.createComponent(s.Button,{size:"small",variant:"danger",icon:"trash",onClick:()=>{r.stores.bookmarks.update(y=>{y.groups=y.groups.filter(B=>B.id!==l.id)})},get children(){return["Delete",yo()]}}),null),e.insert(d,e.createComponent(o.Show,{get when(){return $n()===l.id},get children(){var y=xo(),B=y.firstChild;return e.insert(B,e.createComponent(s.TextInput,{label:"New group name",get value(){return Xt()},onInput:Vt,onSubmit:L=>{const V=L.trim();V&&(r.stores.bookmarks.update(H=>{const J=H.groups.find(x=>x.id===l.id);J&&(J.name=V,J.updatedAt=Date.now())}),Qe(null))},autofocus:!0})),e.insert(y,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!Xt().trim()},onClick:()=>{const L=Xt().trim();L&&(r.stores.bookmarks.update(V=>{const H=V.groups.find(J=>J.id===l.id);H&&(H.name=L,H.updatedAt=Date.now())}),Qe(null))},get children(){return["Save",at()]}}),null),e.insert(y,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Qe(null),get children(){return["Cancel",Ct()]}}),null),y}}),u),e.insert(u,e.createComponent(o.For,{get each(){return l.sessions},children:y=>(()=>{var B=Co(),L=B.firstChild,V=L.firstChild,H=V.nextSibling;return L.$$click=()=>{var J;G([y],!1),(J=n.onRequestClose)==null||J.call(n)},e.insert(V,()=>y.title),e.insert(H,()=>Ft(y.directory)),e.insert(B,e.createComponent(s.IconButton,{icon:"close-small",label:"Remove from group",size:"small",variant:"ghost",onClick:()=>{r.stores.bookmarks.update(J=>{const x=J.groups.find(le=>le.id===l.id);x&&(x.sessions=x.sessions.filter(le=>le.id!==y.id),x.updatedAt=Date.now())})}}),null),B})()})),e.effect(y=>{var x;var B=`grp:${l.id}`,L=l.id,V=((x=et())==null?void 0:x.id)===l.id?"true":"false",H=an(l.color),J=an(l.color);return B!==y.e&&e.setAttribute(d,"data-nav-id",y.e=B),L!==y.t&&e.setAttribute(d,"data-group-id",y.t=L),V!==y.a&&e.setAttribute(d,"data-active",y.a=V),H!==y.o&&e.setStyleProperty(A,"background",y.o=H),J!==y.i&&e.setStyleProperty(u,"border-left-color",y.i=J),y},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),d})()})}})),a})()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return c?lt():null},keyed:!0,children:a=>ln(a)}),null),t})()}const fn=n=>{var I,q,S;const s=r.sessions.current(),c=(n==null?void 0:n.id)??(s==null?void 0:s.id);if(!c){r.toast.show({variant:"default",title:"No active session to inspect"});return}const h=(I=r.servers.get(M()))==null?void 0:I.data,f=h==null?void 0:h.session.get(c),b=(n==null?void 0:n.title)??((q=f==null?void 0:f.title)==null?void 0:q.trim())??c,_=(n==null?void 0:n.directory)??(s==null?void 0:s.directory)??((S=f==null?void 0:f.location)==null?void 0:S.directory)??"",C=r.ui;r.dialogs.open(se=>{const[Q,We]=o.createSignal(!0),[T,U]=o.createSignal(null),[W,xe]=o.createSignal([]),[we,$e]=o.createSignal("");r.client.rpc(wt).prompts({sessionId:c}).then(K=>{xe(K.prompts)}).catch(K=>{U(K instanceof Error?K.message:String(K))}).finally(()=>We(!1));const de=o.createMemo(()=>{const K=we().trim().toLowerCase(),ie=W();return K?ie.filter(_e=>_e.text.toLowerCase().includes(K)):ie}),He=()=>Y(c);let pe;const pt=K=>{if(!pe||!pe.isConnected)return;const ie=pe.closest('[data-slot="dialog-content"]');!ie||!(K.target instanceof Node)||ie.contains(K.target)||(K.stopImmediatePropagation(),queueMicrotask(()=>pe==null?void 0:pe.focus({preventScroll:!0})))},$t=K=>{!pe||!pe.isConnected||(K.preventDefault(),K.stopImmediatePropagation())};return document.addEventListener("focusin",pt,!0),document.addEventListener("interactOutside.focusOutside",$t,!0),o.onCleanup(()=>{document.removeEventListener("focusin",pt,!0),document.removeEventListener("interactOutside.focusOutside",$t,!0)}),e.createComponent(C.Dialog,{title:`Prompts: ${b}`,get description(){return _?`${Ft(_)} · ${c}`:c},size:"large",get footer(){return(()=>{var K=$o(),ie=K.firstChild;return e.insert(ie,e.createComponent(C.Button,{size:"small",get variant(){return He()?"contrast":"neutral"},get icon(){return He()?"circle-check":"clock"},onClick:()=>O([c],!He()),get children(){return He()?"Marked Done":"To be continued"}}),null),e.insert(ie,e.createComponent(C.Button,{size:"small",variant:"ghost",icon:"copy",get disabled(){return W().length===0},onClick:()=>{const _e=W().map((ae,Me)=>`[#${Me+1} ${Nt(ae.timeCreated)}]
${ae.text}`).join(`

---

`);r.system.copy(_e),r.toast.show({variant:"success",title:"Copied all prompts"})},get children(){return["Copy all (",e.memo(()=>W().length),")"]}}),null),e.insert(K,e.createComponent(C.Button,{variant:"neutral",icon:"close",get onClick(){return se.close},get children(){return["Close",Ct()]}}),null),K})()},get children(){var K=So(),ie=K.firstChild,_e=ie.firstChild,ae=_e.nextSibling,Me=ae.firstChild,_t=Me.nextSibling;_t.nextSibling;var Ee=ie.nextSibling,ve=pe;return typeof ve=="function"?e.use(ve,K):pe=K,e.insert(_e,e.createComponent(C.TextInput,{label:"Filter prompts",placeholder:"Filter user prompts in this session…",type:"search",get value(){return we()},onInput:$e,autofocus:!0})),e.insert(ae,()=>de().length,Me),e.insert(ae,()=>W().length,_t),e.insert(K,e.createComponent(o.Show,{get when(){return T()},children:ue=>(()=>{var fe=_o();return fe.firstChild,e.insert(fe,ue,null),fe})()}),Ee),e.insert(Ee,e.createComponent(o.Show,{get when(){return!Q()},get fallback(){return(()=>{var ue=qt();return e.insert(ue,e.createComponent(C.Loader,{size:"normal"})),ue})()},get children(){return e.createComponent(o.Show,{get when(){return de().length>0},get fallback(){return Io()},get children(){return e.createComponent(o.For,{get each(){return de()},children:(ue,fe)=>(()=>{var me=Do(),Xe=me.firstChild,Ve=Xe.firstChild,P=Ve.firstChild,N=P.nextSibling;N.nextSibling;var Gt=Xe.nextSibling;return e.insert(Ve,()=>fe()+1,N),e.insert(Ve,()=>Nt(ue.timeCreated),null),e.insert(Xe,e.createComponent(C.IconButton,{icon:"copy",label:"Copy prompt",size:"small",variant:"ghost",onClick:()=>{r.system.copy(ue.text),r.toast.show({variant:"success",title:"Copied prompt"})}}),null),e.insert(Gt,()=>ue.text),me})()})}})}})),K}})})},Ye=(n="sessions",s)=>{je&&(je.close(),je=void 0);const c=r.ui,h=r.dialogs.open(f=>{const[b,_]=o.createSignal(null);return o.onCleanup(()=>{je===h&&(je=void 0),Ge=void 0}),e.createComponent(c.Dialog,{title:"All sessions, prompts & tab groups",description:"Browse YY/MM/DD history, mark Done/TBC, find unfinished sessions with an LLM, or right-click multi-selected tabs to bookmark into Chrome-style groups.",size:"x-large",get footer(){return(()=>{var C=Mo(),I=C.firstChild,q=I.nextSibling;return e.insert(q,e.createComponent(o.Show,{get when(){var S;return((S=b())==null?void 0:S.viewMode())==="sessions"},get children(){return e.createComponent(c.Button,{variant:"ghost",icon:"comment",onClick:()=>{var S;return(S=b())==null?void 0:S.togglePrompts()},get children(){return[e.memo(()=>{var S;return(S=b())!=null&&S.showPrompts()?"Hide prompts":"Inspect prompts"}),zo()]}})}}),null),e.insert(q,e.createComponent(c.Button,{variant:"neutral",icon:"close",get onClick(){return f.close},get children(){return["Close",Ct()]}}),null),e.insert(q,e.createComponent(o.Show,{get when(){var S;return(((S=b())==null?void 0:S.checkedCount())??0)>0},get fallback(){return e.createComponent(o.Show,{get when(){var S;return((S=b())==null?void 0:S.viewMode())==="sessions"},get children(){return e.createComponent(c.Button,{variant:"contrast",icon:"arrow-up-right",get disabled(){var S;return!((S=b())!=null&&S.selectedItem())},onClick:()=>{var S;return(S=b())==null?void 0:S.openSelected()},get children(){return["Open session",at()]}})}})},get children(){return e.createComponent(c.Button,{variant:"contrast",icon:"arrow-up-right",onClick:()=>{var S;return(S=b())==null?void 0:S.openChecked()},get children(){return["Open ",e.memo(()=>{var S;return(S=b())==null?void 0:S.checkedCount()})," selected",at()]}})}}),null),C})()},get children(){return e.createComponent(mn,{variant:"dialog",initialView:n,initialBookmarkDraft:s,get onRequestClose(){return f.close},registerInlineTrigger:C=>{Ge=C},renderFooterActions:C=>_(()=>C)})}})});je=h},[jt,gn]=o.createSignal(null),hn=()=>{var c;const n=document.querySelectorAll("main");for(const h of n){const f=h.parentElement;if(f&&f.classList.contains("flex-row")){f!==jt()&&gn(f);return}}const s=(c=n[0])==null?void 0:c.parentElement;s&&s!==jt()&&gn(s)},vn=new MutationObserver(()=>hn());vn.observe(document.body,{childList:!0,subtree:!0}),hn(),o.onCleanup(()=>vn.disconnect());const cs=n=>{n.preventDefault();const s=n.clientX,c=r.stores.explorer.value.width,h=b=>{const _=Math.min(640,Math.max(260,c+(b.clientX-s)));r.stores.explorer.update(C=>{C.width=_})},f=()=>{window.removeEventListener("mousemove",h,!0),window.removeEventListener("mouseup",f,!0)};window.addEventListener("mousemove",h,!0),window.addEventListener("mouseup",f,!0)},St=()=>{r.stores.explorer.update(n=>{n.open=!n.open})};r.add(re.Slot,{at:"window.bottom",render:()=>[e.createComponent(o.Show,{get when(){return e.memo(()=>!r.dialogs.active())()?lt():null},keyed:!0,children:n=>ln(n)}),e.createComponent(o.Show,{get when(){return jt()},keyed:!0,children:n=>e.createComponent(e.Portal,{mount:n,ref:s=>{s.className="oss-portal-left"},get children(){return e.createComponent(o.Show,{get when(){return r.stores.explorer.value.open},get fallback(){return(()=>{var s=Bo();return s.$$click=St,e.insert(s,e.createComponent(r.ui.Icon,{name:"chevron-double-right",size:"small"})),s})()},get children(){var s=Po(),c=s.firstChild,h=c.firstChild,f=h.firstChild,b=f.firstChild,_=f.nextSibling,C=c.nextSibling;return e.insert(f,e.createComponent(r.ui.Icon,{name:"calendar",size:"small"}),b),e.insert(_,e.createComponent(r.ui.IconButton,{icon:"outline-expand",label:"Open full dialog (Ctrl+Shift+K)",size:"small",variant:"ghost",onClick:()=>Ye("sessions")}),null),e.insert(_,e.createComponent(r.ui.IconButton,{icon:"chevron-left",label:"Collapse explorer (Ctrl+Shift+E)",size:"small",variant:"ghost",onClick:St}),null),e.insert(c,e.createComponent(mn,{variant:"pane",registerInlineTrigger:I=>{ct=I}}),null),C.$$mousedown=cs,e.effect(I=>e.setStyleProperty(s,"width",`${Math.min(640,Math.max(260,r.stores.explorer.value.width))}px`)),s}})}})})]}),r.add(re.Command,()=>({id:"inspect-current-session",title:"Inspect prompts of current session",description:"View and search all user prompts sent in the active session",keywords:"prompts inspect current session history",section:"session",bind:"alt+i",editable:!0,enabled:!!r.sessions.current(),run:()=>fn()})),r.add(re.Command,()=>({id:"toggle-explorer",title:"Toggle left session explorer",description:"Show or collapse the persistent left YY/MM/DD session explorer pane",keywords:"sidebar explorer left pane tree sessions",section:"navigation",bind:"mod+shift+e",featured:!0,run:St})),r.add(re.Command,()=>({id:"search",title:"Search all sessions & prompts",description:"Full-text search across all past sessions, user prompts, and bookmarked tab groups",keywords:"history past sessions prompts search fts unfinished",section:"navigation",bind:"mod+shift+k",slash:{name:"history"},featured:!0,run:()=>Ye("sessions")})),r.add(re.Command,()=>({id:"bookmark-open-tabs",title:"Bookmark open sessions as tab group",description:"Save all currently open session tabs into a named Chrome-style tab group",keywords:"bookmark tab group save open sessions",section:"navigation",run:()=>Ye("bookmarks",ne())})),r.add(re.Command,()=>({id:"open-bookmark-group",title:"Bookmarked tab groups (open or create)",description:"Open, create, rename, or manage saved Chrome-style tab groups",keywords:"bookmark tab group open create restore",section:"navigation",bind:"mod+shift+b",run:()=>{const n=r.stores.bookmarks.value.groups;Ye("bookmarks",n.length===0?ne():void 0)}})),r.add(re.TitlebarItem,()=>({id:"explorer",icon:"layout-left",label:r.stores.explorer.value.open?"Hide explorer":"Explorer",title:"Toggle left session explorer pane (Ctrl+Shift+E)",pressed:r.stores.explorer.value.open,run:St})),r.add(re.TitlebarItem,()=>({id:"search",icon:"magnifying-glass",label:Ke().size>0?`All sessions (${Ke().size} tabs)`:"All sessions",title:"Search all past sessions, prompts & bookmarked tab groups (Ctrl+Shift+K)",run:()=>Ye(Ke().size>0?"openTabs":"sessions")}))},main(r){if(process.platform==="darwin")return;const M=Ne.Menu.getApplicationMenu(),X=Ne.Menu.buildFromTemplate([{label:"View",submenu:[{role:"reload",accelerator:"Ctrl+R"},{role:"toggleDevTools",accelerator:"Ctrl+Shift+I"},{role:"togglefullscreen",accelerator:"F11"}]}]);Ne.Menu.setApplicationMenu(X);const Y=new Map,O=j=>{if(j.isDestroyed()||Y.has(j))return;j.setMenuBarVisibility(!1);const G=(De,ce)=>{ce.control&&!ce.meta&&!ce.alt&&!ce.shift&&ce.key.toLowerCase()==="w"&&j.webContents.setIgnoreMenuShortcuts(!0)};j.webContents.on("before-input-event",G),Y.set(j,()=>{j.isDestroyed()||j.webContents.off("before-input-event",G)})};for(const j of Ne.BrowserWindow.getAllWindows())O(j);const te=(j,G)=>O(G);Ne.app.on("browser-window-created",te),r.log.write("info","opencode-san main: disabled Electron default Ctrl+W window-close accelerator"),r.onCleanup(()=>{Ne.app.off("browser-window-created",te);for(const j of Y.values())j();Y.clear(),Ne.Menu.setApplicationMenu(M)})}});e.delegateEvents(["contextmenu","click","keydown","mousedown"]);exports.default=Fo;
