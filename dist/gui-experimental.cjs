"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),G=require("effect"),Ue=require("electron"),Ws=require("node:child_process"),Vs=require("node:os"),yn=require("node:path"),Hs=require("node:url"),r=require("solid-js"),de=require("@opencode/plugin/gui"),Xs=require("@opencode/plugin/gui/review"),Qs=require("@opencode/plugin/rpc"),Ye=Qs.Rpc.define({id:"opencode-san.session-search",methods:{search:{input:{type:"object",properties:{query:{type:"string"},directory:{type:"string"},includeArchived:{type:"boolean"},includeEphemeral:{type:"boolean"},onlySessionIds:{type:"array",items:{type:"string"}},excludeSessionIds:{type:"array",items:{type:"string"}},limit:{type:"integer"},offset:{type:"integer"}},required:["query"],additionalProperties:!1},output:{type:"object",properties:{total:{type:"integer"},indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},items:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},title:{type:"string"},directory:{type:"string"},timeCreated:{type:"integer"},timeUpdated:{type:"integer"},archived:{type:"boolean"},outcome:{type:"string"},lastModel:{type:"string"},matchSource:{type:"string"},snippet:{type:"string"},promptCount:{type:"integer"}},required:["sessionId","title","directory","timeCreated","timeUpdated","archived","outcome","lastModel","matchSource","snippet","promptCount"],additionalProperties:!1}}},required:["total","indexedSessions","indexedPrompts","items"],additionalProperties:!1}},prompts:{input:{type:"object",properties:{sessionId:{type:"string"}},required:["sessionId"],additionalProperties:!1},output:{type:"object",properties:{sessionId:{type:"string"},prompts:{type:"array",items:{type:"object",properties:{messageId:{type:"string"},timeCreated:{type:"integer"},text:{type:"string"}},required:["messageId","timeCreated","text"],additionalProperties:!1}}},required:["sessionId","prompts"],additionalProperties:!1}},refresh:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},syncedMs:{type:"integer"}},required:["indexedSessions","indexedPrompts","syncedMs"],additionalProperties:!1}},findUnfinished:{input:{type:"object",properties:{excludeSessionIds:{type:"array",items:{type:"string"}},directory:{type:"string"},includeArchived:{type:"boolean"},limit:{type:"integer"}},additionalProperties:!1},output:{type:"object",properties:{scanned:{type:"integer"},model:{type:"string"},matches:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},reason:{type:"string"}},required:["sessionId","reason"],additionalProperties:!1}}},required:["scanned","model","matches"],additionalProperties:!1}}},events:{}});var Js=e.template("<button type=button class=oss-ctx-item><span>Add to new label…"),Yt=e.template("<div class=oss-ctx-sep>"),Zs=e.template("<div class=oss-ctx-label>Add to label"),eo=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px;overflow:hidden><span class=oss-dot></span><span style=overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span></span><span style=opacity:0.7;font-size:11px;flex-shrink:0>"),to=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Find in session</span></span><span class=oss-kbd>Ctrl+F"),no=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Search all sessions…</span></span><span class=oss-kbd>Ctrl+Shift+K"),so=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Inspect session prompts</span></span><span class=oss-kbd>Alt+I"),oo=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Copy"),ro=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label>"),io=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Open in VLC"),ao=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Copy video link"),lo=e.template("<button type=button class=oss-ctx-item><span>Open "),co=e.template("<button type=button class=oss-ctx-item><span>Close <!> open tab(s)"),po=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label> <!> selected</div><div class=oss-ctx-sep></div><button type=button class=oss-ctx-item><span>"),uo=e.template("<span class=oss-gchip><span class=oss-dot></span><span>"),mo=e.template("<span class=oss-kbd>Alt+1"),fo=e.template("<span class=oss-kbd>Alt+2"),ho=e.template("<span class=oss-kbd>Alt+3"),go=e.template("<span class=oss-kbd>Alt+B"),ds=e.template("<span class=oss-kbd>Alt+U"),vo=e.template("<span class=oss-kbd>Alt+S"),bo=e.template("<span class=oss-kbd>Alt+P"),yo=e.template("<span class=oss-kbd>Alt+H"),ko=e.template("<span class=oss-kbd>Alt+E"),wo=e.template("<span class=oss-kbd>Ctrl+R"),xo=e.template("<div class=oss-toolbar><div class=oss-search-wrap></div><div class=oss-controls>"),ct=e.template("<span class=oss-kbd>Enter"),ps=e.template("<span class=oss-kbd>Alt+G"),Co=e.template("<span class=oss-kbd>Alt+M"),So=e.template("<span class=oss-kbd>Alt+T"),us=e.template("<span class=oss-kbd>Alt+0"),ms=e.template("<div class=oss-bulk-bar><span><strong></strong> selected"),fs=e.template("<span class=oss-kbd>Ctrl+A"),$o=e.template("<div class=oss-meta-bar><span></span><div style=display:flex;align-items:center;gap:6px>"),_o=e.template("<span class=oss-kbd>Alt+L"),Io=e.template("<div class=oss-footer-row>"),Do=e.template("<div class=oss-preview-list>"),zo=e.template("<div class=oss-preview><div style=display:flex;align-items:center;justify-content:space-between;gap:6px><span style=font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap>"),Po=e.template("<div class=oss-body><div class=oss-list tabindex=-1>"),To=e.template("<div class=oss-meta-bar><span>Select multiple &amp; <strong>right-click</strong> to bookmark into a group."),hs=e.template("<span class=oss-kbd>Alt+C"),gs=e.template("<div class=oss-list tabindex=-1>"),It=e.template("<span class=oss-kbd>Esc"),Ao=e.template('<div class=oss-toolbar><div class="oss-search-wrap oss-bookmark-search-wrap"></div><div class=oss-controls>'),Mo=e.template("<div tabindex=-1><div class=oss-nav-tabs><div class=oss-nav-pills>"),Bo=e.template("<div class=oss-inline-box><span style=font-size:12px;font-weight:600>Save <!> session(s):</span><div class=oss-inline-input-wrap>"),Lo=e.template("<div class=oss-llm-bar><span>LLM: <strong></strong> unfinished (<!> scanned)"),Eo=e.template("<div class=oss-empty>Failed: "),Wt=e.template("<div class=oss-empty>"),Ko=e.template("<div class=oss-empty>No sessions matched the current filter."),kn=e.template("<div class=oss-tree-children>"),vs=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label>/</span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),Ro=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><input type=checkbox class=oss-check><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label></span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),bs=e.template('<span class=oss-active-icon title="Running right now"><span class="oss-dot oss-dot-running">'),Fo=e.template('<span class=oss-active-icon title="Needs approval or input"><span class="oss-dot oss-dot-attention">'),ys=e.template('<span class=oss-active-icon title="Current active tab"><span class="oss-dot oss-dot-open">'),qo=e.template('<span class=oss-active-icon title="Open in a tab"><span class="oss-dot oss-dot-open">'),Oo=e.template('<span class="oss-badge oss-badge-running">running'),No=e.template('<span class="oss-badge oss-badge-attention">needs input'),ks=e.template('<span class="oss-badge oss-badge-model">'),jo=e.template("<span class=oss-badge>archived"),Go=e.template("<span class=oss-badge>failed"),Uo=e.template("<div class=oss-snippet>"),Yo=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div><span class=oss-row-date></span></div><div class=oss-row-sub><span class=oss-dir></span><span class=oss-badge>p</span></div></button><div class=oss-row-actions><button type=button><span>"),Wo=e.template('<span class="oss-badge oss-badge-llm">LLM: '),Vo=e.template("<div class=oss-empty>No user prompts recorded."),Ho=e.template("<div class=oss-prompt-card><div class=oss-prompt-time></div><div>"),Xo=e.template("<div class=oss-empty>No session tabs currently open."),Qo=e.template('<span class="oss-badge oss-badge-open">current'),Jo=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div></div><div class=oss-row-sub><span class=oss-dir></span></div></button><div class=oss-row-actions><button type=button><span>"),Zo=e.template("<span class=oss-row-date>"),er=e.template("<span class=oss-kbd>Shift+Enter"),tr=e.template("<span class=oss-kbd>Alt+="),nr=e.template("<span class=oss-kbd>F2"),sr=e.template("<span class=oss-kbd>Del"),or=e.template("<div class=oss-inline-box><div class=oss-inline-input-wrap>"),rr=e.template('<div class=oss-group-card><div class=oss-group-hdr><div class=oss-group-title-row><button type=button class=oss-group-pill title="Cycle group color"></button><strong style=font-size:13px></strong><span class=oss-badge></span></div><div style=display:flex;gap:4px;flex-wrap:wrap></div></div><div class=oss-group-items>'),ir=e.template("<div class=oss-group-item><button type=button class=oss-group-item-btn><span style=font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span><span class=oss-dir style=font-size:10.5px;opacity:0.65>"),ar=e.template("<span class=oss-row-date style=margin-left:auto>"),lr=e.template("<div class=oss-root tabindex=-1><div class=oss-toolbar><div class=oss-search-wrap></div><span style=font-size:12px;opacity:0.7> / <!> prompts</span></div><div class=oss-preview-list>"),cr=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><div style=display:flex;gap:6px>"),dr=e.template("<div class=oss-empty>Failed to load prompts: "),pr=e.template("<div class=oss-empty>No matching prompts in this session."),ur=e.template("<div class=oss-prompt-card><div class=oss-prompt-time style=display:flex;justify-content:space-between;align-items:center><span>#<!> · </span></div><div>"),mr=e.template("<span class=oss-kbd>Alt+I"),fr=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><span style=font-size:12px;opacity:0.68>↑/↓ navigate · Ctrl+Tab tabs · Space check · Enter open · Ctrl+F find · Esc clear</span><div style=display:flex;gap:8px>"),hr=e.template("<span style=display:inline-flex;align-items:center>"),gr=e.template('<aside class=oss-explorer-aside><div class=oss-explorer-inner><div class=oss-explorer-hdr><span class=oss-explorer-title><span>Session Explorer</span></span><div style=display:flex;align-items:center;gap:2px></div></div></div><div class=oss-explorer-resizer title="Drag to resize">'),vr=e.template('<button type=button class=oss-explorer-rail title="Expand left Session Explorer (Ctrl+Shift+E)">');const br=`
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
`,We=[{id:"blue",label:"Steel",hex:"#3b82f6"},{id:"green",label:"Sage",hex:"#22c55e"},{id:"orange",label:"Copper",hex:"#f97316"},{id:"purple",label:"Iris",hex:"#8b5cf6"},{id:"pink",label:"Rose",hex:"#ec4899"},{id:"amber",label:"Amber",hex:"#eab308"}];function Dt(s){var E;return((E=We.find(D=>D.id===s))==null?void 0:E.hex)??We[0].hex}function yr(s){const E=We.findIndex(D=>D.id===s);return We[(E+1)%We.length].id}const ws=de.Ipc.define({id:"opencode-san.vlc",methods:{open:{input:G.Schema.Struct({target:G.Schema.String,cwd:G.Schema.optional(G.Schema.String)})}}}),kr=/\.(?:mp4|mkv|webm|mov|avi|m4v|flv|wmv|mpg|mpeg|m2v|3gp|3g2|ts|m2ts|mts|ogv|vob|rm|rmvb|divx|asf|m3u|m3u8|pls|mpd)(?:[?#].*)?$/i;function zt(s){const E=s.trim();if(!E||/\s/.test(E))return!1;if(kr.test(E))return!0;if(/^https?:\/\//i.test(E))try{const D=new URL(E),B=D.hostname.toLowerCase();if((B==="youtube.com"||B==="www.youtube.com"||B==="m.youtube.com"||B==="music.youtube.com")&&(D.pathname==="/watch"||D.pathname.startsWith("/shorts/")||D.pathname.startsWith("/live/")||D.pathname.startsWith("/embed/"))||B==="youtu.be"&&D.pathname.length>1||(B==="vimeo.com"||B==="www.vimeo.com")&&/^\/\d+/.test(D.pathname)||B==="www.twitch.tv"&&D.pathname.startsWith("/videos/")||B==="clips.twitch.tv"||(B==="dailymotion.com"||B==="www.dailymotion.com")&&D.pathname.startsWith("/video/")||B==="streamable.com"&&D.pathname.length>1||/mime=video/i.test(D.search))return!0}catch{return!1}return!1}function xs(s){return/^(?:file:\/\/|https?:\/\/|~\/|\/|\.\.?\/|[^/\s]+\/)/i.test(s.trim())}function wr(s,E){var te,O,ae,he;if(!s)return;const D=s.closest("video");if(D){const ne=D.currentSrc||D.getAttribute("src")||((te=D.querySelector("source"))==null?void 0:te.getAttribute("src"))||"";if(ne.trim())return ne.trim()}const B=s.closest("a");if(B){const pe=(B.dataset.localLink||B.getAttribute("href")||B.href||"").trim();if(pe&&(zt(pe)||zt(((O=B.textContent)==null?void 0:O.trim())??"")))return pe}const ee=s.closest("[data-local-link]");if(ee){const ne=((ae=ee.getAttribute("data-local-link"))==null?void 0:ae.trim())??"";if(ne&&zt(ne))return ne}const J=s.closest("code");if(J){const ne=((he=J.textContent)==null?void 0:he.trim())??"";if(ne&&!ne.includes(`
`)&&xs(ne)&&zt(ne))return ne}const F=E.trim();if(F&&!F.includes(`
`)&&xs(F)&&zt(F))return F}const xr=G.Schema.Struct({server:G.Schema.String,id:G.Schema.String}),Cr=G.Schema.Struct({server:G.Schema.String,id:G.Schema.String,title:G.Schema.String,directory:G.Schema.String}),Sr=G.Schema.Struct({id:G.Schema.String,name:G.Schema.String,color:G.Schema.String,updatedAt:G.Schema.Number,sessions:G.Schema.Array(Cr)}),$r=de.Plugin.define({stores:{sessionTabs:de.Store.global(G.Schema.Struct({open:G.Schema.Array(xr),activeId:G.Schema.String}),{open:[],activeId:""}),bookmarks:de.Store.global(G.Schema.Struct({groups:G.Schema.Array(Sr)}),{groups:[]}),doneSessions:de.Store.global(G.Schema.Struct({ids:G.Schema.Array(G.Schema.String)}),{ids:[]}),explorer:de.Store.global(G.Schema.Struct({open:G.Schema.Boolean,width:G.Schema.Number}),{open:!0,width:360})}});function Xt(s){return String(s).padStart(2,"0")}function _r(s){const E=new Map;for(const B of s){const ee=new Date(B.timeUpdated||B.timeCreated),J=String(ee.getFullYear()),F=J.slice(-2),te=Xt(ee.getMonth()+1),O=Xt(ee.getDate()),ae=F,he=`${F}/${te}`,ne=`${F}/${te}/${O}`;let pe=E.get(ae);pe||(pe={yy:F,fullYear:J,months:new Map,count:0},E.set(ae,pe)),pe.count++;let we=pe.months.get(he);if(!we){const Ve=ee.toLocaleDateString(void 0,{month:"short"});we={mm:te,monthName:Ve,days:new Map,count:0},pe.months.set(he,we)}we.count++;let be=we.days.get(ne);if(!be){const Ve=ee.toLocaleDateString(void 0,{weekday:"short"});be={dd:O,weekday:Ve,items:[]},we.days.set(ne,be)}be.items.push(B)}const D=[];for(const[B,ee]of E){const J=[];for(const[F,te]of ee.months){const O=[];for(const[ae,he]of te.days)O.push({key:ae,dd:he.dd,weekday:he.weekday,items:he.items});J.push({key:F,mm:te.mm,monthName:te.monthName,days:O,count:te.count})}D.push({key:B,yy:ee.yy,fullYear:ee.fullYear,months:J,count:ee.count})}return D}function Vt(s){if(!s)return"";const E=new Date(s),D=new Date;return E.getFullYear()===D.getFullYear()&&E.getMonth()===D.getMonth()&&E.getDate()===D.getDate()?E.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):E.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function Cs(s){if(!s)return"";const E=new Date(s),D=new Date,B=E.getFullYear()===D.getFullYear();return E.toLocaleString(void 0,{month:"short",day:"numeric",...B?{}:{year:"numeric"},hour:"2-digit",minute:"2-digit"})}function Ht(s){return s.replace(/^\/home\/[^/]+/,"~")}function Ss(s){if(!s)return"";const E=s.indexOf("/");return E>=0?s.slice(E+1):s}function Ir(s,E,D){const B=E.trim().toLowerCase().split(/\s+/).filter(Boolean);if(B.length===0)return!0;const ee=D?`${s.name} ${s.sessions.map(J=>J.title).join(" ")}`.toLowerCase():s.name.toLowerCase();return B.every(J=>ee.includes(J))}function $s(s){return[...s].sort((E,D)=>(D.updatedAt??0)-(E.updatedAt??0))}const Dr=de.Plugin.define({...$r,setup(s){s.add(de.Style,br);const E=s.main(ws),D=()=>s.servers.list().find(n=>{var o;return(o=s.servers.get(n))==null?void 0:o.builtin})??"sidecar",B=r.createMemo(()=>new Set(s.stores.doneSessions.value.ids)),ee=n=>B().has(n),J=(n,o)=>{n.length!==0&&s.stores.doneSessions.update(p=>{const u=new Set(p.ids);for(const g of n)o?u.add(g):u.delete(g);p.ids=[...u]})};let F=!1,te="";r.createEffect(()=>{if(!s.layout.ready()||!s.stores.sessionTabs.ready()||s.servers.list().length===0)return;const o=s.tabs.list();if(!F){F=!0;const b=s.stores.sessionTabs.value;if(b.open.length>0){const $=new Set(o.map(S=>{var z;return(z=S.session)==null?void 0:z.id}).filter(S=>!!S)),I=D();for(const S of b.open){if($.has(S.id))continue;const z=s.servers.get(S.server)?S.server:I;s.tabs.open({server:z,id:S.id},{focus:b.activeId===S.id})}return}}const p=[];let u="";for(const b of o)b.session&&(p.push({server:b.session.server.id,id:b.session.id}),b.active&&(u=b.session.id));const g=JSON.stringify({open:p,activeId:u});g!==te&&(te=g,s.stores.sessionTabs.set({open:p,activeId:u}))});const O=(n,o=!1)=>{if(n.length===0)return;const p=D();if(o){const u=new Set(n.map(g=>g.id));for(const g of s.tabs.list())g.session&&!u.has(g.session.id)&&s.tabs.close(g.key)}n.forEach((u,g)=>{const b=u.server&&s.servers.get(u.server)?u.server:p;s.tabs.open({server:b,id:u.id},{focus:g===n.length-1})})},ae=r.createMemo(()=>{const n=new Set;for(const o of s.tabs.list())o.session&&n.add(o.session.id);return n}),he=n=>{const o=ae();let p=0;for(const u of n)o.has(u.id)&&p++;return p},ne=n=>{const o=new Set(n.sessions.map(u=>u.id));let p=0;for(const u of s.tabs.list())u.session&&o.has(u.session.id)&&(s.tabs.close(u.key),p++);s.toast.show({variant:p>0?"success":"default",title:p>0?`Closed ${p} tab(s) from "${n.name}"`:`No open tabs in "${n.name}"`})},pe=n=>{var u,g,b,$,I;if(!n.session)return;const o=((u=s.servers.get(n.session.server.id))==null?void 0:u.data)??((g=s.servers.get(D()))==null?void 0:g.data),p=o==null?void 0:o.session.get(n.session.id);return{server:n.session.server.id,id:n.session.id,title:((b=p==null?void 0:p.title)==null?void 0:b.trim())||n.session.id,directory:(($=n.session.location)==null?void 0:$.directory)||((I=p==null?void 0:p.location)==null?void 0:I.directory)||""}},we=()=>{var u,g,b,$;const n=s.sessions.current();if(!n)return;const o=((u=s.servers.get(n.server.id))==null?void 0:u.data)??((g=s.servers.get(D()))==null?void 0:g.data),p=o==null?void 0:o.session.get(n.id);return{server:n.server.id,id:n.id,title:((b=p==null?void 0:p.title)==null?void 0:b.trim())||n.id,directory:n.directory||(($=p==null?void 0:p.location)==null?void 0:$.directory)||""}},be=()=>{const n=[],o=new Set;for(const p of s.tabs.list()){const u=pe(p);!u||o.has(u.id)||(o.add(u.id),n.push(u))}return n},Ve=n=>{if(n.length===0)return"Tab group";const o=new Set(n.map(p=>p.directory).filter(Boolean));if(o.size===1){const u=[...o][0].split("/").filter(Boolean).pop();if(u)return u}return n[0].title.slice(0,40)||"Tab group"},wn=(n,o)=>{const p=n.trim();if(!p||o.length===0)return!1;const u=We[s.stores.bookmarks.value.groups.length%We.length].id,g={id:`grp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:p,color:u,updatedAt:Date.now(),sessions:o.map(b=>({...b}))};return s.stores.bookmarks.update(b=>{b.groups.unshift(g)}),s.toast.show({variant:"success",title:`Saved tab group "${g.name}"`,description:`${o.length} session${o.length===1?"":"s"}`}),!0},Qt=(n,o)=>{if(o.length===0)return;let p="",u=0;s.stores.bookmarks.update(g=>{const b=g.groups.find(I=>I.id===n);if(!b)return;p=b.name;const $=new Set(b.sessions.map(I=>I.id));for(const I of o)$.has(I.id)||(b.sessions.push({...I}),$.add(I.id),u++);b.updatedAt=Date.now()}),p&&s.toast.show({variant:"success",title:`Updated "${p}"`,description:u>0?`Added ${u} session(s)`:"All selected sessions were already in this group"})},[dt,Pt]=r.createSignal(null),ge=()=>Pt(null);let He,Xe,pt;const xn=n=>{const o=$s(s.stores.bookmarks.value.groups),p=Math.min(n.x,Math.max(8,window.innerWidth-270)),u=Math.min(460,Math.round(window.innerHeight*.7)),g=Math.min(n.y,Math.max(8,window.innerHeight-u-12)),b=(z,T,x)=>{z==="dialog"&&s.dialogs.active()&&Xe?Xe(T,x):(z==="pane"||s.stores.explorer.value.open)&&pt?pt(T,x):(Re("bookmarks",T),x==null||x())},$=(z,T,x)=>{const U=new Set(T.map(V=>V.id));return[(()=>{var V=Js();return V.firstChild,V.$$click=()=>{ge(),b(z,T,x)},e.insert(V,e.createComponent(s.ui.Icon,{name:"plus",size:"small"}),null),V})(),e.createComponent(r.Show,{get when(){return o.length>0},get children(){return[Yt(),Zs(),e.createComponent(r.For,{each:o,children:V=>{const P=T.length>0&&T.every(A=>V.sessions.some(N=>N.id===A.id)),Y=!P&&V.sessions.some(A=>U.has(A.id));return(()=>{var A=eo(),N=A.firstChild,ve=N.firstChild,ye=ve.nextSibling,le=N.nextSibling;return A.$$click=()=>{Qt(V.id,T),x==null||x(),ge()},e.insert(ye,()=>V.name),e.insert(le,P?"✓ ":Y?"• ":"",null),e.insert(le,()=>V.sessions.length,null),e.effect(Fe=>e.setStyleProperty(ve,"background",Dt(V.color))),A})()}})]}})]};if(n.source==="main"){const z=n.selectedText?n.selectedText.length>26?`${n.selectedText.slice(0,26)}…`:n.selectedText:"",T=n.videoTarget?n.videoTarget.length>30?`…${n.videoTarget.slice(-29)}`:n.videoTarget:"",x=(U,V=0)=>{const P=document.querySelector('[data-component="timeline-search-bar"] input');P?(P.value=U,P.dispatchEvent(new Event("input",{bubbles:!0})),P.focus(),P.select()):V<6&&requestAnimationFrame(()=>x(U,V+1))};return(()=>{var U=ro(),V=U.firstChild;return U.$$contextmenu=P=>P.preventDefault(),e.setStyleProperty(U,"left",`${p}px`),e.setStyleProperty(U,"top",`${g}px`),e.insert(V,T?`Video: ${T}`:z?`Search “${z}”`:"Main pane"),e.insert(U,e.createComponent(r.Show,{get when(){return n.videoTarget},children:P=>[(()=>{var Y=io(),A=Y.firstChild,N=A.firstChild;return Y.$$click=()=>{const ve=P(),ye=n.cwd;ge(),E.open({target:ve,cwd:ye}).catch(le=>{s.toast.show({variant:"error",title:"Failed to open in VLC",description:le instanceof Error?le.message:String(le)})})},e.insert(A,e.createComponent(s.ui.Icon,{name:"outline-video",size:"small"}),N),Y})(),(()=>{var Y=ao(),A=Y.firstChild,N=A.firstChild;return Y.$$click=()=>{s.system.copy(P()),ge()},e.insert(A,e.createComponent(s.ui.Icon,{name:"copy",size:"small"}),N),Y})(),e.createComponent(r.Show,{get when(){return n.inMainPane},get children(){return Yt()}})]}),null),e.insert(U,e.createComponent(r.Show,{get when(){return n.inMainPane},get children(){return[e.createComponent(r.Show,{get when(){return n.hasCurrentSession},get children(){var P=to(),Y=P.firstChild,A=Y.firstChild;return P.$$click=()=>{const N=n.selectedText;ge(),s.commands.run("session.search"),N&&requestAnimationFrame(()=>x(N))},e.insert(Y,e.createComponent(s.ui.Icon,{name:"magnifying-glass",size:"small"}),A),P}}),(()=>{var P=no(),Y=P.firstChild,A=Y.firstChild;return P.$$click=()=>{const N=n.selectedText;ge(),Re("sessions",void 0,N||void 0)},e.insert(Y,e.createComponent(s.ui.Icon,{name:"magnifying-glass",size:"small"}),A),P})(),e.createComponent(r.Show,{get when(){return n.hasCurrentSession},get children(){var P=so(),Y=P.firstChild,A=Y.firstChild;return P.$$click=()=>{const N=n.selectedText;ge(),Jt(void 0,N||void 0)},e.insert(Y,e.createComponent(s.ui.Icon,{name:"comment",size:"small"}),A),P}}),e.createComponent(r.Show,{get when(){return n.currentSession},children:P=>[Yt(),e.memo(()=>$("main",[P()]))]}),e.createComponent(r.Show,{get when(){return n.selectedText},get children(){return[Yt(),(()=>{var P=oo(),Y=P.firstChild,A=Y.firstChild;return P.$$click=()=>{s.system.copy(n.selectedText),ge()},e.insert(Y,e.createComponent(s.ui.Icon,{name:"copy",size:"small"}),A),P})()]}})]}}),null),U})()}const I=n.sessions.length,S=n.sessions.every(z=>ee(z.id));return(()=>{var z=po(),T=z.firstChild,x=T.firstChild,U=x.nextSibling;U.nextSibling;var V=T.nextSibling,P=V.nextSibling,Y=P.firstChild;return z.$$contextmenu=A=>A.preventDefault(),e.setStyleProperty(z,"left",`${p}px`),e.setStyleProperty(z,"top",`${g}px`),e.insert(T,I,x),e.insert(T,I===1?"session":"sessions",U),e.insert(z,()=>$(n.source,n.sessions,n.onDone),V),e.insert(z,e.createComponent(r.Show,{get when(){return n.showOpenAction},get children(){var A=lo(),N=A.firstChild;return N.firstChild,A.$$click=()=>{var ve;O(n.sessions,!1),(ve=n.onDone)==null||ve.call(n),ge()},e.insert(N,I>1?`${I} sessions`:"session",null),A}}),P),e.insert(z,e.createComponent(r.Show,{get when(){return e.memo(()=>!!(n.showCloseTabsAction&&n.tabKeys))()&&n.tabKeys.length>0},get children(){var A=co(),N=A.firstChild,ve=N.firstChild,ye=ve.nextSibling;return ye.nextSibling,A.$$click=()=>{var le;for(const Fe of n.tabKeys??[])s.tabs.close(Fe);(le=n.onDone)==null||le.call(n),ge()},e.insert(N,()=>n.tabKeys.length,ye),A}}),P),P.$$click=()=>{J(n.sessions.map(A=>A.id),!S),ge()},e.insert(Y,S?"Mark as To be continued":"Mark as Done"),z})()},[Ke,Qe]=r.createSignal(new Set);let ut;r.createEffect(()=>{const n=Ke();document.querySelectorAll("[data-titlebar-tab-slot][data-tab-key]").forEach(p=>{const u=p.dataset.tabKey;u&&n.has(u)?p.setAttribute("data-oss-tab-selected","true"):p.removeAttribute("data-oss-tab-selected")})});const Cn=n=>{var p;const o=n.target;dt()&&!((p=o==null?void 0:o.closest)!=null&&p.call(o,".oss-ctx-menu"))&&ge()},Sn=n=>{var g,b,$;if(n.button!==0)return;const o=n.target,p=(g=o==null?void 0:o.closest)==null?void 0:g.call(o,"[data-titlebar-tab-slot][data-tab-key]");if(!p){Ke().size>0&&!((b=o==null?void 0:o.closest)!=null&&b.call(o,".oss-ctx-menu"))&&Qe(new Set);return}const u=p.dataset.tabKey;if(u)if(n.ctrlKey||n.metaKey)n.preventDefault(),n.stopPropagation(),Qe(I=>{const S=new Set(I);return S.has(u)?S.delete(u):S.add(u),S}),ut=u;else if(n.shiftKey){n.preventDefault(),n.stopPropagation();const I=s.tabs.list().map(x=>x.key),S=ut??(($=s.tabs.list().find(x=>x.active))==null?void 0:$.key)??u,z=I.indexOf(S),T=I.indexOf(u);if(z!==-1&&T!==-1){const[x,U]=z<=T?[z,T]:[T,z];Qe(new Set(I.slice(x,U+1)))}else Qe(new Set([u]));ut=u}else Ke().size>0&&Qe(new Set),ut=u},$n=n=>{var z;const o=n.target,p=(z=o==null?void 0:o.closest)==null?void 0:z.call(o,"[data-titlebar-tab-slot][data-tab-key]");if(!p)return;const u=p.dataset.tabKey;if(!u)return;const g=Ke(),b=g.size>0&&g.has(u)?[...g]:n.ctrlKey||n.metaKey||n.shiftKey?[u]:[];if(b.length===0)return;const $=new Map(s.tabs.list().map(T=>[T.key,T])),I=[],S=[];for(const T of b){const x=$.get(T),U=x?pe(x):void 0;U&&(I.push(U),S.push(T))}I.length!==0&&(n.preventDefault(),n.stopPropagation(),Pt({x:n.clientX,y:n.clientY,source:"tabbar",sessions:I,tabKeys:S,showCloseTabsAction:!0,onDone:()=>Qe(new Set)}))},_n=n=>{var S,z,T;if(n.defaultPrevented)return;const o=n.target;if(!o||o.closest('.oss-ctx-menu, .oss-explorer-aside, [data-slot="dialog-content"], [data-corvu-menu-content], [role="menu"], [data-component="terminal"], #browser-panel')||o.isContentEditable||o.closest('input, textarea, select, [contenteditable="true"], [contenteditable=""]'))return;const p=((z=(S=window.getSelection())==null?void 0:S.toString())==null?void 0:z.trim())??"",u=wr(o,p),g=!!o.closest("main"),b=!!o.closest("#review-panel");if(!g&&!(b&&u)||!u&&o.closest("img, video, a[href]"))return;const $=we(),I=(T=s.sessions.current())==null?void 0:T.directory;n.preventDefault(),n.stopPropagation(),Pt({x:n.clientX,y:n.clientY,source:"main",selectedText:p,hasCurrentSession:!!$,currentSession:$,videoTarget:u,cwd:I,inMainPane:g})},In=n=>{n.key==="Escape"&&dt()&&ge()};document.addEventListener("pointerdown",Cn,!0),document.addEventListener("click",Sn,!0),document.addEventListener("contextmenu",$n,!0),document.addEventListener("contextmenu",_n,!1),document.addEventListener("keydown",In,!0),r.onCleanup(()=>{document.removeEventListener("pointerdown",Cn,!0),document.removeEventListener("click",Sn,!0),document.removeEventListener("contextmenu",$n,!0),document.removeEventListener("contextmenu",_n,!1),document.removeEventListener("keydown",In,!0)});function Dn(n){var Hn,Xn,Qn;const o=s.ui,p=n.variant==="dialog",u=()=>{var t;return(t=s.sessions.current())==null?void 0:t.directory},[g,b]=r.createSignal(n.initialView??"sessions"),[$,I]=r.createSignal(n.initialQuery??""),[S,z]=r.createSignal(""),[T,x]=r.createSignal(!1),[U,V]=r.createSignal(!1),[P,Y]=r.createSignal(!1),[A,N]=r.createSignal("tbc"),[ve,ye]=r.createSignal(500),[le,Fe]=r.createSignal(null),[Je,qe]=r.createSignal(!0),[ke,mt]=r.createSignal(!1),[Mt,Z]=r.createSignal(!1),[Q,De]=r.createSignal(null),[Ae,xe]=r.createSignal(null),[$e,Me]=r.createSignal(void 0),[Pe,se]=r.createSignal(void 0),[Be,ft]=r.createSignal(void 0),[K,H]=r.createSignal(new Set),[en,ht]=r.createSignal(void 0),[gt,An]=r.createSignal(!1),[Mn,Bn]=r.createSignal(!1),[Ln,tn]=r.createSignal([]),[Ps,Ts]=r.createSignal(0),[As,Oe]=r.createSignal({}),[nn,En]=r.createSignal("auto"),[Kn,vt]=r.createSignal(n.initialBookmarkDraft&&n.initialBookmarkDraft.length>0?{sessions:n.initialBookmarkDraft}:null),[sn,Rn]=r.createSignal(n.initialBookmarkDraft&&n.initialBookmarkDraft.length>0?Ve(n.initialBookmarkDraft):""),[Fn,Ze]=r.createSignal(null),[on,rn]=r.createSignal("");let me,L,bt,Ne=null,Bt=0,Lt=0;const Ms=()=>{queueMicrotask(()=>{const t=bt==null?void 0:bt.querySelector("input");t==null||t.focus({preventScroll:!0}),t==null||t.select()})},et=(t,i)=>{if(t.length===0){s.toast.show({variant:"default",title:"No sessions selected to bookmark"});return}Rn(Ve(t)),vt({sessions:t,onSaved:i}),Ms()};(Hn=n.registerInlineTrigger)==null||Hn.call(n,et),r.onCleanup(()=>{p&&Xe===et?Xe=void 0:!p&&pt===et&&(pt=void 0)});const qn=r.createMemo(()=>{var l;const t=s.servers.get(D()),i=t==null?void 0:t.data,f=new Set,v=new Set;if(i){for(const c of i.session.active())f.add(i.session.root(c));for(const c of i.session.permission.sessions())v.add(i.session.root(c));for(const c of i.session.form.sessions())v.add(i.session.root(c))}const a=new Set;let d;for(const c of s.tabs.list()){const y=(l=c.session)==null?void 0:l.id;if(!y)continue;const C=i?i.session.root(y):y;a.add(C),c.active&&(d=C)}return{runningRoots:f,attentionRoots:v,openTabs:a,focusedSessionId:d}}),On=t=>{const i=qn();return i.attentionRoots.has(t)?"attention":i.runningRoots.has(t)?"running":i.focusedSessionId===t?"focused":i.openTabs.has(t)?"open":"idle"},ze=r.createMemo(()=>{var t;return((t=le())==null?void 0:t.items)??[]}),Et=r.createMemo(()=>_r(ze())),Kt=r.createMemo(()=>$s(s.stores.bookmarks.value.groups)),Bs=r.createMemo(()=>{const t=new Map;for(const i of ze())t.set(i.sessionId,i.timeUpdated||i.timeCreated||0);return t}),Nn=t=>{var l,c,y,C,M;const i=Bs(),f=D(),v=(l=s.servers.get(f))==null?void 0:l.data,a=(y=((c=s.servers.get(t.server))==null?void 0:c.data)??v)==null?void 0:y.session.get(t.id),d=((C=a==null?void 0:a.time)==null?void 0:C.updated)??((M=a==null?void 0:a.time)==null?void 0:M.created)??0;return Math.max(d,i.get(t.id)??0)},Ls=t=>t.map((i,f)=>({s:i,idx:f,ts:Nn(i)})).sort((i,f)=>f.ts!==i.ts?f.ts-i.ts:f.idx-i.idx).map(i=>i.s),Es=r.createMemo(()=>{const t=new Map;for(const i of Kt())for(const f of i.sessions){const v=t.get(f.id)??[];v.push({id:i.id,name:i.name,color:i.color}),t.set(f.id,v)}return t}),jn=t=>e.createComponent(r.For,{get each(){return Es().get(t.sessionId)??[]},children:i=>(()=>{var f=uo(),v=f.firstChild,a=v.nextSibling;return e.insert(a,()=>i.name),e.effect(d=>{var l=Dt(i.color),c=`Tab group: ${i.name}`,y=Dt(i.color);return l!==d.e&&e.setStyleProperty(f,"--oss-gcolor",d.e=l),c!==d.t&&e.setAttribute(f,"title",d.t=c),y!==d.a&&e.setStyleProperty(v,"background",d.a=y),d},{e:void 0,t:void 0,a:void 0}),f})()}),Rt=r.createMemo(()=>Kt().filter(t=>Ir(t,S(),T()))),tt=()=>{const t=Rt(),i=Be();return(i?t.find(f=>f.id===i):void 0)??t[0]};let Ft;r.createEffect(()=>{if(p)return;const t=qn().focusedSessionId;if(!t){Ft=void 0;return}if(Ft===t)return;const i=ze().find(y=>y.sessionId===t);if(!i)return;Ft=t;const f=new Date(i.timeUpdated||i.timeCreated),v=String(f.getFullYear()).slice(-2),a=Xt(f.getMonth()+1),d=Xt(f.getDate()),l=[v,`${v}/${a}`,`${v}/${a}/${d}`];Oe(y=>{const C={...y};for(const M of l)C[M]=!0;return C}),Me(t),se(`ses:${t}`);const c=y=>{const C=L==null?void 0:L.querySelector(`[data-nav-id="ses:${t}"]`);C?C.scrollIntoView({block:"nearest"}):y<5&&requestAnimationFrame(()=>c(y+1))};requestAnimationFrame(()=>c(0))});const ce=r.createMemo(()=>{var v;const t=D(),i=(v=s.servers.get(t))==null?void 0:v.data,f=[];for(const a of s.tabs.list()){const d=pe(a);if(!d)continue;const l=i==null?void 0:i.session.get(d.id),c=l==null?void 0:l.model,y=c?`${c.providerID}/${c.id}`:"";f.push({tabKey:a.key,session:d,active:a.active,lastModel:y})}return f}),Ks=r.createMemo(()=>{const t=new Set,i=Et();if(i.length===0)return t;const f=i[0];if(t.add(f.key),f.months.length>0){const v=f.months[0];t.add(v.key);for(const a of v.days.slice(0,2))t.add(a.key)}return t}),Ce=t=>{const i=As()[t];if(i!==void 0)return i;if($().trim().length>0||Q()!==null)return!0;const f=nn();return f==="expanded"?!0:f==="collapsed"?!1:Ks().has(t)},qt=t=>{const i=!Ce(t);Oe(f=>({...f,[t]:i}))},je=r.createMemo(()=>{const t=[];for(const i of Et())if(Ce(i.key)){for(const f of i.months)if(Ce(f.key))for(const v of f.days)Ce(v.key)&&t.push(...v.items)}return t}),nt=r.createMemo(()=>{const t=$e(),i=je();return(t?i.find(f=>f.sessionId===t):void 0)??i[0]??ze()[0]}),an=r.createMemo(()=>{const t=K(),i=D();return g()==="openTabs"?ce().filter(f=>t.has(f.session.id)).map(f=>f.session):ze().filter(f=>t.has(f.sessionId)).map(f=>({server:i,id:f.sessionId,title:f.title,directory:f.directory}))}),st=(t,i=!1)=>{const f=g()==="openTabs"?ce().map(a=>a.session.id):je().map(a=>a.sessionId),v=en();if(i&&v&&v!==t){const a=f.indexOf(v),d=f.indexOf(t);if(a!==-1&&d!==-1){const[l,c]=a<=d?[a,d]:[d,a];H(y=>{const C=new Set(y);for(const M of f.slice(l,c+1))C.add(M);return C}),ht(t);return}}H(a=>{const d=new Set(a);return d.has(t)?d.delete(t):d.add(t),d}),ht(t)},yt=t=>{t.length!==0&&H(i=>{const f=new Set(i);if(t.every(a=>f.has(a)))for(const a of t)f.delete(a);else for(const a of t)f.add(a);return f})},Gn=async(t,i,f,v,a,d,l)=>{var y;const c=++Bt;qe(!0),xe(null);try{const C=u(),M=d?[...d.reasons.keys()]:v==="done"?a:void 0,X=!d&&v==="tbc"?a:void 0,W=await s.client.rpc(Ye).search({query:t,directory:i&&C?C:void 0,includeArchived:f,onlySessionIds:M,excludeSessionIds:X,limit:l,offset:0});if(c!==Bt)return;Fe(W),(!$e()||!W.items.some(m=>m.sessionId===$e()))&&Me((y=W.items[0])==null?void 0:y.sessionId)}catch(C){if(c!==Bt)return;xe(C instanceof Error?C.message:String(C))}finally{c===Bt&&qe(!1)}};let ln;r.createEffect(()=>{const t=$(),i=U(),f=P(),v=A(),a=s.stores.doneSessions.value.ids,d=Q(),l=ve();s.tabs.list().length,clearTimeout(ln),ln=setTimeout(()=>{Gn(t,i,f,v,a,d,l)},t?110:0)}),r.onCleanup(()=>clearTimeout(ln));let cn=!1;r.createEffect(()=>{const t=gt(),i=nt();if(Ps(),!t||!i||g()!=="sessions"){tn([]);return}const f=cn;cn=!1;const v=++Lt;Bn(!0),(f?s.client.rpc(Ye).refresh({}):Promise.resolve(null)).then(()=>s.client.rpc(Ye).prompts({sessionId:i.sessionId})).then(a=>{if(v!==Lt)return;tn(a.prompts)}).catch(a=>{v===Lt&&(tn([]),xe(a instanceof Error?a.message:String(a)))}).finally(()=>{v===Lt&&Bn(!1)})});const Rs=()=>{cn=!0,Ts(t=>t+1)},dn=t=>{var f;const i=t??nt();i&&(O([{id:i.sessionId}]),(f=n.onRequestClose)==null||f.call(n))},pn=()=>{var i;const t=an();t.length!==0&&(O(t),p||H(new Set),(i=n.onRequestClose)==null||i.call(n))},un=()=>{const t=an();t.length!==0&&et(t,()=>H(new Set))},mn=async()=>{mt(!0),xe(null);try{await s.client.rpc(Ye).refresh({}),Ft=void 0,await Gn($(),U(),P(),A(),s.stores.doneSessions.value.ids,Q(),ve())}catch(t){xe(t instanceof Error?t.message:String(t))}finally{mt(!1)}};(Xn=n.registerRefresh)==null||Xn.call(n,mn),r.createEffect(()=>{var t;return(t=n.onRefreshingChange)==null?void 0:t.call(n,ke())}),r.onCleanup(()=>{var t;return(t=n.onRefreshingChange)==null?void 0:t.call(n,!1)});const Un=async()=>{Z(!0),xe(null);try{const t=u(),i=await s.client.rpc(Ye).findUnfinished({excludeSessionIds:s.stores.doneSessions.value.ids,directory:U()&&t?t:void 0,includeArchived:P(),limit:120}),f=new Map;for(const v of i.matches)f.set(v.sessionId,v.reason);De({scanned:i.scanned,model:i.model,reasons:f}),b("sessions")}catch(t){xe(t instanceof Error?t.message:String(t))}finally{Z(!1)}},fn=(t,i,f)=>{t.preventDefault(),t.stopPropagation();const v=K();let a,d;v.size>0&&v.has(i.id)?(a=an(),g()==="openTabs"&&(d=ce().filter(l=>v.has(l.session.id)).map(l=>l.tabKey))):(a=[i],f&&(d=[f])),Pt({x:t.clientX,y:t.clientY,source:p?"dialog":"pane",sessions:a,tabKeys:d,showOpenAction:g()==="sessions",showCloseTabsAction:g()==="openTabs",onDone:()=>H(new Set)})},Yn=r.createMemo(()=>{const t=[];for(const i of Et()){const f=`node:${i.key}`,v=i.months.flatMap(d=>d.days.flatMap(l=>l.items.map(c=>c.sessionId))),a=i.months[0]?`node:${i.months[0].key}`:void 0;if(t.push({navId:f,kind:"node",nodeKey:i.key,parentNavId:void 0,firstChildNavId:a,sessionIds:v}),!!Ce(i.key))for(const d of i.months){const l=`node:${d.key}`,c=d.days.flatMap(C=>C.items.map(M=>M.sessionId)),y=d.days[0]?`node:${d.days[0].key}`:void 0;if(t.push({navId:l,kind:"node",nodeKey:d.key,parentNavId:f,firstChildNavId:y,sessionIds:c}),!!Ce(d.key))for(const C of d.days){const M=`node:${C.key}`,X=C.items.map(m=>m.sessionId),W=C.items[0]?`ses:${C.items[0].sessionId}`:void 0;if(t.push({navId:M,kind:"node",nodeKey:C.key,parentNavId:l,firstChildNavId:W,sessionIds:X}),!!Ce(C.key))for(const m of C.items)t.push({navId:`ses:${m.sessionId}`,kind:"session",sessionId:m.sessionId,parentNavId:M,sessionIds:[m.sessionId]})}}}return t}),Ot=r.createMemo(()=>new Map(Yn().map(t=>[t.navId,t]))),Nt=r.createMemo(()=>g()==="sessions"?Yn().map(t=>t.navId):g()==="openTabs"?ce().map(t=>`ses:${t.session.id}`):g()==="bookmarks"?Rt().map(t=>`grp:${t.id}`):[]),Ge=t=>{var i;se(t),t.startsWith("ses:")?Me(t.slice(4)):t.startsWith("grp:")&&ft(t.slice(4)),(i=L==null?void 0:L.querySelector(`[data-nav-id="${t}"]`))==null||i.scrollIntoView({block:"nearest"})},ot=()=>{const t=Pe(),i=Nt();if(t&&i.includes(t))return t;if(g()==="bookmarks"){const v=Be();return v&&i.includes(`grp:${v}`)?`grp:${v}`:void 0}const f=$e();return f&&i.includes(`ses:${f}`)?`ses:${f}`:void 0},Fs=t=>{if(!L)return;const i=L.getBoundingClientRect(),v=Array.from(L.querySelectorAll("[data-nav-id]")).filter(c=>{const y=c.getBoundingClientRect();return y.bottom>i.top+6&&y.top<i.bottom-6});if(v.length===0)return;const a=v.filter(c=>{const y=c.getBoundingClientRect();return y.top>=i.top-2&&y.bottom<=i.bottom+2}),d=a.length>0?a:v,l=t==="first"?d[0]:d[d.length-1];return(l==null?void 0:l.getAttribute("data-nav-id"))??void 0},Wn=t=>{if(!t||!L)return!1;const i=L.querySelector(`[data-nav-id="${t}"]`);if(!i)return!1;const f=L.getBoundingClientRect(),v=i.getBoundingClientRect();return v.bottom>f.top+4&&v.top<f.bottom-4},Vn=t=>{const i=Nt();if(i.length===0)return;const f=document.activeElement;f&&(f.tagName==="INPUT"||f.tagName==="TEXTAREA")&&(L==null||L.focus({preventScroll:!0}));const v=ot(),a=t>0&&Ne==="down"||t>0&&!Wn(v)?"first":t<0&&Ne==="up"||t<0&&!Wn(v)?"last":null;if(Ne=null,a){const c=Fs(a);if(c){Ge(c);return}}const d=v?i.indexOf(v):-1,l=d===-1?t>0?0:i.length-1:(d+t+i.length)%i.length;Ge(i[l])},hn=t=>{var d,l,c,y,C,M,X,W;const i=t.target,f=(i==null?void 0:i.tagName)==="INPUT"&&i.type!=="checkbox"&&i.type!=="button",v=(i==null?void 0:i.tagName)==="TEXTAREA",a=f||v;if(t.key==="Escape"){if(dt()){t.preventDefault(),t.stopPropagation(),ge();return}if(Kn()){t.preventDefault(),t.stopPropagation(),vt(null);return}if(Fn()){t.preventDefault(),t.stopPropagation(),Ze(null);return}if(g()==="bookmarks"&&S().trim().length>0){t.preventDefault(),t.stopPropagation(),z("");return}if($().trim().length>0){t.preventDefault(),t.stopPropagation(),I("");return}return}if(!((d=i==null?void 0:i.closest)!=null&&d.call(i,".oss-inline-box"))){if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="f"){t.preventDefault(),t.stopPropagation();const m=me==null?void 0:me.querySelector(".oss-search-wrap input");m==null||m.focus(),m==null||m.select();return}if(t.ctrlKey&&!t.altKey&&!t.metaKey&&t.key==="Tab"){t.preventDefault(),t.stopPropagation(),(l=t.stopImmediatePropagation)==null||l.call(t);const m=["sessions","openTabs","bookmarks"],h=m.indexOf(g()),k=m[(h+(t.shiftKey?-1:1)+m.length)%m.length];H(new Set),b(k),queueMicrotask(()=>{if(!me)return;const j=document.activeElement;(!j||!me.contains(j))&&(L??me).focus({preventScroll:!0})});return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="r"){t.preventDefault(),t.stopPropagation(),mn();return}if(t.altKey&&!t.ctrlKey&&!t.metaKey){const m=t.key.toLowerCase();if(m==="1"){t.preventDefault(),t.stopPropagation(),H(new Set),b("sessions");return}if(m==="2"){t.preventDefault(),t.stopPropagation(),H(new Set),b("openTabs");return}if(m==="3"){t.preventDefault(),t.stopPropagation(),H(new Set),b("bookmarks");return}if(m==="w"){t.preventDefault(),t.stopPropagation(),H(new Set),b(h=>h==="sessions"?"openTabs":h==="openTabs"?"bookmarks":"sessions");return}if(m==="b"){t.preventDefault(),t.stopPropagation(),et(be());return}if(m==="u"){t.preventDefault(),t.stopPropagation(),Q()?De(null):Un();return}if(m==="l"&&g()==="sessions"){(((c=le())==null?void 0:c.total)??0)>ze().length&&(t.preventDefault(),t.stopPropagation(),ye(h=>h+500));return}if(m==="s"){t.preventDefault(),t.stopPropagation(),N(h=>h==="tbc"?"all":h==="all"?"done":"tbc");return}if(m==="p"&&u()){t.preventDefault(),t.stopPropagation(),V(h=>!h);return}if(m==="h"){t.preventDefault(),t.stopPropagation(),Y(h=>!h);return}if(m==="e"){t.preventDefault(),t.stopPropagation(),Oe({}),En(h=>h==="expanded"?"collapsed":"expanded");return}if(m==="i"&&g()==="sessions"){if(t.preventDefault(),t.stopPropagation(),p)An(h=>!h);else{const h=nt();h&&Jt({id:h.sessionId,title:h.title,directory:h.directory})}return}if(m==="g"&&K().size>0){t.preventDefault(),t.stopPropagation(),un();return}if(m==="m"&&K().size>0){t.preventDefault(),t.stopPropagation(),J([...K()],!0),H(new Set);return}if(m==="t"&&K().size>0){t.preventDefault(),t.stopPropagation(),J([...K()],!1),H(new Set);return}if(m==="c"){if(g()==="bookmarks"){const h=tt();h&&(t.preventDefault(),t.stopPropagation(),ne(h));return}if(g()==="openTabs"&&K().size>0){t.preventDefault(),t.stopPropagation();const h=K();for(const k of ce())h.has(k.session.id)&&s.tabs.close(k.tabKey);H(new Set);return}}if((m==="="||m==="+")&&g()==="bookmarks"){const h=tt();h&&(t.preventDefault(),t.stopPropagation(),Qt(h.id,be()));return}if(m==="0"&&K().size>0){t.preventDefault(),t.stopPropagation(),H(new Set);return}}if(t.key==="F2"&&g()==="bookmarks"){const m=tt();m&&(t.preventDefault(),t.stopPropagation(),Ze(m.id),rn(m.name));return}if(t.key==="Delete"&&!a&&g()==="bookmarks"){const m=tt();m&&(t.preventDefault(),t.stopPropagation(),s.stores.bookmarks.update(h=>{h.groups=h.groups.filter(k=>k.id!==m.id)}));return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="a"&&!a){const m=g()==="sessions"?je().map(h=>h.sessionId):g()==="openTabs"?ce().map(h=>h.session.id):[];m.length>0&&(t.preventDefault(),t.stopPropagation(),yt(m));return}if(t.key==="ArrowLeft"&&!a&&g()==="sessions"){const m=ot(),h=m?Ot().get(m):void 0;if(!h)return;t.preventDefault(),t.stopPropagation(),h.kind==="node"&&h.nodeKey&&Ce(h.nodeKey)?Oe(k=>({...k,[h.nodeKey]:!1})):h.parentNavId&&Ge(h.parentNavId);return}if(t.key==="ArrowRight"&&!a&&g()==="sessions"){const m=ot(),h=m?Ot().get(m):void 0;if(!h)return;t.preventDefault(),t.stopPropagation(),h.kind==="node"&&h.nodeKey&&(Ce(h.nodeKey)?h.firstChildNavId&&Ge(h.firstChildNavId):Oe(k=>({...k,[h.nodeKey]:!0})));return}if(t.key==="PageDown"){if(L){t.preventDefault(),t.stopPropagation();const m=Math.max(100,L.clientHeight-40);L.scrollTop=Math.min(L.scrollHeight-L.clientHeight,L.scrollTop+m),Ne="down";const h=document.activeElement;h&&(h.tagName==="INPUT"||h.tagName==="TEXTAREA")&&L.focus({preventScroll:!0})}return}if(t.key==="PageUp"){if(L){t.preventDefault(),t.stopPropagation();const m=Math.max(100,L.clientHeight-40);L.scrollTop=Math.max(0,L.scrollTop-m),Ne="up";const h=document.activeElement;h&&(h.tagName==="INPUT"||h.tagName==="TEXTAREA")&&L.focus({preventScroll:!0})}return}if(t.key==="ArrowDown"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="n"){t.preventDefault(),t.stopPropagation(),Vn(1);return}if(t.key==="ArrowUp"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="p"){t.preventDefault(),t.stopPropagation(),Vn(-1);return}if(t.key==="Home"&&!a){const m=Nt();m.length>0&&(t.preventDefault(),t.stopPropagation(),Ne=null,Ge(m[0]));return}if(t.key==="End"&&!a){const m=Nt();m.length>0&&(t.preventDefault(),t.stopPropagation(),Ne=null,Ge(m[m.length-1]));return}if(t.code==="Space"&&(!a||t.ctrlKey||t.metaKey)){if(g()==="sessions"){const m=ot(),h=m?Ot().get(m):void 0;if((h==null?void 0:h.kind)==="node"){t.preventDefault(),t.stopPropagation(),yt(h.sessionIds);return}const k=(h==null?void 0:h.sessionId)??$e()??((y=je()[0])==null?void 0:y.sessionId);k&&(t.preventDefault(),t.stopPropagation(),st(k,t.shiftKey));return}if(g()==="openTabs"){const m=ot(),h=m!=null&&m.startsWith("ses:")?m.slice(4):$e()??((C=ce()[0])==null?void 0:C.session.id);h&&(t.preventDefault(),t.stopPropagation(),st(h,t.shiftKey))}return}if(t.key==="Enter"&&!t.isComposing){if(t.preventDefault(),t.stopPropagation(),g()==="bookmarks"){const m=tt();m&&(O(m.sessions,t.shiftKey),(M=n.onRequestClose)==null||M.call(n));return}if(g()==="sessions"){const m=ot(),h=m?Ot().get(m):void 0;if((h==null?void 0:h.kind)==="node"&&h.nodeKey&&K().size===0){qt(h.nodeKey);return}}if(K().size>0)pn();else if(g()==="openTabs"){const m=$e()??((X=ce()[0])==null?void 0:X.session.id),h=ce().find(k=>k.session.id===m);h&&(s.tabs.focus(h.tabKey),(W=n.onRequestClose)==null||W.call(n))}else dn()}}};if(p){document.addEventListener("keydown",hn,!0),r.onCleanup(()=>document.removeEventListener("keydown",hn,!0));const t=()=>{if(!me||!me.isConnected)return!1;const v=me.closest("[data-dialog-layer]");if(!v)return!1;const a=document.querySelectorAll("[data-dialog-layer]");return a.length>0&&a[a.length-1]===v},i=v=>{if(!t())return;const a=me==null?void 0:me.closest('[data-slot="dialog-content"]');if(!a)return;const d=v.target;d instanceof Node&&(a.contains(d)||d instanceof Element&&d.closest(".oss-ctx-menu"))||(v.stopImmediatePropagation(),queueMicrotask(()=>{if(!t())return;const l=(L&&L.isConnected?L:me)??a.querySelector("input, button");l==null||l.focus({preventScroll:!0})}))},f=v=>{t()&&(v.preventDefault(),v.stopImmediatePropagation())};document.addEventListener("focusin",i,!0),document.addEventListener("interactOutside.focusOutside",f,!0),r.onCleanup(()=>{document.removeEventListener("focusin",i,!0),document.removeEventListener("interactOutside.focusOutside",f,!0)})}return(Qn=n.renderFooterActions)==null||Qn.call(n,{viewMode:g,checkedCount:()=>K().size,selectedItem:nt,showPrompts:gt,togglePrompts:()=>An(t=>!t),openSelected:()=>dn(),openChecked:pn}),(()=>{var t=Mo(),i=t.firstChild,f=i.firstChild;e.addEventListener(t,"keydown",p?void 0:hn,!0);var v=me;return typeof v=="function"?e.use(v,t):me=t,e.className(t,p?"oss-root":"oss-pane-root"),e.insert(f,e.createComponent(o.Button,{size:"small",get variant(){return g()==="sessions"?"contrast":"ghost"},icon:"calendar",onClick:()=>{H(new Set),b("sessions")},get children(){return[p?"Sessions (YY/MM/DD)":"Sessions",mo()]}}),null),e.insert(f,e.createComponent(o.Button,{size:"small",get variant(){return g()==="openTabs"?"contrast":"ghost"},icon:"sessions-stack",onClick:()=>{H(new Set),b("openTabs")},get children(){return[e.memo(()=>p?`Open tabs (${ce().length})`:`Open (${ce().length})`),fo()]}}),null),e.insert(f,e.createComponent(o.Button,{size:"small",get variant(){return g()==="bookmarks"?"contrast":"ghost"},icon:"pin",onClick:()=>{H(new Set),b("bookmarks")},get children(){return[e.memo(()=>`Labels (${Kt().length})`),ho()]}}),null),e.insert(i,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"plus",onClick:()=>et(be()),get children(){return[e.memo(()=>p?`Bookmark all open (${be().length})`:`Bookmark (${be().length})`),go()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return Kn()},children:a=>(()=>{var d=Bo(),l=d.firstChild,c=l.firstChild,y=c.nextSibling;y.nextSibling;var C=l.nextSibling,M=bt;return typeof M=="function"?e.use(M,d):bt=d,e.insert(l,()=>a().sessions.length,y),e.insert(C,e.createComponent(o.TextInput,{label:"Tab group name",placeholder:"Group name (e.g. vedAH-svara)",get value(){return sn()},onInput:Rn,onSubmit:X=>{var W,m;wn(X,a().sessions)&&((m=(W=a()).onSaved)==null||m.call(W),vt(null))},autofocus:!0})),e.insert(d,e.createComponent(o.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!sn().trim()},onClick:()=>{var X,W;wn(sn(),a().sessions)&&((W=(X=a()).onSaved)==null||W.call(X),vt(null))},get children(){return["Save",ct()]}}),null),e.insert(d,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>vt(null),get children(){return["Cancel",It()]}}),null),d})()}),null),e.insert(t,e.createComponent(r.Show,{get when(){return g()==="sessions"},get children(){return[(()=>{var a=xo(),d=a.firstChild,l=d.nextSibling;return e.insert(d,e.createComponent(o.TextInput,{label:"Search sessions and prompts",placeholder:p?"Search titles, prompts, folder, or ses_... ID (Ctrl+F)":"Search titles & prompts… (Ctrl+F)",type:"search",get value(){return $()},onInput:c=>{Oe({}),ye(500),I(c)},autofocus:p})),e.insert(l,e.createComponent(o.Button,{size:"small",get variant(){return Q()?"contrast":"neutral"},icon:"bolt",get busy(){return Mt()},onClick:()=>void Un(),get children(){return[p?"Find unfinished (LLM)":"Unfinished",ds()]}}),null),e.insert(l,e.createComponent(o.Button,{size:"small",get variant(){return A()==="tbc"?"contrast":"neutral"},icon:"checklist",onClick:()=>N(c=>c==="tbc"?"all":c==="all"?"done":"tbc"),get children(){return[e.memo(()=>e.memo(()=>A()==="tbc")()?"TBC":A()==="done"?"Done":"All"),vo()]}}),null),e.insert(l,e.createComponent(r.Show,{get when(){return u()},get children(){return e.createComponent(o.Button,{size:"small",get variant(){return U()?"contrast":"neutral"},icon:"folder",onClick:()=>V(c=>!c),get children(){return[e.memo(()=>U()?"Folder":"All dirs"),bo()]}})}}),null),e.insert(l,e.createComponent(o.Button,{size:"small",get variant(){return P()?"contrast":"neutral"},icon:"archive",onClick:()=>Y(c=>!c),get children(){return[e.memo(()=>P()?"Arch: on":"Arch: off"),yo()]}}),null),e.insert(l,e.createComponent(o.Button,{size:"small",variant:"ghost",get icon(){return nn()==="expanded"?"collapse":"expand"},onClick:()=>{Oe({}),En(c=>c==="expanded"?"collapsed":"expanded")},get children(){return[e.memo(()=>nn()==="expanded"?"Collapse":"Expand"),ko()]}}),null),e.insert(l,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"refresh",get busy(){return ke()},onClick:()=>void mn(),get children(){return[p?"Refresh":"",wo()]}}),null),a})(),e.createComponent(r.Show,{get when(){return Q()},children:a=>(()=>{var d=Lo(),l=d.firstChild,c=l.firstChild,y=c.nextSibling,C=y.nextSibling,M=C.nextSibling;return M.nextSibling,e.insert(y,()=>a().reasons.size),e.insert(l,()=>a().scanned,M),e.insert(d,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>De(null),get children(){return["Clear",ds()]}}),null),d})()}),e.createComponent(r.Show,{get when(){return K().size>0},get children(){var a=ms(),d=a.firstChild,l=d.firstChild;return e.insert(l,()=>K().size),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:pn,get children(){return["Open ",e.memo(()=>K().size),ct()]}}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"pin",onClick:un,get children(){return["Group",ps()]}}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"circle-check",onClick:()=>{J([...K()],!0),H(new Set)},get children(){return["Done",Co()]}}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"clock",onClick:()=>{J([...K()],!1),H(new Set)},get children(){return["TBC",So()]}}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>H(new Set),get children(){return["Clear",us()]}}),null),a}}),(()=>{var a=$o(),d=a.firstChild,l=d.nextSibling;return e.insert(d,e.createComponent(r.Show,{get when(){return le()},fallback:"Indexing…",children:c=>p?`Showing ${c().items.length} of ${c().total} matches (${c().indexedSessions} sessions · ${c().indexedPrompts} user prompts · ${B().size} done)`:`${c().items.length}/${c().total} · ${c().indexedPrompts} prompts · ${B().size} done`})),e.insert(l,e.createComponent(r.Show,{get when(){return je().length>0},get children(){return e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>yt(je().map(c=>c.sessionId)),get children(){return[e.memo(()=>je().every(c=>K().has(c.sessionId))?"None":"Select all"),fs()]}})}}),null),e.insert(l,e.createComponent(r.Show,{get when(){return Je()},get children(){return e.createComponent(o.Loader,{size:"small"})}}),null),a})(),e.createComponent(r.Show,{get when(){return Ae()},children:a=>(()=>{var d=Eo();return d.firstChild,e.insert(d,a,null),d})()}),(()=>{var a=Po(),d=a.firstChild,l=L;return typeof l=="function"?e.use(l,d):L=d,e.insert(d,e.createComponent(r.Show,{get when(){return!Je()||ze().length>0},get fallback(){return(()=>{var c=Wt();return e.insert(c,e.createComponent(o.Loader,{size:"normal"})),c})()},get children(){return e.createComponent(r.Show,{get when(){return ze().length>0},get fallback(){return Ko()},get children(){return[e.createComponent(r.For,{get each(){return Et()},children:c=>{const y=()=>Ce(c.key);return(()=>{var C=vs(),M=C.firstChild,X=M.firstChild,W=X.firstChild,m=W.firstChild,h=W.nextSibling,k=h.nextSibling;return X.$$click=()=>{se(`node:${c.key}`),qt(c.key)},X.addEventListener("mouseenter",()=>se(`node:${c.key}`)),e.insert(X,e.createComponent(o.Icon,{get name(){return y()?"chevron-down":"chevron-right"},size:"small"}),W),e.insert(W,()=>c.yy,m),e.insert(h,()=>c.fullYear),e.insert(k,()=>c.count),e.insert(C,e.createComponent(r.Show,{get when(){return y()},get children(){var j=kn();return e.insert(j,e.createComponent(r.For,{get each(){return c.months},children:q=>{const re=()=>Ce(q.key);return(()=>{var oe=vs(),fe=oe.firstChild,w=fe.firstChild,ie=w.firstChild,Le=ie.firstChild,kt=ie.nextSibling,jt=kt.nextSibling;return w.$$click=()=>{se(`node:${q.key}`),qt(q.key)},w.addEventListener("mouseenter",()=>se(`node:${q.key}`)),e.insert(w,e.createComponent(o.Icon,{get name(){return re()?"chevron-down":"chevron-right"},size:"small"}),ie),e.insert(ie,()=>q.key,Le),e.insert(kt,()=>q.monthName),e.insert(jt,()=>q.count),e.insert(oe,e.createComponent(r.Show,{get when(){return re()},get children(){var _e=kn();return e.insert(_e,e.createComponent(r.For,{get each(){return q.days},children:ue=>{const wt=()=>Ce(ue.key),gn=()=>ue.items.map(xt=>xt.sessionId);return(()=>{var xt=Ro(),qs=xt.firstChild,Gt=qs.firstChild,rt=Gt.nextSibling,vn=rt.firstChild,Jn=vn.nextSibling,Os=Jn.nextSibling;return Gt.addEventListener("change",()=>yt(gn())),rt.$$click=()=>{se(`node:${ue.key}`),qt(ue.key)},rt.addEventListener("mouseenter",()=>se(`node:${ue.key}`)),e.insert(rt,e.createComponent(o.Icon,{get name(){return wt()?"chevron-down":"chevron-right"},size:"small"}),vn),e.insert(vn,()=>ue.key),e.insert(Jn,()=>ue.weekday),e.insert(Os,()=>ue.items.length),e.insert(xt,e.createComponent(r.Show,{get when(){return wt()},get children(){var Se=kn();return e.insert(Se,e.createComponent(r.For,{get each(){return ue.items},children:R=>{const Te=()=>On(R.sessionId),Ct=()=>Ss(R.lastModel),St=()=>ee(R.sessionId),Ns=()=>{var Ie;return(Ie=Q())==null?void 0:Ie.reasons.get(R.sessionId)},js=()=>({server:D(),id:R.sessionId,title:R.title,directory:R.directory});return(()=>{var Ie=Yo(),Zn=Ie.firstChild,es=Zn.firstChild,Ut=Zn.nextSibling,ts=Ut.firstChild,it=ts.firstChild,$t=it.firstChild,Gs=it.nextSibling,Ee=ts.nextSibling,bn=Ee.firstChild,at=bn.nextSibling,Us=at.firstChild,Ys=Ut.nextSibling,_t=Ys.firstChild,ns=_t.firstChild;return Ie.$$contextmenu=_=>fn(_,js()),Ie.addEventListener("mouseenter",()=>{se(`ses:${R.sessionId}`),Me(R.sessionId)}),es.$$click=_=>{_.stopPropagation(),st(R.sessionId,_.shiftKey)},Ut.$$click=_=>{if(_.shiftKey||_.ctrlKey||_.metaKey){_.preventDefault(),st(R.sessionId,_.shiftKey);return}dn(R)},e.insert(it,e.createComponent(r.Show,{get when(){return Te()==="running"},get children(){var _=bs();return _.firstChild,e.insert(_,e.createComponent(o.Icon,{name:"bolt",size:"small"}),null),_}}),$t),e.insert(it,e.createComponent(r.Show,{get when(){return Te()==="attention"},get children(){var _=Fo();return _.firstChild,e.insert(_,e.createComponent(o.Icon,{name:"circle-exclamation",size:"small"}),null),_}}),$t),e.insert(it,e.createComponent(r.Show,{get when(){return Te()==="focused"},get children(){var _=ys();return _.firstChild,e.insert(_,e.createComponent(o.Icon,{name:"status-active",size:"small"}),null),_}}),$t),e.insert(it,e.createComponent(r.Show,{get when(){return Te()==="open"},get children(){var _=qo();return _.firstChild,e.insert(_,e.createComponent(o.Icon,{name:"eye",size:"small"}),null),_}}),$t),e.insert($t,()=>R.title),e.insert(Gs,()=>Vt(R.timeUpdated)),e.insert(Ee,e.createComponent(jn,{get sessionId(){return R.sessionId}}),bn),e.insert(bn,()=>Ht(R.directory)),e.insert(Ee,e.createComponent(r.Show,{get when(){return Te()==="running"},get children(){return Oo()}}),at),e.insert(Ee,e.createComponent(r.Show,{get when(){return Te()==="attention"},get children(){return No()}}),at),e.insert(Ee,e.createComponent(r.Show,{get when(){return Ns()},children:_=>(()=>{var lt=Wo();return lt.firstChild,e.insert(lt,_,null),lt})()}),at),e.insert(Ee,e.createComponent(r.Show,{get when(){return Ct()},get children(){var _=ks();return e.insert(_,Ct),e.effect(()=>e.setAttribute(_,"title",R.lastModel)),_}}),at),e.insert(at,()=>R.promptCount,Us),e.insert(Ee,e.createComponent(r.Show,{get when(){return R.archived},get children(){return jo()}}),null),e.insert(Ee,e.createComponent(r.Show,{get when(){return R.outcome==="failed"},get children(){return Go()}}),null),e.insert(Ut,e.createComponent(r.Show,{get when(){return e.memo(()=>!!R.snippet)()&&$().trim().length>0},get children(){var _=Uo();return e.insert(_,()=>R.snippet),_}}),null),_t.$$click=_=>{_.stopPropagation(),J([R.sessionId],!St())},e.insert(_t,e.createComponent(o.Icon,{get name(){return St()?"circle-check":"clock"},size:"small"}),ns),e.insert(ns,()=>St()?"Done":"TBC"),e.effect(_=>{var ls,cs;var lt=`ses:${R.sessionId}`,ss=R.sessionId,os=Pe()===`ses:${R.sessionId}`||!((ls=Pe())!=null&&ls.startsWith("node:"))&&((cs=nt())==null?void 0:cs.sessionId)===R.sessionId?"true":"false",rs=K().has(R.sessionId)?"true":"false",is=`oss-status-btn ${St()?"oss-status-done":""}`,as=St()?"Marked Done — click to set To be continued":"To be continued — click to mark Done";return lt!==_.e&&e.setAttribute(Ie,"data-nav-id",_.e=lt),ss!==_.t&&e.setAttribute(Ie,"data-session-id",_.t=ss),os!==_.a&&e.setAttribute(Ie,"data-active",_.a=os),rs!==_.o&&e.setAttribute(Ie,"data-checked",_.o=rs),is!==_.i&&e.className(_t,_.i=is),as!==_.n&&e.setAttribute(_t,"title",_.n=as),_},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),e.effect(()=>es.checked=K().has(R.sessionId)),Ie})()}})),Se}}),null),e.effect(Se=>{var R=`Select all ${ue.items.length} sessions on ${ue.key}`,Te=`node:${ue.key}`,Ct=Pe()===`node:${ue.key}`?"true":"false";return R!==Se.e&&e.setAttribute(Gt,"title",Se.e=R),Te!==Se.t&&e.setAttribute(rt,"data-nav-id",Se.t=Te),Ct!==Se.a&&e.setAttribute(rt,"data-active",Se.a=Ct),Se},{e:void 0,t:void 0,a:void 0}),e.effect(()=>Gt.checked=gn().length>0&&gn().every(Se=>K().has(Se))),xt})()}})),_e}}),null),e.effect(_e=>{var ue=`node:${q.key}`,wt=Pe()===`node:${q.key}`?"true":"false";return ue!==_e.e&&e.setAttribute(w,"data-nav-id",_e.e=ue),wt!==_e.t&&e.setAttribute(w,"data-active",_e.t=wt),_e},{e:void 0,t:void 0}),oe})()}})),j}}),null),e.effect(j=>{var q=`node:${c.key}`,re=Pe()===`node:${c.key}`?"true":"false";return q!==j.e&&e.setAttribute(X,"data-nav-id",j.e=q),re!==j.t&&e.setAttribute(X,"data-active",j.t=re),j},{e:void 0,t:void 0}),C})()}}),e.createComponent(r.Show,{get when(){var c;return(((c=le())==null?void 0:c.total)??0)>ze().length},get children(){var c=Io();return e.insert(c,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"arrow-down-to-line",onClick:()=>ye(y=>y+500),get children(){return["Load 500 more (",e.memo(()=>{var y;return(((y=le())==null?void 0:y.total)??0)-ze().length})," remaining)",_o()]}})),c}})]}})}})),e.insert(a,e.createComponent(r.Show,{get when(){return p&&gt()},get children(){var c=zo(),y=c.firstChild,C=y.firstChild;return e.insert(C,()=>{var M;return((M=nt())==null?void 0:M.title)??"Prompts"}),e.insert(y,e.createComponent(o.Tooltip,{value:"Refresh prompts preview",get children(){return e.createComponent(o.IconButton,{icon:"refresh",label:"Refresh prompts preview",size:"small",variant:"ghost",get busy(){return Mn()},onClick:Rs})}}),null),e.insert(c,e.createComponent(r.Show,{get when(){return!Mn()},get fallback(){return(()=>{var M=Wt();return e.insert(M,e.createComponent(o.Loader,{size:"small"})),M})()},get children(){var M=Do();return e.insert(M,e.createComponent(r.Show,{get when(){return Ln().length>0},get fallback(){return Vo()},get children(){return e.createComponent(r.For,{get each(){return Ln()},children:X=>(()=>{var W=Ho(),m=W.firstChild,h=m.nextSibling;return e.insert(m,()=>Vt(X.timeCreated)),e.insert(h,()=>X.text),W})()})}})),M}}),null),c}}),null),a})()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return g()==="openTabs"},get children(){return[(()=>{var a=To();return a.firstChild,e.insert(a,e.createComponent(r.Show,{get when(){return ce().length>0},get children(){return e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>yt(ce().map(d=>d.session.id)),get children(){return[e.memo(()=>ce().every(d=>K().has(d.session.id))?"Unselect all":"Select all"),fs()]}})}}),null),a})(),e.createComponent(r.Show,{get when(){return K().size>0},get children(){var a=ms(),d=a.firstChild,l=d.firstChild;return e.insert(l,()=>K().size),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"contrast",icon:"pin",onClick:un,get children(){return["Bookmark group…",ps()]}}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"danger",icon:"close",onClick:()=>{const c=K();for(const y of ce())c.has(y.session.id)&&s.tabs.close(y.tabKey);H(new Set)},get children(){return["Close tabs",hs()]}}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"close-small",onClick:()=>H(new Set),get children(){return["Clear",us()]}}),null),a}}),(()=>{var a=gs(),d=L;return typeof d=="function"?e.use(d,a):L=a,e.insert(a,e.createComponent(r.Show,{get when(){return ce().length>0},get fallback(){return Xo()},get children(){return e.createComponent(r.For,{get each(){return ce()},children:l=>{const c=()=>On(l.session.id),y=()=>ee(l.session.id);return(()=>{var C=Jo(),M=C.firstChild,X=M.firstChild,W=M.nextSibling,m=W.firstChild,h=m.firstChild,k=h.firstChild,j=m.nextSibling,q=j.firstChild,re=W.nextSibling,oe=re.firstChild,fe=oe.firstChild;return C.$$contextmenu=w=>fn(w,l.session,l.tabKey),C.addEventListener("mouseenter",()=>{se(`ses:${l.session.id}`),Me(l.session.id)}),X.$$click=w=>{w.stopPropagation(),st(l.session.id,w.shiftKey)},W.$$click=w=>{var ie;if(w.shiftKey||w.ctrlKey||w.metaKey){w.preventDefault(),st(l.session.id,w.shiftKey);return}s.tabs.focus(l.tabKey),(ie=n.onRequestClose)==null||ie.call(n)},e.insert(h,e.createComponent(r.Show,{get when(){return c()==="running"},get children(){var w=bs();return w.firstChild,e.insert(w,e.createComponent(o.Icon,{name:"bolt",size:"small"}),null),w}}),k),e.insert(h,e.createComponent(r.Show,{get when(){return l.active},get children(){var w=ys();return w.firstChild,e.insert(w,e.createComponent(o.Icon,{name:"status-active",size:"small"}),null),w}}),k),e.insert(k,()=>l.session.title),e.insert(j,e.createComponent(jn,{get sessionId(){return l.session.id}}),q),e.insert(q,()=>Ht(l.session.directory)),e.insert(j,e.createComponent(r.Show,{get when(){return l.active},get children(){return Qo()}}),null),e.insert(j,e.createComponent(r.Show,{get when(){return l.lastModel},get children(){var w=ks();return e.insert(w,()=>Ss(l.lastModel)),e.effect(()=>e.setAttribute(w,"title",l.lastModel)),w}}),null),oe.$$click=w=>{w.stopPropagation(),J([l.session.id],!y())},e.insert(oe,e.createComponent(o.Icon,{get name(){return y()?"circle-check":"clock"},size:"small"}),fe),e.insert(fe,()=>y()?"Done":"TBC"),e.effect(w=>{var ie=`ses:${l.session.id}`,Le=l.session.id,kt=$e()===l.session.id?"true":"false",jt=K().has(l.session.id)?"true":"false",_e=`oss-status-btn ${y()?"oss-status-done":""}`;return ie!==w.e&&e.setAttribute(C,"data-nav-id",w.e=ie),Le!==w.t&&e.setAttribute(C,"data-session-id",w.t=Le),kt!==w.a&&e.setAttribute(C,"data-active",w.a=kt),jt!==w.o&&e.setAttribute(C,"data-checked",w.o=jt),_e!==w.i&&e.className(oe,w.i=_e),w},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),e.effect(()=>X.checked=K().has(l.session.id)),C})()}})}})),a})()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return g()==="bookmarks"},get children(){return[(()=>{var a=Ao(),d=a.firstChild,l=d.nextSibling;return e.insert(d,e.createComponent(o.TextInput,{label:"Filter labels",placeholder:p?"Filter labels by words in title… (Ctrl+F)":"Filter labels by title…",type:"search",get value(){return S()},onInput:z,get autofocus(){return p&&g()==="bookmarks"}})),e.insert(l,e.createComponent(o.Button,{size:"small",get variant(){return T()?"contrast":"neutral"},icon:"magnifying-glass",onClick:()=>x(c=>!c),get children(){return T()?"Title + sessions":"Title only"}}),null),e.insert(l,e.createComponent(r.Show,{get when(){return S().trim().length>0},get children(){return e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>z(""),get children(){return["Clear",It()]}})}}),null),a})(),(()=>{var a=gs(),d=L;return typeof d=="function"?e.use(d,a):L=a,e.insert(a,e.createComponent(r.Show,{get when(){return Rt().length>0},get fallback(){return(()=>{var l=Wt();return e.insert(l,(()=>{var c=e.memo(()=>Kt().length===0);return()=>c()?'No labels yet. Click "Bookmark" above, or select rows and right-click.':`No labels match "${S().trim()}".`})()),l})()},get children(){return e.createComponent(r.For,{get each(){return Rt()},children:l=>(()=>{var c=rr(),y=c.firstChild,C=y.firstChild,M=C.firstChild,X=M.nextSibling,W=X.nextSibling,m=C.nextSibling,h=y.nextSibling;return c.addEventListener("mouseenter",()=>{se(`grp:${l.id}`),ft(l.id)}),M.$$click=()=>{s.stores.bookmarks.update(k=>{const j=k.groups.find(q=>q.id===l.id);j&&(j.color=yr(j.color))})},e.insert(X,()=>l.name),e.insert(W,()=>l.sessions.length),e.insert(C,e.createComponent(r.Show,{get when(){return l.updatedAt},get children(){var k=Zo();return e.insert(k,()=>Cs(l.updatedAt)),e.effect(()=>e.setAttribute(k,"title",new Date(l.updatedAt).toLocaleString())),k}}),null),e.insert(m,e.createComponent(o.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:()=>{var k;O(l.sessions,!1),(k=n.onRequestClose)==null||k.call(n)},get children(){return["Open",ct()]}}),null),e.insert(m,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"repeat",onClick:()=>{var k;O(l.sessions,!0),(k=n.onRequestClose)==null||k.call(n)},get children(){return["Replace",er()]}}),null),e.insert(m,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"close",get disabled(){return he(l.sessions)===0},onClick:()=>ne(l),get children(){return["Close (",e.memo(()=>he(l.sessions)),")",hs()]}}),null),e.insert(m,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"plus",onClick:()=>Qt(l.id,be()),get children(){return["Add open",tr()]}}),null),e.insert(m,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"pencil-line",onClick:()=>{Ze(l.id),rn(l.name)},get children(){return["Rename",nr()]}}),null),e.insert(m,e.createComponent(o.Button,{size:"small",variant:"danger",icon:"trash",onClick:()=>{s.stores.bookmarks.update(k=>{k.groups=k.groups.filter(j=>j.id!==l.id)})},get children(){return["Delete",sr()]}}),null),e.insert(c,e.createComponent(r.Show,{get when(){return Fn()===l.id},get children(){var k=or(),j=k.firstChild;return e.insert(j,e.createComponent(o.TextInput,{label:"New group name",get value(){return on()},onInput:rn,onSubmit:q=>{const re=q.trim();re&&(s.stores.bookmarks.update(oe=>{const fe=oe.groups.find(w=>w.id===l.id);fe&&(fe.name=re,fe.updatedAt=Date.now())}),Ze(null))},autofocus:!0})),e.insert(k,e.createComponent(o.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!on().trim()},onClick:()=>{const q=on().trim();q&&(s.stores.bookmarks.update(re=>{const oe=re.groups.find(fe=>fe.id===l.id);oe&&(oe.name=q,oe.updatedAt=Date.now())}),Ze(null))},get children(){return["Save",ct()]}}),null),e.insert(k,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Ze(null),get children(){return["Cancel",It()]}}),null),k}}),h),e.insert(h,e.createComponent(r.For,{get each(){return Ls(l.sessions)},children:k=>{const j=()=>Nn(k);return(()=>{var q=ir(),re=q.firstChild,oe=re.firstChild,fe=oe.nextSibling;return q.$$contextmenu=w=>fn(w,k),re.$$click=()=>{var w;O([k],!1),(w=n.onRequestClose)==null||w.call(n)},e.insert(oe,()=>k.title),e.insert(fe,()=>Ht(k.directory)),e.insert(re,e.createComponent(r.Show,{get when(){return j()},children:w=>(()=>{var ie=ar();return e.insert(ie,()=>Cs(w())),e.effect(()=>e.setAttribute(ie,"title",new Date(w()).toLocaleString())),ie})()}),null),e.insert(q,e.createComponent(o.IconButton,{icon:"close-small",label:"Remove from group",size:"small",variant:"ghost",onClick:()=>{s.stores.bookmarks.update(w=>{const ie=w.groups.find(Le=>Le.id===l.id);ie&&(ie.sessions=ie.sessions.filter(Le=>Le.id!==k.id),ie.updatedAt=Date.now())})}}),null),q})()}})),e.effect(k=>{var w;var j=`grp:${l.id}`,q=l.id,re=((w=tt())==null?void 0:w.id)===l.id?"true":"false",oe=Dt(l.color),fe=Dt(l.color);return j!==k.e&&e.setAttribute(c,"data-nav-id",k.e=j),q!==k.t&&e.setAttribute(c,"data-group-id",k.t=q),re!==k.a&&e.setAttribute(c,"data-active",k.a=re),oe!==k.o&&e.setStyleProperty(M,"background",k.o=oe),fe!==k.i&&e.setStyleProperty(h,"border-left-color",k.i=fe),k},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),c})()})}})),a})()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return p?dt():null},keyed:!0,children:a=>xn(a)}),null),t})()}const Jt=(n,o)=>{var z,T,x;const p=s.sessions.current(),u=(n==null?void 0:n.id)??(p==null?void 0:p.id);if(!u){s.toast.show({variant:"default",title:"No active session to inspect"});return}const g=(z=s.servers.get(D()))==null?void 0:z.data,b=g==null?void 0:g.session.get(u),$=(n==null?void 0:n.title)??((T=b==null?void 0:b.title)==null?void 0:T.trim())??u,I=(n==null?void 0:n.directory)??(p==null?void 0:p.directory)??((x=b==null?void 0:b.location)==null?void 0:x.directory)??"",S=s.ui;s.dialogs.open(U=>{const[V,P]=r.createSignal(!0),[Y,A]=r.createSignal(null),[N,ve]=r.createSignal([]),[ye,le]=r.createSignal(o??""),Fe=async Z=>{P(!0),A(null);try{Z&&await s.client.rpc(Ye).refresh({});const Q=await s.client.rpc(Ye).prompts({sessionId:u});ve(Q.prompts)}catch(Q){A(Q instanceof Error?Q.message:String(Q))}finally{P(!1)}};Fe(!1);const Je=r.createMemo(()=>{const Z=ye().trim().toLowerCase(),Q=N();return Z?Q.filter(De=>De.text.toLowerCase().includes(Z)):Q}),qe=()=>ee(u);let ke;const mt=Z=>{if(!ke||!ke.isConnected)return;const Q=ke.closest('[data-slot="dialog-content"]');!Q||!(Z.target instanceof Node)||Q.contains(Z.target)||(Z.stopImmediatePropagation(),queueMicrotask(()=>ke==null?void 0:ke.focus({preventScroll:!0})))},Mt=Z=>{!ke||!ke.isConnected||(Z.preventDefault(),Z.stopImmediatePropagation())};return document.addEventListener("focusin",mt,!0),document.addEventListener("interactOutside.focusOutside",Mt,!0),r.onCleanup(()=>{document.removeEventListener("focusin",mt,!0),document.removeEventListener("interactOutside.focusOutside",Mt,!0)}),e.createComponent(S.Dialog,{title:`Prompts: ${$}`,get description(){return I?`${Ht(I)} · ${u}`:u},size:"large",get footer(){return(()=>{var Z=cr(),Q=Z.firstChild;return e.insert(Q,e.createComponent(S.Button,{size:"small",get variant(){return qe()?"contrast":"neutral"},get icon(){return qe()?"circle-check":"clock"},onClick:()=>J([u],!qe()),get children(){return qe()?"Marked Done":"To be continued"}}),null),e.insert(Q,e.createComponent(S.Button,{size:"small",variant:"ghost",icon:"copy",get disabled(){return N().length===0},onClick:()=>{const De=N().map((Ae,xe)=>`[#${xe+1} ${Vt(Ae.timeCreated)}]
${Ae.text}`).join(`

---

`);s.system.copy(De),s.toast.show({variant:"success",title:"Copied all prompts"})},get children(){return["Copy all (",e.memo(()=>N().length),")"]}}),null),e.insert(Z,e.createComponent(S.Button,{variant:"neutral",icon:"close",get onClick(){return U.close},get children(){return["Close",It()]}}),null),Z})()},get children(){var Z=lr(),Q=Z.firstChild,De=Q.firstChild,Ae=De.nextSibling,xe=Ae.firstChild,$e=xe.nextSibling;$e.nextSibling;var Me=Q.nextSibling,Pe=ke;return typeof Pe=="function"?e.use(Pe,Z):ke=Z,e.insert(De,e.createComponent(S.TextInput,{label:"Filter prompts",placeholder:"Filter user prompts in this session…",type:"search",get value(){return ye()},onInput:le,autofocus:!0})),e.insert(Ae,()=>Je().length,xe),e.insert(Ae,()=>N().length,$e),e.insert(Q,e.createComponent(S.Tooltip,{value:"Refresh prompts",get children(){return e.createComponent(S.IconButton,{icon:"refresh",label:"Refresh prompts",size:"small",variant:"ghost",get busy(){return V()},onClick:()=>void Fe(!0)})}}),null),e.insert(Z,e.createComponent(r.Show,{get when(){return Y()},children:se=>(()=>{var Be=dr();return Be.firstChild,e.insert(Be,se,null),Be})()}),Me),e.insert(Me,e.createComponent(r.Show,{get when(){return!V()},get fallback(){return(()=>{var se=Wt();return e.insert(se,e.createComponent(S.Loader,{size:"normal"})),se})()},get children(){return e.createComponent(r.Show,{get when(){return Je().length>0},get fallback(){return pr()},get children(){return e.createComponent(r.For,{get each(){return Je()},children:(se,Be)=>(()=>{var ft=ur(),K=ft.firstChild,H=K.firstChild,en=H.firstChild,ht=en.nextSibling;ht.nextSibling;var gt=K.nextSibling;return e.insert(H,()=>Be()+1,ht),e.insert(H,()=>Vt(se.timeCreated),null),e.insert(K,e.createComponent(S.IconButton,{icon:"copy",label:"Copy prompt",size:"small",variant:"ghost",onClick:()=>{s.system.copy(se.text),s.toast.show({variant:"success",title:"Copied prompt"})}}),null),e.insert(gt,()=>se.text),ft})()})}})}})),Z}})})},Re=(n="sessions",o,p)=>{He&&(He.close(),He=void 0);const u=s.ui,g=s.dialogs.open(b=>{const[$,I]=r.createSignal(null);return r.onCleanup(()=>{He===g&&(He=void 0),Xe=void 0}),e.createComponent(u.Dialog,{title:"All sessions, prompts & tab groups",description:"Browse YY/MM/DD history, mark Done/TBC, find unfinished sessions with an LLM, or right-click multi-selected tabs to bookmark into Chrome-style groups.",size:"x-large",get footer(){return(()=>{var S=fr(),z=S.firstChild,T=z.nextSibling;return e.insert(T,e.createComponent(r.Show,{get when(){var x;return((x=$())==null?void 0:x.viewMode())==="sessions"},get children(){return e.createComponent(u.Button,{variant:"ghost",icon:"comment",onClick:()=>{var x;return(x=$())==null?void 0:x.togglePrompts()},get children(){return[e.memo(()=>{var x;return(x=$())!=null&&x.showPrompts()?"Hide prompts":"Inspect prompts"}),mr()]}})}}),null),e.insert(T,e.createComponent(u.Button,{variant:"neutral",icon:"close",get onClick(){return b.close},get children(){return["Close",It()]}}),null),e.insert(T,e.createComponent(r.Show,{get when(){var x;return(((x=$())==null?void 0:x.checkedCount())??0)>0},get fallback(){return e.createComponent(r.Show,{get when(){var x;return((x=$())==null?void 0:x.viewMode())==="sessions"},get children(){return e.createComponent(u.Button,{variant:"contrast",icon:"arrow-up-right",get disabled(){var x;return!((x=$())!=null&&x.selectedItem())},onClick:()=>{var x;return(x=$())==null?void 0:x.openSelected()},get children(){return["Open session",ct()]}})}})},get children(){return e.createComponent(u.Button,{variant:"contrast",icon:"arrow-up-right",onClick:()=>{var x;return(x=$())==null?void 0:x.openChecked()},get children(){return["Open ",e.memo(()=>{var x;return(x=$())==null?void 0:x.checkedCount()})," selected",ct()]}})}}),null),S})()},get children(){return e.createComponent(Dn,{variant:"dialog",initialView:n,initialBookmarkDraft:o,initialQuery:p,get onRequestClose(){return b.close},registerInlineTrigger:S=>{Xe=S},renderFooterActions:S=>I(()=>S)})}})});He=g},[Zt,zn]=r.createSignal(null),Pn=()=>{var p;const n=document.querySelectorAll("main");for(const u of n){const g=u.parentElement;if(g&&g.classList.contains("flex-row")){g!==Zt()&&zn(g);return}}const o=(p=n[0])==null?void 0:p.parentElement;o&&o!==Zt()&&zn(o)},Tn=new MutationObserver(()=>Pn());Tn.observe(document.body,{childList:!0,subtree:!0}),Pn(),r.onCleanup(()=>Tn.disconnect());const _s=n=>{n.preventDefault();const o=n.clientX,p=s.stores.explorer.value.width,u=b=>{const $=Math.min(640,Math.max(260,p+(b.clientX-o)));s.stores.explorer.update(I=>{I.width=$})},g=()=>{window.removeEventListener("mousemove",u,!0),window.removeEventListener("mouseup",g,!0)};window.addEventListener("mousemove",u,!0),window.addEventListener("mouseup",g,!0)},[Is,Ds]=r.createSignal(!1);let Tt;const At=()=>{s.stores.explorer.update(n=>{n.open=!n.open})},zs=s.use(Xs.Changes);s.add(de.Slot,{at:"session.panel.end",order:90,render:n=>{const[o,p]=r.createSignal(!1);let u;const g=async()=>{if(!o()){p(!0);try{const b=u==null?void 0:u.closest('[data-component="tabs"]'),$=b==null?void 0:b.querySelector('[data-slot="tabs-trigger"][data-selected]'),I=($==null?void 0:$.dataset.value)??"";if(I.startsWith("browser:")){s.commands.run("browser.reload");return}if(I==="file:open"||I.startsWith("file:open:")){await n.screen.file.tree.sync("",{force:!0});return}if(I.startsWith("file:")){const T=n.screen.file.resolve(I);await n.screen.file.sync(T,{force:!0});return}const S=zs(),z=S.status==="active"?S.value.active(n.session):void 0;z&&await n.screen.file.sync(z,{force:!0}),await n.screen.file.tree.sync("",{force:!0})}catch(b){s.toast.show({variant:"error",title:"Refresh failed",description:b instanceof Error?b.message:String(b)})}finally{p(!1)}}};return(()=>{var b=hr(),$=u;return typeof $=="function"?e.use($,b):u=b,e.insert(b,e.createComponent(s.ui.Tooltip,{value:"Force refresh preview",get children(){return e.createComponent(s.ui.IconButton,{icon:"refresh",label:"Force refresh preview",size:"small",variant:"ghost",get busy(){return o()},onClick:()=>void g()})}})),b})()}}),s.add(de.Slot,{at:"window.bottom",render:()=>[e.createComponent(r.Show,{get when(){return e.memo(()=>!s.dialogs.active())()?dt():null},keyed:!0,children:n=>xn(n)}),e.createComponent(r.Show,{get when(){return Zt()},keyed:!0,children:n=>e.createComponent(e.Portal,{mount:n,ref:o=>{o.className="oss-portal-left"},get children(){return e.createComponent(r.Show,{get when(){return s.stores.explorer.value.open},get fallback(){return(()=>{var o=vr();return o.$$click=At,e.insert(o,e.createComponent(s.ui.Icon,{name:"chevron-double-right",size:"small"})),o})()},get children(){var o=gr(),p=o.firstChild,u=p.firstChild,g=u.firstChild,b=g.firstChild,$=g.nextSibling,I=p.nextSibling;return e.insert(g,e.createComponent(s.ui.Icon,{name:"calendar",size:"small"}),b),e.insert($,e.createComponent(s.ui.Tooltip,{value:"Force refresh session outline (Ctrl+R)",get children(){return e.createComponent(s.ui.IconButton,{icon:"refresh",label:"Force refresh session outline (Ctrl+R)",size:"small",variant:"ghost",get busy(){return Is()},onClick:()=>void(Tt==null?void 0:Tt())})}}),null),e.insert($,e.createComponent(s.ui.IconButton,{icon:"outline-expand",label:"Open full dialog (Ctrl+Shift+K)",size:"small",variant:"ghost",onClick:()=>Re("sessions")}),null),e.insert($,e.createComponent(s.ui.IconButton,{icon:"chevron-left",label:"Collapse explorer (Ctrl+Shift+E)",size:"small",variant:"ghost",onClick:At}),null),e.insert(p,e.createComponent(Dn,{variant:"pane",registerInlineTrigger:S=>{pt=S},registerRefresh:S=>{Tt=S},onRefreshingChange:Ds}),null),I.$$mousedown=_s,e.effect(S=>e.setStyleProperty(o,"width",`${Math.min(640,Math.max(260,s.stores.explorer.value.width))}px`)),o}})}})})]}),s.add(de.Command,()=>({id:"inspect-current-session",title:"Inspect prompts of current session",description:"View and search all user prompts sent in the active session",keywords:"prompts inspect current session history",section:"session",bind:"alt+i",editable:!0,enabled:!!s.sessions.current(),run:()=>Jt()})),s.add(de.Command,()=>({id:"toggle-explorer",title:"Toggle left session explorer",description:"Show or collapse the persistent left YY/MM/DD session explorer pane",keywords:"sidebar explorer left pane tree sessions",section:"navigation",bind:"mod+shift+e",featured:!0,run:At})),s.add(de.Command,()=>({id:"search",title:"Search all sessions & prompts",description:"Full-text search across all past sessions, user prompts, and bookmarked tab groups",keywords:"history past sessions prompts search fts unfinished",section:"navigation",bind:"mod+shift+k",slash:{name:"history"},featured:!0,run:()=>Re("sessions")})),s.add(de.Command,()=>({id:"bookmark-open-tabs",title:"Bookmark open sessions as tab group",description:"Save all currently open session tabs into a named Chrome-style tab group",keywords:"bookmark tab group save open sessions",section:"navigation",run:()=>Re("bookmarks",be())})),s.add(de.Command,()=>({id:"open-bookmark-group",title:"Bookmarked tab groups (open or create)",description:"Open, create, rename, or manage saved Chrome-style tab groups",keywords:"bookmark tab group open create restore",section:"navigation",bind:"mod+shift+b",run:()=>{const n=s.stores.bookmarks.value.groups;Re("bookmarks",n.length===0?be():void 0)}})),s.add(de.TitlebarItem,()=>({id:"explorer",icon:"layout-left",label:s.stores.explorer.value.open?"Hide explorer":"Explorer",title:"Toggle left session explorer pane (Ctrl+Shift+E)",pressed:s.stores.explorer.value.open,run:At})),s.add(de.TitlebarItem,()=>({id:"search",icon:"magnifying-glass",label:Ke().size>0?`All sessions (${Ke().size} tabs)`:"All sessions",title:"Search all past sessions, prompts & bookmarked tab groups (Ctrl+Shift+K)",run:()=>Re(Ke().size>0?"openTabs":"sessions")}))},main(s){if(s.provide(ws,{open:async({target:F,cwd:te})=>{let O=F.trim();if(/^file:\/\//i.test(O))try{O=Hs.fileURLToPath(O)}catch{}else O.startsWith("~/")?O=yn.join(Vs.homedir(),O.slice(2)):!/^[a-z][a-z0-9+.-]*:\/\//i.test(O)&&!yn.isAbsolute(O)&&te&&(O=yn.resolve(te,O));const ae=process.platform==="darwin"?"open":"vlc",he=process.platform==="darwin"?["-a","VLC",O]:[O];await new Promise((ne,pe)=>{const we=Ws.spawn(ae,he,{detached:!0,stdio:"ignore"});we.once("error",pe),we.once("spawn",()=>{we.unref(),ne()})})}}),process.platform==="darwin")return;const E=Ue.Menu.getApplicationMenu(),D=Ue.Menu.buildFromTemplate([{label:"View",submenu:[{role:"reload",accelerator:"Ctrl+R"},{role:"toggleDevTools",accelerator:"Ctrl+Shift+I"},{role:"togglefullscreen",accelerator:"F11"}]}]);Ue.Menu.setApplicationMenu(D);const B=new Map,ee=F=>{if(F.isDestroyed()||B.has(F))return;F.setMenuBarVisibility(!1);const te=(O,ae)=>{ae.control&&!ae.meta&&!ae.alt&&!ae.shift&&ae.key.toLowerCase()==="w"&&F.webContents.setIgnoreMenuShortcuts(!0)};F.webContents.on("before-input-event",te),B.set(F,()=>{F.isDestroyed()||F.webContents.off("before-input-event",te)})};for(const F of Ue.BrowserWindow.getAllWindows())ee(F);const J=(F,te)=>ee(te);Ue.app.on("browser-window-created",J),s.log.write("info","opencode-san main: disabled Electron default Ctrl+W window-close accelerator"),s.onCleanup(()=>{Ue.app.off("browser-window-created",J);for(const F of B.values())F();B.clear(),Ue.Menu.setApplicationMenu(E)})}});e.delegateEvents(["click","contextmenu","keydown","mousedown"]);exports.default=Dr;
