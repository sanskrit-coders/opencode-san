"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),j=require("effect"),Ge=require("electron"),i=require("solid-js"),re=require("@opencode/plugin/gui"),qs=require("@opencode/plugin/gui/review"),Ns=require("@opencode/plugin/rpc"),Ye=Ns.Rpc.define({id:"opencode-san.session-search",methods:{search:{input:{type:"object",properties:{query:{type:"string"},directory:{type:"string"},includeArchived:{type:"boolean"},includeEphemeral:{type:"boolean"},onlySessionIds:{type:"array",items:{type:"string"}},excludeSessionIds:{type:"array",items:{type:"string"}},limit:{type:"integer"},offset:{type:"integer"}},required:["query"],additionalProperties:!1},output:{type:"object",properties:{total:{type:"integer"},indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},items:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},title:{type:"string"},directory:{type:"string"},timeCreated:{type:"integer"},timeUpdated:{type:"integer"},archived:{type:"boolean"},outcome:{type:"string"},lastModel:{type:"string"},matchSource:{type:"string"},snippet:{type:"string"},promptCount:{type:"integer"}},required:["sessionId","title","directory","timeCreated","timeUpdated","archived","outcome","lastModel","matchSource","snippet","promptCount"],additionalProperties:!1}}},required:["total","indexedSessions","indexedPrompts","items"],additionalProperties:!1}},prompts:{input:{type:"object",properties:{sessionId:{type:"string"}},required:["sessionId"],additionalProperties:!1},output:{type:"object",properties:{sessionId:{type:"string"},prompts:{type:"array",items:{type:"object",properties:{messageId:{type:"string"},timeCreated:{type:"integer"},text:{type:"string"}},required:["messageId","timeCreated","text"],additionalProperties:!1}}},required:["sessionId","prompts"],additionalProperties:!1}},refresh:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},syncedMs:{type:"integer"}},required:["indexedSessions","indexedPrompts","syncedMs"],additionalProperties:!1}},findUnfinished:{input:{type:"object",properties:{excludeSessionIds:{type:"array",items:{type:"string"}},directory:{type:"string"},includeArchived:{type:"boolean"},limit:{type:"integer"}},additionalProperties:!1},output:{type:"object",properties:{scanned:{type:"integer"},model:{type:"string"},matches:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},reason:{type:"string"}},required:["sessionId","reason"],additionalProperties:!1}}},required:["scanned","model","matches"],additionalProperties:!1}}},events:{}});var Os=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Find in session</span></span><span class=oss-kbd>Ctrl+F"),js=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Inspect session prompts</span></span><span class=oss-kbd>Alt+I"),rs=e.template("<div class=oss-ctx-sep>"),Gs=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Copy"),Ys=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label></div><button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Search all sessions…</span></span><span class=oss-kbd>Ctrl+Shift+K"),Us=e.template("<div class=oss-ctx-label>Add to tab group"),Ws=e.template("<button type=button class=oss-ctx-item><span>Open "),Hs=e.template("<button type=button class=oss-ctx-item><span>Close <!> open tab(s)"),Xs=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label> <!> selected</div><button type=button class=oss-ctx-item><span>Bookmark to new tab group…</span></button><div class=oss-ctx-sep></div><button type=button class=oss-ctx-item><span>"),Vs=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px;overflow:hidden><span class=oss-dot></span><span style=overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span></span><span style=opacity:0.6;font-size:11px>"),Qs=e.template("<span class=oss-gchip><span class=oss-dot></span><span>"),Js=e.template("<span class=oss-kbd>Alt+1"),Zs=e.template("<span class=oss-kbd>Alt+2"),eo=e.template("<span class=oss-kbd>Alt+3"),to=e.template("<span class=oss-kbd>Alt+B"),is=e.template("<span class=oss-kbd>Alt+U"),no=e.template("<span class=oss-kbd>Alt+S"),so=e.template("<span class=oss-kbd>Alt+P"),oo=e.template("<span class=oss-kbd>Alt+H"),ro=e.template("<span class=oss-kbd>Alt+E"),io=e.template("<span class=oss-kbd>Ctrl+R"),ao=e.template("<div class=oss-toolbar><div class=oss-search-wrap></div><div class=oss-controls>"),lt=e.template("<span class=oss-kbd>Enter"),as=e.template("<span class=oss-kbd>Alt+G"),lo=e.template("<span class=oss-kbd>Alt+M"),co=e.template("<span class=oss-kbd>Alt+T"),ls=e.template("<span class=oss-kbd>Alt+0"),cs=e.template("<div class=oss-bulk-bar><span><strong></strong> selected"),ds=e.template("<span class=oss-kbd>Ctrl+A"),po=e.template("<div class=oss-meta-bar><span></span><div style=display:flex;align-items:center;gap:6px>"),uo=e.template("<span class=oss-kbd>Alt+L"),mo=e.template("<div class=oss-footer-row>"),fo=e.template("<div class=oss-preview-list>"),ho=e.template("<div class=oss-preview><div style=display:flex;align-items:center;justify-content:space-between;gap:6px><span style=font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap>"),go=e.template("<div class=oss-body><div class=oss-list tabindex=-1>"),vo=e.template("<div class=oss-meta-bar><span>Select multiple &amp; <strong>right-click</strong> to bookmark into a group."),ps=e.template("<span class=oss-kbd>Alt+C"),us=e.template("<div class=oss-list tabindex=-1>"),_t=e.template("<span class=oss-kbd>Esc"),bo=e.template('<div class=oss-toolbar><div class="oss-search-wrap oss-bookmark-search-wrap"></div><div class=oss-controls>'),yo=e.template("<div tabindex=-1><div class=oss-nav-tabs><div class=oss-nav-pills>"),ko=e.template("<div class=oss-inline-box><span style=font-size:12px;font-weight:600>Save <!> session(s):</span><div class=oss-inline-input-wrap>"),wo=e.template("<div class=oss-llm-bar><span>LLM: <strong></strong> unfinished (<!> scanned)"),xo=e.template("<div class=oss-empty>Failed: "),Yt=e.template("<div class=oss-empty>"),Co=e.template("<div class=oss-empty>No sessions matched the current filter."),hn=e.template("<div class=oss-tree-children>"),ms=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label>/</span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),So=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><input type=checkbox class=oss-check><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label></span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),fs=e.template('<span class=oss-active-icon title="Running right now"><span class="oss-dot oss-dot-running">'),$o=e.template('<span class=oss-active-icon title="Needs approval or input"><span class="oss-dot oss-dot-attention">'),hs=e.template('<span class=oss-active-icon title="Current active tab"><span class="oss-dot oss-dot-open">'),_o=e.template('<span class=oss-active-icon title="Open in a tab"><span class="oss-dot oss-dot-open">'),Io=e.template('<span class="oss-badge oss-badge-running">running'),Do=e.template('<span class="oss-badge oss-badge-attention">needs input'),gs=e.template('<span class="oss-badge oss-badge-model">'),zo=e.template("<span class=oss-badge>archived"),Po=e.template("<span class=oss-badge>failed"),Ao=e.template("<div class=oss-snippet>"),Mo=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div><span class=oss-row-date></span></div><div class=oss-row-sub><span class=oss-dir></span><span class=oss-badge>p</span></div></button><div class=oss-row-actions><button type=button><span>"),To=e.template('<span class="oss-badge oss-badge-llm">LLM: '),Bo=e.template("<div class=oss-empty>No user prompts recorded."),Eo=e.template("<div class=oss-prompt-card><div class=oss-prompt-time></div><div>"),Ko=e.template("<div class=oss-empty>No session tabs currently open."),Lo=e.template('<span class="oss-badge oss-badge-open">current'),Ro=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div></div><div class=oss-row-sub><span class=oss-dir></span></div></button><div class=oss-row-actions><button type=button><span>"),Fo=e.template("<span class=oss-row-date>"),qo=e.template("<span class=oss-kbd>Shift+Enter"),No=e.template("<span class=oss-kbd>Alt+="),Oo=e.template("<span class=oss-kbd>F2"),jo=e.template("<span class=oss-kbd>Del"),Go=e.template("<div class=oss-inline-box><div class=oss-inline-input-wrap>"),Yo=e.template('<div class=oss-group-card><div class=oss-group-hdr><div class=oss-group-title-row><button type=button class=oss-group-pill title="Cycle group color"></button><strong style=font-size:13px></strong><span class=oss-badge></span></div><div style=display:flex;gap:4px;flex-wrap:wrap></div></div><div class=oss-group-items>'),Uo=e.template("<div class=oss-group-item><button type=button class=oss-group-item-btn><span style=font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span><span class=oss-dir style=font-size:10.5px;opacity:0.65>"),Wo=e.template("<span class=oss-row-date style=margin-left:auto>"),Ho=e.template("<div class=oss-root tabindex=-1><div class=oss-toolbar><div class=oss-search-wrap></div><span style=font-size:12px;opacity:0.7> / <!> prompts</span></div><div class=oss-preview-list>"),Xo=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><div style=display:flex;gap:6px>"),Vo=e.template("<div class=oss-empty>Failed to load prompts: "),Qo=e.template("<div class=oss-empty>No matching prompts in this session."),Jo=e.template("<div class=oss-prompt-card><div class=oss-prompt-time style=display:flex;justify-content:space-between;align-items:center><span>#<!> · </span></div><div>"),Zo=e.template("<span class=oss-kbd>Alt+I"),er=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><span style=font-size:12px;opacity:0.68>↑/↓ navigate · Ctrl+Tab tabs · Space check · Enter open · Ctrl+F find · Esc clear</span><div style=display:flex;gap:8px>"),tr=e.template("<span style=display:inline-flex;align-items:center>"),nr=e.template('<aside class=oss-explorer-aside><div class=oss-explorer-inner><div class=oss-explorer-hdr><span class=oss-explorer-title><span>Session Explorer</span></span><div style=display:flex;align-items:center;gap:2px></div></div></div><div class=oss-explorer-resizer title="Drag to resize">'),sr=e.template('<button type=button class=oss-explorer-rail title="Expand left Session Explorer (Ctrl+Shift+E)">');const or=`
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
`,Ue=[{id:"blue",label:"Steel",hex:"#3b82f6"},{id:"green",label:"Sage",hex:"#22c55e"},{id:"orange",label:"Copper",hex:"#f97316"},{id:"purple",label:"Iris",hex:"#8b5cf6"},{id:"pink",label:"Rose",hex:"#ec4899"},{id:"amber",label:"Amber",hex:"#eab308"}];function It(o){var M;return((M=Ue.find(H=>H.id===o))==null?void 0:M.hex)??Ue[0].hex}function rr(o){const M=Ue.findIndex(H=>H.id===o);return Ue[(M+1)%Ue.length].id}const ir=j.Schema.Struct({server:j.Schema.String,id:j.Schema.String}),ar=j.Schema.Struct({server:j.Schema.String,id:j.Schema.String,title:j.Schema.String,directory:j.Schema.String}),lr=j.Schema.Struct({id:j.Schema.String,name:j.Schema.String,color:j.Schema.String,updatedAt:j.Schema.Number,sessions:j.Schema.Array(ar)}),cr=re.Plugin.define({stores:{sessionTabs:re.Store.global(j.Schema.Struct({open:j.Schema.Array(ir),activeId:j.Schema.String}),{open:[],activeId:""}),bookmarks:re.Store.global(j.Schema.Struct({groups:j.Schema.Array(lr)}),{groups:[]}),doneSessions:re.Store.global(j.Schema.Struct({ids:j.Schema.Array(j.Schema.String)}),{ids:[]}),explorer:re.Store.global(j.Schema.Struct({open:j.Schema.Boolean,width:j.Schema.Number}),{open:!0,width:360})}});function Ht(o){return String(o).padStart(2,"0")}function dr(o){const M=new Map;for(const X of o){const G=new Date(X.timeUpdated||X.timeCreated),ie=String(G.getFullYear()),U=ie.slice(-2),V=Ht(G.getMonth()+1),ze=Ht(G.getDate()),pe=U,Se=`${U}/${V}`,We=`${U}/${V}/${ze}`;let ae=M.get(pe);ae||(ae={yy:U,fullYear:ie,months:new Map,count:0},M.set(pe,ae)),ae.count++;let $e=ae.months.get(Se);if(!$e){const Ke=G.toLocaleDateString(void 0,{month:"short"});$e={mm:V,monthName:Ke,days:new Map,count:0},ae.months.set(Se,$e)}$e.count++;let Ee=$e.days.get(We);if(!Ee){const Ke=G.toLocaleDateString(void 0,{weekday:"short"});Ee={dd:ze,weekday:Ke,items:[]},$e.days.set(We,Ee)}Ee.items.push(X)}const H=[];for(const[X,G]of M){const ie=[];for(const[U,V]of G.months){const ze=[];for(const[pe,Se]of V.days)ze.push({key:pe,dd:Se.dd,weekday:Se.weekday,items:Se.items});ie.push({key:U,mm:V.mm,monthName:V.monthName,days:ze,count:V.count})}H.push({key:X,yy:G.yy,fullYear:G.fullYear,months:ie,count:G.count})}return H}function Ut(o){if(!o)return"";const M=new Date(o),H=new Date;return M.getFullYear()===H.getFullYear()&&M.getMonth()===H.getMonth()&&M.getDate()===H.getDate()?M.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):M.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function vs(o){if(!o)return"";const M=new Date(o),H=new Date,X=M.getFullYear()===H.getFullYear();return M.toLocaleString(void 0,{month:"short",day:"numeric",...X?{}:{year:"numeric"},hour:"2-digit",minute:"2-digit"})}function Wt(o){return o.replace(/^\/home\/[^/]+/,"~")}function bs(o){if(!o)return"";const M=o.indexOf("/");return M>=0?o.slice(M+1):o}function pr(o,M,H){const X=M.trim().toLowerCase().split(/\s+/).filter(Boolean);if(X.length===0)return!0;const G=H?`${o.name} ${o.sessions.map(ie=>ie.title).join(" ")}`.toLowerCase():o.name.toLowerCase();return X.every(ie=>G.includes(ie))}function ur(o){return[...o].sort((M,H)=>(H.updatedAt??0)-(M.updatedAt??0))}const mr=re.Plugin.define({...cr,setup(o){o.add(re.Style,or);const M=()=>o.servers.list().find(n=>{var s;return(s=o.servers.get(n))==null?void 0:s.builtin})??"sidecar",H=i.createMemo(()=>new Set(o.stores.doneSessions.value.ids)),X=n=>H().has(n),G=(n,s)=>{n.length!==0&&o.stores.doneSessions.update(f=>{const m=new Set(f.ids);for(const g of n)s?m.add(g):m.delete(g);f.ids=[...m]})};let ie=!1,U="";i.createEffect(()=>{if(!o.layout.ready()||!o.stores.sessionTabs.ready()||o.servers.list().length===0)return;const s=o.tabs.list();if(!ie){ie=!0;const b=o.stores.sessionTabs.value;if(b.open.length>0){const x=new Set(s.map(y=>{var T;return(T=y.session)==null?void 0:T.id}).filter(y=>!!y)),_=M();for(const y of b.open){if(x.has(y.id))continue;const T=o.servers.get(y.server)?y.server:_;o.tabs.open({server:T,id:y.id},{focus:b.activeId===y.id})}return}}const f=[];let m="";for(const b of s)b.session&&(f.push({server:b.session.server.id,id:b.session.id}),b.active&&(m=b.session.id));const g=JSON.stringify({open:f,activeId:m});g!==U&&(U=g,o.stores.sessionTabs.set({open:f,activeId:m}))});const V=(n,s=!1)=>{if(n.length===0)return;const f=M();if(s){const m=new Set(n.map(g=>g.id));for(const g of o.tabs.list())g.session&&!m.has(g.session.id)&&o.tabs.close(g.key)}n.forEach((m,g)=>{const b=m.server&&o.servers.get(m.server)?m.server:f;o.tabs.open({server:b,id:m.id},{focus:g===n.length-1})})},ze=i.createMemo(()=>{const n=new Set;for(const s of o.tabs.list())s.session&&n.add(s.session.id);return n}),pe=n=>{const s=ze();let f=0;for(const m of n)s.has(m.id)&&f++;return f},Se=n=>{const s=new Set(n.sessions.map(m=>m.id));let f=0;for(const m of o.tabs.list())m.session&&s.has(m.session.id)&&(o.tabs.close(m.key),f++);o.toast.show({variant:f>0?"success":"default",title:f>0?`Closed ${f} tab(s) from "${n.name}"`:`No open tabs in "${n.name}"`})},We=n=>{var m,g,b,x,_;if(!n.session)return;const s=((m=o.servers.get(n.session.server.id))==null?void 0:m.data)??((g=o.servers.get(M()))==null?void 0:g.data),f=s==null?void 0:s.session.get(n.session.id);return{server:n.session.server.id,id:n.session.id,title:((b=f==null?void 0:f.title)==null?void 0:b.trim())||n.session.id,directory:((x=n.session.location)==null?void 0:x.directory)||((_=f==null?void 0:f.location)==null?void 0:_.directory)||""}},ae=()=>{const n=[],s=new Set;for(const f of o.tabs.list()){const m=We(f);!m||s.has(m.id)||(s.add(m.id),n.push(m))}return n},$e=n=>{if(n.length===0)return"Tab group";const s=new Set(n.map(f=>f.directory).filter(Boolean));if(s.size===1){const m=[...s][0].split("/").filter(Boolean).pop();if(m)return m}return n[0].title.slice(0,40)||"Tab group"},Ee=(n,s)=>{const f=n.trim();if(!f||s.length===0)return!1;const m=Ue[o.stores.bookmarks.value.groups.length%Ue.length].id,g={id:`grp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:f,color:m,updatedAt:Date.now(),sessions:s.map(b=>({...b}))};return o.stores.bookmarks.update(b=>{b.groups.unshift(g)}),o.toast.show({variant:"success",title:`Saved tab group "${g.name}"`,description:`${s.length} session${s.length===1?"":"s"}`}),!0},Ke=(n,s)=>{if(s.length===0)return;let f="",m=0;o.stores.bookmarks.update(g=>{const b=g.groups.find(_=>_.id===n);if(!b)return;f=b.name;const x=new Set(b.sessions.map(_=>_.id));for(const _ of s)x.has(_.id)||(b.sessions.push({..._}),x.add(_.id),m++);b.updatedAt=Date.now()}),f&&o.toast.show({variant:"success",title:`Updated "${f}"`,description:m>0?`Added ${m} session(s)`:"All selected sessions were already in this group"})},[ct,Dt]=i.createSignal(null),me=()=>Dt(null);let He,Xe,dt;const gn=n=>{const s=Math.min(n.x,Math.max(8,window.innerWidth-270)),f=Math.min(n.y,Math.max(8,window.innerHeight-320));if(n.source==="main"){const x=n.selectedText?n.selectedText.length>26?`${n.selectedText.slice(0,26)}…`:n.selectedText:"",_=(y,T=0)=>{const z=document.querySelector('[data-component="timeline-search-bar"] input');z?(z.value=y,z.dispatchEvent(new Event("input",{bubbles:!0})),z.focus(),z.select()):T<6&&requestAnimationFrame(()=>_(y,T+1))};return(()=>{var y=Ys(),T=y.firstChild,z=T.nextSibling,I=z.firstChild,ee=I.firstChild;return y.$$contextmenu=W=>W.preventDefault(),e.setStyleProperty(y,"left",`${s}px`),e.setStyleProperty(y,"top",`${f}px`),e.insert(T,x?`Search “${x}”`:"Main pane"),e.insert(y,e.createComponent(i.Show,{get when(){return n.hasCurrentSession},get children(){var W=Os(),P=W.firstChild,N=P.firstChild;return W.$$click=()=>{const Q=n.selectedText;me(),o.commands.run("session.search"),Q&&requestAnimationFrame(()=>_(Q))},e.insert(P,e.createComponent(o.ui.Icon,{name:"magnifying-glass",size:"small"}),N),W}}),z),z.$$click=()=>{const W=n.selectedText;me(),Re("sessions",void 0,W||void 0)},e.insert(I,e.createComponent(o.ui.Icon,{name:"magnifying-glass",size:"small"}),ee),e.insert(y,e.createComponent(i.Show,{get when(){return n.hasCurrentSession},get children(){var W=js(),P=W.firstChild,N=P.firstChild;return W.$$click=()=>{const Q=n.selectedText;me(),Xt(void 0,Q||void 0)},e.insert(P,e.createComponent(o.ui.Icon,{name:"comment",size:"small"}),N),W}}),null),e.insert(y,e.createComponent(i.Show,{get when(){return n.selectedText},get children(){return[rs(),(()=>{var W=Gs(),P=W.firstChild,N=P.firstChild;return W.$$click=()=>{o.system.copy(n.selectedText),me()},e.insert(P,e.createComponent(o.ui.Icon,{name:"copy",size:"small"}),N),W})()]}}),null),y})()}const m=o.stores.bookmarks.value.groups,g=n.sessions.length,b=n.sessions.every(x=>X(x.id));return(()=>{var x=Xs(),_=x.firstChild,y=_.firstChild,T=y.nextSibling;T.nextSibling;var z=_.nextSibling;z.firstChild;var I=z.nextSibling,ee=I.nextSibling,W=ee.firstChild;return x.$$contextmenu=P=>P.preventDefault(),e.setStyleProperty(x,"left",`${s}px`),e.setStyleProperty(x,"top",`${f}px`),e.insert(_,g,y),e.insert(_,g===1?"session":"sessions",T),z.$$click=()=>{const P=n.sessions,N=n.onDone;me(),n.source==="dialog"&&o.dialogs.active()&&Xe?Xe(P,N):(n.source==="pane"||o.stores.explorer.value.open)&&dt?dt(P,N):(Re("bookmarks",P),N==null||N())},e.insert(z,e.createComponent(o.ui.Icon,{name:"plus",size:"small"}),null),e.insert(x,e.createComponent(i.Show,{get when(){return m.length>0},get children(){return[rs(),Us(),e.createComponent(i.For,{each:m,children:P=>(()=>{var N=Vs(),Q=N.firstChild,de=Q.firstChild,_e=de.nextSibling,we=Q.nextSibling;return N.$$click=()=>{var ve;Ke(P.id,n.sessions),(ve=n.onDone)==null||ve.call(n),me()},e.insert(_e,()=>P.name),e.insert(we,()=>P.sessions.length),e.effect(ve=>e.setStyleProperty(de,"background",It(P.color))),N})()})]}}),I),e.insert(x,e.createComponent(i.Show,{get when(){return n.showOpenAction},get children(){var P=Ws(),N=P.firstChild;return N.firstChild,P.$$click=()=>{var Q;V(n.sessions,!1),(Q=n.onDone)==null||Q.call(n),me()},e.insert(N,g>1?`${g} sessions`:"session",null),P}}),ee),e.insert(x,e.createComponent(i.Show,{get when(){return e.memo(()=>!!(n.showCloseTabsAction&&n.tabKeys))()&&n.tabKeys.length>0},get children(){var P=Hs(),N=P.firstChild,Q=N.firstChild,de=Q.nextSibling;return de.nextSibling,P.$$click=()=>{var _e;for(const we of n.tabKeys??[])o.tabs.close(we);(_e=n.onDone)==null||_e.call(n),me()},e.insert(N,()=>n.tabKeys.length,de),P}}),ee),ee.$$click=()=>{G(n.sessions.map(P=>P.id),!b),me()},e.insert(W,b?"Mark as To be continued":"Mark as Done"),x})()},[Le,Ve]=i.createSignal(new Set);let pt;i.createEffect(()=>{const n=Le();document.querySelectorAll("[data-titlebar-tab-slot][data-tab-key]").forEach(f=>{const m=f.dataset.tabKey;m&&n.has(m)?f.setAttribute("data-oss-tab-selected","true"):f.removeAttribute("data-oss-tab-selected")})});const vn=n=>{var f;const s=n.target;ct()&&!((f=s==null?void 0:s.closest)!=null&&f.call(s,".oss-ctx-menu"))&&me()},bn=n=>{var g,b,x;if(n.button!==0)return;const s=n.target,f=(g=s==null?void 0:s.closest)==null?void 0:g.call(s,"[data-titlebar-tab-slot][data-tab-key]");if(!f){Le().size>0&&!((b=s==null?void 0:s.closest)!=null&&b.call(s,".oss-ctx-menu"))&&Ve(new Set);return}const m=f.dataset.tabKey;if(m)if(n.ctrlKey||n.metaKey)n.preventDefault(),n.stopPropagation(),Ve(_=>{const y=new Set(_);return y.has(m)?y.delete(m):y.add(m),y}),pt=m;else if(n.shiftKey){n.preventDefault(),n.stopPropagation();const _=o.tabs.list().map(I=>I.key),y=pt??((x=o.tabs.list().find(I=>I.active))==null?void 0:x.key)??m,T=_.indexOf(y),z=_.indexOf(m);if(T!==-1&&z!==-1){const[I,ee]=T<=z?[T,z]:[z,T];Ve(new Set(_.slice(I,ee+1)))}else Ve(new Set([m]));pt=m}else Le().size>0&&Ve(new Set),pt=m},yn=n=>{var T;const s=n.target,f=(T=s==null?void 0:s.closest)==null?void 0:T.call(s,"[data-titlebar-tab-slot][data-tab-key]");if(!f)return;const m=f.dataset.tabKey;if(!m)return;const g=Le(),b=g.size>0&&g.has(m)?[...g]:n.ctrlKey||n.metaKey||n.shiftKey?[m]:[];if(b.length===0)return;const x=new Map(o.tabs.list().map(z=>[z.key,z])),_=[],y=[];for(const z of b){const I=x.get(z),ee=I?We(I):void 0;ee&&(_.push(ee),y.push(z))}_.length!==0&&(n.preventDefault(),n.stopPropagation(),Dt({x:n.clientX,y:n.clientY,source:"tabbar",sessions:_,tabKeys:y,showCloseTabsAction:!0,onDone:()=>Ve(new Set)}))},kn=n=>{var m,g,b;if(n.defaultPrevented)return;const s=n.target;if(!((m=s==null?void 0:s.closest)!=null&&m.call(s,"main"))||s.closest('.oss-ctx-menu, .oss-explorer-aside, [data-slot="dialog-content"], [data-corvu-menu-content], [role="menu"], [data-component="terminal"], #browser-panel')||s.closest("img, video, a[href]")||s.isContentEditable||s.closest('input, textarea, select, [contenteditable="true"], [contenteditable=""]'))return;const f=((b=(g=window.getSelection())==null?void 0:g.toString())==null?void 0:b.trim())??"";n.preventDefault(),n.stopPropagation(),Dt({x:n.clientX,y:n.clientY,source:"main",selectedText:f,hasCurrentSession:!!o.sessions.current()})},wn=n=>{n.key==="Escape"&&ct()&&me()};document.addEventListener("pointerdown",vn,!0),document.addEventListener("click",bn,!0),document.addEventListener("contextmenu",yn,!0),document.addEventListener("contextmenu",kn,!1),document.addEventListener("keydown",wn,!0),i.onCleanup(()=>{document.removeEventListener("pointerdown",vn,!0),document.removeEventListener("click",bn,!0),document.removeEventListener("contextmenu",yn,!0),document.removeEventListener("contextmenu",kn,!1),document.removeEventListener("keydown",wn,!0)});function xn(n){var Gn,Yn,Un;const s=o.ui,f=n.variant==="dialog",m=()=>{var t;return(t=o.sessions.current())==null?void 0:t.directory},[g,b]=i.createSignal(n.initialView??"sessions"),[x,_]=i.createSignal(n.initialQuery??""),[y,T]=i.createSignal(""),[z,I]=i.createSignal(!1),[ee,W]=i.createSignal(!1),[P,N]=i.createSignal(!1),[Q,de]=i.createSignal("tbc"),[_e,we]=i.createSignal(500),[ve,At]=i.createSignal(null),[Qe,Fe]=i.createSignal(!0),[ue,ut]=i.createSignal(!1),[Mt,Y]=i.createSignal(!1),[O,xe]=i.createSignal(null),[Pe,fe]=i.createSignal(null),[be,Ae]=i.createSignal(void 0),[Ie,J]=i.createSignal(void 0),[Me,mt]=i.createSignal(void 0),[B,F]=i.createSignal(new Set),[Qt,ft]=i.createSignal(void 0),[ht,_n]=i.createSignal(!1),[In,Dn]=i.createSignal(!1),[zn,Jt]=i.createSignal([]),[Cs,Ss]=i.createSignal(0),[$s,qe]=i.createSignal({}),[Zt,Pn]=i.createSignal("auto"),[An,gt]=i.createSignal(n.initialBookmarkDraft&&n.initialBookmarkDraft.length>0?{sessions:n.initialBookmarkDraft}:null),[en,Mn]=i.createSignal(n.initialBookmarkDraft&&n.initialBookmarkDraft.length>0?$e(n.initialBookmarkDraft):""),[Tn,Je]=i.createSignal(null),[tn,nn]=i.createSignal("");let le,A,vt,Ne=null,Tt=0,Bt=0;const _s=()=>{queueMicrotask(()=>{const t=vt==null?void 0:vt.querySelector("input");t==null||t.focus({preventScroll:!0}),t==null||t.select()})},Ze=(t,r)=>{if(t.length===0){o.toast.show({variant:"default",title:"No sessions selected to bookmark"});return}Mn($e(t)),gt({sessions:t,onSaved:r}),_s()};(Gn=n.registerInlineTrigger)==null||Gn.call(n,Ze),i.onCleanup(()=>{f&&Xe===Ze?Xe=void 0:!f&&dt===Ze&&(dt=void 0)});const Bn=i.createMemo(()=>{var l;const t=o.servers.get(M()),r=t==null?void 0:t.data,u=new Set,v=new Set;if(r){for(const c of r.session.active())u.add(r.session.root(c));for(const c of r.session.permission.sessions())v.add(r.session.root(c));for(const c of r.session.form.sessions())v.add(r.session.root(c))}const a=new Set;let d;for(const c of o.tabs.list()){const k=(l=c.session)==null?void 0:l.id;if(!k)continue;const C=r?r.session.root(k):k;a.add(C),c.active&&(d=C)}return{runningRoots:u,attentionRoots:v,openTabs:a,focusedSessionId:d}}),En=t=>{const r=Bn();return r.attentionRoots.has(t)?"attention":r.runningRoots.has(t)?"running":r.focusedSessionId===t?"focused":r.openTabs.has(t)?"open":"idle"},Ce=i.createMemo(()=>{var t;return((t=ve())==null?void 0:t.items)??[]}),Et=i.createMemo(()=>dr(Ce())),Kt=i.createMemo(()=>ur(o.stores.bookmarks.value.groups)),Is=i.createMemo(()=>{const t=new Map;for(const r of Ce())t.set(r.sessionId,r.timeUpdated||r.timeCreated||0);return t}),Kn=t=>{var l,c,k,C,D;const r=Is(),u=M(),v=(l=o.servers.get(u))==null?void 0:l.data,a=(k=((c=o.servers.get(t.server))==null?void 0:c.data)??v)==null?void 0:k.session.get(t.id),d=((C=a==null?void 0:a.time)==null?void 0:C.updated)??((D=a==null?void 0:a.time)==null?void 0:D.created)??0;return Math.max(d,r.get(t.id)??0)},Ds=t=>t.map((r,u)=>({s:r,idx:u,ts:Kn(r)})).sort((r,u)=>u.ts!==r.ts?u.ts-r.ts:u.idx-r.idx).map(r=>r.s),zs=i.createMemo(()=>{const t=new Map;for(const r of Kt())for(const u of r.sessions){const v=t.get(u.id)??[];v.push({id:r.id,name:r.name,color:r.color}),t.set(u.id,v)}return t}),Ln=t=>e.createComponent(i.For,{get each(){return zs().get(t.sessionId)??[]},children:r=>(()=>{var u=Qs(),v=u.firstChild,a=v.nextSibling;return e.insert(a,()=>r.name),e.effect(d=>{var l=It(r.color),c=`Tab group: ${r.name}`,k=It(r.color);return l!==d.e&&e.setStyleProperty(u,"--oss-gcolor",d.e=l),c!==d.t&&e.setAttribute(u,"title",d.t=c),k!==d.a&&e.setStyleProperty(v,"background",d.a=k),d},{e:void 0,t:void 0,a:void 0}),u})()}),Lt=i.createMemo(()=>Kt().filter(t=>pr(t,y(),z()))),et=()=>{const t=Lt(),r=Me();return(r?t.find(u=>u.id===r):void 0)??t[0]};let Rt;i.createEffect(()=>{if(f)return;const t=Bn().focusedSessionId;if(!t){Rt=void 0;return}if(Rt===t)return;const r=Ce().find(k=>k.sessionId===t);if(!r)return;Rt=t;const u=new Date(r.timeUpdated||r.timeCreated),v=String(u.getFullYear()).slice(-2),a=Ht(u.getMonth()+1),d=Ht(u.getDate()),l=[v,`${v}/${a}`,`${v}/${a}/${d}`];qe(k=>{const C={...k};for(const D of l)C[D]=!0;return C}),Ae(t),J(`ses:${t}`);const c=k=>{const C=A==null?void 0:A.querySelector(`[data-nav-id="ses:${t}"]`);C?C.scrollIntoView({block:"nearest"}):k<5&&requestAnimationFrame(()=>c(k+1))};requestAnimationFrame(()=>c(0))});const se=i.createMemo(()=>{var v;const t=M(),r=(v=o.servers.get(t))==null?void 0:v.data,u=[];for(const a of o.tabs.list()){const d=We(a);if(!d)continue;const l=r==null?void 0:r.session.get(d.id),c=l==null?void 0:l.model,k=c?`${c.providerID}/${c.id}`:"";u.push({tabKey:a.key,session:d,active:a.active,lastModel:k})}return u}),Ps=i.createMemo(()=>{const t=new Set,r=Et();if(r.length===0)return t;const u=r[0];if(t.add(u.key),u.months.length>0){const v=u.months[0];t.add(v.key);for(const a of v.days.slice(0,2))t.add(a.key)}return t}),he=t=>{const r=$s()[t];if(r!==void 0)return r;if(x().trim().length>0||O()!==null)return!0;const u=Zt();return u==="expanded"?!0:u==="collapsed"?!1:Ps().has(t)},Ft=t=>{const r=!he(t);qe(u=>({...u,[t]:r}))},Oe=i.createMemo(()=>{const t=[];for(const r of Et())if(he(r.key)){for(const u of r.months)if(he(u.key))for(const v of u.days)he(v.key)&&t.push(...v.items)}return t}),tt=i.createMemo(()=>{const t=be(),r=Oe();return(t?r.find(u=>u.sessionId===t):void 0)??r[0]??Ce()[0]}),sn=i.createMemo(()=>{const t=B(),r=M();return g()==="openTabs"?se().filter(u=>t.has(u.session.id)).map(u=>u.session):Ce().filter(u=>t.has(u.sessionId)).map(u=>({server:r,id:u.sessionId,title:u.title,directory:u.directory}))}),nt=(t,r=!1)=>{const u=g()==="openTabs"?se().map(a=>a.session.id):Oe().map(a=>a.sessionId),v=Qt();if(r&&v&&v!==t){const a=u.indexOf(v),d=u.indexOf(t);if(a!==-1&&d!==-1){const[l,c]=a<=d?[a,d]:[d,a];F(k=>{const C=new Set(k);for(const D of u.slice(l,c+1))C.add(D);return C}),ft(t);return}}F(a=>{const d=new Set(a);return d.has(t)?d.delete(t):d.add(t),d}),ft(t)},bt=t=>{t.length!==0&&F(r=>{const u=new Set(r);if(t.every(a=>u.has(a)))for(const a of t)u.delete(a);else for(const a of t)u.add(a);return u})},Rn=async(t,r,u,v,a,d,l)=>{var k;const c=++Tt;Fe(!0),fe(null);try{const C=m(),D=d?[...d.reasons.keys()]:v==="done"?a:void 0,q=!d&&v==="tbc"?a:void 0,R=await o.client.rpc(Ye).search({query:t,directory:r&&C?C:void 0,includeArchived:u,onlySessionIds:D,excludeSessionIds:q,limit:l,offset:0});if(c!==Tt)return;At(R),(!be()||!R.items.some(p=>p.sessionId===be()))&&Ae((k=R.items[0])==null?void 0:k.sessionId)}catch(C){if(c!==Tt)return;fe(C instanceof Error?C.message:String(C))}finally{c===Tt&&Fe(!1)}};let on;i.createEffect(()=>{const t=x(),r=ee(),u=P(),v=Q(),a=o.stores.doneSessions.value.ids,d=O(),l=_e();o.tabs.list().length,clearTimeout(on),on=setTimeout(()=>{Rn(t,r,u,v,a,d,l)},t?110:0)}),i.onCleanup(()=>clearTimeout(on));let rn=!1;i.createEffect(()=>{const t=ht(),r=tt();if(Cs(),!t||!r||g()!=="sessions"){Jt([]);return}const u=rn;rn=!1;const v=++Bt;Dn(!0),(u?o.client.rpc(Ye).refresh({}):Promise.resolve(null)).then(()=>o.client.rpc(Ye).prompts({sessionId:r.sessionId})).then(a=>{if(v!==Bt)return;Jt(a.prompts)}).catch(a=>{v===Bt&&(Jt([]),fe(a instanceof Error?a.message:String(a)))}).finally(()=>{v===Bt&&Dn(!1)})});const As=()=>{rn=!0,Ss(t=>t+1)},an=t=>{var u;const r=t??tt();r&&(V([{id:r.sessionId}]),(u=n.onRequestClose)==null||u.call(n))},ln=()=>{var r;const t=sn();t.length!==0&&(V(t),f||F(new Set),(r=n.onRequestClose)==null||r.call(n))},cn=()=>{const t=sn();t.length!==0&&Ze(t,()=>F(new Set))},dn=async()=>{ut(!0),fe(null);try{await o.client.rpc(Ye).refresh({}),Rt=void 0,await Rn(x(),ee(),P(),Q(),o.stores.doneSessions.value.ids,O(),_e())}catch(t){fe(t instanceof Error?t.message:String(t))}finally{ut(!1)}};(Yn=n.registerRefresh)==null||Yn.call(n,dn),i.createEffect(()=>{var t;return(t=n.onRefreshingChange)==null?void 0:t.call(n,ue())}),i.onCleanup(()=>{var t;return(t=n.onRefreshingChange)==null?void 0:t.call(n,!1)});const Fn=async()=>{Y(!0),fe(null);try{const t=m(),r=await o.client.rpc(Ye).findUnfinished({excludeSessionIds:o.stores.doneSessions.value.ids,directory:ee()&&t?t:void 0,includeArchived:P(),limit:120}),u=new Map;for(const v of r.matches)u.set(v.sessionId,v.reason);xe({scanned:r.scanned,model:r.model,reasons:u}),b("sessions")}catch(t){fe(t instanceof Error?t.message:String(t))}finally{Y(!1)}},qn=(t,r,u)=>{t.preventDefault(),t.stopPropagation();const v=B();let a,d;v.size>0&&v.has(r.id)?(a=sn(),g()==="openTabs"&&(d=se().filter(l=>v.has(l.session.id)).map(l=>l.tabKey))):(a=[r],u&&(d=[u])),Dt({x:t.clientX,y:t.clientY,source:f?"dialog":"pane",sessions:a,tabKeys:d,showOpenAction:g()==="sessions",showCloseTabsAction:g()==="openTabs",onDone:()=>F(new Set)})},Nn=i.createMemo(()=>{const t=[];for(const r of Et()){const u=`node:${r.key}`,v=r.months.flatMap(d=>d.days.flatMap(l=>l.items.map(c=>c.sessionId))),a=r.months[0]?`node:${r.months[0].key}`:void 0;if(t.push({navId:u,kind:"node",nodeKey:r.key,parentNavId:void 0,firstChildNavId:a,sessionIds:v}),!!he(r.key))for(const d of r.months){const l=`node:${d.key}`,c=d.days.flatMap(C=>C.items.map(D=>D.sessionId)),k=d.days[0]?`node:${d.days[0].key}`:void 0;if(t.push({navId:l,kind:"node",nodeKey:d.key,parentNavId:u,firstChildNavId:k,sessionIds:c}),!!he(d.key))for(const C of d.days){const D=`node:${C.key}`,q=C.items.map(p=>p.sessionId),R=C.items[0]?`ses:${C.items[0].sessionId}`:void 0;if(t.push({navId:D,kind:"node",nodeKey:C.key,parentNavId:l,firstChildNavId:R,sessionIds:q}),!!he(C.key))for(const p of C.items)t.push({navId:`ses:${p.sessionId}`,kind:"session",sessionId:p.sessionId,parentNavId:D,sessionIds:[p.sessionId]})}}}return t}),qt=i.createMemo(()=>new Map(Nn().map(t=>[t.navId,t]))),Nt=i.createMemo(()=>g()==="sessions"?Nn().map(t=>t.navId):g()==="openTabs"?se().map(t=>`ses:${t.session.id}`):g()==="bookmarks"?Lt().map(t=>`grp:${t.id}`):[]),je=t=>{var r;J(t),t.startsWith("ses:")?Ae(t.slice(4)):t.startsWith("grp:")&&mt(t.slice(4)),(r=A==null?void 0:A.querySelector(`[data-nav-id="${t}"]`))==null||r.scrollIntoView({block:"nearest"})},st=()=>{const t=Ie(),r=Nt();if(t&&r.includes(t))return t;if(g()==="bookmarks"){const v=Me();return v&&r.includes(`grp:${v}`)?`grp:${v}`:void 0}const u=be();return u&&r.includes(`ses:${u}`)?`ses:${u}`:void 0},Ms=t=>{if(!A)return;const r=A.getBoundingClientRect(),v=Array.from(A.querySelectorAll("[data-nav-id]")).filter(c=>{const k=c.getBoundingClientRect();return k.bottom>r.top+6&&k.top<r.bottom-6});if(v.length===0)return;const a=v.filter(c=>{const k=c.getBoundingClientRect();return k.top>=r.top-2&&k.bottom<=r.bottom+2}),d=a.length>0?a:v,l=t==="first"?d[0]:d[d.length-1];return(l==null?void 0:l.getAttribute("data-nav-id"))??void 0},On=t=>{if(!t||!A)return!1;const r=A.querySelector(`[data-nav-id="${t}"]`);if(!r)return!1;const u=A.getBoundingClientRect(),v=r.getBoundingClientRect();return v.bottom>u.top+4&&v.top<u.bottom-4},jn=t=>{const r=Nt();if(r.length===0)return;const u=document.activeElement;u&&(u.tagName==="INPUT"||u.tagName==="TEXTAREA")&&(A==null||A.focus({preventScroll:!0}));const v=st(),a=t>0&&Ne==="down"||t>0&&!On(v)?"first":t<0&&Ne==="up"||t<0&&!On(v)?"last":null;if(Ne=null,a){const c=Ms(a);if(c){je(c);return}}const d=v?r.indexOf(v):-1,l=d===-1?t>0?0:r.length-1:(d+t+r.length)%r.length;je(r[l])},pn=t=>{var d,l,c,k,C,D,q,R;const r=t.target,u=(r==null?void 0:r.tagName)==="INPUT"&&r.type!=="checkbox"&&r.type!=="button",v=(r==null?void 0:r.tagName)==="TEXTAREA",a=u||v;if(t.key==="Escape"){if(ct()){t.preventDefault(),t.stopPropagation(),me();return}if(An()){t.preventDefault(),t.stopPropagation(),gt(null);return}if(Tn()){t.preventDefault(),t.stopPropagation(),Je(null);return}if(g()==="bookmarks"&&y().trim().length>0){t.preventDefault(),t.stopPropagation(),T("");return}if(x().trim().length>0){t.preventDefault(),t.stopPropagation(),_("");return}return}if(!((d=r==null?void 0:r.closest)!=null&&d.call(r,".oss-inline-box"))){if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="f"){t.preventDefault(),t.stopPropagation();const p=le==null?void 0:le.querySelector(".oss-search-wrap input");p==null||p.focus(),p==null||p.select();return}if(t.ctrlKey&&!t.altKey&&!t.metaKey&&t.key==="Tab"){t.preventDefault(),t.stopPropagation(),(l=t.stopImmediatePropagation)==null||l.call(t);const p=["sessions","openTabs","bookmarks"],h=p.indexOf(g()),w=p[(h+(t.shiftKey?-1:1)+p.length)%p.length];F(new Set),b(w),queueMicrotask(()=>{if(!le)return;const L=document.activeElement;(!L||!le.contains(L))&&(A??le).focus({preventScroll:!0})});return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="r"){t.preventDefault(),t.stopPropagation(),dn();return}if(t.altKey&&!t.ctrlKey&&!t.metaKey){const p=t.key.toLowerCase();if(p==="1"){t.preventDefault(),t.stopPropagation(),F(new Set),b("sessions");return}if(p==="2"){t.preventDefault(),t.stopPropagation(),F(new Set),b("openTabs");return}if(p==="3"){t.preventDefault(),t.stopPropagation(),F(new Set),b("bookmarks");return}if(p==="w"){t.preventDefault(),t.stopPropagation(),F(new Set),b(h=>h==="sessions"?"openTabs":h==="openTabs"?"bookmarks":"sessions");return}if(p==="b"){t.preventDefault(),t.stopPropagation(),Ze(ae());return}if(p==="u"){t.preventDefault(),t.stopPropagation(),O()?xe(null):Fn();return}if(p==="l"&&g()==="sessions"){(((c=ve())==null?void 0:c.total)??0)>Ce().length&&(t.preventDefault(),t.stopPropagation(),we(h=>h+500));return}if(p==="s"){t.preventDefault(),t.stopPropagation(),de(h=>h==="tbc"?"all":h==="all"?"done":"tbc");return}if(p==="p"&&m()){t.preventDefault(),t.stopPropagation(),W(h=>!h);return}if(p==="h"){t.preventDefault(),t.stopPropagation(),N(h=>!h);return}if(p==="e"){t.preventDefault(),t.stopPropagation(),qe({}),Pn(h=>h==="expanded"?"collapsed":"expanded");return}if(p==="i"&&g()==="sessions"){if(t.preventDefault(),t.stopPropagation(),f)_n(h=>!h);else{const h=tt();h&&Xt({id:h.sessionId,title:h.title,directory:h.directory})}return}if(p==="g"&&B().size>0){t.preventDefault(),t.stopPropagation(),cn();return}if(p==="m"&&B().size>0){t.preventDefault(),t.stopPropagation(),G([...B()],!0),F(new Set);return}if(p==="t"&&B().size>0){t.preventDefault(),t.stopPropagation(),G([...B()],!1),F(new Set);return}if(p==="c"){if(g()==="bookmarks"){const h=et();h&&(t.preventDefault(),t.stopPropagation(),Se(h));return}if(g()==="openTabs"&&B().size>0){t.preventDefault(),t.stopPropagation();const h=B();for(const w of se())h.has(w.session.id)&&o.tabs.close(w.tabKey);F(new Set);return}}if((p==="="||p==="+")&&g()==="bookmarks"){const h=et();h&&(t.preventDefault(),t.stopPropagation(),Ke(h.id,ae()));return}if(p==="0"&&B().size>0){t.preventDefault(),t.stopPropagation(),F(new Set);return}}if(t.key==="F2"&&g()==="bookmarks"){const p=et();p&&(t.preventDefault(),t.stopPropagation(),Je(p.id),nn(p.name));return}if(t.key==="Delete"&&!a&&g()==="bookmarks"){const p=et();p&&(t.preventDefault(),t.stopPropagation(),o.stores.bookmarks.update(h=>{h.groups=h.groups.filter(w=>w.id!==p.id)}));return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="a"&&!a){const p=g()==="sessions"?Oe().map(h=>h.sessionId):g()==="openTabs"?se().map(h=>h.session.id):[];p.length>0&&(t.preventDefault(),t.stopPropagation(),bt(p));return}if(t.key==="ArrowLeft"&&!a&&g()==="sessions"){const p=st(),h=p?qt().get(p):void 0;if(!h)return;t.preventDefault(),t.stopPropagation(),h.kind==="node"&&h.nodeKey&&he(h.nodeKey)?qe(w=>({...w,[h.nodeKey]:!1})):h.parentNavId&&je(h.parentNavId);return}if(t.key==="ArrowRight"&&!a&&g()==="sessions"){const p=st(),h=p?qt().get(p):void 0;if(!h)return;t.preventDefault(),t.stopPropagation(),h.kind==="node"&&h.nodeKey&&(he(h.nodeKey)?h.firstChildNavId&&je(h.firstChildNavId):qe(w=>({...w,[h.nodeKey]:!0})));return}if(t.key==="PageDown"){if(A){t.preventDefault(),t.stopPropagation();const p=Math.max(100,A.clientHeight-40);A.scrollTop=Math.min(A.scrollHeight-A.clientHeight,A.scrollTop+p),Ne="down";const h=document.activeElement;h&&(h.tagName==="INPUT"||h.tagName==="TEXTAREA")&&A.focus({preventScroll:!0})}return}if(t.key==="PageUp"){if(A){t.preventDefault(),t.stopPropagation();const p=Math.max(100,A.clientHeight-40);A.scrollTop=Math.max(0,A.scrollTop-p),Ne="up";const h=document.activeElement;h&&(h.tagName==="INPUT"||h.tagName==="TEXTAREA")&&A.focus({preventScroll:!0})}return}if(t.key==="ArrowDown"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="n"){t.preventDefault(),t.stopPropagation(),jn(1);return}if(t.key==="ArrowUp"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="p"){t.preventDefault(),t.stopPropagation(),jn(-1);return}if(t.key==="Home"&&!a){const p=Nt();p.length>0&&(t.preventDefault(),t.stopPropagation(),Ne=null,je(p[0]));return}if(t.key==="End"&&!a){const p=Nt();p.length>0&&(t.preventDefault(),t.stopPropagation(),Ne=null,je(p[p.length-1]));return}if(t.code==="Space"&&(!a||t.ctrlKey||t.metaKey)){if(g()==="sessions"){const p=st(),h=p?qt().get(p):void 0;if((h==null?void 0:h.kind)==="node"){t.preventDefault(),t.stopPropagation(),bt(h.sessionIds);return}const w=(h==null?void 0:h.sessionId)??be()??((k=Oe()[0])==null?void 0:k.sessionId);w&&(t.preventDefault(),t.stopPropagation(),nt(w,t.shiftKey));return}if(g()==="openTabs"){const p=st(),h=p!=null&&p.startsWith("ses:")?p.slice(4):be()??((C=se()[0])==null?void 0:C.session.id);h&&(t.preventDefault(),t.stopPropagation(),nt(h,t.shiftKey))}return}if(t.key==="Enter"&&!t.isComposing){if(t.preventDefault(),t.stopPropagation(),g()==="bookmarks"){const p=et();p&&(V(p.sessions,t.shiftKey),(D=n.onRequestClose)==null||D.call(n));return}if(g()==="sessions"){const p=st(),h=p?qt().get(p):void 0;if((h==null?void 0:h.kind)==="node"&&h.nodeKey&&B().size===0){Ft(h.nodeKey);return}}if(B().size>0)ln();else if(g()==="openTabs"){const p=be()??((q=se()[0])==null?void 0:q.session.id),h=se().find(w=>w.session.id===p);h&&(o.tabs.focus(h.tabKey),(R=n.onRequestClose)==null||R.call(n))}else an()}}};if(f){document.addEventListener("keydown",pn,!0),i.onCleanup(()=>document.removeEventListener("keydown",pn,!0));const t=()=>{if(!le||!le.isConnected)return!1;const v=le.closest("[data-dialog-layer]");if(!v)return!1;const a=document.querySelectorAll("[data-dialog-layer]");return a.length>0&&a[a.length-1]===v},r=v=>{if(!t())return;const a=le==null?void 0:le.closest('[data-slot="dialog-content"]');if(!a)return;const d=v.target;d instanceof Node&&(a.contains(d)||d instanceof Element&&d.closest(".oss-ctx-menu"))||(v.stopImmediatePropagation(),queueMicrotask(()=>{if(!t())return;const l=(A&&A.isConnected?A:le)??a.querySelector("input, button");l==null||l.focus({preventScroll:!0})}))},u=v=>{t()&&(v.preventDefault(),v.stopImmediatePropagation())};document.addEventListener("focusin",r,!0),document.addEventListener("interactOutside.focusOutside",u,!0),i.onCleanup(()=>{document.removeEventListener("focusin",r,!0),document.removeEventListener("interactOutside.focusOutside",u,!0)})}return(Un=n.renderFooterActions)==null||Un.call(n,{viewMode:g,checkedCount:()=>B().size,selectedItem:tt,showPrompts:ht,togglePrompts:()=>_n(t=>!t),openSelected:()=>an(),openChecked:ln}),(()=>{var t=yo(),r=t.firstChild,u=r.firstChild;e.addEventListener(t,"keydown",f?void 0:pn,!0);var v=le;return typeof v=="function"?e.use(v,t):le=t,e.className(t,f?"oss-root":"oss-pane-root"),e.insert(u,e.createComponent(s.Button,{size:"small",get variant(){return g()==="sessions"?"contrast":"ghost"},icon:"calendar",onClick:()=>{F(new Set),b("sessions")},get children(){return[f?"Sessions (YY/MM/DD)":"Sessions",Js()]}}),null),e.insert(u,e.createComponent(s.Button,{size:"small",get variant(){return g()==="openTabs"?"contrast":"ghost"},icon:"sessions-stack",onClick:()=>{F(new Set),b("openTabs")},get children(){return[e.memo(()=>f?`Open tabs (${se().length})`:`Open (${se().length})`),Zs()]}}),null),e.insert(u,e.createComponent(s.Button,{size:"small",get variant(){return g()==="bookmarks"?"contrast":"ghost"},icon:"pin",onClick:()=>{F(new Set),b("bookmarks")},get children(){return[e.memo(()=>`Labels (${Kt().length})`),eo()]}}),null),e.insert(r,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"plus",onClick:()=>Ze(ae()),get children(){return[e.memo(()=>f?`Bookmark all open (${ae().length})`:`Bookmark (${ae().length})`),to()]}}),null),e.insert(t,e.createComponent(i.Show,{get when(){return An()},children:a=>(()=>{var d=ko(),l=d.firstChild,c=l.firstChild,k=c.nextSibling;k.nextSibling;var C=l.nextSibling,D=vt;return typeof D=="function"?e.use(D,d):vt=d,e.insert(l,()=>a().sessions.length,k),e.insert(C,e.createComponent(s.TextInput,{label:"Tab group name",placeholder:"Group name (e.g. vedAH-svara)",get value(){return en()},onInput:Mn,onSubmit:q=>{var R,p;Ee(q,a().sessions)&&((p=(R=a()).onSaved)==null||p.call(R),gt(null))},autofocus:!0})),e.insert(d,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!en().trim()},onClick:()=>{var q,R;Ee(en(),a().sessions)&&((R=(q=a()).onSaved)==null||R.call(q),gt(null))},get children(){return["Save",lt()]}}),null),e.insert(d,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>gt(null),get children(){return["Cancel",_t()]}}),null),d})()}),null),e.insert(t,e.createComponent(i.Show,{get when(){return g()==="sessions"},get children(){return[(()=>{var a=ao(),d=a.firstChild,l=d.nextSibling;return e.insert(d,e.createComponent(s.TextInput,{label:"Search sessions and prompts",placeholder:f?"Search titles, prompts, folder, or ses_... ID (Ctrl+F)":"Search titles & prompts… (Ctrl+F)",type:"search",get value(){return x()},onInput:c=>{qe({}),we(500),_(c)},autofocus:f})),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return O()?"contrast":"neutral"},icon:"bolt",get busy(){return Mt()},onClick:()=>void Fn(),get children(){return[f?"Find unfinished (LLM)":"Unfinished",is()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return Q()==="tbc"?"contrast":"neutral"},icon:"checklist",onClick:()=>de(c=>c==="tbc"?"all":c==="all"?"done":"tbc"),get children(){return[e.memo(()=>e.memo(()=>Q()==="tbc")()?"TBC":Q()==="done"?"Done":"All"),no()]}}),null),e.insert(l,e.createComponent(i.Show,{get when(){return m()},get children(){return e.createComponent(s.Button,{size:"small",get variant(){return ee()?"contrast":"neutral"},icon:"folder",onClick:()=>W(c=>!c),get children(){return[e.memo(()=>ee()?"Folder":"All dirs"),so()]}})}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return P()?"contrast":"neutral"},icon:"archive",onClick:()=>N(c=>!c),get children(){return[e.memo(()=>P()?"Arch: on":"Arch: off"),oo()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",variant:"ghost",get icon(){return Zt()==="expanded"?"collapse":"expand"},onClick:()=>{qe({}),Pn(c=>c==="expanded"?"collapsed":"expanded")},get children(){return[e.memo(()=>Zt()==="expanded"?"Collapse":"Expand"),ro()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"refresh",get busy(){return ue()},onClick:()=>void dn(),get children(){return[f?"Refresh":"",io()]}}),null),a})(),e.createComponent(i.Show,{get when(){return O()},children:a=>(()=>{var d=wo(),l=d.firstChild,c=l.firstChild,k=c.nextSibling,C=k.nextSibling,D=C.nextSibling;return D.nextSibling,e.insert(k,()=>a().reasons.size),e.insert(l,()=>a().scanned,D),e.insert(d,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>xe(null),get children(){return["Clear",is()]}}),null),d})()}),e.createComponent(i.Show,{get when(){return B().size>0},get children(){var a=cs(),d=a.firstChild,l=d.firstChild;return e.insert(l,()=>B().size),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:ln,get children(){return["Open ",e.memo(()=>B().size),lt()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"pin",onClick:cn,get children(){return["Group",as()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"circle-check",onClick:()=>{G([...B()],!0),F(new Set)},get children(){return["Done",lo()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"clock",onClick:()=>{G([...B()],!1),F(new Set)},get children(){return["TBC",co()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>F(new Set),get children(){return["Clear",ls()]}}),null),a}}),(()=>{var a=po(),d=a.firstChild,l=d.nextSibling;return e.insert(d,e.createComponent(i.Show,{get when(){return ve()},fallback:"Indexing…",children:c=>f?`Showing ${c().items.length} of ${c().total} matches (${c().indexedSessions} sessions · ${c().indexedPrompts} user prompts · ${H().size} done)`:`${c().items.length}/${c().total} · ${c().indexedPrompts} prompts · ${H().size} done`})),e.insert(l,e.createComponent(i.Show,{get when(){return Oe().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>bt(Oe().map(c=>c.sessionId)),get children(){return[e.memo(()=>Oe().every(c=>B().has(c.sessionId))?"None":"Select all"),ds()]}})}}),null),e.insert(l,e.createComponent(i.Show,{get when(){return Qe()},get children(){return e.createComponent(s.Loader,{size:"small"})}}),null),a})(),e.createComponent(i.Show,{get when(){return Pe()},children:a=>(()=>{var d=xo();return d.firstChild,e.insert(d,a,null),d})()}),(()=>{var a=go(),d=a.firstChild,l=A;return typeof l=="function"?e.use(l,d):A=d,e.insert(d,e.createComponent(i.Show,{get when(){return!Qe()||Ce().length>0},get fallback(){return(()=>{var c=Yt();return e.insert(c,e.createComponent(s.Loader,{size:"normal"})),c})()},get children(){return e.createComponent(i.Show,{get when(){return Ce().length>0},get fallback(){return Co()},get children(){return[e.createComponent(i.For,{get each(){return Et()},children:c=>{const k=()=>he(c.key);return(()=>{var C=ms(),D=C.firstChild,q=D.firstChild,R=q.firstChild,p=R.firstChild,h=R.nextSibling,w=h.nextSibling;return q.$$click=()=>{J(`node:${c.key}`),Ft(c.key)},q.addEventListener("mouseenter",()=>J(`node:${c.key}`)),e.insert(q,e.createComponent(s.Icon,{get name(){return k()?"chevron-down":"chevron-right"},size:"small"}),R),e.insert(R,()=>c.yy,p),e.insert(h,()=>c.fullYear),e.insert(w,()=>c.count),e.insert(C,e.createComponent(i.Show,{get when(){return k()},get children(){var L=hn();return e.insert(L,e.createComponent(i.For,{get each(){return c.months},children:K=>{const te=()=>he(K.key);return(()=>{var Z=ms(),ce=Z.firstChild,S=ce.firstChild,ne=S.firstChild,Te=ne.firstChild,yt=ne.nextSibling,Ot=yt.nextSibling;return S.$$click=()=>{J(`node:${K.key}`),Ft(K.key)},S.addEventListener("mouseenter",()=>J(`node:${K.key}`)),e.insert(S,e.createComponent(s.Icon,{get name(){return te()?"chevron-down":"chevron-right"},size:"small"}),ne),e.insert(ne,()=>K.key,Te),e.insert(yt,()=>K.monthName),e.insert(Ot,()=>K.count),e.insert(Z,e.createComponent(i.Show,{get when(){return te()},get children(){var ye=hn();return e.insert(ye,e.createComponent(i.For,{get each(){return K.days},children:oe=>{const kt=()=>he(oe.key),un=()=>oe.items.map(wt=>wt.sessionId);return(()=>{var wt=So(),Ts=wt.firstChild,jt=Ts.firstChild,ot=jt.nextSibling,mn=ot.firstChild,Wn=mn.nextSibling,Bs=Wn.nextSibling;return jt.addEventListener("change",()=>bt(un())),ot.$$click=()=>{J(`node:${oe.key}`),Ft(oe.key)},ot.addEventListener("mouseenter",()=>J(`node:${oe.key}`)),e.insert(ot,e.createComponent(s.Icon,{get name(){return kt()?"chevron-down":"chevron-right"},size:"small"}),mn),e.insert(mn,()=>oe.key),e.insert(Wn,()=>oe.weekday),e.insert(Bs,()=>oe.items.length),e.insert(wt,e.createComponent(i.Show,{get when(){return kt()},get children(){var ge=hn();return e.insert(ge,e.createComponent(i.For,{get each(){return oe.items},children:E=>{const De=()=>En(E.sessionId),xt=()=>bs(E.lastModel),Ct=()=>X(E.sessionId),Es=()=>{var ke;return(ke=O())==null?void 0:ke.reasons.get(E.sessionId)},Ks=()=>({server:M(),id:E.sessionId,title:E.title,directory:E.directory});return(()=>{var ke=Mo(),Hn=ke.firstChild,Xn=Hn.firstChild,Gt=Hn.nextSibling,Vn=Gt.firstChild,rt=Vn.firstChild,St=rt.firstChild,Ls=rt.nextSibling,Be=Vn.nextSibling,fn=Be.firstChild,it=fn.nextSibling,Rs=it.firstChild,Fs=Gt.nextSibling,$t=Fs.firstChild,Qn=$t.firstChild;return ke.$$contextmenu=$=>qn($,Ks()),ke.addEventListener("mouseenter",()=>{J(`ses:${E.sessionId}`),Ae(E.sessionId)}),Xn.$$click=$=>{$.stopPropagation(),nt(E.sessionId,$.shiftKey)},Gt.$$click=$=>{if($.shiftKey||$.ctrlKey||$.metaKey){$.preventDefault(),nt(E.sessionId,$.shiftKey);return}an(E)},e.insert(rt,e.createComponent(i.Show,{get when(){return De()==="running"},get children(){var $=fs();return $.firstChild,e.insert($,e.createComponent(s.Icon,{name:"bolt",size:"small"}),null),$}}),St),e.insert(rt,e.createComponent(i.Show,{get when(){return De()==="attention"},get children(){var $=$o();return $.firstChild,e.insert($,e.createComponent(s.Icon,{name:"circle-exclamation",size:"small"}),null),$}}),St),e.insert(rt,e.createComponent(i.Show,{get when(){return De()==="focused"},get children(){var $=hs();return $.firstChild,e.insert($,e.createComponent(s.Icon,{name:"status-active",size:"small"}),null),$}}),St),e.insert(rt,e.createComponent(i.Show,{get when(){return De()==="open"},get children(){var $=_o();return $.firstChild,e.insert($,e.createComponent(s.Icon,{name:"eye",size:"small"}),null),$}}),St),e.insert(St,()=>E.title),e.insert(Ls,()=>Ut(E.timeUpdated)),e.insert(Be,e.createComponent(Ln,{get sessionId(){return E.sessionId}}),fn),e.insert(fn,()=>Wt(E.directory)),e.insert(Be,e.createComponent(i.Show,{get when(){return De()==="running"},get children(){return Io()}}),it),e.insert(Be,e.createComponent(i.Show,{get when(){return De()==="attention"},get children(){return Do()}}),it),e.insert(Be,e.createComponent(i.Show,{get when(){return Es()},children:$=>(()=>{var at=To();return at.firstChild,e.insert(at,$,null),at})()}),it),e.insert(Be,e.createComponent(i.Show,{get when(){return xt()},get children(){var $=gs();return e.insert($,xt),e.effect(()=>e.setAttribute($,"title",E.lastModel)),$}}),it),e.insert(it,()=>E.promptCount,Rs),e.insert(Be,e.createComponent(i.Show,{get when(){return E.archived},get children(){return zo()}}),null),e.insert(Be,e.createComponent(i.Show,{get when(){return E.outcome==="failed"},get children(){return Po()}}),null),e.insert(Gt,e.createComponent(i.Show,{get when(){return e.memo(()=>!!E.snippet)()&&x().trim().length>0},get children(){var $=Ao();return e.insert($,()=>E.snippet),$}}),null),$t.$$click=$=>{$.stopPropagation(),G([E.sessionId],!Ct())},e.insert($t,e.createComponent(s.Icon,{get name(){return Ct()?"circle-check":"clock"},size:"small"}),Qn),e.insert(Qn,()=>Ct()?"Done":"TBC"),e.effect($=>{var ss,os;var at=`ses:${E.sessionId}`,Jn=E.sessionId,Zn=Ie()===`ses:${E.sessionId}`||!((ss=Ie())!=null&&ss.startsWith("node:"))&&((os=tt())==null?void 0:os.sessionId)===E.sessionId?"true":"false",es=B().has(E.sessionId)?"true":"false",ts=`oss-status-btn ${Ct()?"oss-status-done":""}`,ns=Ct()?"Marked Done — click to set To be continued":"To be continued — click to mark Done";return at!==$.e&&e.setAttribute(ke,"data-nav-id",$.e=at),Jn!==$.t&&e.setAttribute(ke,"data-session-id",$.t=Jn),Zn!==$.a&&e.setAttribute(ke,"data-active",$.a=Zn),es!==$.o&&e.setAttribute(ke,"data-checked",$.o=es),ts!==$.i&&e.className($t,$.i=ts),ns!==$.n&&e.setAttribute($t,"title",$.n=ns),$},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),e.effect(()=>Xn.checked=B().has(E.sessionId)),ke})()}})),ge}}),null),e.effect(ge=>{var E=`Select all ${oe.items.length} sessions on ${oe.key}`,De=`node:${oe.key}`,xt=Ie()===`node:${oe.key}`?"true":"false";return E!==ge.e&&e.setAttribute(jt,"title",ge.e=E),De!==ge.t&&e.setAttribute(ot,"data-nav-id",ge.t=De),xt!==ge.a&&e.setAttribute(ot,"data-active",ge.a=xt),ge},{e:void 0,t:void 0,a:void 0}),e.effect(()=>jt.checked=un().length>0&&un().every(ge=>B().has(ge))),wt})()}})),ye}}),null),e.effect(ye=>{var oe=`node:${K.key}`,kt=Ie()===`node:${K.key}`?"true":"false";return oe!==ye.e&&e.setAttribute(S,"data-nav-id",ye.e=oe),kt!==ye.t&&e.setAttribute(S,"data-active",ye.t=kt),ye},{e:void 0,t:void 0}),Z})()}})),L}}),null),e.effect(L=>{var K=`node:${c.key}`,te=Ie()===`node:${c.key}`?"true":"false";return K!==L.e&&e.setAttribute(q,"data-nav-id",L.e=K),te!==L.t&&e.setAttribute(q,"data-active",L.t=te),L},{e:void 0,t:void 0}),C})()}}),e.createComponent(i.Show,{get when(){var c;return(((c=ve())==null?void 0:c.total)??0)>Ce().length},get children(){var c=mo();return e.insert(c,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"arrow-down-to-line",onClick:()=>we(k=>k+500),get children(){return["Load 500 more (",e.memo(()=>{var k;return(((k=ve())==null?void 0:k.total)??0)-Ce().length})," remaining)",uo()]}})),c}})]}})}})),e.insert(a,e.createComponent(i.Show,{get when(){return f&&ht()},get children(){var c=ho(),k=c.firstChild,C=k.firstChild;return e.insert(C,()=>{var D;return((D=tt())==null?void 0:D.title)??"Prompts"}),e.insert(k,e.createComponent(s.Tooltip,{value:"Refresh prompts preview",get children(){return e.createComponent(s.IconButton,{icon:"refresh",label:"Refresh prompts preview",size:"small",variant:"ghost",get busy(){return In()},onClick:As})}}),null),e.insert(c,e.createComponent(i.Show,{get when(){return!In()},get fallback(){return(()=>{var D=Yt();return e.insert(D,e.createComponent(s.Loader,{size:"small"})),D})()},get children(){var D=fo();return e.insert(D,e.createComponent(i.Show,{get when(){return zn().length>0},get fallback(){return Bo()},get children(){return e.createComponent(i.For,{get each(){return zn()},children:q=>(()=>{var R=Eo(),p=R.firstChild,h=p.nextSibling;return e.insert(p,()=>Ut(q.timeCreated)),e.insert(h,()=>q.text),R})()})}})),D}}),null),c}}),null),a})()]}}),null),e.insert(t,e.createComponent(i.Show,{get when(){return g()==="openTabs"},get children(){return[(()=>{var a=vo();return a.firstChild,e.insert(a,e.createComponent(i.Show,{get when(){return se().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>bt(se().map(d=>d.session.id)),get children(){return[e.memo(()=>se().every(d=>B().has(d.session.id))?"Unselect all":"Select all"),ds()]}})}}),null),a})(),e.createComponent(i.Show,{get when(){return B().size>0},get children(){var a=cs(),d=a.firstChild,l=d.firstChild;return e.insert(l,()=>B().size),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"pin",onClick:cn,get children(){return["Bookmark group…",as()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"danger",icon:"close",onClick:()=>{const c=B();for(const k of se())c.has(k.session.id)&&o.tabs.close(k.tabKey);F(new Set)},get children(){return["Close tabs",ps()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close-small",onClick:()=>F(new Set),get children(){return["Clear",ls()]}}),null),a}}),(()=>{var a=us(),d=A;return typeof d=="function"?e.use(d,a):A=a,e.insert(a,e.createComponent(i.Show,{get when(){return se().length>0},get fallback(){return Ko()},get children(){return e.createComponent(i.For,{get each(){return se()},children:l=>{const c=()=>En(l.session.id),k=()=>X(l.session.id);return(()=>{var C=Ro(),D=C.firstChild,q=D.firstChild,R=D.nextSibling,p=R.firstChild,h=p.firstChild,w=h.firstChild,L=p.nextSibling,K=L.firstChild,te=R.nextSibling,Z=te.firstChild,ce=Z.firstChild;return C.$$contextmenu=S=>qn(S,l.session,l.tabKey),C.addEventListener("mouseenter",()=>{J(`ses:${l.session.id}`),Ae(l.session.id)}),q.$$click=S=>{S.stopPropagation(),nt(l.session.id,S.shiftKey)},R.$$click=S=>{var ne;if(S.shiftKey||S.ctrlKey||S.metaKey){S.preventDefault(),nt(l.session.id,S.shiftKey);return}o.tabs.focus(l.tabKey),(ne=n.onRequestClose)==null||ne.call(n)},e.insert(h,e.createComponent(i.Show,{get when(){return c()==="running"},get children(){var S=fs();return S.firstChild,e.insert(S,e.createComponent(s.Icon,{name:"bolt",size:"small"}),null),S}}),w),e.insert(h,e.createComponent(i.Show,{get when(){return l.active},get children(){var S=hs();return S.firstChild,e.insert(S,e.createComponent(s.Icon,{name:"status-active",size:"small"}),null),S}}),w),e.insert(w,()=>l.session.title),e.insert(L,e.createComponent(Ln,{get sessionId(){return l.session.id}}),K),e.insert(K,()=>Wt(l.session.directory)),e.insert(L,e.createComponent(i.Show,{get when(){return l.active},get children(){return Lo()}}),null),e.insert(L,e.createComponent(i.Show,{get when(){return l.lastModel},get children(){var S=gs();return e.insert(S,()=>bs(l.lastModel)),e.effect(()=>e.setAttribute(S,"title",l.lastModel)),S}}),null),Z.$$click=S=>{S.stopPropagation(),G([l.session.id],!k())},e.insert(Z,e.createComponent(s.Icon,{get name(){return k()?"circle-check":"clock"},size:"small"}),ce),e.insert(ce,()=>k()?"Done":"TBC"),e.effect(S=>{var ne=`ses:${l.session.id}`,Te=l.session.id,yt=be()===l.session.id?"true":"false",Ot=B().has(l.session.id)?"true":"false",ye=`oss-status-btn ${k()?"oss-status-done":""}`;return ne!==S.e&&e.setAttribute(C,"data-nav-id",S.e=ne),Te!==S.t&&e.setAttribute(C,"data-session-id",S.t=Te),yt!==S.a&&e.setAttribute(C,"data-active",S.a=yt),Ot!==S.o&&e.setAttribute(C,"data-checked",S.o=Ot),ye!==S.i&&e.className(Z,S.i=ye),S},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),e.effect(()=>q.checked=B().has(l.session.id)),C})()}})}})),a})()]}}),null),e.insert(t,e.createComponent(i.Show,{get when(){return g()==="bookmarks"},get children(){return[(()=>{var a=bo(),d=a.firstChild,l=d.nextSibling;return e.insert(d,e.createComponent(s.TextInput,{label:"Filter labels",placeholder:f?"Filter labels by words in title… (Ctrl+F)":"Filter labels by title…",type:"search",get value(){return y()},onInput:T,get autofocus(){return f&&g()==="bookmarks"}})),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return z()?"contrast":"neutral"},icon:"magnifying-glass",onClick:()=>I(c=>!c),get children(){return z()?"Title + sessions":"Title only"}}),null),e.insert(l,e.createComponent(i.Show,{get when(){return y().trim().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>T(""),get children(){return["Clear",_t()]}})}}),null),a})(),(()=>{var a=us(),d=A;return typeof d=="function"?e.use(d,a):A=a,e.insert(a,e.createComponent(i.Show,{get when(){return Lt().length>0},get fallback(){return(()=>{var l=Yt();return e.insert(l,(()=>{var c=e.memo(()=>Kt().length===0);return()=>c()?'No labels yet. Click "Bookmark" above, or select rows and right-click.':`No labels match "${y().trim()}".`})()),l})()},get children(){return e.createComponent(i.For,{get each(){return Lt()},children:l=>(()=>{var c=Yo(),k=c.firstChild,C=k.firstChild,D=C.firstChild,q=D.nextSibling,R=q.nextSibling,p=C.nextSibling,h=k.nextSibling;return c.addEventListener("mouseenter",()=>{J(`grp:${l.id}`),mt(l.id)}),D.$$click=()=>{o.stores.bookmarks.update(w=>{const L=w.groups.find(K=>K.id===l.id);L&&(L.color=rr(L.color))})},e.insert(q,()=>l.name),e.insert(R,()=>l.sessions.length),e.insert(C,e.createComponent(i.Show,{get when(){return l.updatedAt},get children(){var w=Fo();return e.insert(w,()=>vs(l.updatedAt)),e.effect(()=>e.setAttribute(w,"title",new Date(l.updatedAt).toLocaleString())),w}}),null),e.insert(p,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:()=>{var w;V(l.sessions,!1),(w=n.onRequestClose)==null||w.call(n)},get children(){return["Open",lt()]}}),null),e.insert(p,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"repeat",onClick:()=>{var w;V(l.sessions,!0),(w=n.onRequestClose)==null||w.call(n)},get children(){return["Replace",qo()]}}),null),e.insert(p,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"close",get disabled(){return pe(l.sessions)===0},onClick:()=>Se(l),get children(){return["Close (",e.memo(()=>pe(l.sessions)),")",ps()]}}),null),e.insert(p,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"plus",onClick:()=>Ke(l.id,ae()),get children(){return["Add open",No()]}}),null),e.insert(p,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"pencil-line",onClick:()=>{Je(l.id),nn(l.name)},get children(){return["Rename",Oo()]}}),null),e.insert(p,e.createComponent(s.Button,{size:"small",variant:"danger",icon:"trash",onClick:()=>{o.stores.bookmarks.update(w=>{w.groups=w.groups.filter(L=>L.id!==l.id)})},get children(){return["Delete",jo()]}}),null),e.insert(c,e.createComponent(i.Show,{get when(){return Tn()===l.id},get children(){var w=Go(),L=w.firstChild;return e.insert(L,e.createComponent(s.TextInput,{label:"New group name",get value(){return tn()},onInput:nn,onSubmit:K=>{const te=K.trim();te&&(o.stores.bookmarks.update(Z=>{const ce=Z.groups.find(S=>S.id===l.id);ce&&(ce.name=te,ce.updatedAt=Date.now())}),Je(null))},autofocus:!0})),e.insert(w,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!tn().trim()},onClick:()=>{const K=tn().trim();K&&(o.stores.bookmarks.update(te=>{const Z=te.groups.find(ce=>ce.id===l.id);Z&&(Z.name=K,Z.updatedAt=Date.now())}),Je(null))},get children(){return["Save",lt()]}}),null),e.insert(w,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Je(null),get children(){return["Cancel",_t()]}}),null),w}}),h),e.insert(h,e.createComponent(i.For,{get each(){return Ds(l.sessions)},children:w=>{const L=()=>Kn(w);return(()=>{var K=Uo(),te=K.firstChild,Z=te.firstChild,ce=Z.nextSibling;return te.$$click=()=>{var S;V([w],!1),(S=n.onRequestClose)==null||S.call(n)},e.insert(Z,()=>w.title),e.insert(ce,()=>Wt(w.directory)),e.insert(te,e.createComponent(i.Show,{get when(){return L()},children:S=>(()=>{var ne=Wo();return e.insert(ne,()=>vs(S())),e.effect(()=>e.setAttribute(ne,"title",new Date(S()).toLocaleString())),ne})()}),null),e.insert(K,e.createComponent(s.IconButton,{icon:"close-small",label:"Remove from group",size:"small",variant:"ghost",onClick:()=>{o.stores.bookmarks.update(S=>{const ne=S.groups.find(Te=>Te.id===l.id);ne&&(ne.sessions=ne.sessions.filter(Te=>Te.id!==w.id),ne.updatedAt=Date.now())})}}),null),K})()}})),e.effect(w=>{var S;var L=`grp:${l.id}`,K=l.id,te=((S=et())==null?void 0:S.id)===l.id?"true":"false",Z=It(l.color),ce=It(l.color);return L!==w.e&&e.setAttribute(c,"data-nav-id",w.e=L),K!==w.t&&e.setAttribute(c,"data-group-id",w.t=K),te!==w.a&&e.setAttribute(c,"data-active",w.a=te),Z!==w.o&&e.setStyleProperty(D,"background",w.o=Z),ce!==w.i&&e.setStyleProperty(h,"border-left-color",w.i=ce),w},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),c})()})}})),a})()]}}),null),e.insert(t,e.createComponent(i.Show,{get when(){return f?ct():null},keyed:!0,children:a=>gn(a)}),null),t})()}const Xt=(n,s)=>{var T,z,I;const f=o.sessions.current(),m=(n==null?void 0:n.id)??(f==null?void 0:f.id);if(!m){o.toast.show({variant:"default",title:"No active session to inspect"});return}const g=(T=o.servers.get(M()))==null?void 0:T.data,b=g==null?void 0:g.session.get(m),x=(n==null?void 0:n.title)??((z=b==null?void 0:b.title)==null?void 0:z.trim())??m,_=(n==null?void 0:n.directory)??(f==null?void 0:f.directory)??((I=b==null?void 0:b.location)==null?void 0:I.directory)??"",y=o.ui;o.dialogs.open(ee=>{const[W,P]=i.createSignal(!0),[N,Q]=i.createSignal(null),[de,_e]=i.createSignal([]),[we,ve]=i.createSignal(s??""),At=async Y=>{P(!0),Q(null);try{Y&&await o.client.rpc(Ye).refresh({});const O=await o.client.rpc(Ye).prompts({sessionId:m});_e(O.prompts)}catch(O){Q(O instanceof Error?O.message:String(O))}finally{P(!1)}};At(!1);const Qe=i.createMemo(()=>{const Y=we().trim().toLowerCase(),O=de();return Y?O.filter(xe=>xe.text.toLowerCase().includes(Y)):O}),Fe=()=>X(m);let ue;const ut=Y=>{if(!ue||!ue.isConnected)return;const O=ue.closest('[data-slot="dialog-content"]');!O||!(Y.target instanceof Node)||O.contains(Y.target)||(Y.stopImmediatePropagation(),queueMicrotask(()=>ue==null?void 0:ue.focus({preventScroll:!0})))},Mt=Y=>{!ue||!ue.isConnected||(Y.preventDefault(),Y.stopImmediatePropagation())};return document.addEventListener("focusin",ut,!0),document.addEventListener("interactOutside.focusOutside",Mt,!0),i.onCleanup(()=>{document.removeEventListener("focusin",ut,!0),document.removeEventListener("interactOutside.focusOutside",Mt,!0)}),e.createComponent(y.Dialog,{title:`Prompts: ${x}`,get description(){return _?`${Wt(_)} · ${m}`:m},size:"large",get footer(){return(()=>{var Y=Xo(),O=Y.firstChild;return e.insert(O,e.createComponent(y.Button,{size:"small",get variant(){return Fe()?"contrast":"neutral"},get icon(){return Fe()?"circle-check":"clock"},onClick:()=>G([m],!Fe()),get children(){return Fe()?"Marked Done":"To be continued"}}),null),e.insert(O,e.createComponent(y.Button,{size:"small",variant:"ghost",icon:"copy",get disabled(){return de().length===0},onClick:()=>{const xe=de().map((Pe,fe)=>`[#${fe+1} ${Ut(Pe.timeCreated)}]
${Pe.text}`).join(`

---

`);o.system.copy(xe),o.toast.show({variant:"success",title:"Copied all prompts"})},get children(){return["Copy all (",e.memo(()=>de().length),")"]}}),null),e.insert(Y,e.createComponent(y.Button,{variant:"neutral",icon:"close",get onClick(){return ee.close},get children(){return["Close",_t()]}}),null),Y})()},get children(){var Y=Ho(),O=Y.firstChild,xe=O.firstChild,Pe=xe.nextSibling,fe=Pe.firstChild,be=fe.nextSibling;be.nextSibling;var Ae=O.nextSibling,Ie=ue;return typeof Ie=="function"?e.use(Ie,Y):ue=Y,e.insert(xe,e.createComponent(y.TextInput,{label:"Filter prompts",placeholder:"Filter user prompts in this session…",type:"search",get value(){return we()},onInput:ve,autofocus:!0})),e.insert(Pe,()=>Qe().length,fe),e.insert(Pe,()=>de().length,be),e.insert(O,e.createComponent(y.Tooltip,{value:"Refresh prompts",get children(){return e.createComponent(y.IconButton,{icon:"refresh",label:"Refresh prompts",size:"small",variant:"ghost",get busy(){return W()},onClick:()=>void At(!0)})}}),null),e.insert(Y,e.createComponent(i.Show,{get when(){return N()},children:J=>(()=>{var Me=Vo();return Me.firstChild,e.insert(Me,J,null),Me})()}),Ae),e.insert(Ae,e.createComponent(i.Show,{get when(){return!W()},get fallback(){return(()=>{var J=Yt();return e.insert(J,e.createComponent(y.Loader,{size:"normal"})),J})()},get children(){return e.createComponent(i.Show,{get when(){return Qe().length>0},get fallback(){return Qo()},get children(){return e.createComponent(i.For,{get each(){return Qe()},children:(J,Me)=>(()=>{var mt=Jo(),B=mt.firstChild,F=B.firstChild,Qt=F.firstChild,ft=Qt.nextSibling;ft.nextSibling;var ht=B.nextSibling;return e.insert(F,()=>Me()+1,ft),e.insert(F,()=>Ut(J.timeCreated),null),e.insert(B,e.createComponent(y.IconButton,{icon:"copy",label:"Copy prompt",size:"small",variant:"ghost",onClick:()=>{o.system.copy(J.text),o.toast.show({variant:"success",title:"Copied prompt"})}}),null),e.insert(ht,()=>J.text),mt})()})}})}})),Y}})})},Re=(n="sessions",s,f)=>{He&&(He.close(),He=void 0);const m=o.ui,g=o.dialogs.open(b=>{const[x,_]=i.createSignal(null);return i.onCleanup(()=>{He===g&&(He=void 0),Xe=void 0}),e.createComponent(m.Dialog,{title:"All sessions, prompts & tab groups",description:"Browse YY/MM/DD history, mark Done/TBC, find unfinished sessions with an LLM, or right-click multi-selected tabs to bookmark into Chrome-style groups.",size:"x-large",get footer(){return(()=>{var y=er(),T=y.firstChild,z=T.nextSibling;return e.insert(z,e.createComponent(i.Show,{get when(){var I;return((I=x())==null?void 0:I.viewMode())==="sessions"},get children(){return e.createComponent(m.Button,{variant:"ghost",icon:"comment",onClick:()=>{var I;return(I=x())==null?void 0:I.togglePrompts()},get children(){return[e.memo(()=>{var I;return(I=x())!=null&&I.showPrompts()?"Hide prompts":"Inspect prompts"}),Zo()]}})}}),null),e.insert(z,e.createComponent(m.Button,{variant:"neutral",icon:"close",get onClick(){return b.close},get children(){return["Close",_t()]}}),null),e.insert(z,e.createComponent(i.Show,{get when(){var I;return(((I=x())==null?void 0:I.checkedCount())??0)>0},get fallback(){return e.createComponent(i.Show,{get when(){var I;return((I=x())==null?void 0:I.viewMode())==="sessions"},get children(){return e.createComponent(m.Button,{variant:"contrast",icon:"arrow-up-right",get disabled(){var I;return!((I=x())!=null&&I.selectedItem())},onClick:()=>{var I;return(I=x())==null?void 0:I.openSelected()},get children(){return["Open session",lt()]}})}})},get children(){return e.createComponent(m.Button,{variant:"contrast",icon:"arrow-up-right",onClick:()=>{var I;return(I=x())==null?void 0:I.openChecked()},get children(){return["Open ",e.memo(()=>{var I;return(I=x())==null?void 0:I.checkedCount()})," selected",lt()]}})}}),null),y})()},get children(){return e.createComponent(xn,{variant:"dialog",initialView:n,initialBookmarkDraft:s,initialQuery:f,get onRequestClose(){return b.close},registerInlineTrigger:y=>{Xe=y},renderFooterActions:y=>_(()=>y)})}})});He=g},[Vt,Cn]=i.createSignal(null),Sn=()=>{var f;const n=document.querySelectorAll("main");for(const m of n){const g=m.parentElement;if(g&&g.classList.contains("flex-row")){g!==Vt()&&Cn(g);return}}const s=(f=n[0])==null?void 0:f.parentElement;s&&s!==Vt()&&Cn(s)},$n=new MutationObserver(()=>Sn());$n.observe(document.body,{childList:!0,subtree:!0}),Sn(),i.onCleanup(()=>$n.disconnect());const ys=n=>{n.preventDefault();const s=n.clientX,f=o.stores.explorer.value.width,m=b=>{const x=Math.min(640,Math.max(260,f+(b.clientX-s)));o.stores.explorer.update(_=>{_.width=x})},g=()=>{window.removeEventListener("mousemove",m,!0),window.removeEventListener("mouseup",g,!0)};window.addEventListener("mousemove",m,!0),window.addEventListener("mouseup",g,!0)},[ks,ws]=i.createSignal(!1);let zt;const Pt=()=>{o.stores.explorer.update(n=>{n.open=!n.open})},xs=o.use(qs.Changes);o.add(re.Slot,{at:"session.panel.end",order:90,render:n=>{const[s,f]=i.createSignal(!1);let m;const g=async()=>{if(!s()){f(!0);try{const b=m==null?void 0:m.closest('[data-component="tabs"]'),x=b==null?void 0:b.querySelector('[data-slot="tabs-trigger"][data-selected]'),_=(x==null?void 0:x.dataset.value)??"";if(_.startsWith("browser:")){o.commands.run("browser.reload");return}if(_==="file:open"||_.startsWith("file:open:")){await n.screen.file.tree.sync("",{force:!0});return}if(_.startsWith("file:")){const z=n.screen.file.resolve(_);await n.screen.file.sync(z,{force:!0});return}const y=xs(),T=y.status==="active"?y.value.active(n.session):void 0;T&&await n.screen.file.sync(T,{force:!0}),await n.screen.file.tree.sync("",{force:!0})}catch(b){o.toast.show({variant:"error",title:"Refresh failed",description:b instanceof Error?b.message:String(b)})}finally{f(!1)}}};return(()=>{var b=tr(),x=m;return typeof x=="function"?e.use(x,b):m=b,e.insert(b,e.createComponent(o.ui.Tooltip,{value:"Force refresh preview",get children(){return e.createComponent(o.ui.IconButton,{icon:"refresh",label:"Force refresh preview",size:"small",variant:"ghost",get busy(){return s()},onClick:()=>void g()})}})),b})()}}),o.add(re.Slot,{at:"window.bottom",render:()=>[e.createComponent(i.Show,{get when(){return e.memo(()=>!o.dialogs.active())()?ct():null},keyed:!0,children:n=>gn(n)}),e.createComponent(i.Show,{get when(){return Vt()},keyed:!0,children:n=>e.createComponent(e.Portal,{mount:n,ref:s=>{s.className="oss-portal-left"},get children(){return e.createComponent(i.Show,{get when(){return o.stores.explorer.value.open},get fallback(){return(()=>{var s=sr();return s.$$click=Pt,e.insert(s,e.createComponent(o.ui.Icon,{name:"chevron-double-right",size:"small"})),s})()},get children(){var s=nr(),f=s.firstChild,m=f.firstChild,g=m.firstChild,b=g.firstChild,x=g.nextSibling,_=f.nextSibling;return e.insert(g,e.createComponent(o.ui.Icon,{name:"calendar",size:"small"}),b),e.insert(x,e.createComponent(o.ui.Tooltip,{value:"Force refresh session outline (Ctrl+R)",get children(){return e.createComponent(o.ui.IconButton,{icon:"refresh",label:"Force refresh session outline (Ctrl+R)",size:"small",variant:"ghost",get busy(){return ks()},onClick:()=>void(zt==null?void 0:zt())})}}),null),e.insert(x,e.createComponent(o.ui.IconButton,{icon:"outline-expand",label:"Open full dialog (Ctrl+Shift+K)",size:"small",variant:"ghost",onClick:()=>Re("sessions")}),null),e.insert(x,e.createComponent(o.ui.IconButton,{icon:"chevron-left",label:"Collapse explorer (Ctrl+Shift+E)",size:"small",variant:"ghost",onClick:Pt}),null),e.insert(f,e.createComponent(xn,{variant:"pane",registerInlineTrigger:y=>{dt=y},registerRefresh:y=>{zt=y},onRefreshingChange:ws}),null),_.$$mousedown=ys,e.effect(y=>e.setStyleProperty(s,"width",`${Math.min(640,Math.max(260,o.stores.explorer.value.width))}px`)),s}})}})})]}),o.add(re.Command,()=>({id:"inspect-current-session",title:"Inspect prompts of current session",description:"View and search all user prompts sent in the active session",keywords:"prompts inspect current session history",section:"session",bind:"alt+i",editable:!0,enabled:!!o.sessions.current(),run:()=>Xt()})),o.add(re.Command,()=>({id:"toggle-explorer",title:"Toggle left session explorer",description:"Show or collapse the persistent left YY/MM/DD session explorer pane",keywords:"sidebar explorer left pane tree sessions",section:"navigation",bind:"mod+shift+e",featured:!0,run:Pt})),o.add(re.Command,()=>({id:"search",title:"Search all sessions & prompts",description:"Full-text search across all past sessions, user prompts, and bookmarked tab groups",keywords:"history past sessions prompts search fts unfinished",section:"navigation",bind:"mod+shift+k",slash:{name:"history"},featured:!0,run:()=>Re("sessions")})),o.add(re.Command,()=>({id:"bookmark-open-tabs",title:"Bookmark open sessions as tab group",description:"Save all currently open session tabs into a named Chrome-style tab group",keywords:"bookmark tab group save open sessions",section:"navigation",run:()=>Re("bookmarks",ae())})),o.add(re.Command,()=>({id:"open-bookmark-group",title:"Bookmarked tab groups (open or create)",description:"Open, create, rename, or manage saved Chrome-style tab groups",keywords:"bookmark tab group open create restore",section:"navigation",bind:"mod+shift+b",run:()=>{const n=o.stores.bookmarks.value.groups;Re("bookmarks",n.length===0?ae():void 0)}})),o.add(re.TitlebarItem,()=>({id:"explorer",icon:"layout-left",label:o.stores.explorer.value.open?"Hide explorer":"Explorer",title:"Toggle left session explorer pane (Ctrl+Shift+E)",pressed:o.stores.explorer.value.open,run:Pt})),o.add(re.TitlebarItem,()=>({id:"search",icon:"magnifying-glass",label:Le().size>0?`All sessions (${Le().size} tabs)`:"All sessions",title:"Search all past sessions, prompts & bookmarked tab groups (Ctrl+Shift+K)",run:()=>Re(Le().size>0?"openTabs":"sessions")}))},main(o){if(process.platform==="darwin")return;const M=Ge.Menu.getApplicationMenu(),H=Ge.Menu.buildFromTemplate([{label:"View",submenu:[{role:"reload",accelerator:"Ctrl+R"},{role:"toggleDevTools",accelerator:"Ctrl+Shift+I"},{role:"togglefullscreen",accelerator:"F11"}]}]);Ge.Menu.setApplicationMenu(H);const X=new Map,G=U=>{if(U.isDestroyed()||X.has(U))return;U.setMenuBarVisibility(!1);const V=(ze,pe)=>{pe.control&&!pe.meta&&!pe.alt&&!pe.shift&&pe.key.toLowerCase()==="w"&&U.webContents.setIgnoreMenuShortcuts(!0)};U.webContents.on("before-input-event",V),X.set(U,()=>{U.isDestroyed()||U.webContents.off("before-input-event",V)})};for(const U of Ge.BrowserWindow.getAllWindows())G(U);const ie=(U,V)=>G(V);Ge.app.on("browser-window-created",ie),o.log.write("info","opencode-san main: disabled Electron default Ctrl+W window-close accelerator"),o.onCleanup(()=>{Ge.app.off("browser-window-created",ie);for(const U of X.values())U();X.clear(),Ge.Menu.setApplicationMenu(M)})}});e.delegateEvents(["contextmenu","click","keydown","mousedown"]);exports.default=mr;
