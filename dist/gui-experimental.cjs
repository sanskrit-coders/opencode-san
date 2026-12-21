"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),G=require("effect"),Ge=require("electron"),r=require("solid-js"),ae=require("@opencode/plugin/gui"),Os=require("@opencode/plugin/gui/review"),js=require("@opencode/plugin/rpc"),Ye=js.Rpc.define({id:"opencode-san.session-search",methods:{search:{input:{type:"object",properties:{query:{type:"string"},directory:{type:"string"},includeArchived:{type:"boolean"},includeEphemeral:{type:"boolean"},onlySessionIds:{type:"array",items:{type:"string"}},excludeSessionIds:{type:"array",items:{type:"string"}},limit:{type:"integer"},offset:{type:"integer"}},required:["query"],additionalProperties:!1},output:{type:"object",properties:{total:{type:"integer"},indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},items:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},title:{type:"string"},directory:{type:"string"},timeCreated:{type:"integer"},timeUpdated:{type:"integer"},archived:{type:"boolean"},outcome:{type:"string"},lastModel:{type:"string"},matchSource:{type:"string"},snippet:{type:"string"},promptCount:{type:"integer"}},required:["sessionId","title","directory","timeCreated","timeUpdated","archived","outcome","lastModel","matchSource","snippet","promptCount"],additionalProperties:!1}}},required:["total","indexedSessions","indexedPrompts","items"],additionalProperties:!1}},prompts:{input:{type:"object",properties:{sessionId:{type:"string"}},required:["sessionId"],additionalProperties:!1},output:{type:"object",properties:{sessionId:{type:"string"},prompts:{type:"array",items:{type:"object",properties:{messageId:{type:"string"},timeCreated:{type:"integer"},text:{type:"string"}},required:["messageId","timeCreated","text"],additionalProperties:!1}}},required:["sessionId","prompts"],additionalProperties:!1}},refresh:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},syncedMs:{type:"integer"}},required:["indexedSessions","indexedPrompts","syncedMs"],additionalProperties:!1}},findUnfinished:{input:{type:"object",properties:{excludeSessionIds:{type:"array",items:{type:"string"}},directory:{type:"string"},includeArchived:{type:"boolean"},limit:{type:"integer"}},additionalProperties:!1},output:{type:"object",properties:{scanned:{type:"integer"},model:{type:"string"},matches:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},reason:{type:"string"}},required:["sessionId","reason"],additionalProperties:!1}}},required:["scanned","model","matches"],additionalProperties:!1}}},events:{}});var Gs=e.template("<button type=button class=oss-ctx-item><span>Add to new label…"),vn=e.template("<div class=oss-ctx-sep>"),Ys=e.template("<div class=oss-ctx-label>Add to label"),Us=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px;overflow:hidden><span class=oss-dot></span><span style=overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span></span><span style=opacity:0.7;font-size:11px;flex-shrink:0>"),Ws=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Find in session</span></span><span class=oss-kbd>Ctrl+F"),Hs=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Inspect session prompts</span></span><span class=oss-kbd>Alt+I"),Xs=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Copy"),Vs=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label></div><button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Search all sessions…</span></span><span class=oss-kbd>Ctrl+Shift+K"),Qs=e.template("<button type=button class=oss-ctx-item><span>Open "),Js=e.template("<button type=button class=oss-ctx-item><span>Close <!> open tab(s)"),Zs=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label> <!> selected</div><div class=oss-ctx-sep></div><button type=button class=oss-ctx-item><span>"),eo=e.template("<span class=oss-gchip><span class=oss-dot></span><span>"),to=e.template("<span class=oss-kbd>Alt+1"),no=e.template("<span class=oss-kbd>Alt+2"),so=e.template("<span class=oss-kbd>Alt+3"),oo=e.template("<span class=oss-kbd>Alt+B"),as=e.template("<span class=oss-kbd>Alt+U"),ro=e.template("<span class=oss-kbd>Alt+S"),io=e.template("<span class=oss-kbd>Alt+P"),ao=e.template("<span class=oss-kbd>Alt+H"),lo=e.template("<span class=oss-kbd>Alt+E"),co=e.template("<span class=oss-kbd>Ctrl+R"),po=e.template("<div class=oss-toolbar><div class=oss-search-wrap></div><div class=oss-controls>"),ct=e.template("<span class=oss-kbd>Enter"),ls=e.template("<span class=oss-kbd>Alt+G"),uo=e.template("<span class=oss-kbd>Alt+M"),mo=e.template("<span class=oss-kbd>Alt+T"),cs=e.template("<span class=oss-kbd>Alt+0"),ds=e.template("<div class=oss-bulk-bar><span><strong></strong> selected"),ps=e.template("<span class=oss-kbd>Ctrl+A"),fo=e.template("<div class=oss-meta-bar><span></span><div style=display:flex;align-items:center;gap:6px>"),ho=e.template("<span class=oss-kbd>Alt+L"),go=e.template("<div class=oss-footer-row>"),vo=e.template("<div class=oss-preview-list>"),bo=e.template("<div class=oss-preview><div style=display:flex;align-items:center;justify-content:space-between;gap:6px><span style=font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap>"),yo=e.template("<div class=oss-body><div class=oss-list tabindex=-1>"),ko=e.template("<div class=oss-meta-bar><span>Select multiple &amp; <strong>right-click</strong> to bookmark into a group."),us=e.template("<span class=oss-kbd>Alt+C"),ms=e.template("<div class=oss-list tabindex=-1>"),It=e.template("<span class=oss-kbd>Esc"),wo=e.template('<div class=oss-toolbar><div class="oss-search-wrap oss-bookmark-search-wrap"></div><div class=oss-controls>'),xo=e.template("<div tabindex=-1><div class=oss-nav-tabs><div class=oss-nav-pills>"),Co=e.template("<div class=oss-inline-box><span style=font-size:12px;font-weight:600>Save <!> session(s):</span><div class=oss-inline-input-wrap>"),So=e.template("<div class=oss-llm-bar><span>LLM: <strong></strong> unfinished (<!> scanned)"),$o=e.template("<div class=oss-empty>Failed: "),Yt=e.template("<div class=oss-empty>"),_o=e.template("<div class=oss-empty>No sessions matched the current filter."),bn=e.template("<div class=oss-tree-children>"),fs=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label>/</span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),Io=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><input type=checkbox class=oss-check><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label></span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),hs=e.template('<span class=oss-active-icon title="Running right now"><span class="oss-dot oss-dot-running">'),Do=e.template('<span class=oss-active-icon title="Needs approval or input"><span class="oss-dot oss-dot-attention">'),gs=e.template('<span class=oss-active-icon title="Current active tab"><span class="oss-dot oss-dot-open">'),zo=e.template('<span class=oss-active-icon title="Open in a tab"><span class="oss-dot oss-dot-open">'),Mo=e.template('<span class="oss-badge oss-badge-running">running'),Po=e.template('<span class="oss-badge oss-badge-attention">needs input'),vs=e.template('<span class="oss-badge oss-badge-model">'),Ao=e.template("<span class=oss-badge>archived"),To=e.template("<span class=oss-badge>failed"),Bo=e.template("<div class=oss-snippet>"),Eo=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div><span class=oss-row-date></span></div><div class=oss-row-sub><span class=oss-dir></span><span class=oss-badge>p</span></div></button><div class=oss-row-actions><button type=button><span>"),Lo=e.template('<span class="oss-badge oss-badge-llm">LLM: '),Ko=e.template("<div class=oss-empty>No user prompts recorded."),Fo=e.template("<div class=oss-prompt-card><div class=oss-prompt-time></div><div>"),Ro=e.template("<div class=oss-empty>No session tabs currently open."),qo=e.template('<span class="oss-badge oss-badge-open">current'),No=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div></div><div class=oss-row-sub><span class=oss-dir></span></div></button><div class=oss-row-actions><button type=button><span>"),Oo=e.template("<span class=oss-row-date>"),jo=e.template("<span class=oss-kbd>Shift+Enter"),Go=e.template("<span class=oss-kbd>Alt+="),Yo=e.template("<span class=oss-kbd>F2"),Uo=e.template("<span class=oss-kbd>Del"),Wo=e.template("<div class=oss-inline-box><div class=oss-inline-input-wrap>"),Ho=e.template('<div class=oss-group-card><div class=oss-group-hdr><div class=oss-group-title-row><button type=button class=oss-group-pill title="Cycle group color"></button><strong style=font-size:13px></strong><span class=oss-badge></span></div><div style=display:flex;gap:4px;flex-wrap:wrap></div></div><div class=oss-group-items>'),Xo=e.template("<div class=oss-group-item><button type=button class=oss-group-item-btn><span style=font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span><span class=oss-dir style=font-size:10.5px;opacity:0.65>"),Vo=e.template("<span class=oss-row-date style=margin-left:auto>"),Qo=e.template("<div class=oss-root tabindex=-1><div class=oss-toolbar><div class=oss-search-wrap></div><span style=font-size:12px;opacity:0.7> / <!> prompts</span></div><div class=oss-preview-list>"),Jo=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><div style=display:flex;gap:6px>"),Zo=e.template("<div class=oss-empty>Failed to load prompts: "),er=e.template("<div class=oss-empty>No matching prompts in this session."),tr=e.template("<div class=oss-prompt-card><div class=oss-prompt-time style=display:flex;justify-content:space-between;align-items:center><span>#<!> · </span></div><div>"),nr=e.template("<span class=oss-kbd>Alt+I"),sr=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><span style=font-size:12px;opacity:0.68>↑/↓ navigate · Ctrl+Tab tabs · Space check · Enter open · Ctrl+F find · Esc clear</span><div style=display:flex;gap:8px>"),or=e.template("<span style=display:inline-flex;align-items:center>"),rr=e.template('<aside class=oss-explorer-aside><div class=oss-explorer-inner><div class=oss-explorer-hdr><span class=oss-explorer-title><span>Session Explorer</span></span><div style=display:flex;align-items:center;gap:2px></div></div></div><div class=oss-explorer-resizer title="Drag to resize">'),ir=e.template('<button type=button class=oss-explorer-rail title="Expand left Session Explorer (Ctrl+Shift+E)">');const ar=`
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
`,Ue=[{id:"blue",label:"Steel",hex:"#3b82f6"},{id:"green",label:"Sage",hex:"#22c55e"},{id:"orange",label:"Copper",hex:"#f97316"},{id:"purple",label:"Iris",hex:"#8b5cf6"},{id:"pink",label:"Rose",hex:"#ec4899"},{id:"amber",label:"Amber",hex:"#eab308"}];function Dt(o){var A;return((A=Ue.find(X=>X.id===o))==null?void 0:A.hex)??Ue[0].hex}function lr(o){const A=Ue.findIndex(X=>X.id===o);return Ue[(A+1)%Ue.length].id}const cr=G.Schema.Struct({server:G.Schema.String,id:G.Schema.String}),dr=G.Schema.Struct({server:G.Schema.String,id:G.Schema.String,title:G.Schema.String,directory:G.Schema.String}),pr=G.Schema.Struct({id:G.Schema.String,name:G.Schema.String,color:G.Schema.String,updatedAt:G.Schema.Number,sessions:G.Schema.Array(dr)}),ur=ae.Plugin.define({stores:{sessionTabs:ae.Store.global(G.Schema.Struct({open:G.Schema.Array(cr),activeId:G.Schema.String}),{open:[],activeId:""}),bookmarks:ae.Store.global(G.Schema.Struct({groups:G.Schema.Array(pr)}),{groups:[]}),doneSessions:ae.Store.global(G.Schema.Struct({ids:G.Schema.Array(G.Schema.String)}),{ids:[]}),explorer:ae.Store.global(G.Schema.Struct({open:G.Schema.Boolean,width:G.Schema.Number}),{open:!0,width:360})}});function Ht(o){return String(o).padStart(2,"0")}function mr(o){const A=new Map;for(const V of o){const Y=new Date(V.timeUpdated||V.timeCreated),le=String(Y.getFullYear()),W=le.slice(-2),Q=Ht(Y.getMonth()+1),De=Ht(Y.getDate()),ue=W,$e=`${W}/${Q}`,We=`${W}/${Q}/${De}`;let ze=A.get(ue);ze||(ze={yy:W,fullYear:le,months:new Map,count:0},A.set(ue,ze)),ze.count++;let ce=ze.months.get($e);if(!ce){const He=Y.toLocaleDateString(void 0,{month:"short"});ce={mm:Q,monthName:He,days:new Map,count:0},ze.months.set($e,ce)}ce.count++;let Ee=ce.days.get(We);if(!Ee){const He=Y.toLocaleDateString(void 0,{weekday:"short"});Ee={dd:De,weekday:He,items:[]},ce.days.set(We,Ee)}Ee.items.push(V)}const X=[];for(const[V,Y]of A){const le=[];for(const[W,Q]of Y.months){const De=[];for(const[ue,$e]of Q.days)De.push({key:ue,dd:$e.dd,weekday:$e.weekday,items:$e.items});le.push({key:W,mm:Q.mm,monthName:Q.monthName,days:De,count:Q.count})}X.push({key:V,yy:Y.yy,fullYear:Y.fullYear,months:le,count:Y.count})}return X}function Ut(o){if(!o)return"";const A=new Date(o),X=new Date;return A.getFullYear()===X.getFullYear()&&A.getMonth()===X.getMonth()&&A.getDate()===X.getDate()?A.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):A.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function bs(o){if(!o)return"";const A=new Date(o),X=new Date,V=A.getFullYear()===X.getFullYear();return A.toLocaleString(void 0,{month:"short",day:"numeric",...V?{}:{year:"numeric"},hour:"2-digit",minute:"2-digit"})}function Wt(o){return o.replace(/^\/home\/[^/]+/,"~")}function ys(o){if(!o)return"";const A=o.indexOf("/");return A>=0?o.slice(A+1):o}function fr(o,A,X){const V=A.trim().toLowerCase().split(/\s+/).filter(Boolean);if(V.length===0)return!0;const Y=X?`${o.name} ${o.sessions.map(le=>le.title).join(" ")}`.toLowerCase():o.name.toLowerCase();return V.every(le=>Y.includes(le))}function ks(o){return[...o].sort((A,X)=>(X.updatedAt??0)-(A.updatedAt??0))}const hr=ae.Plugin.define({...ur,setup(o){o.add(ae.Style,ar);const A=()=>o.servers.list().find(n=>{var s;return(s=o.servers.get(n))==null?void 0:s.builtin})??"sidecar",X=r.createMemo(()=>new Set(o.stores.doneSessions.value.ids)),V=n=>X().has(n),Y=(n,s)=>{n.length!==0&&o.stores.doneSessions.update(p=>{const f=new Set(p.ids);for(const g of n)s?f.add(g):f.delete(g);p.ids=[...f]})};let le=!1,W="";r.createEffect(()=>{if(!o.layout.ready()||!o.stores.sessionTabs.ready()||o.servers.list().length===0)return;const s=o.tabs.list();if(!le){le=!0;const b=o.stores.sessionTabs.value;if(b.open.length>0){const S=new Set(s.map($=>{var z;return(z=$.session)==null?void 0:z.id}).filter($=>!!$)),D=A();for(const $ of b.open){if(S.has($.id))continue;const z=o.servers.get($.server)?$.server:D;o.tabs.open({server:z,id:$.id},{focus:b.activeId===$.id})}return}}const p=[];let f="";for(const b of s)b.session&&(p.push({server:b.session.server.id,id:b.session.id}),b.active&&(f=b.session.id));const g=JSON.stringify({open:p,activeId:f});g!==W&&(W=g,o.stores.sessionTabs.set({open:p,activeId:f}))});const Q=(n,s=!1)=>{if(n.length===0)return;const p=A();if(s){const f=new Set(n.map(g=>g.id));for(const g of o.tabs.list())g.session&&!f.has(g.session.id)&&o.tabs.close(g.key)}n.forEach((f,g)=>{const b=f.server&&o.servers.get(f.server)?f.server:p;o.tabs.open({server:b,id:f.id},{focus:g===n.length-1})})},De=r.createMemo(()=>{const n=new Set;for(const s of o.tabs.list())s.session&&n.add(s.session.id);return n}),ue=n=>{const s=De();let p=0;for(const f of n)s.has(f.id)&&p++;return p},$e=n=>{const s=new Set(n.sessions.map(f=>f.id));let p=0;for(const f of o.tabs.list())f.session&&s.has(f.session.id)&&(o.tabs.close(f.key),p++);o.toast.show({variant:p>0?"success":"default",title:p>0?`Closed ${p} tab(s) from "${n.name}"`:`No open tabs in "${n.name}"`})},We=n=>{var f,g,b,S,D;if(!n.session)return;const s=((f=o.servers.get(n.session.server.id))==null?void 0:f.data)??((g=o.servers.get(A()))==null?void 0:g.data),p=s==null?void 0:s.session.get(n.session.id);return{server:n.session.server.id,id:n.session.id,title:((b=p==null?void 0:p.title)==null?void 0:b.trim())||n.session.id,directory:((S=n.session.location)==null?void 0:S.directory)||((D=p==null?void 0:p.location)==null?void 0:D.directory)||""}},ze=()=>{var f,g,b,S;const n=o.sessions.current();if(!n)return;const s=((f=o.servers.get(n.server.id))==null?void 0:f.data)??((g=o.servers.get(A()))==null?void 0:g.data),p=s==null?void 0:s.session.get(n.id);return{server:n.server.id,id:n.id,title:((b=p==null?void 0:p.title)==null?void 0:b.trim())||n.id,directory:n.directory||((S=p==null?void 0:p.location)==null?void 0:S.directory)||""}},ce=()=>{const n=[],s=new Set;for(const p of o.tabs.list()){const f=We(p);!f||s.has(f.id)||(s.add(f.id),n.push(f))}return n},Ee=n=>{if(n.length===0)return"Tab group";const s=new Set(n.map(p=>p.directory).filter(Boolean));if(s.size===1){const f=[...s][0].split("/").filter(Boolean).pop();if(f)return f}return n[0].title.slice(0,40)||"Tab group"},He=(n,s)=>{const p=n.trim();if(!p||s.length===0)return!1;const f=Ue[o.stores.bookmarks.value.groups.length%Ue.length].id,g={id:`grp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:p,color:f,updatedAt:Date.now(),sessions:s.map(b=>({...b}))};return o.stores.bookmarks.update(b=>{b.groups.unshift(g)}),o.toast.show({variant:"success",title:`Saved tab group "${g.name}"`,description:`${s.length} session${s.length===1?"":"s"}`}),!0},Xt=(n,s)=>{if(s.length===0)return;let p="",f=0;o.stores.bookmarks.update(g=>{const b=g.groups.find(D=>D.id===n);if(!b)return;p=b.name;const S=new Set(b.sessions.map(D=>D.id));for(const D of s)S.has(D.id)||(b.sessions.push({...D}),S.add(D.id),f++);b.updatedAt=Date.now()}),p&&o.toast.show({variant:"success",title:`Updated "${p}"`,description:f>0?`Added ${f} session(s)`:"All selected sessions were already in this group"})},[dt,zt]=r.createSignal(null),he=()=>zt(null);let Xe,Ve,pt;const yn=n=>{const s=ks(o.stores.bookmarks.value.groups),p=Math.min(n.x,Math.max(8,window.innerWidth-270)),f=Math.min(460,Math.round(window.innerHeight*.7)),g=Math.min(n.y,Math.max(8,window.innerHeight-f-12)),b=(z,M,y)=>{z==="dialog"&&o.dialogs.active()&&Ve?Ve(M,y):(z==="pane"||o.stores.explorer.value.open)&&pt?pt(M,y):(Ke("bookmarks",M),y==null||y())},S=(z,M,y)=>{const H=new Set(M.map(B=>B.id));return[(()=>{var B=Gs();return B.firstChild,B.$$click=()=>{he(),b(z,M,y)},e.insert(B,e.createComponent(o.ui.Icon,{name:"plus",size:"small"}),null),B})(),e.createComponent(r.Show,{get when(){return s.length>0},get children(){return[vn(),Ys(),e.createComponent(r.For,{each:s,children:B=>{const ee=M.length>0&&M.every(I=>B.sessions.some(R=>R.id===I.id)),xe=!ee&&B.sessions.some(I=>H.has(I.id));return(()=>{var I=Us(),R=I.firstChild,se=R.firstChild,re=se.nextSibling,me=R.nextSibling;return I.$$click=()=>{Xt(B.id,M),y==null||y(),he()},e.insert(re,()=>B.name),e.insert(me,ee?"✓ ":xe?"• ":"",null),e.insert(me,()=>B.sessions.length,null),e.effect(Fe=>e.setStyleProperty(se,"background",Dt(B.color))),I})()}})]}})]};if(n.source==="main"){const z=n.selectedText?n.selectedText.length>26?`${n.selectedText.slice(0,26)}…`:n.selectedText:"",M=(y,H=0)=>{const B=document.querySelector('[data-component="timeline-search-bar"] input');B?(B.value=y,B.dispatchEvent(new Event("input",{bubbles:!0})),B.focus(),B.select()):H<6&&requestAnimationFrame(()=>M(y,H+1))};return(()=>{var y=Vs(),H=y.firstChild,B=H.nextSibling,ee=B.firstChild,xe=ee.firstChild;return y.$$contextmenu=I=>I.preventDefault(),e.setStyleProperty(y,"left",`${p}px`),e.setStyleProperty(y,"top",`${g}px`),e.insert(H,z?`Search “${z}”`:"Main pane"),e.insert(y,e.createComponent(r.Show,{get when(){return n.hasCurrentSession},get children(){var I=Ws(),R=I.firstChild,se=R.firstChild;return I.$$click=()=>{const re=n.selectedText;he(),o.commands.run("session.search"),re&&requestAnimationFrame(()=>M(re))},e.insert(R,e.createComponent(o.ui.Icon,{name:"magnifying-glass",size:"small"}),se),I}}),B),B.$$click=()=>{const I=n.selectedText;he(),Ke("sessions",void 0,I||void 0)},e.insert(ee,e.createComponent(o.ui.Icon,{name:"magnifying-glass",size:"small"}),xe),e.insert(y,e.createComponent(r.Show,{get when(){return n.hasCurrentSession},get children(){var I=Hs(),R=I.firstChild,se=R.firstChild;return I.$$click=()=>{const re=n.selectedText;he(),Vt(void 0,re||void 0)},e.insert(R,e.createComponent(o.ui.Icon,{name:"comment",size:"small"}),se),I}}),null),e.insert(y,e.createComponent(r.Show,{get when(){return n.currentSession},children:I=>[vn(),e.memo(()=>S("main",[I()]))]}),null),e.insert(y,e.createComponent(r.Show,{get when(){return n.selectedText},get children(){return[vn(),(()=>{var I=Xs(),R=I.firstChild,se=R.firstChild;return I.$$click=()=>{o.system.copy(n.selectedText),he()},e.insert(R,e.createComponent(o.ui.Icon,{name:"copy",size:"small"}),se),I})()]}}),null),y})()}const D=n.sessions.length,$=n.sessions.every(z=>V(z.id));return(()=>{var z=Zs(),M=z.firstChild,y=M.firstChild,H=y.nextSibling;H.nextSibling;var B=M.nextSibling,ee=B.nextSibling,xe=ee.firstChild;return z.$$contextmenu=I=>I.preventDefault(),e.setStyleProperty(z,"left",`${p}px`),e.setStyleProperty(z,"top",`${g}px`),e.insert(M,D,y),e.insert(M,D===1?"session":"sessions",H),e.insert(z,()=>S(n.source,n.sessions,n.onDone),B),e.insert(z,e.createComponent(r.Show,{get when(){return n.showOpenAction},get children(){var I=Qs(),R=I.firstChild;return R.firstChild,I.$$click=()=>{var se;Q(n.sessions,!1),(se=n.onDone)==null||se.call(n),he()},e.insert(R,D>1?`${D} sessions`:"session",null),I}}),ee),e.insert(z,e.createComponent(r.Show,{get when(){return e.memo(()=>!!(n.showCloseTabsAction&&n.tabKeys))()&&n.tabKeys.length>0},get children(){var I=Js(),R=I.firstChild,se=R.firstChild,re=se.nextSibling;return re.nextSibling,I.$$click=()=>{var me;for(const Fe of n.tabKeys??[])o.tabs.close(Fe);(me=n.onDone)==null||me.call(n),he()},e.insert(R,()=>n.tabKeys.length,re),I}}),ee),ee.$$click=()=>{Y(n.sessions.map(I=>I.id),!$),he()},e.insert(xe,$?"Mark as To be continued":"Mark as Done"),z})()},[Le,Qe]=r.createSignal(new Set);let ut;r.createEffect(()=>{const n=Le();document.querySelectorAll("[data-titlebar-tab-slot][data-tab-key]").forEach(p=>{const f=p.dataset.tabKey;f&&n.has(f)?p.setAttribute("data-oss-tab-selected","true"):p.removeAttribute("data-oss-tab-selected")})});const kn=n=>{var p;const s=n.target;dt()&&!((p=s==null?void 0:s.closest)!=null&&p.call(s,".oss-ctx-menu"))&&he()},wn=n=>{var g,b,S;if(n.button!==0)return;const s=n.target,p=(g=s==null?void 0:s.closest)==null?void 0:g.call(s,"[data-titlebar-tab-slot][data-tab-key]");if(!p){Le().size>0&&!((b=s==null?void 0:s.closest)!=null&&b.call(s,".oss-ctx-menu"))&&Qe(new Set);return}const f=p.dataset.tabKey;if(f)if(n.ctrlKey||n.metaKey)n.preventDefault(),n.stopPropagation(),Qe(D=>{const $=new Set(D);return $.has(f)?$.delete(f):$.add(f),$}),ut=f;else if(n.shiftKey){n.preventDefault(),n.stopPropagation();const D=o.tabs.list().map(y=>y.key),$=ut??((S=o.tabs.list().find(y=>y.active))==null?void 0:S.key)??f,z=D.indexOf($),M=D.indexOf(f);if(z!==-1&&M!==-1){const[y,H]=z<=M?[z,M]:[M,z];Qe(new Set(D.slice(y,H+1)))}else Qe(new Set([f]));ut=f}else Le().size>0&&Qe(new Set),ut=f},xn=n=>{var z;const s=n.target,p=(z=s==null?void 0:s.closest)==null?void 0:z.call(s,"[data-titlebar-tab-slot][data-tab-key]");if(!p)return;const f=p.dataset.tabKey;if(!f)return;const g=Le(),b=g.size>0&&g.has(f)?[...g]:n.ctrlKey||n.metaKey||n.shiftKey?[f]:[];if(b.length===0)return;const S=new Map(o.tabs.list().map(M=>[M.key,M])),D=[],$=[];for(const M of b){const y=S.get(M),H=y?We(y):void 0;H&&(D.push(H),$.push(M))}D.length!==0&&(n.preventDefault(),n.stopPropagation(),zt({x:n.clientX,y:n.clientY,source:"tabbar",sessions:D,tabKeys:$,showCloseTabsAction:!0,onDone:()=>Qe(new Set)}))},Cn=n=>{var g,b,S;if(n.defaultPrevented)return;const s=n.target;if(!((g=s==null?void 0:s.closest)!=null&&g.call(s,"main"))||s.closest('.oss-ctx-menu, .oss-explorer-aside, [data-slot="dialog-content"], [data-corvu-menu-content], [role="menu"], [data-component="terminal"], #browser-panel')||s.closest("img, video, a[href]")||s.isContentEditable||s.closest('input, textarea, select, [contenteditable="true"], [contenteditable=""]'))return;const p=ze(),f=((S=(b=window.getSelection())==null?void 0:b.toString())==null?void 0:S.trim())??"";n.preventDefault(),n.stopPropagation(),zt({x:n.clientX,y:n.clientY,source:"main",selectedText:f,hasCurrentSession:!!p,currentSession:p})},Sn=n=>{n.key==="Escape"&&dt()&&he()};document.addEventListener("pointerdown",kn,!0),document.addEventListener("click",wn,!0),document.addEventListener("contextmenu",xn,!0),document.addEventListener("contextmenu",Cn,!1),document.addEventListener("keydown",Sn,!0),r.onCleanup(()=>{document.removeEventListener("pointerdown",kn,!0),document.removeEventListener("click",wn,!0),document.removeEventListener("contextmenu",xn,!0),document.removeEventListener("contextmenu",Cn,!1),document.removeEventListener("keydown",Sn,!0)});function $n(n){var Un,Wn,Hn;const s=o.ui,p=n.variant==="dialog",f=()=>{var t;return(t=o.sessions.current())==null?void 0:t.directory},[g,b]=r.createSignal(n.initialView??"sessions"),[S,D]=r.createSignal(n.initialQuery??""),[$,z]=r.createSignal(""),[M,y]=r.createSignal(!1),[H,B]=r.createSignal(!1),[ee,xe]=r.createSignal(!1),[I,R]=r.createSignal("tbc"),[se,re]=r.createSignal(500),[me,Fe]=r.createSignal(null),[Je,Re]=r.createSignal(!0),[fe,mt]=r.createSignal(!1),[At,U]=r.createSignal(!1),[j,Ce]=r.createSignal(null),[Me,ge]=r.createSignal(null),[ye,Pe]=r.createSignal(void 0),[_e,J]=r.createSignal(void 0),[Ae,ft]=r.createSignal(void 0),[E,N]=r.createSignal(new Set),[Jt,ht]=r.createSignal(void 0),[gt,zn]=r.createSignal(!1),[Mn,Pn]=r.createSignal(!1),[An,Zt]=r.createSignal([]),[$s,_s]=r.createSignal(0),[Is,qe]=r.createSignal({}),[en,Tn]=r.createSignal("auto"),[Bn,vt]=r.createSignal(n.initialBookmarkDraft&&n.initialBookmarkDraft.length>0?{sessions:n.initialBookmarkDraft}:null),[tn,En]=r.createSignal(n.initialBookmarkDraft&&n.initialBookmarkDraft.length>0?Ee(n.initialBookmarkDraft):""),[Ln,Ze]=r.createSignal(null),[nn,sn]=r.createSignal("");let de,T,bt,Ne=null,Tt=0,Bt=0;const Ds=()=>{queueMicrotask(()=>{const t=bt==null?void 0:bt.querySelector("input");t==null||t.focus({preventScroll:!0}),t==null||t.select()})},et=(t,i)=>{if(t.length===0){o.toast.show({variant:"default",title:"No sessions selected to bookmark"});return}En(Ee(t)),vt({sessions:t,onSaved:i}),Ds()};(Un=n.registerInlineTrigger)==null||Un.call(n,et),r.onCleanup(()=>{p&&Ve===et?Ve=void 0:!p&&pt===et&&(pt=void 0)});const Kn=r.createMemo(()=>{var l;const t=o.servers.get(A()),i=t==null?void 0:t.data,m=new Set,v=new Set;if(i){for(const c of i.session.active())m.add(i.session.root(c));for(const c of i.session.permission.sessions())v.add(i.session.root(c));for(const c of i.session.form.sessions())v.add(i.session.root(c))}const a=new Set;let d;for(const c of o.tabs.list()){const k=(l=c.session)==null?void 0:l.id;if(!k)continue;const C=i?i.session.root(k):k;a.add(C),c.active&&(d=C)}return{runningRoots:m,attentionRoots:v,openTabs:a,focusedSessionId:d}}),Fn=t=>{const i=Kn();return i.attentionRoots.has(t)?"attention":i.runningRoots.has(t)?"running":i.focusedSessionId===t?"focused":i.openTabs.has(t)?"open":"idle"},Se=r.createMemo(()=>{var t;return((t=me())==null?void 0:t.items)??[]}),Et=r.createMemo(()=>mr(Se())),Lt=r.createMemo(()=>ks(o.stores.bookmarks.value.groups)),zs=r.createMemo(()=>{const t=new Map;for(const i of Se())t.set(i.sessionId,i.timeUpdated||i.timeCreated||0);return t}),Rn=t=>{var l,c,k,C,P;const i=zs(),m=A(),v=(l=o.servers.get(m))==null?void 0:l.data,a=(k=((c=o.servers.get(t.server))==null?void 0:c.data)??v)==null?void 0:k.session.get(t.id),d=((C=a==null?void 0:a.time)==null?void 0:C.updated)??((P=a==null?void 0:a.time)==null?void 0:P.created)??0;return Math.max(d,i.get(t.id)??0)},Ms=t=>t.map((i,m)=>({s:i,idx:m,ts:Rn(i)})).sort((i,m)=>m.ts!==i.ts?m.ts-i.ts:m.idx-i.idx).map(i=>i.s),Ps=r.createMemo(()=>{const t=new Map;for(const i of Lt())for(const m of i.sessions){const v=t.get(m.id)??[];v.push({id:i.id,name:i.name,color:i.color}),t.set(m.id,v)}return t}),qn=t=>e.createComponent(r.For,{get each(){return Ps().get(t.sessionId)??[]},children:i=>(()=>{var m=eo(),v=m.firstChild,a=v.nextSibling;return e.insert(a,()=>i.name),e.effect(d=>{var l=Dt(i.color),c=`Tab group: ${i.name}`,k=Dt(i.color);return l!==d.e&&e.setStyleProperty(m,"--oss-gcolor",d.e=l),c!==d.t&&e.setAttribute(m,"title",d.t=c),k!==d.a&&e.setStyleProperty(v,"background",d.a=k),d},{e:void 0,t:void 0,a:void 0}),m})()}),Kt=r.createMemo(()=>Lt().filter(t=>fr(t,$(),M()))),tt=()=>{const t=Kt(),i=Ae();return(i?t.find(m=>m.id===i):void 0)??t[0]};let Ft;r.createEffect(()=>{if(p)return;const t=Kn().focusedSessionId;if(!t){Ft=void 0;return}if(Ft===t)return;const i=Se().find(k=>k.sessionId===t);if(!i)return;Ft=t;const m=new Date(i.timeUpdated||i.timeCreated),v=String(m.getFullYear()).slice(-2),a=Ht(m.getMonth()+1),d=Ht(m.getDate()),l=[v,`${v}/${a}`,`${v}/${a}/${d}`];qe(k=>{const C={...k};for(const P of l)C[P]=!0;return C}),Pe(t),J(`ses:${t}`);const c=k=>{const C=T==null?void 0:T.querySelector(`[data-nav-id="ses:${t}"]`);C?C.scrollIntoView({block:"nearest"}):k<5&&requestAnimationFrame(()=>c(k+1))};requestAnimationFrame(()=>c(0))});const oe=r.createMemo(()=>{var v;const t=A(),i=(v=o.servers.get(t))==null?void 0:v.data,m=[];for(const a of o.tabs.list()){const d=We(a);if(!d)continue;const l=i==null?void 0:i.session.get(d.id),c=l==null?void 0:l.model,k=c?`${c.providerID}/${c.id}`:"";m.push({tabKey:a.key,session:d,active:a.active,lastModel:k})}return m}),As=r.createMemo(()=>{const t=new Set,i=Et();if(i.length===0)return t;const m=i[0];if(t.add(m.key),m.months.length>0){const v=m.months[0];t.add(v.key);for(const a of v.days.slice(0,2))t.add(a.key)}return t}),ve=t=>{const i=Is()[t];if(i!==void 0)return i;if(S().trim().length>0||j()!==null)return!0;const m=en();return m==="expanded"?!0:m==="collapsed"?!1:As().has(t)},Rt=t=>{const i=!ve(t);qe(m=>({...m,[t]:i}))},Oe=r.createMemo(()=>{const t=[];for(const i of Et())if(ve(i.key)){for(const m of i.months)if(ve(m.key))for(const v of m.days)ve(v.key)&&t.push(...v.items)}return t}),nt=r.createMemo(()=>{const t=ye(),i=Oe();return(t?i.find(m=>m.sessionId===t):void 0)??i[0]??Se()[0]}),on=r.createMemo(()=>{const t=E(),i=A();return g()==="openTabs"?oe().filter(m=>t.has(m.session.id)).map(m=>m.session):Se().filter(m=>t.has(m.sessionId)).map(m=>({server:i,id:m.sessionId,title:m.title,directory:m.directory}))}),st=(t,i=!1)=>{const m=g()==="openTabs"?oe().map(a=>a.session.id):Oe().map(a=>a.sessionId),v=Jt();if(i&&v&&v!==t){const a=m.indexOf(v),d=m.indexOf(t);if(a!==-1&&d!==-1){const[l,c]=a<=d?[a,d]:[d,a];N(k=>{const C=new Set(k);for(const P of m.slice(l,c+1))C.add(P);return C}),ht(t);return}}N(a=>{const d=new Set(a);return d.has(t)?d.delete(t):d.add(t),d}),ht(t)},yt=t=>{t.length!==0&&N(i=>{const m=new Set(i);if(t.every(a=>m.has(a)))for(const a of t)m.delete(a);else for(const a of t)m.add(a);return m})},Nn=async(t,i,m,v,a,d,l)=>{var k;const c=++Tt;Re(!0),ge(null);try{const C=f(),P=d?[...d.reasons.keys()]:v==="done"?a:void 0,O=!d&&v==="tbc"?a:void 0,q=await o.client.rpc(Ye).search({query:t,directory:i&&C?C:void 0,includeArchived:m,onlySessionIds:P,excludeSessionIds:O,limit:l,offset:0});if(c!==Tt)return;Fe(q),(!ye()||!q.items.some(u=>u.sessionId===ye()))&&Pe((k=q.items[0])==null?void 0:k.sessionId)}catch(C){if(c!==Tt)return;ge(C instanceof Error?C.message:String(C))}finally{c===Tt&&Re(!1)}};let rn;r.createEffect(()=>{const t=S(),i=H(),m=ee(),v=I(),a=o.stores.doneSessions.value.ids,d=j(),l=se();o.tabs.list().length,clearTimeout(rn),rn=setTimeout(()=>{Nn(t,i,m,v,a,d,l)},t?110:0)}),r.onCleanup(()=>clearTimeout(rn));let an=!1;r.createEffect(()=>{const t=gt(),i=nt();if($s(),!t||!i||g()!=="sessions"){Zt([]);return}const m=an;an=!1;const v=++Bt;Pn(!0),(m?o.client.rpc(Ye).refresh({}):Promise.resolve(null)).then(()=>o.client.rpc(Ye).prompts({sessionId:i.sessionId})).then(a=>{if(v!==Bt)return;Zt(a.prompts)}).catch(a=>{v===Bt&&(Zt([]),ge(a instanceof Error?a.message:String(a)))}).finally(()=>{v===Bt&&Pn(!1)})});const Ts=()=>{an=!0,_s(t=>t+1)},ln=t=>{var m;const i=t??nt();i&&(Q([{id:i.sessionId}]),(m=n.onRequestClose)==null||m.call(n))},cn=()=>{var i;const t=on();t.length!==0&&(Q(t),p||N(new Set),(i=n.onRequestClose)==null||i.call(n))},dn=()=>{const t=on();t.length!==0&&et(t,()=>N(new Set))},pn=async()=>{mt(!0),ge(null);try{await o.client.rpc(Ye).refresh({}),Ft=void 0,await Nn(S(),H(),ee(),I(),o.stores.doneSessions.value.ids,j(),se())}catch(t){ge(t instanceof Error?t.message:String(t))}finally{mt(!1)}};(Wn=n.registerRefresh)==null||Wn.call(n,pn),r.createEffect(()=>{var t;return(t=n.onRefreshingChange)==null?void 0:t.call(n,fe())}),r.onCleanup(()=>{var t;return(t=n.onRefreshingChange)==null?void 0:t.call(n,!1)});const On=async()=>{U(!0),ge(null);try{const t=f(),i=await o.client.rpc(Ye).findUnfinished({excludeSessionIds:o.stores.doneSessions.value.ids,directory:H()&&t?t:void 0,includeArchived:ee(),limit:120}),m=new Map;for(const v of i.matches)m.set(v.sessionId,v.reason);Ce({scanned:i.scanned,model:i.model,reasons:m}),b("sessions")}catch(t){ge(t instanceof Error?t.message:String(t))}finally{U(!1)}},un=(t,i,m)=>{t.preventDefault(),t.stopPropagation();const v=E();let a,d;v.size>0&&v.has(i.id)?(a=on(),g()==="openTabs"&&(d=oe().filter(l=>v.has(l.session.id)).map(l=>l.tabKey))):(a=[i],m&&(d=[m])),zt({x:t.clientX,y:t.clientY,source:p?"dialog":"pane",sessions:a,tabKeys:d,showOpenAction:g()==="sessions",showCloseTabsAction:g()==="openTabs",onDone:()=>N(new Set)})},jn=r.createMemo(()=>{const t=[];for(const i of Et()){const m=`node:${i.key}`,v=i.months.flatMap(d=>d.days.flatMap(l=>l.items.map(c=>c.sessionId))),a=i.months[0]?`node:${i.months[0].key}`:void 0;if(t.push({navId:m,kind:"node",nodeKey:i.key,parentNavId:void 0,firstChildNavId:a,sessionIds:v}),!!ve(i.key))for(const d of i.months){const l=`node:${d.key}`,c=d.days.flatMap(C=>C.items.map(P=>P.sessionId)),k=d.days[0]?`node:${d.days[0].key}`:void 0;if(t.push({navId:l,kind:"node",nodeKey:d.key,parentNavId:m,firstChildNavId:k,sessionIds:c}),!!ve(d.key))for(const C of d.days){const P=`node:${C.key}`,O=C.items.map(u=>u.sessionId),q=C.items[0]?`ses:${C.items[0].sessionId}`:void 0;if(t.push({navId:P,kind:"node",nodeKey:C.key,parentNavId:l,firstChildNavId:q,sessionIds:O}),!!ve(C.key))for(const u of C.items)t.push({navId:`ses:${u.sessionId}`,kind:"session",sessionId:u.sessionId,parentNavId:P,sessionIds:[u.sessionId]})}}}return t}),qt=r.createMemo(()=>new Map(jn().map(t=>[t.navId,t]))),Nt=r.createMemo(()=>g()==="sessions"?jn().map(t=>t.navId):g()==="openTabs"?oe().map(t=>`ses:${t.session.id}`):g()==="bookmarks"?Kt().map(t=>`grp:${t.id}`):[]),je=t=>{var i;J(t),t.startsWith("ses:")?Pe(t.slice(4)):t.startsWith("grp:")&&ft(t.slice(4)),(i=T==null?void 0:T.querySelector(`[data-nav-id="${t}"]`))==null||i.scrollIntoView({block:"nearest"})},ot=()=>{const t=_e(),i=Nt();if(t&&i.includes(t))return t;if(g()==="bookmarks"){const v=Ae();return v&&i.includes(`grp:${v}`)?`grp:${v}`:void 0}const m=ye();return m&&i.includes(`ses:${m}`)?`ses:${m}`:void 0},Bs=t=>{if(!T)return;const i=T.getBoundingClientRect(),v=Array.from(T.querySelectorAll("[data-nav-id]")).filter(c=>{const k=c.getBoundingClientRect();return k.bottom>i.top+6&&k.top<i.bottom-6});if(v.length===0)return;const a=v.filter(c=>{const k=c.getBoundingClientRect();return k.top>=i.top-2&&k.bottom<=i.bottom+2}),d=a.length>0?a:v,l=t==="first"?d[0]:d[d.length-1];return(l==null?void 0:l.getAttribute("data-nav-id"))??void 0},Gn=t=>{if(!t||!T)return!1;const i=T.querySelector(`[data-nav-id="${t}"]`);if(!i)return!1;const m=T.getBoundingClientRect(),v=i.getBoundingClientRect();return v.bottom>m.top+4&&v.top<m.bottom-4},Yn=t=>{const i=Nt();if(i.length===0)return;const m=document.activeElement;m&&(m.tagName==="INPUT"||m.tagName==="TEXTAREA")&&(T==null||T.focus({preventScroll:!0}));const v=ot(),a=t>0&&Ne==="down"||t>0&&!Gn(v)?"first":t<0&&Ne==="up"||t<0&&!Gn(v)?"last":null;if(Ne=null,a){const c=Bs(a);if(c){je(c);return}}const d=v?i.indexOf(v):-1,l=d===-1?t>0?0:i.length-1:(d+t+i.length)%i.length;je(i[l])},mn=t=>{var d,l,c,k,C,P,O,q;const i=t.target,m=(i==null?void 0:i.tagName)==="INPUT"&&i.type!=="checkbox"&&i.type!=="button",v=(i==null?void 0:i.tagName)==="TEXTAREA",a=m||v;if(t.key==="Escape"){if(dt()){t.preventDefault(),t.stopPropagation(),he();return}if(Bn()){t.preventDefault(),t.stopPropagation(),vt(null);return}if(Ln()){t.preventDefault(),t.stopPropagation(),Ze(null);return}if(g()==="bookmarks"&&$().trim().length>0){t.preventDefault(),t.stopPropagation(),z("");return}if(S().trim().length>0){t.preventDefault(),t.stopPropagation(),D("");return}return}if(!((d=i==null?void 0:i.closest)!=null&&d.call(i,".oss-inline-box"))){if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="f"){t.preventDefault(),t.stopPropagation();const u=de==null?void 0:de.querySelector(".oss-search-wrap input");u==null||u.focus(),u==null||u.select();return}if(t.ctrlKey&&!t.altKey&&!t.metaKey&&t.key==="Tab"){t.preventDefault(),t.stopPropagation(),(l=t.stopImmediatePropagation)==null||l.call(t);const u=["sessions","openTabs","bookmarks"],h=u.indexOf(g()),w=u[(h+(t.shiftKey?-1:1)+u.length)%u.length];N(new Set),b(w),queueMicrotask(()=>{if(!de)return;const F=document.activeElement;(!F||!de.contains(F))&&(T??de).focus({preventScroll:!0})});return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="r"){t.preventDefault(),t.stopPropagation(),pn();return}if(t.altKey&&!t.ctrlKey&&!t.metaKey){const u=t.key.toLowerCase();if(u==="1"){t.preventDefault(),t.stopPropagation(),N(new Set),b("sessions");return}if(u==="2"){t.preventDefault(),t.stopPropagation(),N(new Set),b("openTabs");return}if(u==="3"){t.preventDefault(),t.stopPropagation(),N(new Set),b("bookmarks");return}if(u==="w"){t.preventDefault(),t.stopPropagation(),N(new Set),b(h=>h==="sessions"?"openTabs":h==="openTabs"?"bookmarks":"sessions");return}if(u==="b"){t.preventDefault(),t.stopPropagation(),et(ce());return}if(u==="u"){t.preventDefault(),t.stopPropagation(),j()?Ce(null):On();return}if(u==="l"&&g()==="sessions"){(((c=me())==null?void 0:c.total)??0)>Se().length&&(t.preventDefault(),t.stopPropagation(),re(h=>h+500));return}if(u==="s"){t.preventDefault(),t.stopPropagation(),R(h=>h==="tbc"?"all":h==="all"?"done":"tbc");return}if(u==="p"&&f()){t.preventDefault(),t.stopPropagation(),B(h=>!h);return}if(u==="h"){t.preventDefault(),t.stopPropagation(),xe(h=>!h);return}if(u==="e"){t.preventDefault(),t.stopPropagation(),qe({}),Tn(h=>h==="expanded"?"collapsed":"expanded");return}if(u==="i"&&g()==="sessions"){if(t.preventDefault(),t.stopPropagation(),p)zn(h=>!h);else{const h=nt();h&&Vt({id:h.sessionId,title:h.title,directory:h.directory})}return}if(u==="g"&&E().size>0){t.preventDefault(),t.stopPropagation(),dn();return}if(u==="m"&&E().size>0){t.preventDefault(),t.stopPropagation(),Y([...E()],!0),N(new Set);return}if(u==="t"&&E().size>0){t.preventDefault(),t.stopPropagation(),Y([...E()],!1),N(new Set);return}if(u==="c"){if(g()==="bookmarks"){const h=tt();h&&(t.preventDefault(),t.stopPropagation(),$e(h));return}if(g()==="openTabs"&&E().size>0){t.preventDefault(),t.stopPropagation();const h=E();for(const w of oe())h.has(w.session.id)&&o.tabs.close(w.tabKey);N(new Set);return}}if((u==="="||u==="+")&&g()==="bookmarks"){const h=tt();h&&(t.preventDefault(),t.stopPropagation(),Xt(h.id,ce()));return}if(u==="0"&&E().size>0){t.preventDefault(),t.stopPropagation(),N(new Set);return}}if(t.key==="F2"&&g()==="bookmarks"){const u=tt();u&&(t.preventDefault(),t.stopPropagation(),Ze(u.id),sn(u.name));return}if(t.key==="Delete"&&!a&&g()==="bookmarks"){const u=tt();u&&(t.preventDefault(),t.stopPropagation(),o.stores.bookmarks.update(h=>{h.groups=h.groups.filter(w=>w.id!==u.id)}));return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="a"&&!a){const u=g()==="sessions"?Oe().map(h=>h.sessionId):g()==="openTabs"?oe().map(h=>h.session.id):[];u.length>0&&(t.preventDefault(),t.stopPropagation(),yt(u));return}if(t.key==="ArrowLeft"&&!a&&g()==="sessions"){const u=ot(),h=u?qt().get(u):void 0;if(!h)return;t.preventDefault(),t.stopPropagation(),h.kind==="node"&&h.nodeKey&&ve(h.nodeKey)?qe(w=>({...w,[h.nodeKey]:!1})):h.parentNavId&&je(h.parentNavId);return}if(t.key==="ArrowRight"&&!a&&g()==="sessions"){const u=ot(),h=u?qt().get(u):void 0;if(!h)return;t.preventDefault(),t.stopPropagation(),h.kind==="node"&&h.nodeKey&&(ve(h.nodeKey)?h.firstChildNavId&&je(h.firstChildNavId):qe(w=>({...w,[h.nodeKey]:!0})));return}if(t.key==="PageDown"){if(T){t.preventDefault(),t.stopPropagation();const u=Math.max(100,T.clientHeight-40);T.scrollTop=Math.min(T.scrollHeight-T.clientHeight,T.scrollTop+u),Ne="down";const h=document.activeElement;h&&(h.tagName==="INPUT"||h.tagName==="TEXTAREA")&&T.focus({preventScroll:!0})}return}if(t.key==="PageUp"){if(T){t.preventDefault(),t.stopPropagation();const u=Math.max(100,T.clientHeight-40);T.scrollTop=Math.max(0,T.scrollTop-u),Ne="up";const h=document.activeElement;h&&(h.tagName==="INPUT"||h.tagName==="TEXTAREA")&&T.focus({preventScroll:!0})}return}if(t.key==="ArrowDown"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="n"){t.preventDefault(),t.stopPropagation(),Yn(1);return}if(t.key==="ArrowUp"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="p"){t.preventDefault(),t.stopPropagation(),Yn(-1);return}if(t.key==="Home"&&!a){const u=Nt();u.length>0&&(t.preventDefault(),t.stopPropagation(),Ne=null,je(u[0]));return}if(t.key==="End"&&!a){const u=Nt();u.length>0&&(t.preventDefault(),t.stopPropagation(),Ne=null,je(u[u.length-1]));return}if(t.code==="Space"&&(!a||t.ctrlKey||t.metaKey)){if(g()==="sessions"){const u=ot(),h=u?qt().get(u):void 0;if((h==null?void 0:h.kind)==="node"){t.preventDefault(),t.stopPropagation(),yt(h.sessionIds);return}const w=(h==null?void 0:h.sessionId)??ye()??((k=Oe()[0])==null?void 0:k.sessionId);w&&(t.preventDefault(),t.stopPropagation(),st(w,t.shiftKey));return}if(g()==="openTabs"){const u=ot(),h=u!=null&&u.startsWith("ses:")?u.slice(4):ye()??((C=oe()[0])==null?void 0:C.session.id);h&&(t.preventDefault(),t.stopPropagation(),st(h,t.shiftKey))}return}if(t.key==="Enter"&&!t.isComposing){if(t.preventDefault(),t.stopPropagation(),g()==="bookmarks"){const u=tt();u&&(Q(u.sessions,t.shiftKey),(P=n.onRequestClose)==null||P.call(n));return}if(g()==="sessions"){const u=ot(),h=u?qt().get(u):void 0;if((h==null?void 0:h.kind)==="node"&&h.nodeKey&&E().size===0){Rt(h.nodeKey);return}}if(E().size>0)cn();else if(g()==="openTabs"){const u=ye()??((O=oe()[0])==null?void 0:O.session.id),h=oe().find(w=>w.session.id===u);h&&(o.tabs.focus(h.tabKey),(q=n.onRequestClose)==null||q.call(n))}else ln()}}};if(p){document.addEventListener("keydown",mn,!0),r.onCleanup(()=>document.removeEventListener("keydown",mn,!0));const t=()=>{if(!de||!de.isConnected)return!1;const v=de.closest("[data-dialog-layer]");if(!v)return!1;const a=document.querySelectorAll("[data-dialog-layer]");return a.length>0&&a[a.length-1]===v},i=v=>{if(!t())return;const a=de==null?void 0:de.closest('[data-slot="dialog-content"]');if(!a)return;const d=v.target;d instanceof Node&&(a.contains(d)||d instanceof Element&&d.closest(".oss-ctx-menu"))||(v.stopImmediatePropagation(),queueMicrotask(()=>{if(!t())return;const l=(T&&T.isConnected?T:de)??a.querySelector("input, button");l==null||l.focus({preventScroll:!0})}))},m=v=>{t()&&(v.preventDefault(),v.stopImmediatePropagation())};document.addEventListener("focusin",i,!0),document.addEventListener("interactOutside.focusOutside",m,!0),r.onCleanup(()=>{document.removeEventListener("focusin",i,!0),document.removeEventListener("interactOutside.focusOutside",m,!0)})}return(Hn=n.renderFooterActions)==null||Hn.call(n,{viewMode:g,checkedCount:()=>E().size,selectedItem:nt,showPrompts:gt,togglePrompts:()=>zn(t=>!t),openSelected:()=>ln(),openChecked:cn}),(()=>{var t=xo(),i=t.firstChild,m=i.firstChild;e.addEventListener(t,"keydown",p?void 0:mn,!0);var v=de;return typeof v=="function"?e.use(v,t):de=t,e.className(t,p?"oss-root":"oss-pane-root"),e.insert(m,e.createComponent(s.Button,{size:"small",get variant(){return g()==="sessions"?"contrast":"ghost"},icon:"calendar",onClick:()=>{N(new Set),b("sessions")},get children(){return[p?"Sessions (YY/MM/DD)":"Sessions",to()]}}),null),e.insert(m,e.createComponent(s.Button,{size:"small",get variant(){return g()==="openTabs"?"contrast":"ghost"},icon:"sessions-stack",onClick:()=>{N(new Set),b("openTabs")},get children(){return[e.memo(()=>p?`Open tabs (${oe().length})`:`Open (${oe().length})`),no()]}}),null),e.insert(m,e.createComponent(s.Button,{size:"small",get variant(){return g()==="bookmarks"?"contrast":"ghost"},icon:"pin",onClick:()=>{N(new Set),b("bookmarks")},get children(){return[e.memo(()=>`Labels (${Lt().length})`),so()]}}),null),e.insert(i,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"plus",onClick:()=>et(ce()),get children(){return[e.memo(()=>p?`Bookmark all open (${ce().length})`:`Bookmark (${ce().length})`),oo()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return Bn()},children:a=>(()=>{var d=Co(),l=d.firstChild,c=l.firstChild,k=c.nextSibling;k.nextSibling;var C=l.nextSibling,P=bt;return typeof P=="function"?e.use(P,d):bt=d,e.insert(l,()=>a().sessions.length,k),e.insert(C,e.createComponent(s.TextInput,{label:"Tab group name",placeholder:"Group name (e.g. vedAH-svara)",get value(){return tn()},onInput:En,onSubmit:O=>{var q,u;He(O,a().sessions)&&((u=(q=a()).onSaved)==null||u.call(q),vt(null))},autofocus:!0})),e.insert(d,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!tn().trim()},onClick:()=>{var O,q;He(tn(),a().sessions)&&((q=(O=a()).onSaved)==null||q.call(O),vt(null))},get children(){return["Save",ct()]}}),null),e.insert(d,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>vt(null),get children(){return["Cancel",It()]}}),null),d})()}),null),e.insert(t,e.createComponent(r.Show,{get when(){return g()==="sessions"},get children(){return[(()=>{var a=po(),d=a.firstChild,l=d.nextSibling;return e.insert(d,e.createComponent(s.TextInput,{label:"Search sessions and prompts",placeholder:p?"Search titles, prompts, folder, or ses_... ID (Ctrl+F)":"Search titles & prompts… (Ctrl+F)",type:"search",get value(){return S()},onInput:c=>{qe({}),re(500),D(c)},autofocus:p})),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return j()?"contrast":"neutral"},icon:"bolt",get busy(){return At()},onClick:()=>void On(),get children(){return[p?"Find unfinished (LLM)":"Unfinished",as()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return I()==="tbc"?"contrast":"neutral"},icon:"checklist",onClick:()=>R(c=>c==="tbc"?"all":c==="all"?"done":"tbc"),get children(){return[e.memo(()=>e.memo(()=>I()==="tbc")()?"TBC":I()==="done"?"Done":"All"),ro()]}}),null),e.insert(l,e.createComponent(r.Show,{get when(){return f()},get children(){return e.createComponent(s.Button,{size:"small",get variant(){return H()?"contrast":"neutral"},icon:"folder",onClick:()=>B(c=>!c),get children(){return[e.memo(()=>H()?"Folder":"All dirs"),io()]}})}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return ee()?"contrast":"neutral"},icon:"archive",onClick:()=>xe(c=>!c),get children(){return[e.memo(()=>ee()?"Arch: on":"Arch: off"),ao()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",variant:"ghost",get icon(){return en()==="expanded"?"collapse":"expand"},onClick:()=>{qe({}),Tn(c=>c==="expanded"?"collapsed":"expanded")},get children(){return[e.memo(()=>en()==="expanded"?"Collapse":"Expand"),lo()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"refresh",get busy(){return fe()},onClick:()=>void pn(),get children(){return[p?"Refresh":"",co()]}}),null),a})(),e.createComponent(r.Show,{get when(){return j()},children:a=>(()=>{var d=So(),l=d.firstChild,c=l.firstChild,k=c.nextSibling,C=k.nextSibling,P=C.nextSibling;return P.nextSibling,e.insert(k,()=>a().reasons.size),e.insert(l,()=>a().scanned,P),e.insert(d,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Ce(null),get children(){return["Clear",as()]}}),null),d})()}),e.createComponent(r.Show,{get when(){return E().size>0},get children(){var a=ds(),d=a.firstChild,l=d.firstChild;return e.insert(l,()=>E().size),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:cn,get children(){return["Open ",e.memo(()=>E().size),ct()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"pin",onClick:dn,get children(){return["Group",ls()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"circle-check",onClick:()=>{Y([...E()],!0),N(new Set)},get children(){return["Done",uo()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"clock",onClick:()=>{Y([...E()],!1),N(new Set)},get children(){return["TBC",mo()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>N(new Set),get children(){return["Clear",cs()]}}),null),a}}),(()=>{var a=fo(),d=a.firstChild,l=d.nextSibling;return e.insert(d,e.createComponent(r.Show,{get when(){return me()},fallback:"Indexing…",children:c=>p?`Showing ${c().items.length} of ${c().total} matches (${c().indexedSessions} sessions · ${c().indexedPrompts} user prompts · ${X().size} done)`:`${c().items.length}/${c().total} · ${c().indexedPrompts} prompts · ${X().size} done`})),e.insert(l,e.createComponent(r.Show,{get when(){return Oe().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>yt(Oe().map(c=>c.sessionId)),get children(){return[e.memo(()=>Oe().every(c=>E().has(c.sessionId))?"None":"Select all"),ps()]}})}}),null),e.insert(l,e.createComponent(r.Show,{get when(){return Je()},get children(){return e.createComponent(s.Loader,{size:"small"})}}),null),a})(),e.createComponent(r.Show,{get when(){return Me()},children:a=>(()=>{var d=$o();return d.firstChild,e.insert(d,a,null),d})()}),(()=>{var a=yo(),d=a.firstChild,l=T;return typeof l=="function"?e.use(l,d):T=d,e.insert(d,e.createComponent(r.Show,{get when(){return!Je()||Se().length>0},get fallback(){return(()=>{var c=Yt();return e.insert(c,e.createComponent(s.Loader,{size:"normal"})),c})()},get children(){return e.createComponent(r.Show,{get when(){return Se().length>0},get fallback(){return _o()},get children(){return[e.createComponent(r.For,{get each(){return Et()},children:c=>{const k=()=>ve(c.key);return(()=>{var C=fs(),P=C.firstChild,O=P.firstChild,q=O.firstChild,u=q.firstChild,h=q.nextSibling,w=h.nextSibling;return O.$$click=()=>{J(`node:${c.key}`),Rt(c.key)},O.addEventListener("mouseenter",()=>J(`node:${c.key}`)),e.insert(O,e.createComponent(s.Icon,{get name(){return k()?"chevron-down":"chevron-right"},size:"small"}),q),e.insert(q,()=>c.yy,u),e.insert(h,()=>c.fullYear),e.insert(w,()=>c.count),e.insert(C,e.createComponent(r.Show,{get when(){return k()},get children(){var F=bn();return e.insert(F,e.createComponent(r.For,{get each(){return c.months},children:K=>{const te=()=>ve(K.key);return(()=>{var Z=fs(),pe=Z.firstChild,x=pe.firstChild,ne=x.firstChild,Te=ne.firstChild,kt=ne.nextSibling,Ot=kt.nextSibling;return x.$$click=()=>{J(`node:${K.key}`),Rt(K.key)},x.addEventListener("mouseenter",()=>J(`node:${K.key}`)),e.insert(x,e.createComponent(s.Icon,{get name(){return te()?"chevron-down":"chevron-right"},size:"small"}),ne),e.insert(ne,()=>K.key,Te),e.insert(kt,()=>K.monthName),e.insert(Ot,()=>K.count),e.insert(Z,e.createComponent(r.Show,{get when(){return te()},get children(){var ke=bn();return e.insert(ke,e.createComponent(r.For,{get each(){return K.days},children:ie=>{const wt=()=>ve(ie.key),fn=()=>ie.items.map(xt=>xt.sessionId);return(()=>{var xt=Io(),Es=xt.firstChild,jt=Es.firstChild,rt=jt.nextSibling,hn=rt.firstChild,Xn=hn.nextSibling,Ls=Xn.nextSibling;return jt.addEventListener("change",()=>yt(fn())),rt.$$click=()=>{J(`node:${ie.key}`),Rt(ie.key)},rt.addEventListener("mouseenter",()=>J(`node:${ie.key}`)),e.insert(rt,e.createComponent(s.Icon,{get name(){return wt()?"chevron-down":"chevron-right"},size:"small"}),hn),e.insert(hn,()=>ie.key),e.insert(Xn,()=>ie.weekday),e.insert(Ls,()=>ie.items.length),e.insert(xt,e.createComponent(r.Show,{get when(){return wt()},get children(){var be=bn();return e.insert(be,e.createComponent(r.For,{get each(){return ie.items},children:L=>{const Ie=()=>Fn(L.sessionId),Ct=()=>ys(L.lastModel),St=()=>V(L.sessionId),Ks=()=>{var we;return(we=j())==null?void 0:we.reasons.get(L.sessionId)},Fs=()=>({server:A(),id:L.sessionId,title:L.title,directory:L.directory});return(()=>{var we=Eo(),Vn=we.firstChild,Qn=Vn.firstChild,Gt=Vn.nextSibling,Jn=Gt.firstChild,it=Jn.firstChild,$t=it.firstChild,Rs=it.nextSibling,Be=Jn.nextSibling,gn=Be.firstChild,at=gn.nextSibling,qs=at.firstChild,Ns=Gt.nextSibling,_t=Ns.firstChild,Zn=_t.firstChild;return we.$$contextmenu=_=>un(_,Fs()),we.addEventListener("mouseenter",()=>{J(`ses:${L.sessionId}`),Pe(L.sessionId)}),Qn.$$click=_=>{_.stopPropagation(),st(L.sessionId,_.shiftKey)},Gt.$$click=_=>{if(_.shiftKey||_.ctrlKey||_.metaKey){_.preventDefault(),st(L.sessionId,_.shiftKey);return}ln(L)},e.insert(it,e.createComponent(r.Show,{get when(){return Ie()==="running"},get children(){var _=hs();return _.firstChild,e.insert(_,e.createComponent(s.Icon,{name:"bolt",size:"small"}),null),_}}),$t),e.insert(it,e.createComponent(r.Show,{get when(){return Ie()==="attention"},get children(){var _=Do();return _.firstChild,e.insert(_,e.createComponent(s.Icon,{name:"circle-exclamation",size:"small"}),null),_}}),$t),e.insert(it,e.createComponent(r.Show,{get when(){return Ie()==="focused"},get children(){var _=gs();return _.firstChild,e.insert(_,e.createComponent(s.Icon,{name:"status-active",size:"small"}),null),_}}),$t),e.insert(it,e.createComponent(r.Show,{get when(){return Ie()==="open"},get children(){var _=zo();return _.firstChild,e.insert(_,e.createComponent(s.Icon,{name:"eye",size:"small"}),null),_}}),$t),e.insert($t,()=>L.title),e.insert(Rs,()=>Ut(L.timeUpdated)),e.insert(Be,e.createComponent(qn,{get sessionId(){return L.sessionId}}),gn),e.insert(gn,()=>Wt(L.directory)),e.insert(Be,e.createComponent(r.Show,{get when(){return Ie()==="running"},get children(){return Mo()}}),at),e.insert(Be,e.createComponent(r.Show,{get when(){return Ie()==="attention"},get children(){return Po()}}),at),e.insert(Be,e.createComponent(r.Show,{get when(){return Ks()},children:_=>(()=>{var lt=Lo();return lt.firstChild,e.insert(lt,_,null),lt})()}),at),e.insert(Be,e.createComponent(r.Show,{get when(){return Ct()},get children(){var _=vs();return e.insert(_,Ct),e.effect(()=>e.setAttribute(_,"title",L.lastModel)),_}}),at),e.insert(at,()=>L.promptCount,qs),e.insert(Be,e.createComponent(r.Show,{get when(){return L.archived},get children(){return Ao()}}),null),e.insert(Be,e.createComponent(r.Show,{get when(){return L.outcome==="failed"},get children(){return To()}}),null),e.insert(Gt,e.createComponent(r.Show,{get when(){return e.memo(()=>!!L.snippet)()&&S().trim().length>0},get children(){var _=Bo();return e.insert(_,()=>L.snippet),_}}),null),_t.$$click=_=>{_.stopPropagation(),Y([L.sessionId],!St())},e.insert(_t,e.createComponent(s.Icon,{get name(){return St()?"circle-check":"clock"},size:"small"}),Zn),e.insert(Zn,()=>St()?"Done":"TBC"),e.effect(_=>{var rs,is;var lt=`ses:${L.sessionId}`,es=L.sessionId,ts=_e()===`ses:${L.sessionId}`||!((rs=_e())!=null&&rs.startsWith("node:"))&&((is=nt())==null?void 0:is.sessionId)===L.sessionId?"true":"false",ns=E().has(L.sessionId)?"true":"false",ss=`oss-status-btn ${St()?"oss-status-done":""}`,os=St()?"Marked Done — click to set To be continued":"To be continued — click to mark Done";return lt!==_.e&&e.setAttribute(we,"data-nav-id",_.e=lt),es!==_.t&&e.setAttribute(we,"data-session-id",_.t=es),ts!==_.a&&e.setAttribute(we,"data-active",_.a=ts),ns!==_.o&&e.setAttribute(we,"data-checked",_.o=ns),ss!==_.i&&e.className(_t,_.i=ss),os!==_.n&&e.setAttribute(_t,"title",_.n=os),_},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),e.effect(()=>Qn.checked=E().has(L.sessionId)),we})()}})),be}}),null),e.effect(be=>{var L=`Select all ${ie.items.length} sessions on ${ie.key}`,Ie=`node:${ie.key}`,Ct=_e()===`node:${ie.key}`?"true":"false";return L!==be.e&&e.setAttribute(jt,"title",be.e=L),Ie!==be.t&&e.setAttribute(rt,"data-nav-id",be.t=Ie),Ct!==be.a&&e.setAttribute(rt,"data-active",be.a=Ct),be},{e:void 0,t:void 0,a:void 0}),e.effect(()=>jt.checked=fn().length>0&&fn().every(be=>E().has(be))),xt})()}})),ke}}),null),e.effect(ke=>{var ie=`node:${K.key}`,wt=_e()===`node:${K.key}`?"true":"false";return ie!==ke.e&&e.setAttribute(x,"data-nav-id",ke.e=ie),wt!==ke.t&&e.setAttribute(x,"data-active",ke.t=wt),ke},{e:void 0,t:void 0}),Z})()}})),F}}),null),e.effect(F=>{var K=`node:${c.key}`,te=_e()===`node:${c.key}`?"true":"false";return K!==F.e&&e.setAttribute(O,"data-nav-id",F.e=K),te!==F.t&&e.setAttribute(O,"data-active",F.t=te),F},{e:void 0,t:void 0}),C})()}}),e.createComponent(r.Show,{get when(){var c;return(((c=me())==null?void 0:c.total)??0)>Se().length},get children(){var c=go();return e.insert(c,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"arrow-down-to-line",onClick:()=>re(k=>k+500),get children(){return["Load 500 more (",e.memo(()=>{var k;return(((k=me())==null?void 0:k.total)??0)-Se().length})," remaining)",ho()]}})),c}})]}})}})),e.insert(a,e.createComponent(r.Show,{get when(){return p&&gt()},get children(){var c=bo(),k=c.firstChild,C=k.firstChild;return e.insert(C,()=>{var P;return((P=nt())==null?void 0:P.title)??"Prompts"}),e.insert(k,e.createComponent(s.Tooltip,{value:"Refresh prompts preview",get children(){return e.createComponent(s.IconButton,{icon:"refresh",label:"Refresh prompts preview",size:"small",variant:"ghost",get busy(){return Mn()},onClick:Ts})}}),null),e.insert(c,e.createComponent(r.Show,{get when(){return!Mn()},get fallback(){return(()=>{var P=Yt();return e.insert(P,e.createComponent(s.Loader,{size:"small"})),P})()},get children(){var P=vo();return e.insert(P,e.createComponent(r.Show,{get when(){return An().length>0},get fallback(){return Ko()},get children(){return e.createComponent(r.For,{get each(){return An()},children:O=>(()=>{var q=Fo(),u=q.firstChild,h=u.nextSibling;return e.insert(u,()=>Ut(O.timeCreated)),e.insert(h,()=>O.text),q})()})}})),P}}),null),c}}),null),a})()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return g()==="openTabs"},get children(){return[(()=>{var a=ko();return a.firstChild,e.insert(a,e.createComponent(r.Show,{get when(){return oe().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>yt(oe().map(d=>d.session.id)),get children(){return[e.memo(()=>oe().every(d=>E().has(d.session.id))?"Unselect all":"Select all"),ps()]}})}}),null),a})(),e.createComponent(r.Show,{get when(){return E().size>0},get children(){var a=ds(),d=a.firstChild,l=d.firstChild;return e.insert(l,()=>E().size),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"pin",onClick:dn,get children(){return["Bookmark group…",ls()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"danger",icon:"close",onClick:()=>{const c=E();for(const k of oe())c.has(k.session.id)&&o.tabs.close(k.tabKey);N(new Set)},get children(){return["Close tabs",us()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close-small",onClick:()=>N(new Set),get children(){return["Clear",cs()]}}),null),a}}),(()=>{var a=ms(),d=T;return typeof d=="function"?e.use(d,a):T=a,e.insert(a,e.createComponent(r.Show,{get when(){return oe().length>0},get fallback(){return Ro()},get children(){return e.createComponent(r.For,{get each(){return oe()},children:l=>{const c=()=>Fn(l.session.id),k=()=>V(l.session.id);return(()=>{var C=No(),P=C.firstChild,O=P.firstChild,q=P.nextSibling,u=q.firstChild,h=u.firstChild,w=h.firstChild,F=u.nextSibling,K=F.firstChild,te=q.nextSibling,Z=te.firstChild,pe=Z.firstChild;return C.$$contextmenu=x=>un(x,l.session,l.tabKey),C.addEventListener("mouseenter",()=>{J(`ses:${l.session.id}`),Pe(l.session.id)}),O.$$click=x=>{x.stopPropagation(),st(l.session.id,x.shiftKey)},q.$$click=x=>{var ne;if(x.shiftKey||x.ctrlKey||x.metaKey){x.preventDefault(),st(l.session.id,x.shiftKey);return}o.tabs.focus(l.tabKey),(ne=n.onRequestClose)==null||ne.call(n)},e.insert(h,e.createComponent(r.Show,{get when(){return c()==="running"},get children(){var x=hs();return x.firstChild,e.insert(x,e.createComponent(s.Icon,{name:"bolt",size:"small"}),null),x}}),w),e.insert(h,e.createComponent(r.Show,{get when(){return l.active},get children(){var x=gs();return x.firstChild,e.insert(x,e.createComponent(s.Icon,{name:"status-active",size:"small"}),null),x}}),w),e.insert(w,()=>l.session.title),e.insert(F,e.createComponent(qn,{get sessionId(){return l.session.id}}),K),e.insert(K,()=>Wt(l.session.directory)),e.insert(F,e.createComponent(r.Show,{get when(){return l.active},get children(){return qo()}}),null),e.insert(F,e.createComponent(r.Show,{get when(){return l.lastModel},get children(){var x=vs();return e.insert(x,()=>ys(l.lastModel)),e.effect(()=>e.setAttribute(x,"title",l.lastModel)),x}}),null),Z.$$click=x=>{x.stopPropagation(),Y([l.session.id],!k())},e.insert(Z,e.createComponent(s.Icon,{get name(){return k()?"circle-check":"clock"},size:"small"}),pe),e.insert(pe,()=>k()?"Done":"TBC"),e.effect(x=>{var ne=`ses:${l.session.id}`,Te=l.session.id,kt=ye()===l.session.id?"true":"false",Ot=E().has(l.session.id)?"true":"false",ke=`oss-status-btn ${k()?"oss-status-done":""}`;return ne!==x.e&&e.setAttribute(C,"data-nav-id",x.e=ne),Te!==x.t&&e.setAttribute(C,"data-session-id",x.t=Te),kt!==x.a&&e.setAttribute(C,"data-active",x.a=kt),Ot!==x.o&&e.setAttribute(C,"data-checked",x.o=Ot),ke!==x.i&&e.className(Z,x.i=ke),x},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),e.effect(()=>O.checked=E().has(l.session.id)),C})()}})}})),a})()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return g()==="bookmarks"},get children(){return[(()=>{var a=wo(),d=a.firstChild,l=d.nextSibling;return e.insert(d,e.createComponent(s.TextInput,{label:"Filter labels",placeholder:p?"Filter labels by words in title… (Ctrl+F)":"Filter labels by title…",type:"search",get value(){return $()},onInput:z,get autofocus(){return p&&g()==="bookmarks"}})),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return M()?"contrast":"neutral"},icon:"magnifying-glass",onClick:()=>y(c=>!c),get children(){return M()?"Title + sessions":"Title only"}}),null),e.insert(l,e.createComponent(r.Show,{get when(){return $().trim().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>z(""),get children(){return["Clear",It()]}})}}),null),a})(),(()=>{var a=ms(),d=T;return typeof d=="function"?e.use(d,a):T=a,e.insert(a,e.createComponent(r.Show,{get when(){return Kt().length>0},get fallback(){return(()=>{var l=Yt();return e.insert(l,(()=>{var c=e.memo(()=>Lt().length===0);return()=>c()?'No labels yet. Click "Bookmark" above, or select rows and right-click.':`No labels match "${$().trim()}".`})()),l})()},get children(){return e.createComponent(r.For,{get each(){return Kt()},children:l=>(()=>{var c=Ho(),k=c.firstChild,C=k.firstChild,P=C.firstChild,O=P.nextSibling,q=O.nextSibling,u=C.nextSibling,h=k.nextSibling;return c.addEventListener("mouseenter",()=>{J(`grp:${l.id}`),ft(l.id)}),P.$$click=()=>{o.stores.bookmarks.update(w=>{const F=w.groups.find(K=>K.id===l.id);F&&(F.color=lr(F.color))})},e.insert(O,()=>l.name),e.insert(q,()=>l.sessions.length),e.insert(C,e.createComponent(r.Show,{get when(){return l.updatedAt},get children(){var w=Oo();return e.insert(w,()=>bs(l.updatedAt)),e.effect(()=>e.setAttribute(w,"title",new Date(l.updatedAt).toLocaleString())),w}}),null),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:()=>{var w;Q(l.sessions,!1),(w=n.onRequestClose)==null||w.call(n)},get children(){return["Open",ct()]}}),null),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"repeat",onClick:()=>{var w;Q(l.sessions,!0),(w=n.onRequestClose)==null||w.call(n)},get children(){return["Replace",jo()]}}),null),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"close",get disabled(){return ue(l.sessions)===0},onClick:()=>$e(l),get children(){return["Close (",e.memo(()=>ue(l.sessions)),")",us()]}}),null),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"plus",onClick:()=>Xt(l.id,ce()),get children(){return["Add open",Go()]}}),null),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"pencil-line",onClick:()=>{Ze(l.id),sn(l.name)},get children(){return["Rename",Yo()]}}),null),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"danger",icon:"trash",onClick:()=>{o.stores.bookmarks.update(w=>{w.groups=w.groups.filter(F=>F.id!==l.id)})},get children(){return["Delete",Uo()]}}),null),e.insert(c,e.createComponent(r.Show,{get when(){return Ln()===l.id},get children(){var w=Wo(),F=w.firstChild;return e.insert(F,e.createComponent(s.TextInput,{label:"New group name",get value(){return nn()},onInput:sn,onSubmit:K=>{const te=K.trim();te&&(o.stores.bookmarks.update(Z=>{const pe=Z.groups.find(x=>x.id===l.id);pe&&(pe.name=te,pe.updatedAt=Date.now())}),Ze(null))},autofocus:!0})),e.insert(w,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!nn().trim()},onClick:()=>{const K=nn().trim();K&&(o.stores.bookmarks.update(te=>{const Z=te.groups.find(pe=>pe.id===l.id);Z&&(Z.name=K,Z.updatedAt=Date.now())}),Ze(null))},get children(){return["Save",ct()]}}),null),e.insert(w,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Ze(null),get children(){return["Cancel",It()]}}),null),w}}),h),e.insert(h,e.createComponent(r.For,{get each(){return Ms(l.sessions)},children:w=>{const F=()=>Rn(w);return(()=>{var K=Xo(),te=K.firstChild,Z=te.firstChild,pe=Z.nextSibling;return K.$$contextmenu=x=>un(x,w),te.$$click=()=>{var x;Q([w],!1),(x=n.onRequestClose)==null||x.call(n)},e.insert(Z,()=>w.title),e.insert(pe,()=>Wt(w.directory)),e.insert(te,e.createComponent(r.Show,{get when(){return F()},children:x=>(()=>{var ne=Vo();return e.insert(ne,()=>bs(x())),e.effect(()=>e.setAttribute(ne,"title",new Date(x()).toLocaleString())),ne})()}),null),e.insert(K,e.createComponent(s.IconButton,{icon:"close-small",label:"Remove from group",size:"small",variant:"ghost",onClick:()=>{o.stores.bookmarks.update(x=>{const ne=x.groups.find(Te=>Te.id===l.id);ne&&(ne.sessions=ne.sessions.filter(Te=>Te.id!==w.id),ne.updatedAt=Date.now())})}}),null),K})()}})),e.effect(w=>{var x;var F=`grp:${l.id}`,K=l.id,te=((x=tt())==null?void 0:x.id)===l.id?"true":"false",Z=Dt(l.color),pe=Dt(l.color);return F!==w.e&&e.setAttribute(c,"data-nav-id",w.e=F),K!==w.t&&e.setAttribute(c,"data-group-id",w.t=K),te!==w.a&&e.setAttribute(c,"data-active",w.a=te),Z!==w.o&&e.setStyleProperty(P,"background",w.o=Z),pe!==w.i&&e.setStyleProperty(h,"border-left-color",w.i=pe),w},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),c})()})}})),a})()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return p?dt():null},keyed:!0,children:a=>yn(a)}),null),t})()}const Vt=(n,s)=>{var z,M,y;const p=o.sessions.current(),f=(n==null?void 0:n.id)??(p==null?void 0:p.id);if(!f){o.toast.show({variant:"default",title:"No active session to inspect"});return}const g=(z=o.servers.get(A()))==null?void 0:z.data,b=g==null?void 0:g.session.get(f),S=(n==null?void 0:n.title)??((M=b==null?void 0:b.title)==null?void 0:M.trim())??f,D=(n==null?void 0:n.directory)??(p==null?void 0:p.directory)??((y=b==null?void 0:b.location)==null?void 0:y.directory)??"",$=o.ui;o.dialogs.open(H=>{const[B,ee]=r.createSignal(!0),[xe,I]=r.createSignal(null),[R,se]=r.createSignal([]),[re,me]=r.createSignal(s??""),Fe=async U=>{ee(!0),I(null);try{U&&await o.client.rpc(Ye).refresh({});const j=await o.client.rpc(Ye).prompts({sessionId:f});se(j.prompts)}catch(j){I(j instanceof Error?j.message:String(j))}finally{ee(!1)}};Fe(!1);const Je=r.createMemo(()=>{const U=re().trim().toLowerCase(),j=R();return U?j.filter(Ce=>Ce.text.toLowerCase().includes(U)):j}),Re=()=>V(f);let fe;const mt=U=>{if(!fe||!fe.isConnected)return;const j=fe.closest('[data-slot="dialog-content"]');!j||!(U.target instanceof Node)||j.contains(U.target)||(U.stopImmediatePropagation(),queueMicrotask(()=>fe==null?void 0:fe.focus({preventScroll:!0})))},At=U=>{!fe||!fe.isConnected||(U.preventDefault(),U.stopImmediatePropagation())};return document.addEventListener("focusin",mt,!0),document.addEventListener("interactOutside.focusOutside",At,!0),r.onCleanup(()=>{document.removeEventListener("focusin",mt,!0),document.removeEventListener("interactOutside.focusOutside",At,!0)}),e.createComponent($.Dialog,{title:`Prompts: ${S}`,get description(){return D?`${Wt(D)} · ${f}`:f},size:"large",get footer(){return(()=>{var U=Jo(),j=U.firstChild;return e.insert(j,e.createComponent($.Button,{size:"small",get variant(){return Re()?"contrast":"neutral"},get icon(){return Re()?"circle-check":"clock"},onClick:()=>Y([f],!Re()),get children(){return Re()?"Marked Done":"To be continued"}}),null),e.insert(j,e.createComponent($.Button,{size:"small",variant:"ghost",icon:"copy",get disabled(){return R().length===0},onClick:()=>{const Ce=R().map((Me,ge)=>`[#${ge+1} ${Ut(Me.timeCreated)}]
${Me.text}`).join(`

---

`);o.system.copy(Ce),o.toast.show({variant:"success",title:"Copied all prompts"})},get children(){return["Copy all (",e.memo(()=>R().length),")"]}}),null),e.insert(U,e.createComponent($.Button,{variant:"neutral",icon:"close",get onClick(){return H.close},get children(){return["Close",It()]}}),null),U})()},get children(){var U=Qo(),j=U.firstChild,Ce=j.firstChild,Me=Ce.nextSibling,ge=Me.firstChild,ye=ge.nextSibling;ye.nextSibling;var Pe=j.nextSibling,_e=fe;return typeof _e=="function"?e.use(_e,U):fe=U,e.insert(Ce,e.createComponent($.TextInput,{label:"Filter prompts",placeholder:"Filter user prompts in this session…",type:"search",get value(){return re()},onInput:me,autofocus:!0})),e.insert(Me,()=>Je().length,ge),e.insert(Me,()=>R().length,ye),e.insert(j,e.createComponent($.Tooltip,{value:"Refresh prompts",get children(){return e.createComponent($.IconButton,{icon:"refresh",label:"Refresh prompts",size:"small",variant:"ghost",get busy(){return B()},onClick:()=>void Fe(!0)})}}),null),e.insert(U,e.createComponent(r.Show,{get when(){return xe()},children:J=>(()=>{var Ae=Zo();return Ae.firstChild,e.insert(Ae,J,null),Ae})()}),Pe),e.insert(Pe,e.createComponent(r.Show,{get when(){return!B()},get fallback(){return(()=>{var J=Yt();return e.insert(J,e.createComponent($.Loader,{size:"normal"})),J})()},get children(){return e.createComponent(r.Show,{get when(){return Je().length>0},get fallback(){return er()},get children(){return e.createComponent(r.For,{get each(){return Je()},children:(J,Ae)=>(()=>{var ft=tr(),E=ft.firstChild,N=E.firstChild,Jt=N.firstChild,ht=Jt.nextSibling;ht.nextSibling;var gt=E.nextSibling;return e.insert(N,()=>Ae()+1,ht),e.insert(N,()=>Ut(J.timeCreated),null),e.insert(E,e.createComponent($.IconButton,{icon:"copy",label:"Copy prompt",size:"small",variant:"ghost",onClick:()=>{o.system.copy(J.text),o.toast.show({variant:"success",title:"Copied prompt"})}}),null),e.insert(gt,()=>J.text),ft})()})}})}})),U}})})},Ke=(n="sessions",s,p)=>{Xe&&(Xe.close(),Xe=void 0);const f=o.ui,g=o.dialogs.open(b=>{const[S,D]=r.createSignal(null);return r.onCleanup(()=>{Xe===g&&(Xe=void 0),Ve=void 0}),e.createComponent(f.Dialog,{title:"All sessions, prompts & tab groups",description:"Browse YY/MM/DD history, mark Done/TBC, find unfinished sessions with an LLM, or right-click multi-selected tabs to bookmark into Chrome-style groups.",size:"x-large",get footer(){return(()=>{var $=sr(),z=$.firstChild,M=z.nextSibling;return e.insert(M,e.createComponent(r.Show,{get when(){var y;return((y=S())==null?void 0:y.viewMode())==="sessions"},get children(){return e.createComponent(f.Button,{variant:"ghost",icon:"comment",onClick:()=>{var y;return(y=S())==null?void 0:y.togglePrompts()},get children(){return[e.memo(()=>{var y;return(y=S())!=null&&y.showPrompts()?"Hide prompts":"Inspect prompts"}),nr()]}})}}),null),e.insert(M,e.createComponent(f.Button,{variant:"neutral",icon:"close",get onClick(){return b.close},get children(){return["Close",It()]}}),null),e.insert(M,e.createComponent(r.Show,{get when(){var y;return(((y=S())==null?void 0:y.checkedCount())??0)>0},get fallback(){return e.createComponent(r.Show,{get when(){var y;return((y=S())==null?void 0:y.viewMode())==="sessions"},get children(){return e.createComponent(f.Button,{variant:"contrast",icon:"arrow-up-right",get disabled(){var y;return!((y=S())!=null&&y.selectedItem())},onClick:()=>{var y;return(y=S())==null?void 0:y.openSelected()},get children(){return["Open session",ct()]}})}})},get children(){return e.createComponent(f.Button,{variant:"contrast",icon:"arrow-up-right",onClick:()=>{var y;return(y=S())==null?void 0:y.openChecked()},get children(){return["Open ",e.memo(()=>{var y;return(y=S())==null?void 0:y.checkedCount()})," selected",ct()]}})}}),null),$})()},get children(){return e.createComponent($n,{variant:"dialog",initialView:n,initialBookmarkDraft:s,initialQuery:p,get onRequestClose(){return b.close},registerInlineTrigger:$=>{Ve=$},renderFooterActions:$=>D(()=>$)})}})});Xe=g},[Qt,_n]=r.createSignal(null),In=()=>{var p;const n=document.querySelectorAll("main");for(const f of n){const g=f.parentElement;if(g&&g.classList.contains("flex-row")){g!==Qt()&&_n(g);return}}const s=(p=n[0])==null?void 0:p.parentElement;s&&s!==Qt()&&_n(s)},Dn=new MutationObserver(()=>In());Dn.observe(document.body,{childList:!0,subtree:!0}),In(),r.onCleanup(()=>Dn.disconnect());const ws=n=>{n.preventDefault();const s=n.clientX,p=o.stores.explorer.value.width,f=b=>{const S=Math.min(640,Math.max(260,p+(b.clientX-s)));o.stores.explorer.update(D=>{D.width=S})},g=()=>{window.removeEventListener("mousemove",f,!0),window.removeEventListener("mouseup",g,!0)};window.addEventListener("mousemove",f,!0),window.addEventListener("mouseup",g,!0)},[xs,Cs]=r.createSignal(!1);let Mt;const Pt=()=>{o.stores.explorer.update(n=>{n.open=!n.open})},Ss=o.use(Os.Changes);o.add(ae.Slot,{at:"session.panel.end",order:90,render:n=>{const[s,p]=r.createSignal(!1);let f;const g=async()=>{if(!s()){p(!0);try{const b=f==null?void 0:f.closest('[data-component="tabs"]'),S=b==null?void 0:b.querySelector('[data-slot="tabs-trigger"][data-selected]'),D=(S==null?void 0:S.dataset.value)??"";if(D.startsWith("browser:")){o.commands.run("browser.reload");return}if(D==="file:open"||D.startsWith("file:open:")){await n.screen.file.tree.sync("",{force:!0});return}if(D.startsWith("file:")){const M=n.screen.file.resolve(D);await n.screen.file.sync(M,{force:!0});return}const $=Ss(),z=$.status==="active"?$.value.active(n.session):void 0;z&&await n.screen.file.sync(z,{force:!0}),await n.screen.file.tree.sync("",{force:!0})}catch(b){o.toast.show({variant:"error",title:"Refresh failed",description:b instanceof Error?b.message:String(b)})}finally{p(!1)}}};return(()=>{var b=or(),S=f;return typeof S=="function"?e.use(S,b):f=b,e.insert(b,e.createComponent(o.ui.Tooltip,{value:"Force refresh preview",get children(){return e.createComponent(o.ui.IconButton,{icon:"refresh",label:"Force refresh preview",size:"small",variant:"ghost",get busy(){return s()},onClick:()=>void g()})}})),b})()}}),o.add(ae.Slot,{at:"window.bottom",render:()=>[e.createComponent(r.Show,{get when(){return e.memo(()=>!o.dialogs.active())()?dt():null},keyed:!0,children:n=>yn(n)}),e.createComponent(r.Show,{get when(){return Qt()},keyed:!0,children:n=>e.createComponent(e.Portal,{mount:n,ref:s=>{s.className="oss-portal-left"},get children(){return e.createComponent(r.Show,{get when(){return o.stores.explorer.value.open},get fallback(){return(()=>{var s=ir();return s.$$click=Pt,e.insert(s,e.createComponent(o.ui.Icon,{name:"chevron-double-right",size:"small"})),s})()},get children(){var s=rr(),p=s.firstChild,f=p.firstChild,g=f.firstChild,b=g.firstChild,S=g.nextSibling,D=p.nextSibling;return e.insert(g,e.createComponent(o.ui.Icon,{name:"calendar",size:"small"}),b),e.insert(S,e.createComponent(o.ui.Tooltip,{value:"Force refresh session outline (Ctrl+R)",get children(){return e.createComponent(o.ui.IconButton,{icon:"refresh",label:"Force refresh session outline (Ctrl+R)",size:"small",variant:"ghost",get busy(){return xs()},onClick:()=>void(Mt==null?void 0:Mt())})}}),null),e.insert(S,e.createComponent(o.ui.IconButton,{icon:"outline-expand",label:"Open full dialog (Ctrl+Shift+K)",size:"small",variant:"ghost",onClick:()=>Ke("sessions")}),null),e.insert(S,e.createComponent(o.ui.IconButton,{icon:"chevron-left",label:"Collapse explorer (Ctrl+Shift+E)",size:"small",variant:"ghost",onClick:Pt}),null),e.insert(p,e.createComponent($n,{variant:"pane",registerInlineTrigger:$=>{pt=$},registerRefresh:$=>{Mt=$},onRefreshingChange:Cs}),null),D.$$mousedown=ws,e.effect($=>e.setStyleProperty(s,"width",`${Math.min(640,Math.max(260,o.stores.explorer.value.width))}px`)),s}})}})})]}),o.add(ae.Command,()=>({id:"inspect-current-session",title:"Inspect prompts of current session",description:"View and search all user prompts sent in the active session",keywords:"prompts inspect current session history",section:"session",bind:"alt+i",editable:!0,enabled:!!o.sessions.current(),run:()=>Vt()})),o.add(ae.Command,()=>({id:"toggle-explorer",title:"Toggle left session explorer",description:"Show or collapse the persistent left YY/MM/DD session explorer pane",keywords:"sidebar explorer left pane tree sessions",section:"navigation",bind:"mod+shift+e",featured:!0,run:Pt})),o.add(ae.Command,()=>({id:"search",title:"Search all sessions & prompts",description:"Full-text search across all past sessions, user prompts, and bookmarked tab groups",keywords:"history past sessions prompts search fts unfinished",section:"navigation",bind:"mod+shift+k",slash:{name:"history"},featured:!0,run:()=>Ke("sessions")})),o.add(ae.Command,()=>({id:"bookmark-open-tabs",title:"Bookmark open sessions as tab group",description:"Save all currently open session tabs into a named Chrome-style tab group",keywords:"bookmark tab group save open sessions",section:"navigation",run:()=>Ke("bookmarks",ce())})),o.add(ae.Command,()=>({id:"open-bookmark-group",title:"Bookmarked tab groups (open or create)",description:"Open, create, rename, or manage saved Chrome-style tab groups",keywords:"bookmark tab group open create restore",section:"navigation",bind:"mod+shift+b",run:()=>{const n=o.stores.bookmarks.value.groups;Ke("bookmarks",n.length===0?ce():void 0)}})),o.add(ae.TitlebarItem,()=>({id:"explorer",icon:"layout-left",label:o.stores.explorer.value.open?"Hide explorer":"Explorer",title:"Toggle left session explorer pane (Ctrl+Shift+E)",pressed:o.stores.explorer.value.open,run:Pt})),o.add(ae.TitlebarItem,()=>({id:"search",icon:"magnifying-glass",label:Le().size>0?`All sessions (${Le().size} tabs)`:"All sessions",title:"Search all past sessions, prompts & bookmarked tab groups (Ctrl+Shift+K)",run:()=>Ke(Le().size>0?"openTabs":"sessions")}))},main(o){if(process.platform==="darwin")return;const A=Ge.Menu.getApplicationMenu(),X=Ge.Menu.buildFromTemplate([{label:"View",submenu:[{role:"reload",accelerator:"Ctrl+R"},{role:"toggleDevTools",accelerator:"Ctrl+Shift+I"},{role:"togglefullscreen",accelerator:"F11"}]}]);Ge.Menu.setApplicationMenu(X);const V=new Map,Y=W=>{if(W.isDestroyed()||V.has(W))return;W.setMenuBarVisibility(!1);const Q=(De,ue)=>{ue.control&&!ue.meta&&!ue.alt&&!ue.shift&&ue.key.toLowerCase()==="w"&&W.webContents.setIgnoreMenuShortcuts(!0)};W.webContents.on("before-input-event",Q),V.set(W,()=>{W.isDestroyed()||W.webContents.off("before-input-event",Q)})};for(const W of Ge.BrowserWindow.getAllWindows())Y(W);const le=(W,Q)=>Y(Q);Ge.app.on("browser-window-created",le),o.log.write("info","opencode-san main: disabled Electron default Ctrl+W window-close accelerator"),o.onCleanup(()=>{Ge.app.off("browser-window-created",le);for(const W of V.values())W();V.clear(),Ge.Menu.setApplicationMenu(A)})}});e.delegateEvents(["click","contextmenu","keydown","mousedown"]);exports.default=hr;
