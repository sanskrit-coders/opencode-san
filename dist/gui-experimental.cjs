"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),O=require("effect"),Me=require("electron"),Js=require("node:child_process"),eo=require("node:os"),xn=require("node:path"),to=require("node:url"),r=require("solid-js"),ce=require("@opencode/plugin/gui"),no=require("@opencode/plugin/gui/review"),so=require("@opencode/plugin/rpc"),Ue=so.Rpc.define({id:"opencode-san.session-search",methods:{search:{input:{type:"object",properties:{query:{type:"string"},directory:{type:"string"},includeArchived:{type:"boolean"},includeEphemeral:{type:"boolean"},onlySessionIds:{type:"array",items:{type:"string"}},excludeSessionIds:{type:"array",items:{type:"string"}},limit:{type:"integer"},offset:{type:"integer"}},required:["query"],additionalProperties:!1},output:{type:"object",properties:{total:{type:"integer"},indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},items:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},title:{type:"string"},directory:{type:"string"},timeCreated:{type:"integer"},timeUpdated:{type:"integer"},archived:{type:"boolean"},outcome:{type:"string"},lastModel:{type:"string"},matchSource:{type:"string"},snippet:{type:"string"},promptCount:{type:"integer"}},required:["sessionId","title","directory","timeCreated","timeUpdated","archived","outcome","lastModel","matchSource","snippet","promptCount"],additionalProperties:!1}}},required:["total","indexedSessions","indexedPrompts","items"],additionalProperties:!1}},prompts:{input:{type:"object",properties:{sessionId:{type:"string"}},required:["sessionId"],additionalProperties:!1},output:{type:"object",properties:{sessionId:{type:"string"},prompts:{type:"array",items:{type:"object",properties:{messageId:{type:"string"},timeCreated:{type:"integer"},text:{type:"string"}},required:["messageId","timeCreated","text"],additionalProperties:!1}}},required:["sessionId","prompts"],additionalProperties:!1}},refresh:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},syncedMs:{type:"integer"}},required:["indexedSessions","indexedPrompts","syncedMs"],additionalProperties:!1}},findUnfinished:{input:{type:"object",properties:{excludeSessionIds:{type:"array",items:{type:"string"}},directory:{type:"string"},includeArchived:{type:"boolean"},limit:{type:"integer"}},additionalProperties:!1},output:{type:"object",properties:{scanned:{type:"integer"},model:{type:"string"},matches:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},reason:{type:"string"}},required:["sessionId","reason"],additionalProperties:!1}}},required:["scanned","model","matches"],additionalProperties:!1}}},events:{}});var oo=e.template("<button type=button class=oss-ctx-item><span>Add to new label…"),Vt=e.template("<div class=oss-ctx-sep>"),ro=e.template("<div class=oss-ctx-label>Add to label"),io=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px;overflow:hidden><span class=oss-dot></span><span style=overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span></span><span style=opacity:0.7;font-size:11px;flex-shrink:0>"),ao=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Find in session</span></span><span class=oss-kbd>Ctrl+F"),lo=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Search all sessions…</span></span><span class=oss-kbd>Ctrl+Shift+K"),co=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Inspect session prompts</span></span><span class=oss-kbd>Alt+I"),po=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Copy"),uo=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label>"),mo=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Open in VLC"),fo=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Copy video link"),ho=e.template("<button type=button class=oss-ctx-item><span>Open "),go=e.template("<button type=button class=oss-ctx-item><span>Close <!> open tab(s)"),vo=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label> <!> selected</div><div class=oss-ctx-sep></div><button type=button class=oss-ctx-item><span>"),bo=e.template("<span class=oss-gchip><span class=oss-dot></span><span>"),yo=e.template("<span class=oss-kbd>Alt+1"),wo=e.template("<span class=oss-kbd>Alt+2"),ko=e.template("<span class=oss-kbd>Alt+3"),xo=e.template("<span class=oss-kbd>Alt+B"),fs=e.template("<span class=oss-kbd>Alt+U"),Co=e.template("<span class=oss-kbd>Alt+S"),So=e.template("<span class=oss-kbd>Alt+P"),$o=e.template("<span class=oss-kbd>Alt+H"),_o=e.template("<span class=oss-kbd>Alt+E"),Io=e.template("<span class=oss-kbd>Ctrl+R"),Do=e.template("<div class=oss-toolbar><div class=oss-search-wrap></div><div class=oss-controls>"),pt=e.template("<span class=oss-kbd>Enter"),hs=e.template("<span class=oss-kbd>Alt+G"),zo=e.template("<span class=oss-kbd>Alt+M"),To=e.template("<span class=oss-kbd>Alt+T"),gs=e.template("<span class=oss-kbd>Alt+0"),vs=e.template("<div class=oss-bulk-bar><span><strong></strong> selected"),bs=e.template("<span class=oss-kbd>Ctrl+A"),Mo=e.template("<div class=oss-meta-bar><span></span><div style=display:flex;align-items:center;gap:6px>"),Po=e.template("<span class=oss-kbd>Alt+L"),Ao=e.template("<div class=oss-footer-row>"),Bo=e.template("<div class=oss-preview-list>"),Eo=e.template("<div class=oss-preview><div style=display:flex;align-items:center;justify-content:space-between;gap:6px><span style=font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap>"),Lo=e.template("<div class=oss-body><div class=oss-list tabindex=-1>"),Ko=e.template("<div class=oss-meta-bar><span>Select multiple &amp; <strong>right-click</strong> to bookmark into a group."),ys=e.template("<span class=oss-kbd>Alt+C"),ws=e.template("<div class=oss-list tabindex=-1>"),zt=e.template("<span class=oss-kbd>Esc"),Fo=e.template('<div class=oss-toolbar><div class="oss-search-wrap oss-bookmark-search-wrap"></div><div class=oss-controls>'),Ro=e.template("<div tabindex=-1><div class=oss-nav-tabs><div class=oss-nav-pills>"),qo=e.template("<div class=oss-inline-box><span style=font-size:12px;font-weight:600>Save <!> session(s):</span><div class=oss-inline-input-wrap>"),Oo=e.template("<div class=oss-llm-bar><span>LLM: <strong></strong> unfinished (<!> scanned)"),No=e.template("<div class=oss-empty>Failed: "),Ht=e.template("<div class=oss-empty>"),jo=e.template("<div class=oss-empty>No sessions matched the current filter."),Cn=e.template("<div class=oss-tree-children>"),ks=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label>/</span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),Wo=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><input type=checkbox class=oss-check><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label></span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),xs=e.template('<span class=oss-active-icon title="Running right now"><span class="oss-dot oss-dot-running">'),Go=e.template('<span class=oss-active-icon title="Needs approval or input"><span class="oss-dot oss-dot-attention">'),Cs=e.template('<span class=oss-active-icon title="Current active tab"><span class="oss-dot oss-dot-open">'),Yo=e.template('<span class=oss-active-icon title="Open in a tab"><span class="oss-dot oss-dot-open">'),Uo=e.template('<span class="oss-badge oss-badge-running">running'),Vo=e.template('<span class="oss-badge oss-badge-attention">needs input'),Ss=e.template('<span class="oss-badge oss-badge-model">'),Ho=e.template("<span class=oss-badge>archived"),Xo=e.template("<span class=oss-badge>failed"),Zo=e.template("<div class=oss-snippet>"),Qo=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div><span class=oss-row-date></span></div><div class=oss-row-sub><span class=oss-dir></span><span class=oss-badge>p</span></div></button><div class=oss-row-actions><button type=button><span>"),Jo=e.template('<span class="oss-badge oss-badge-llm">LLM: '),er=e.template("<div class=oss-empty>No user prompts recorded."),tr=e.template("<div class=oss-prompt-card><div class=oss-prompt-time></div><div>"),nr=e.template("<div class=oss-empty>No session tabs currently open."),sr=e.template('<span class="oss-badge oss-badge-open">current'),or=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div></div><div class=oss-row-sub><span class=oss-dir></span></div></button><div class=oss-row-actions><button type=button><span>"),rr=e.template("<span class=oss-row-date>"),ir=e.template("<span class=oss-kbd>Shift+Enter"),ar=e.template("<span class=oss-kbd>Alt+="),lr=e.template("<span class=oss-kbd>F2"),cr=e.template("<span class=oss-kbd>Del"),dr=e.template("<div class=oss-inline-box><div class=oss-inline-input-wrap>"),pr=e.template('<div class=oss-group-card><div class=oss-group-hdr><div class=oss-group-title-row><button type=button class=oss-group-pill title="Cycle group color"></button><strong style=font-size:13px></strong><span class=oss-badge></span></div><div style=display:flex;gap:4px;flex-wrap:wrap></div></div><div class=oss-group-items>'),ur=e.template("<div class=oss-group-item><button type=button class=oss-group-item-btn><span style=font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span><span class=oss-dir style=font-size:10.5px;opacity:0.65>"),mr=e.template("<span class=oss-row-date style=margin-left:auto>"),fr=e.template("<div class=oss-root tabindex=-1><div class=oss-toolbar><div class=oss-search-wrap></div><span style=font-size:12px;opacity:0.7> / <!> prompts</span></div><div class=oss-preview-list>"),hr=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><div style=display:flex;gap:6px>"),gr=e.template("<div class=oss-empty>Failed to load prompts: "),vr=e.template("<div class=oss-empty>No matching prompts in this session."),br=e.template("<div class=oss-prompt-card><div class=oss-prompt-time style=display:flex;justify-content:space-between;align-items:center><span>#<!> · </span></div><div>"),yr=e.template("<span class=oss-kbd>Alt+I"),wr=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><span style=font-size:12px;opacity:0.68>↑/↓ navigate · Ctrl+Tab tabs · Space check · Enter open · Ctrl+F find · Esc clear</span><div style=display:flex;gap:8px>"),kr=e.template("<span style=display:inline-flex;align-items:center>"),xr=e.template('<aside class=oss-explorer-aside><div class=oss-explorer-inner><div class=oss-explorer-hdr><span class=oss-explorer-title><span>Session Explorer</span></span><div style=display:flex;align-items:center;gap:2px></div></div></div><div class=oss-explorer-resizer title="Drag to resize">'),Cr=e.template('<button type=button class=oss-explorer-rail title="Expand left Session Explorer (Ctrl+Shift+E)">');const Sr=`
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
`,He=[{id:"blue",label:"Steel",hex:"#3b82f6"},{id:"green",label:"Sage",hex:"#22c55e"},{id:"orange",label:"Copper",hex:"#f97316"},{id:"purple",label:"Iris",hex:"#8b5cf6"},{id:"pink",label:"Rose",hex:"#ec4899"},{id:"amber",label:"Amber",hex:"#eab308"}];function Tt(s){var L;return((L=He.find(E=>E.id===s))==null?void 0:L.hex)??He[0].hex}function $r(s){const L=He.findIndex(E=>E.id===s);return He[(L+1)%He.length].id}const $s=ce.Ipc.define({id:"opencode-san.vlc",methods:{open:{input:O.Schema.Struct({target:O.Schema.String,cwd:O.Schema.optional(O.Schema.String)})}}}),_s=ce.Ipc.define({id:"opencode-san.zoom",methods:{step:{input:O.Schema.Struct({zoomIn:O.Schema.Boolean}),output:O.Schema.Number}}}),Ve=[.5,.67,.75,.8,.9,1,1.1,1.25,1.5,1.75,2,2.25,2.5,3];function _r(s,L){if(L)return Ve.find(I=>I>s+.015)??Ve[Ve.length-1];for(let I=Ve.length-1;I>=0;I--)if(Ve[I]<s-.015)return Ve[I];return Ve[0]}const Ir=/\.(?:mp4|mkv|webm|mov|avi|m4v|flv|wmv|mpg|mpeg|m2v|3gp|3g2|ts|m2ts|mts|ogv|vob|rm|rmvb|divx|asf|m3u|m3u8|pls|mpd)(?:[?#].*)?$/i;function Mt(s){const L=s.trim();if(!L||/\s/.test(L))return!1;if(Ir.test(L))return!0;if(/^https?:\/\//i.test(L))try{const E=new URL(L),I=E.hostname.toLowerCase();if((I==="youtube.com"||I==="www.youtube.com"||I==="m.youtube.com"||I==="music.youtube.com")&&(E.pathname==="/watch"||E.pathname.startsWith("/shorts/")||E.pathname.startsWith("/live/")||E.pathname.startsWith("/embed/"))||I==="youtu.be"&&E.pathname.length>1||(I==="vimeo.com"||I==="www.vimeo.com")&&/^\/\d+/.test(E.pathname)||I==="www.twitch.tv"&&E.pathname.startsWith("/videos/")||I==="clips.twitch.tv"||(I==="dailymotion.com"||I==="www.dailymotion.com")&&E.pathname.startsWith("/video/")||I==="streamable.com"&&E.pathname.length>1||/mime=video/i.test(E.search))return!0}catch{return!1}return!1}function Is(s){return/^(?:file:\/\/|https?:\/\/|~\/|\/|\.\.?\/|[^/\s]+\/)/i.test(s.trim())}function Dr(s,L){var J,F,Z,de;if(!s)return;const E=s.closest("video");if(E){const ne=E.currentSrc||E.getAttribute("src")||((J=E.querySelector("source"))==null?void 0:J.getAttribute("src"))||"";if(ne.trim())return ne.trim()}const I=s.closest("a");if(I){const se=(I.dataset.localLink||I.getAttribute("href")||I.href||"").trim();if(se&&(Mt(se)||Mt(((F=I.textContent)==null?void 0:F.trim())??"")))return se}const te=s.closest("[data-local-link]");if(te){const ne=((Z=te.getAttribute("data-local-link"))==null?void 0:Z.trim())??"";if(ne&&Mt(ne))return ne}const le=s.closest("code");if(le){const ne=((de=le.textContent)==null?void 0:de.trim())??"";if(ne&&!ne.includes(`
`)&&Is(ne)&&Mt(ne))return ne}const A=L.trim();if(A&&!A.includes(`
`)&&Is(A)&&Mt(A))return A}const zr=O.Schema.Struct({server:O.Schema.String,id:O.Schema.String}),Tr=O.Schema.Struct({server:O.Schema.String,id:O.Schema.String,title:O.Schema.String,directory:O.Schema.String}),Mr=O.Schema.Struct({id:O.Schema.String,name:O.Schema.String,color:O.Schema.String,updatedAt:O.Schema.Number,sessions:O.Schema.Array(Tr)}),Pr=ce.Plugin.define({stores:{sessionTabs:ce.Store.global(O.Schema.Struct({open:O.Schema.Array(zr),activeId:O.Schema.String}),{open:[],activeId:""}),bookmarks:ce.Store.global(O.Schema.Struct({groups:O.Schema.Array(Mr)}),{groups:[]}),doneSessions:ce.Store.global(O.Schema.Struct({ids:O.Schema.Array(O.Schema.String)}),{ids:[]}),explorer:ce.Store.global(O.Schema.Struct({open:O.Schema.Boolean,width:O.Schema.Number}),{open:!0,width:360})}});function Qt(s){return String(s).padStart(2,"0")}function Ar(s){const L=new Map;for(const I of s){const te=new Date(I.timeUpdated||I.timeCreated),le=String(te.getFullYear()),A=le.slice(-2),J=Qt(te.getMonth()+1),F=Qt(te.getDate()),Z=A,de=`${A}/${J}`,ne=`${A}/${J}/${F}`;let se=L.get(Z);se||(se={yy:A,fullYear:le,months:new Map,count:0},L.set(Z,se)),se.count++;let we=se.months.get(de);if(!we){const Xe=te.toLocaleDateString(void 0,{month:"short"});we={mm:J,monthName:Xe,days:new Map,count:0},se.months.set(de,we)}we.count++;let Fe=we.days.get(ne);if(!Fe){const Xe=te.toLocaleDateString(void 0,{weekday:"short"});Fe={dd:F,weekday:Xe,items:[]},we.days.set(ne,Fe)}Fe.items.push(I)}const E=[];for(const[I,te]of L){const le=[];for(const[A,J]of te.months){const F=[];for(const[Z,de]of J.days)F.push({key:Z,dd:de.dd,weekday:de.weekday,items:de.items});le.push({key:A,mm:J.mm,monthName:J.monthName,days:F,count:J.count})}E.push({key:I,yy:te.yy,fullYear:te.fullYear,months:le,count:te.count})}return E}function Xt(s){if(!s)return"";const L=new Date(s),E=new Date;return L.getFullYear()===E.getFullYear()&&L.getMonth()===E.getMonth()&&L.getDate()===E.getDate()?L.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):L.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function Ds(s){if(!s)return"";const L=new Date(s),E=new Date,I=L.getFullYear()===E.getFullYear();return L.toLocaleString(void 0,{month:"short",day:"numeric",...I?{}:{year:"numeric"},hour:"2-digit",minute:"2-digit"})}function Zt(s){return s.replace(/^\/home\/[^/]+/,"~")}function zs(s){if(!s)return"";const L=s.indexOf("/");return L>=0?s.slice(L+1):s}function Br(s,L,E){const I=L.trim().toLowerCase().split(/\s+/).filter(Boolean);if(I.length===0)return!0;const te=E?`${s.name} ${s.sessions.map(le=>le.title).join(" ")}`.toLowerCase():s.name.toLowerCase();return I.every(le=>te.includes(le))}function Ts(s){return[...s].sort((L,E)=>(E.updatedAt??0)-(L.updatedAt??0))}const Er=ce.Plugin.define({...Pr,setup(s){s.add(ce.Style,Sr);const L=s.main($s),E=s.main(_s);let I=0,te;const le=n=>{if(!n.ctrlKey||n.altKey||n.metaKey||n.target instanceof Element&&n.target.closest('[data-component="image-preview"], [data-component="diagram-preview"]'))return;const o=n.deltaMode===WheelEvent.DOM_DELTA_LINE?n.deltaY*16:n.deltaMode===WheelEvent.DOM_DELTA_PAGE?n.deltaY*window.innerHeight:n.deltaY;if(o){if(n.preventDefault(),n.stopPropagation(),Math.abs(o)>=20){I=0,clearTimeout(te),E.step({zoomIn:o<0}).catch(()=>{});return}if(I+=o,clearTimeout(te),te=setTimeout(()=>{I=0},160),Math.abs(I)>=24){const d=I<0;I=0,E.step({zoomIn:d}).catch(()=>{})}}};window.addEventListener("wheel",le,{capture:!0,passive:!1}),r.onCleanup(()=>{clearTimeout(te),window.removeEventListener("wheel",le,{capture:!0})});const A=()=>s.servers.list().find(n=>{var o;return(o=s.servers.get(n))==null?void 0:o.builtin})??"sidecar",J=r.createMemo(()=>new Set(s.stores.doneSessions.value.ids)),F=n=>J().has(n),Z=(n,o)=>{n.length!==0&&s.stores.doneSessions.update(d=>{const u=new Set(d.ids);for(const g of n)o?u.add(g):u.delete(g);d.ids=[...u]})};let de=!1,ne="";r.createEffect(()=>{if(!s.layout.ready()||!s.stores.sessionTabs.ready()||s.servers.list().length===0)return;const o=s.tabs.list();if(!de){de=!0;const b=s.stores.sessionTabs.value;if(b.open.length>0){const $=new Set(o.map(S=>{var z;return(z=S.session)==null?void 0:z.id}).filter(S=>!!S)),D=A();for(const S of b.open){if($.has(S.id))continue;const z=s.servers.get(S.server)?S.server:D;s.tabs.open({server:z,id:S.id},{focus:b.activeId===S.id})}return}}const d=[];let u="";for(const b of o)b.session&&(d.push({server:b.session.server.id,id:b.session.id}),b.active&&(u=b.session.id));const g=JSON.stringify({open:d,activeId:u});g!==ne&&(ne=g,s.stores.sessionTabs.set({open:d,activeId:u}))});const se=(n,o=!1)=>{if(n.length===0)return;const d=A();if(o){const u=new Set(n.map(g=>g.id));for(const g of s.tabs.list())g.session&&!u.has(g.session.id)&&s.tabs.close(g.key)}n.forEach((u,g)=>{const b=u.server&&s.servers.get(u.server)?u.server:d;s.tabs.open({server:b,id:u.id},{focus:g===n.length-1})})},we=r.createMemo(()=>{const n=new Set;for(const o of s.tabs.list())o.session&&n.add(o.session.id);return n}),Fe=n=>{const o=we();let d=0;for(const u of n)o.has(u.id)&&d++;return d},Xe=n=>{const o=new Set(n.sessions.map(u=>u.id));let d=0;for(const u of s.tabs.list())u.session&&o.has(u.session.id)&&(s.tabs.close(u.key),d++);s.toast.show({variant:d>0?"success":"default",title:d>0?`Closed ${d} tab(s) from "${n.name}"`:`No open tabs in "${n.name}"`})},Jt=n=>{var u,g,b,$,D;if(!n.session)return;const o=((u=s.servers.get(n.session.server.id))==null?void 0:u.data)??((g=s.servers.get(A()))==null?void 0:g.data),d=o==null?void 0:o.session.get(n.session.id);return{server:n.session.server.id,id:n.session.id,title:((b=d==null?void 0:d.title)==null?void 0:b.trim())||n.session.id,directory:(($=n.session.location)==null?void 0:$.directory)||((D=d==null?void 0:d.location)==null?void 0:D.directory)||""}},Ms=()=>{var u,g,b,$;const n=s.sessions.current();if(!n)return;const o=((u=s.servers.get(n.server.id))==null?void 0:u.data)??((g=s.servers.get(A()))==null?void 0:g.data),d=o==null?void 0:o.session.get(n.id);return{server:n.server.id,id:n.id,title:((b=d==null?void 0:d.title)==null?void 0:b.trim())||n.id,directory:n.directory||(($=d==null?void 0:d.location)==null?void 0:$.directory)||""}},Pe=()=>{const n=[],o=new Set;for(const d of s.tabs.list()){const u=Jt(d);!u||o.has(u.id)||(o.add(u.id),n.push(u))}return n},Sn=n=>{if(n.length===0)return"Tab group";const o=new Set(n.map(d=>d.directory).filter(Boolean));if(o.size===1){const u=[...o][0].split("/").filter(Boolean).pop();if(u)return u}return n[0].title.slice(0,40)||"Tab group"},$n=(n,o)=>{const d=n.trim();if(!d||o.length===0)return!1;const u=He[s.stores.bookmarks.value.groups.length%He.length].id,g={id:`grp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:d,color:u,updatedAt:Date.now(),sessions:o.map(b=>({...b}))};return s.stores.bookmarks.update(b=>{b.groups.unshift(g)}),s.toast.show({variant:"success",title:`Saved tab group "${g.name}"`,description:`${o.length} session${o.length===1?"":"s"}`}),!0},en=(n,o)=>{if(o.length===0)return;let d="",u=0;s.stores.bookmarks.update(g=>{const b=g.groups.find(D=>D.id===n);if(!b)return;d=b.name;const $=new Set(b.sessions.map(D=>D.id));for(const D of o)$.has(D.id)||(b.sessions.push({...D}),$.add(D.id),u++);b.updatedAt=Date.now()}),d&&s.toast.show({variant:"success",title:`Updated "${d}"`,description:u>0?`Added ${u} session(s)`:"All selected sessions were already in this group"})},[ut,Pt]=r.createSignal(null),ge=()=>Pt(null);let Ze,Qe,mt;const _n=n=>{const o=Ts(s.stores.bookmarks.value.groups),d=Math.min(n.x,Math.max(8,window.innerWidth-270)),u=Math.min(460,Math.round(window.innerHeight*.7)),g=Math.min(n.y,Math.max(8,window.innerHeight-u-12)),b=(z,M,x)=>{z==="dialog"&&s.dialogs.active()&&Qe?Qe(M,x):(z==="pane"||s.stores.explorer.value.open)&&mt?mt(M,x):(qe("bookmarks",M),x==null||x())},$=(z,M,x)=>{const G=new Set(M.map(V=>V.id));return[(()=>{var V=oo();return V.firstChild,V.$$click=()=>{ge(),b(z,M,x)},e.insert(V,e.createComponent(s.ui.Icon,{name:"plus",size:"small"}),null),V})(),e.createComponent(r.Show,{get when(){return o.length>0},get children(){return[Vt(),ro(),e.createComponent(r.For,{each:o,children:V=>{const T=M.length>0&&M.every(P=>V.sessions.some(j=>j.id===P.id)),Y=!T&&V.sessions.some(P=>G.has(P.id));return(()=>{var P=io(),j=P.firstChild,ve=j.firstChild,be=ve.nextSibling,pe=j.nextSibling;return P.$$click=()=>{en(V.id,M),x==null||x(),ge()},e.insert(be,()=>V.name),e.insert(pe,T?"✓ ":Y?"• ":"",null),e.insert(pe,()=>V.sessions.length,null),e.effect(Oe=>e.setStyleProperty(ve,"background",Tt(V.color))),P})()}})]}})]};if(n.source==="main"){const z=n.selectedText?n.selectedText.length>26?`${n.selectedText.slice(0,26)}…`:n.selectedText:"",M=n.videoTarget?n.videoTarget.length>30?`…${n.videoTarget.slice(-29)}`:n.videoTarget:"",x=(G,V=0)=>{const T=document.querySelector('[data-component="timeline-search-bar"] input');T?(T.value=G,T.dispatchEvent(new Event("input",{bubbles:!0})),T.focus(),T.select()):V<6&&requestAnimationFrame(()=>x(G,V+1))};return(()=>{var G=uo(),V=G.firstChild;return G.$$contextmenu=T=>T.preventDefault(),e.setStyleProperty(G,"left",`${d}px`),e.setStyleProperty(G,"top",`${g}px`),e.insert(V,M?`Video: ${M}`:z?`Search “${z}”`:"Main pane"),e.insert(G,e.createComponent(r.Show,{get when(){return n.videoTarget},children:T=>[(()=>{var Y=mo(),P=Y.firstChild,j=P.firstChild;return Y.$$click=()=>{const ve=T(),be=n.cwd;ge(),L.open({target:ve,cwd:be}).catch(pe=>{s.toast.show({variant:"error",title:"Failed to open in VLC",description:pe instanceof Error?pe.message:String(pe)})})},e.insert(P,e.createComponent(s.ui.Icon,{name:"outline-video",size:"small"}),j),Y})(),(()=>{var Y=fo(),P=Y.firstChild,j=P.firstChild;return Y.$$click=()=>{s.system.copy(T()),ge()},e.insert(P,e.createComponent(s.ui.Icon,{name:"copy",size:"small"}),j),Y})(),e.createComponent(r.Show,{get when(){return n.inMainPane},get children(){return Vt()}})]}),null),e.insert(G,e.createComponent(r.Show,{get when(){return n.inMainPane},get children(){return[e.createComponent(r.Show,{get when(){return n.hasCurrentSession},get children(){var T=ao(),Y=T.firstChild,P=Y.firstChild;return T.$$click=()=>{const j=n.selectedText;ge(),s.commands.run("session.search"),j&&requestAnimationFrame(()=>x(j))},e.insert(Y,e.createComponent(s.ui.Icon,{name:"magnifying-glass",size:"small"}),P),T}}),(()=>{var T=lo(),Y=T.firstChild,P=Y.firstChild;return T.$$click=()=>{const j=n.selectedText;ge(),qe("sessions",void 0,j||void 0)},e.insert(Y,e.createComponent(s.ui.Icon,{name:"magnifying-glass",size:"small"}),P),T})(),e.createComponent(r.Show,{get when(){return n.hasCurrentSession},get children(){var T=co(),Y=T.firstChild,P=Y.firstChild;return T.$$click=()=>{const j=n.selectedText;ge(),tn(void 0,j||void 0)},e.insert(Y,e.createComponent(s.ui.Icon,{name:"comment",size:"small"}),P),T}}),e.createComponent(r.Show,{get when(){return n.currentSession},children:T=>[Vt(),e.memo(()=>$("main",[T()]))]}),e.createComponent(r.Show,{get when(){return n.selectedText},get children(){return[Vt(),(()=>{var T=po(),Y=T.firstChild,P=Y.firstChild;return T.$$click=()=>{s.system.copy(n.selectedText),ge()},e.insert(Y,e.createComponent(s.ui.Icon,{name:"copy",size:"small"}),P),T})()]}})]}}),null),G})()}const D=n.sessions.length,S=n.sessions.every(z=>F(z.id));return(()=>{var z=vo(),M=z.firstChild,x=M.firstChild,G=x.nextSibling;G.nextSibling;var V=M.nextSibling,T=V.nextSibling,Y=T.firstChild;return z.$$contextmenu=P=>P.preventDefault(),e.setStyleProperty(z,"left",`${d}px`),e.setStyleProperty(z,"top",`${g}px`),e.insert(M,D,x),e.insert(M,D===1?"session":"sessions",G),e.insert(z,()=>$(n.source,n.sessions,n.onDone),V),e.insert(z,e.createComponent(r.Show,{get when(){return n.showOpenAction},get children(){var P=ho(),j=P.firstChild;return j.firstChild,P.$$click=()=>{var ve;se(n.sessions,!1),(ve=n.onDone)==null||ve.call(n),ge()},e.insert(j,D>1?`${D} sessions`:"session",null),P}}),T),e.insert(z,e.createComponent(r.Show,{get when(){return e.memo(()=>!!(n.showCloseTabsAction&&n.tabKeys))()&&n.tabKeys.length>0},get children(){var P=go(),j=P.firstChild,ve=j.firstChild,be=ve.nextSibling;return be.nextSibling,P.$$click=()=>{var pe;for(const Oe of n.tabKeys??[])s.tabs.close(Oe);(pe=n.onDone)==null||pe.call(n),ge()},e.insert(j,()=>n.tabKeys.length,be),P}}),T),T.$$click=()=>{Z(n.sessions.map(P=>P.id),!S),ge()},e.insert(Y,S?"Mark as To be continued":"Mark as Done"),z})()},[Re,Je]=r.createSignal(new Set);let ft;r.createEffect(()=>{const n=Re();document.querySelectorAll("[data-titlebar-tab-slot][data-tab-key]").forEach(d=>{const u=d.dataset.tabKey;u&&n.has(u)?d.setAttribute("data-oss-tab-selected","true"):d.removeAttribute("data-oss-tab-selected")})});const In=n=>{var d;const o=n.target;ut()&&!((d=o==null?void 0:o.closest)!=null&&d.call(o,".oss-ctx-menu"))&&ge()},Dn=n=>{var g,b,$;if(n.button!==0)return;const o=n.target,d=(g=o==null?void 0:o.closest)==null?void 0:g.call(o,"[data-titlebar-tab-slot][data-tab-key]");if(!d){Re().size>0&&!((b=o==null?void 0:o.closest)!=null&&b.call(o,".oss-ctx-menu"))&&Je(new Set);return}const u=d.dataset.tabKey;if(u)if(n.ctrlKey||n.metaKey)n.preventDefault(),n.stopPropagation(),Je(D=>{const S=new Set(D);return S.has(u)?S.delete(u):S.add(u),S}),ft=u;else if(n.shiftKey){n.preventDefault(),n.stopPropagation();const D=s.tabs.list().map(x=>x.key),S=ft??(($=s.tabs.list().find(x=>x.active))==null?void 0:$.key)??u,z=D.indexOf(S),M=D.indexOf(u);if(z!==-1&&M!==-1){const[x,G]=z<=M?[z,M]:[M,z];Je(new Set(D.slice(x,G+1)))}else Je(new Set([u]));ft=u}else Re().size>0&&Je(new Set),ft=u},zn=n=>{var z;const o=n.target,d=(z=o==null?void 0:o.closest)==null?void 0:z.call(o,"[data-titlebar-tab-slot][data-tab-key]");if(!d)return;const u=d.dataset.tabKey;if(!u)return;const g=Re(),b=g.size>0&&g.has(u)?[...g]:n.ctrlKey||n.metaKey||n.shiftKey?[u]:[];if(b.length===0)return;const $=new Map(s.tabs.list().map(M=>[M.key,M])),D=[],S=[];for(const M of b){const x=$.get(M),G=x?Jt(x):void 0;G&&(D.push(G),S.push(M))}D.length!==0&&(n.preventDefault(),n.stopPropagation(),Pt({x:n.clientX,y:n.clientY,source:"tabbar",sessions:D,tabKeys:S,showCloseTabsAction:!0,onDone:()=>Je(new Set)}))},Tn=n=>{var S,z,M;if(n.defaultPrevented)return;const o=n.target;if(!o||o.closest('.oss-ctx-menu, .oss-explorer-aside, [data-slot="dialog-content"], [data-corvu-menu-content], [role="menu"], [data-component="terminal"], #browser-panel')||o.isContentEditable||o.closest('input, textarea, select, [contenteditable="true"], [contenteditable=""]'))return;const d=((z=(S=window.getSelection())==null?void 0:S.toString())==null?void 0:z.trim())??"",u=Dr(o,d),g=!!o.closest("main"),b=!!o.closest("#review-panel");if(!g&&!(b&&u)||!u&&o.closest("img, video, a[href]"))return;const $=Ms(),D=(M=s.sessions.current())==null?void 0:M.directory;n.preventDefault(),n.stopPropagation(),Pt({x:n.clientX,y:n.clientY,source:"main",selectedText:d,hasCurrentSession:!!$,currentSession:$,videoTarget:u,cwd:D,inMainPane:g})},Mn=n=>{n.key==="Escape"&&ut()&&ge()};document.addEventListener("pointerdown",In,!0),document.addEventListener("click",Dn,!0),document.addEventListener("contextmenu",zn,!0),document.addEventListener("contextmenu",Tn,!1),document.addEventListener("keydown",Mn,!0),r.onCleanup(()=>{document.removeEventListener("pointerdown",In,!0),document.removeEventListener("click",Dn,!0),document.removeEventListener("contextmenu",zn,!0),document.removeEventListener("contextmenu",Tn,!1),document.removeEventListener("keydown",Mn,!0)});function Pn(n){var Jn,es,ts;const o=s.ui,d=n.variant==="dialog",u=()=>{var t;return(t=s.sessions.current())==null?void 0:t.directory},[g,b]=r.createSignal(n.initialView??"sessions"),[$,D]=r.createSignal(n.initialQuery??""),[S,z]=r.createSignal(""),[M,x]=r.createSignal(!1),[G,V]=r.createSignal(!1),[T,Y]=r.createSignal(!1),[P,j]=r.createSignal("tbc"),[ve,be]=r.createSignal(500),[pe,Oe]=r.createSignal(null),[et,Ne]=r.createSignal(!0),[ye,ht]=r.createSignal(!1),[Et,ee]=r.createSignal(!1),[Q,Ie]=r.createSignal(null),[Ae,ke]=r.createSignal(null),[Se,Be]=r.createSignal(void 0),[ze,oe]=r.createSignal(void 0),[Ee,gt]=r.createSignal(void 0),[R,H]=r.createSignal(new Set),[sn,vt]=r.createSignal(void 0),[bt,Ln]=r.createSignal(!1),[Kn,Fn]=r.createSignal(!1),[Rn,on]=r.createSignal([]),[Ls,Ks]=r.createSignal(0),[Fs,je]=r.createSignal({}),[rn,qn]=r.createSignal("auto"),[On,yt]=r.createSignal(n.initialBookmarkDraft&&n.initialBookmarkDraft.length>0?{sessions:n.initialBookmarkDraft}:null),[an,Nn]=r.createSignal(n.initialBookmarkDraft&&n.initialBookmarkDraft.length>0?Sn(n.initialBookmarkDraft):""),[jn,tt]=r.createSignal(null),[ln,cn]=r.createSignal("");let fe,K,wt,We=null,Lt=0,Kt=0;const Rs=()=>{queueMicrotask(()=>{const t=wt==null?void 0:wt.querySelector("input");t==null||t.focus({preventScroll:!0}),t==null||t.select()})},nt=(t,i)=>{if(t.length===0){s.toast.show({variant:"default",title:"No sessions selected to bookmark"});return}Nn(Sn(t)),yt({sessions:t,onSaved:i}),Rs()};(Jn=n.registerInlineTrigger)==null||Jn.call(n,nt),r.onCleanup(()=>{d&&Qe===nt?Qe=void 0:!d&&mt===nt&&(mt=void 0)});const Wn=r.createMemo(()=>{var l;const t=s.servers.get(A()),i=t==null?void 0:t.data,f=new Set,v=new Set;if(i){for(const c of i.session.active())f.add(i.session.root(c));for(const c of i.session.permission.sessions())v.add(i.session.root(c));for(const c of i.session.form.sessions())v.add(i.session.root(c))}const a=new Set;let p;for(const c of s.tabs.list()){const y=(l=c.session)==null?void 0:l.id;if(!y)continue;const C=i?i.session.root(y):y;a.add(C),c.active&&(p=C)}return{runningRoots:f,attentionRoots:v,openTabs:a,focusedSessionId:p}}),Gn=t=>{const i=Wn();return i.attentionRoots.has(t)?"attention":i.runningRoots.has(t)?"running":i.focusedSessionId===t?"focused":i.openTabs.has(t)?"open":"idle"},De=r.createMemo(()=>{var t;return((t=pe())==null?void 0:t.items)??[]}),Ft=r.createMemo(()=>Ar(De())),Rt=r.createMemo(()=>Ts(s.stores.bookmarks.value.groups)),qs=r.createMemo(()=>{const t=new Map;for(const i of De())t.set(i.sessionId,i.timeUpdated||i.timeCreated||0);return t}),Yn=t=>{var l,c,y,C,B;const i=qs(),f=A(),v=(l=s.servers.get(f))==null?void 0:l.data,a=(y=((c=s.servers.get(t.server))==null?void 0:c.data)??v)==null?void 0:y.session.get(t.id),p=((C=a==null?void 0:a.time)==null?void 0:C.updated)??((B=a==null?void 0:a.time)==null?void 0:B.created)??0;return Math.max(p,i.get(t.id)??0)},Os=t=>t.map((i,f)=>({s:i,idx:f,ts:Yn(i)})).sort((i,f)=>f.ts!==i.ts?f.ts-i.ts:f.idx-i.idx).map(i=>i.s),Ns=r.createMemo(()=>{const t=new Map;for(const i of Rt())for(const f of i.sessions){const v=t.get(f.id)??[];v.push({id:i.id,name:i.name,color:i.color}),t.set(f.id,v)}return t}),Un=t=>e.createComponent(r.For,{get each(){return Ns().get(t.sessionId)??[]},children:i=>(()=>{var f=bo(),v=f.firstChild,a=v.nextSibling;return e.insert(a,()=>i.name),e.effect(p=>{var l=Tt(i.color),c=`Tab group: ${i.name}`,y=Tt(i.color);return l!==p.e&&e.setStyleProperty(f,"--oss-gcolor",p.e=l),c!==p.t&&e.setAttribute(f,"title",p.t=c),y!==p.a&&e.setStyleProperty(v,"background",p.a=y),p},{e:void 0,t:void 0,a:void 0}),f})()}),qt=r.createMemo(()=>Rt().filter(t=>Br(t,S(),M()))),st=()=>{const t=qt(),i=Ee();return(i?t.find(f=>f.id===i):void 0)??t[0]};let Ot;r.createEffect(()=>{if(d)return;const t=Wn().focusedSessionId;if(!t){Ot=void 0;return}if(Ot===t)return;const i=De().find(y=>y.sessionId===t);if(!i)return;Ot=t;const f=new Date(i.timeUpdated||i.timeCreated),v=String(f.getFullYear()).slice(-2),a=Qt(f.getMonth()+1),p=Qt(f.getDate()),l=[v,`${v}/${a}`,`${v}/${a}/${p}`];je(y=>{const C={...y};for(const B of l)C[B]=!0;return C}),Be(t),oe(`ses:${t}`);const c=y=>{const C=K==null?void 0:K.querySelector(`[data-nav-id="ses:${t}"]`);C?C.scrollIntoView({block:"nearest"}):y<5&&requestAnimationFrame(()=>c(y+1))};requestAnimationFrame(()=>c(0))});const ue=r.createMemo(()=>{var v;const t=A(),i=(v=s.servers.get(t))==null?void 0:v.data,f=[];for(const a of s.tabs.list()){const p=Jt(a);if(!p)continue;const l=i==null?void 0:i.session.get(p.id),c=l==null?void 0:l.model,y=c?`${c.providerID}/${c.id}`:"";f.push({tabKey:a.key,session:p,active:a.active,lastModel:y})}return f}),js=r.createMemo(()=>{const t=new Set,i=Ft();if(i.length===0)return t;const f=i[0];if(t.add(f.key),f.months.length>0){const v=f.months[0];t.add(v.key);for(const a of v.days.slice(0,2))t.add(a.key)}return t}),xe=t=>{const i=Fs()[t];if(i!==void 0)return i;if($().trim().length>0||Q()!==null)return!0;const f=rn();return f==="expanded"?!0:f==="collapsed"?!1:js().has(t)},Nt=t=>{const i=!xe(t);je(f=>({...f,[t]:i}))},Ge=r.createMemo(()=>{const t=[];for(const i of Ft())if(xe(i.key)){for(const f of i.months)if(xe(f.key))for(const v of f.days)xe(v.key)&&t.push(...v.items)}return t}),ot=r.createMemo(()=>{const t=Se(),i=Ge();return(t?i.find(f=>f.sessionId===t):void 0)??i[0]??De()[0]}),dn=r.createMemo(()=>{const t=R(),i=A();return g()==="openTabs"?ue().filter(f=>t.has(f.session.id)).map(f=>f.session):De().filter(f=>t.has(f.sessionId)).map(f=>({server:i,id:f.sessionId,title:f.title,directory:f.directory}))}),rt=(t,i=!1)=>{const f=g()==="openTabs"?ue().map(a=>a.session.id):Ge().map(a=>a.sessionId),v=sn();if(i&&v&&v!==t){const a=f.indexOf(v),p=f.indexOf(t);if(a!==-1&&p!==-1){const[l,c]=a<=p?[a,p]:[p,a];H(y=>{const C=new Set(y);for(const B of f.slice(l,c+1))C.add(B);return C}),vt(t);return}}H(a=>{const p=new Set(a);return p.has(t)?p.delete(t):p.add(t),p}),vt(t)},kt=t=>{t.length!==0&&H(i=>{const f=new Set(i);if(t.every(a=>f.has(a)))for(const a of t)f.delete(a);else for(const a of t)f.add(a);return f})},Vn=async(t,i,f,v,a,p,l)=>{var y;const c=++Lt;Ne(!0),ke(null);try{const C=u(),B=p?[...p.reasons.keys()]:v==="done"?a:void 0,X=!p&&v==="tbc"?a:void 0,U=await s.client.rpc(Ue).search({query:t,directory:i&&C?C:void 0,includeArchived:f,onlySessionIds:B,excludeSessionIds:X,limit:l,offset:0});if(c!==Lt)return;Oe(U),(!Se()||!U.items.some(m=>m.sessionId===Se()))&&Be((y=U.items[0])==null?void 0:y.sessionId)}catch(C){if(c!==Lt)return;ke(C instanceof Error?C.message:String(C))}finally{c===Lt&&Ne(!1)}};let pn;r.createEffect(()=>{const t=$(),i=G(),f=T(),v=P(),a=s.stores.doneSessions.value.ids,p=Q(),l=ve();s.tabs.list().length,clearTimeout(pn),pn=setTimeout(()=>{Vn(t,i,f,v,a,p,l)},t?110:0)}),r.onCleanup(()=>clearTimeout(pn));let un=!1;r.createEffect(()=>{const t=bt(),i=ot();if(Ls(),!t||!i||g()!=="sessions"){on([]);return}const f=un;un=!1;const v=++Kt;Fn(!0),(f?s.client.rpc(Ue).refresh({}):Promise.resolve(null)).then(()=>s.client.rpc(Ue).prompts({sessionId:i.sessionId})).then(a=>{if(v!==Kt)return;on(a.prompts)}).catch(a=>{v===Kt&&(on([]),ke(a instanceof Error?a.message:String(a)))}).finally(()=>{v===Kt&&Fn(!1)})});const Ws=()=>{un=!0,Ks(t=>t+1)},mn=t=>{var f;const i=t??ot();i&&(se([{id:i.sessionId}]),(f=n.onRequestClose)==null||f.call(n))},fn=()=>{var i;const t=dn();t.length!==0&&(se(t),d||H(new Set),(i=n.onRequestClose)==null||i.call(n))},hn=()=>{const t=dn();t.length!==0&&nt(t,()=>H(new Set))},gn=async()=>{ht(!0),ke(null);try{await s.client.rpc(Ue).refresh({}),Ot=void 0,await Vn($(),G(),T(),P(),s.stores.doneSessions.value.ids,Q(),ve())}catch(t){ke(t instanceof Error?t.message:String(t))}finally{ht(!1)}};(es=n.registerRefresh)==null||es.call(n,gn),r.createEffect(()=>{var t;return(t=n.onRefreshingChange)==null?void 0:t.call(n,ye())}),r.onCleanup(()=>{var t;return(t=n.onRefreshingChange)==null?void 0:t.call(n,!1)});const Hn=async()=>{ee(!0),ke(null);try{const t=u(),i=await s.client.rpc(Ue).findUnfinished({excludeSessionIds:s.stores.doneSessions.value.ids,directory:G()&&t?t:void 0,includeArchived:T(),limit:120}),f=new Map;for(const v of i.matches)f.set(v.sessionId,v.reason);Ie({scanned:i.scanned,model:i.model,reasons:f}),b("sessions")}catch(t){ke(t instanceof Error?t.message:String(t))}finally{ee(!1)}},vn=(t,i,f)=>{t.preventDefault(),t.stopPropagation();const v=R();let a,p;v.size>0&&v.has(i.id)?(a=dn(),g()==="openTabs"&&(p=ue().filter(l=>v.has(l.session.id)).map(l=>l.tabKey))):(a=[i],f&&(p=[f])),Pt({x:t.clientX,y:t.clientY,source:d?"dialog":"pane",sessions:a,tabKeys:p,showOpenAction:g()==="sessions",showCloseTabsAction:g()==="openTabs",onDone:()=>H(new Set)})},Xn=r.createMemo(()=>{const t=[];for(const i of Ft()){const f=`node:${i.key}`,v=i.months.flatMap(p=>p.days.flatMap(l=>l.items.map(c=>c.sessionId))),a=i.months[0]?`node:${i.months[0].key}`:void 0;if(t.push({navId:f,kind:"node",nodeKey:i.key,parentNavId:void 0,firstChildNavId:a,sessionIds:v}),!!xe(i.key))for(const p of i.months){const l=`node:${p.key}`,c=p.days.flatMap(C=>C.items.map(B=>B.sessionId)),y=p.days[0]?`node:${p.days[0].key}`:void 0;if(t.push({navId:l,kind:"node",nodeKey:p.key,parentNavId:f,firstChildNavId:y,sessionIds:c}),!!xe(p.key))for(const C of p.days){const B=`node:${C.key}`,X=C.items.map(m=>m.sessionId),U=C.items[0]?`ses:${C.items[0].sessionId}`:void 0;if(t.push({navId:B,kind:"node",nodeKey:C.key,parentNavId:l,firstChildNavId:U,sessionIds:X}),!!xe(C.key))for(const m of C.items)t.push({navId:`ses:${m.sessionId}`,kind:"session",sessionId:m.sessionId,parentNavId:B,sessionIds:[m.sessionId]})}}}return t}),jt=r.createMemo(()=>new Map(Xn().map(t=>[t.navId,t]))),Wt=r.createMemo(()=>g()==="sessions"?Xn().map(t=>t.navId):g()==="openTabs"?ue().map(t=>`ses:${t.session.id}`):g()==="bookmarks"?qt().map(t=>`grp:${t.id}`):[]),Ye=t=>{var i;oe(t),t.startsWith("ses:")?Be(t.slice(4)):t.startsWith("grp:")&&gt(t.slice(4)),(i=K==null?void 0:K.querySelector(`[data-nav-id="${t}"]`))==null||i.scrollIntoView({block:"nearest"})},it=()=>{const t=ze(),i=Wt();if(t&&i.includes(t))return t;if(g()==="bookmarks"){const v=Ee();return v&&i.includes(`grp:${v}`)?`grp:${v}`:void 0}const f=Se();return f&&i.includes(`ses:${f}`)?`ses:${f}`:void 0},Gs=t=>{if(!K)return;const i=K.getBoundingClientRect(),v=Array.from(K.querySelectorAll("[data-nav-id]")).filter(c=>{const y=c.getBoundingClientRect();return y.bottom>i.top+6&&y.top<i.bottom-6});if(v.length===0)return;const a=v.filter(c=>{const y=c.getBoundingClientRect();return y.top>=i.top-2&&y.bottom<=i.bottom+2}),p=a.length>0?a:v,l=t==="first"?p[0]:p[p.length-1];return(l==null?void 0:l.getAttribute("data-nav-id"))??void 0},Zn=t=>{if(!t||!K)return!1;const i=K.querySelector(`[data-nav-id="${t}"]`);if(!i)return!1;const f=K.getBoundingClientRect(),v=i.getBoundingClientRect();return v.bottom>f.top+4&&v.top<f.bottom-4},Qn=t=>{const i=Wt();if(i.length===0)return;const f=document.activeElement;f&&(f.tagName==="INPUT"||f.tagName==="TEXTAREA")&&(K==null||K.focus({preventScroll:!0}));const v=it(),a=t>0&&We==="down"||t>0&&!Zn(v)?"first":t<0&&We==="up"||t<0&&!Zn(v)?"last":null;if(We=null,a){const c=Gs(a);if(c){Ye(c);return}}const p=v?i.indexOf(v):-1,l=p===-1?t>0?0:i.length-1:(p+t+i.length)%i.length;Ye(i[l])},bn=t=>{var p,l,c,y,C,B,X,U;const i=t.target,f=(i==null?void 0:i.tagName)==="INPUT"&&i.type!=="checkbox"&&i.type!=="button",v=(i==null?void 0:i.tagName)==="TEXTAREA",a=f||v;if(t.key==="Escape"){if(ut()){t.preventDefault(),t.stopPropagation(),ge();return}if(On()){t.preventDefault(),t.stopPropagation(),yt(null);return}if(jn()){t.preventDefault(),t.stopPropagation(),tt(null);return}if(g()==="bookmarks"&&S().trim().length>0){t.preventDefault(),t.stopPropagation(),z("");return}if($().trim().length>0){t.preventDefault(),t.stopPropagation(),D("");return}return}if(!((p=i==null?void 0:i.closest)!=null&&p.call(i,".oss-inline-box"))){if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="f"){t.preventDefault(),t.stopPropagation();const m=fe==null?void 0:fe.querySelector(".oss-search-wrap input");m==null||m.focus(),m==null||m.select();return}if(t.ctrlKey&&!t.altKey&&!t.metaKey&&t.key==="Tab"){t.preventDefault(),t.stopPropagation(),(l=t.stopImmediatePropagation)==null||l.call(t);const m=["sessions","openTabs","bookmarks"],h=m.indexOf(g()),w=m[(h+(t.shiftKey?-1:1)+m.length)%m.length];H(new Set),b(w),queueMicrotask(()=>{if(!fe)return;const W=document.activeElement;(!W||!fe.contains(W))&&(K??fe).focus({preventScroll:!0})});return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="r"){t.preventDefault(),t.stopPropagation(),gn();return}if(t.altKey&&!t.ctrlKey&&!t.metaKey){const m=t.key.toLowerCase();if(m==="1"){t.preventDefault(),t.stopPropagation(),H(new Set),b("sessions");return}if(m==="2"){t.preventDefault(),t.stopPropagation(),H(new Set),b("openTabs");return}if(m==="3"){t.preventDefault(),t.stopPropagation(),H(new Set),b("bookmarks");return}if(m==="w"){t.preventDefault(),t.stopPropagation(),H(new Set),b(h=>h==="sessions"?"openTabs":h==="openTabs"?"bookmarks":"sessions");return}if(m==="b"){t.preventDefault(),t.stopPropagation(),nt(Pe());return}if(m==="u"){t.preventDefault(),t.stopPropagation(),Q()?Ie(null):Hn();return}if(m==="l"&&g()==="sessions"){(((c=pe())==null?void 0:c.total)??0)>De().length&&(t.preventDefault(),t.stopPropagation(),be(h=>h+500));return}if(m==="s"){t.preventDefault(),t.stopPropagation(),j(h=>h==="tbc"?"all":h==="all"?"done":"tbc");return}if(m==="p"&&u()){t.preventDefault(),t.stopPropagation(),V(h=>!h);return}if(m==="h"){t.preventDefault(),t.stopPropagation(),Y(h=>!h);return}if(m==="e"){t.preventDefault(),t.stopPropagation(),je({}),qn(h=>h==="expanded"?"collapsed":"expanded");return}if(m==="i"&&g()==="sessions"){if(t.preventDefault(),t.stopPropagation(),d)Ln(h=>!h);else{const h=ot();h&&tn({id:h.sessionId,title:h.title,directory:h.directory})}return}if(m==="g"&&R().size>0){t.preventDefault(),t.stopPropagation(),hn();return}if(m==="m"&&R().size>0){t.preventDefault(),t.stopPropagation(),Z([...R()],!0),H(new Set);return}if(m==="t"&&R().size>0){t.preventDefault(),t.stopPropagation(),Z([...R()],!1),H(new Set);return}if(m==="c"){if(g()==="bookmarks"){const h=st();h&&(t.preventDefault(),t.stopPropagation(),Xe(h));return}if(g()==="openTabs"&&R().size>0){t.preventDefault(),t.stopPropagation();const h=R();for(const w of ue())h.has(w.session.id)&&s.tabs.close(w.tabKey);H(new Set);return}}if((m==="="||m==="+")&&g()==="bookmarks"){const h=st();h&&(t.preventDefault(),t.stopPropagation(),en(h.id,Pe()));return}if(m==="0"&&R().size>0){t.preventDefault(),t.stopPropagation(),H(new Set);return}}if(t.key==="F2"&&g()==="bookmarks"){const m=st();m&&(t.preventDefault(),t.stopPropagation(),tt(m.id),cn(m.name));return}if(t.key==="Delete"&&!a&&g()==="bookmarks"){const m=st();m&&(t.preventDefault(),t.stopPropagation(),s.stores.bookmarks.update(h=>{h.groups=h.groups.filter(w=>w.id!==m.id)}));return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="a"&&!a){const m=g()==="sessions"?Ge().map(h=>h.sessionId):g()==="openTabs"?ue().map(h=>h.session.id):[];m.length>0&&(t.preventDefault(),t.stopPropagation(),kt(m));return}if(t.key==="ArrowLeft"&&!a&&g()==="sessions"){const m=it(),h=m?jt().get(m):void 0;if(!h)return;t.preventDefault(),t.stopPropagation(),h.kind==="node"&&h.nodeKey&&xe(h.nodeKey)?je(w=>({...w,[h.nodeKey]:!1})):h.parentNavId&&Ye(h.parentNavId);return}if(t.key==="ArrowRight"&&!a&&g()==="sessions"){const m=it(),h=m?jt().get(m):void 0;if(!h)return;t.preventDefault(),t.stopPropagation(),h.kind==="node"&&h.nodeKey&&(xe(h.nodeKey)?h.firstChildNavId&&Ye(h.firstChildNavId):je(w=>({...w,[h.nodeKey]:!0})));return}if(t.key==="PageDown"){if(K){t.preventDefault(),t.stopPropagation();const m=Math.max(100,K.clientHeight-40);K.scrollTop=Math.min(K.scrollHeight-K.clientHeight,K.scrollTop+m),We="down";const h=document.activeElement;h&&(h.tagName==="INPUT"||h.tagName==="TEXTAREA")&&K.focus({preventScroll:!0})}return}if(t.key==="PageUp"){if(K){t.preventDefault(),t.stopPropagation();const m=Math.max(100,K.clientHeight-40);K.scrollTop=Math.max(0,K.scrollTop-m),We="up";const h=document.activeElement;h&&(h.tagName==="INPUT"||h.tagName==="TEXTAREA")&&K.focus({preventScroll:!0})}return}if(t.key==="ArrowDown"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="n"){t.preventDefault(),t.stopPropagation(),Qn(1);return}if(t.key==="ArrowUp"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="p"){t.preventDefault(),t.stopPropagation(),Qn(-1);return}if(t.key==="Home"&&!a){const m=Wt();m.length>0&&(t.preventDefault(),t.stopPropagation(),We=null,Ye(m[0]));return}if(t.key==="End"&&!a){const m=Wt();m.length>0&&(t.preventDefault(),t.stopPropagation(),We=null,Ye(m[m.length-1]));return}if(t.code==="Space"&&(!a||t.ctrlKey||t.metaKey)){if(g()==="sessions"){const m=it(),h=m?jt().get(m):void 0;if((h==null?void 0:h.kind)==="node"){t.preventDefault(),t.stopPropagation(),kt(h.sessionIds);return}const w=(h==null?void 0:h.sessionId)??Se()??((y=Ge()[0])==null?void 0:y.sessionId);w&&(t.preventDefault(),t.stopPropagation(),rt(w,t.shiftKey));return}if(g()==="openTabs"){const m=it(),h=m!=null&&m.startsWith("ses:")?m.slice(4):Se()??((C=ue()[0])==null?void 0:C.session.id);h&&(t.preventDefault(),t.stopPropagation(),rt(h,t.shiftKey))}return}if(t.key==="Enter"&&!t.isComposing){if(t.preventDefault(),t.stopPropagation(),g()==="bookmarks"){const m=st();m&&(se(m.sessions,t.shiftKey),(B=n.onRequestClose)==null||B.call(n));return}if(g()==="sessions"){const m=it(),h=m?jt().get(m):void 0;if((h==null?void 0:h.kind)==="node"&&h.nodeKey&&R().size===0){Nt(h.nodeKey);return}}if(R().size>0)fn();else if(g()==="openTabs"){const m=Se()??((X=ue()[0])==null?void 0:X.session.id),h=ue().find(w=>w.session.id===m);h&&(s.tabs.focus(h.tabKey),(U=n.onRequestClose)==null||U.call(n))}else mn()}}};if(d){document.addEventListener("keydown",bn,!0),r.onCleanup(()=>document.removeEventListener("keydown",bn,!0));const t=()=>{if(!fe||!fe.isConnected)return!1;const v=fe.closest("[data-dialog-layer]");if(!v)return!1;const a=document.querySelectorAll("[data-dialog-layer]");return a.length>0&&a[a.length-1]===v},i=v=>{if(!t())return;const a=fe==null?void 0:fe.closest('[data-slot="dialog-content"]');if(!a)return;const p=v.target;p instanceof Node&&(a.contains(p)||p instanceof Element&&p.closest(".oss-ctx-menu"))||(v.stopImmediatePropagation(),queueMicrotask(()=>{if(!t())return;const l=(K&&K.isConnected?K:fe)??a.querySelector("input, button");l==null||l.focus({preventScroll:!0})}))},f=v=>{t()&&(v.preventDefault(),v.stopImmediatePropagation())};document.addEventListener("focusin",i,!0),document.addEventListener("interactOutside.focusOutside",f,!0),r.onCleanup(()=>{document.removeEventListener("focusin",i,!0),document.removeEventListener("interactOutside.focusOutside",f,!0)})}return(ts=n.renderFooterActions)==null||ts.call(n,{viewMode:g,checkedCount:()=>R().size,selectedItem:ot,showPrompts:bt,togglePrompts:()=>Ln(t=>!t),openSelected:()=>mn(),openChecked:fn}),(()=>{var t=Ro(),i=t.firstChild,f=i.firstChild;e.addEventListener(t,"keydown",d?void 0:bn,!0);var v=fe;return typeof v=="function"?e.use(v,t):fe=t,e.className(t,d?"oss-root":"oss-pane-root"),e.insert(f,e.createComponent(o.Button,{size:"small",get variant(){return g()==="sessions"?"contrast":"ghost"},icon:"calendar",onClick:()=>{H(new Set),b("sessions")},get children(){return[d?"Sessions (YY/MM/DD)":"Sessions",yo()]}}),null),e.insert(f,e.createComponent(o.Button,{size:"small",get variant(){return g()==="openTabs"?"contrast":"ghost"},icon:"sessions-stack",onClick:()=>{H(new Set),b("openTabs")},get children(){return[e.memo(()=>d?`Open tabs (${ue().length})`:`Open (${ue().length})`),wo()]}}),null),e.insert(f,e.createComponent(o.Button,{size:"small",get variant(){return g()==="bookmarks"?"contrast":"ghost"},icon:"pin",onClick:()=>{H(new Set),b("bookmarks")},get children(){return[e.memo(()=>`Labels (${Rt().length})`),ko()]}}),null),e.insert(i,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"plus",onClick:()=>nt(Pe()),get children(){return[e.memo(()=>d?`Bookmark all open (${Pe().length})`:`Bookmark (${Pe().length})`),xo()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return On()},children:a=>(()=>{var p=qo(),l=p.firstChild,c=l.firstChild,y=c.nextSibling;y.nextSibling;var C=l.nextSibling,B=wt;return typeof B=="function"?e.use(B,p):wt=p,e.insert(l,()=>a().sessions.length,y),e.insert(C,e.createComponent(o.TextInput,{label:"Tab group name",placeholder:"Group name (e.g. vedAH-svara)",get value(){return an()},onInput:Nn,onSubmit:X=>{var U,m;$n(X,a().sessions)&&((m=(U=a()).onSaved)==null||m.call(U),yt(null))},autofocus:!0})),e.insert(p,e.createComponent(o.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!an().trim()},onClick:()=>{var X,U;$n(an(),a().sessions)&&((U=(X=a()).onSaved)==null||U.call(X),yt(null))},get children(){return["Save",pt()]}}),null),e.insert(p,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>yt(null),get children(){return["Cancel",zt()]}}),null),p})()}),null),e.insert(t,e.createComponent(r.Show,{get when(){return g()==="sessions"},get children(){return[(()=>{var a=Do(),p=a.firstChild,l=p.nextSibling;return e.insert(p,e.createComponent(o.TextInput,{label:"Search sessions and prompts",placeholder:d?"Search titles, prompts, folder, or ses_... ID (Ctrl+F)":"Search titles & prompts… (Ctrl+F)",type:"search",get value(){return $()},onInput:c=>{je({}),be(500),D(c)},autofocus:d})),e.insert(l,e.createComponent(o.Button,{size:"small",get variant(){return Q()?"contrast":"neutral"},icon:"bolt",get busy(){return Et()},onClick:()=>void Hn(),get children(){return[d?"Find unfinished (LLM)":"Unfinished",fs()]}}),null),e.insert(l,e.createComponent(o.Button,{size:"small",get variant(){return P()==="tbc"?"contrast":"neutral"},icon:"checklist",onClick:()=>j(c=>c==="tbc"?"all":c==="all"?"done":"tbc"),get children(){return[e.memo(()=>e.memo(()=>P()==="tbc")()?"TBC":P()==="done"?"Done":"All"),Co()]}}),null),e.insert(l,e.createComponent(r.Show,{get when(){return u()},get children(){return e.createComponent(o.Button,{size:"small",get variant(){return G()?"contrast":"neutral"},icon:"folder",onClick:()=>V(c=>!c),get children(){return[e.memo(()=>G()?"Folder":"All dirs"),So()]}})}}),null),e.insert(l,e.createComponent(o.Button,{size:"small",get variant(){return T()?"contrast":"neutral"},icon:"archive",onClick:()=>Y(c=>!c),get children(){return[e.memo(()=>T()?"Arch: on":"Arch: off"),$o()]}}),null),e.insert(l,e.createComponent(o.Button,{size:"small",variant:"ghost",get icon(){return rn()==="expanded"?"collapse":"expand"},onClick:()=>{je({}),qn(c=>c==="expanded"?"collapsed":"expanded")},get children(){return[e.memo(()=>rn()==="expanded"?"Collapse":"Expand"),_o()]}}),null),e.insert(l,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"refresh",get busy(){return ye()},onClick:()=>void gn(),get children(){return[d?"Refresh":"",Io()]}}),null),a})(),e.createComponent(r.Show,{get when(){return Q()},children:a=>(()=>{var p=Oo(),l=p.firstChild,c=l.firstChild,y=c.nextSibling,C=y.nextSibling,B=C.nextSibling;return B.nextSibling,e.insert(y,()=>a().reasons.size),e.insert(l,()=>a().scanned,B),e.insert(p,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Ie(null),get children(){return["Clear",fs()]}}),null),p})()}),e.createComponent(r.Show,{get when(){return R().size>0},get children(){var a=vs(),p=a.firstChild,l=p.firstChild;return e.insert(l,()=>R().size),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:fn,get children(){return["Open ",e.memo(()=>R().size),pt()]}}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"pin",onClick:hn,get children(){return["Group",hs()]}}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"circle-check",onClick:()=>{Z([...R()],!0),H(new Set)},get children(){return["Done",zo()]}}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"clock",onClick:()=>{Z([...R()],!1),H(new Set)},get children(){return["TBC",To()]}}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>H(new Set),get children(){return["Clear",gs()]}}),null),a}}),(()=>{var a=Mo(),p=a.firstChild,l=p.nextSibling;return e.insert(p,e.createComponent(r.Show,{get when(){return pe()},fallback:"Indexing…",children:c=>d?`Showing ${c().items.length} of ${c().total} matches (${c().indexedSessions} sessions · ${c().indexedPrompts} user prompts · ${J().size} done)`:`${c().items.length}/${c().total} · ${c().indexedPrompts} prompts · ${J().size} done`})),e.insert(l,e.createComponent(r.Show,{get when(){return Ge().length>0},get children(){return e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>kt(Ge().map(c=>c.sessionId)),get children(){return[e.memo(()=>Ge().every(c=>R().has(c.sessionId))?"None":"Select all"),bs()]}})}}),null),e.insert(l,e.createComponent(r.Show,{get when(){return et()},get children(){return e.createComponent(o.Loader,{size:"small"})}}),null),a})(),e.createComponent(r.Show,{get when(){return Ae()},children:a=>(()=>{var p=No();return p.firstChild,e.insert(p,a,null),p})()}),(()=>{var a=Lo(),p=a.firstChild,l=K;return typeof l=="function"?e.use(l,p):K=p,e.insert(p,e.createComponent(r.Show,{get when(){return!et()||De().length>0},get fallback(){return(()=>{var c=Ht();return e.insert(c,e.createComponent(o.Loader,{size:"normal"})),c})()},get children(){return e.createComponent(r.Show,{get when(){return De().length>0},get fallback(){return jo()},get children(){return[e.createComponent(r.For,{get each(){return Ft()},children:c=>{const y=()=>xe(c.key);return(()=>{var C=ks(),B=C.firstChild,X=B.firstChild,U=X.firstChild,m=U.firstChild,h=U.nextSibling,w=h.nextSibling;return X.$$click=()=>{oe(`node:${c.key}`),Nt(c.key)},X.addEventListener("mouseenter",()=>oe(`node:${c.key}`)),e.insert(X,e.createComponent(o.Icon,{get name(){return y()?"chevron-down":"chevron-right"},size:"small"}),U),e.insert(U,()=>c.yy,m),e.insert(h,()=>c.fullYear),e.insert(w,()=>c.count),e.insert(C,e.createComponent(r.Show,{get when(){return y()},get children(){var W=Cn();return e.insert(W,e.createComponent(r.For,{get each(){return c.months},children:N=>{const ie=()=>xe(N.key);return(()=>{var re=ks(),he=re.firstChild,k=he.firstChild,ae=k.firstChild,Le=ae.firstChild,xt=ae.nextSibling,Gt=xt.nextSibling;return k.$$click=()=>{oe(`node:${N.key}`),Nt(N.key)},k.addEventListener("mouseenter",()=>oe(`node:${N.key}`)),e.insert(k,e.createComponent(o.Icon,{get name(){return ie()?"chevron-down":"chevron-right"},size:"small"}),ae),e.insert(ae,()=>N.key,Le),e.insert(xt,()=>N.monthName),e.insert(Gt,()=>N.count),e.insert(re,e.createComponent(r.Show,{get when(){return ie()},get children(){var $e=Cn();return e.insert($e,e.createComponent(r.For,{get each(){return N.days},children:me=>{const Ct=()=>xe(me.key),yn=()=>me.items.map(St=>St.sessionId);return(()=>{var St=Wo(),Ys=St.firstChild,Yt=Ys.firstChild,at=Yt.nextSibling,wn=at.firstChild,ns=wn.nextSibling,Us=ns.nextSibling;return Yt.addEventListener("change",()=>kt(yn())),at.$$click=()=>{oe(`node:${me.key}`),Nt(me.key)},at.addEventListener("mouseenter",()=>oe(`node:${me.key}`)),e.insert(at,e.createComponent(o.Icon,{get name(){return Ct()?"chevron-down":"chevron-right"},size:"small"}),wn),e.insert(wn,()=>me.key),e.insert(ns,()=>me.weekday),e.insert(Us,()=>me.items.length),e.insert(St,e.createComponent(r.Show,{get when(){return Ct()},get children(){var Ce=Cn();return e.insert(Ce,e.createComponent(r.For,{get each(){return me.items},children:q=>{const Te=()=>Gn(q.sessionId),$t=()=>zs(q.lastModel),_t=()=>F(q.sessionId),Vs=()=>{var _e;return(_e=Q())==null?void 0:_e.reasons.get(q.sessionId)},Hs=()=>({server:A(),id:q.sessionId,title:q.title,directory:q.directory});return(()=>{var _e=Qo(),ss=_e.firstChild,os=ss.firstChild,Ut=ss.nextSibling,rs=Ut.firstChild,lt=rs.firstChild,It=lt.firstChild,Xs=lt.nextSibling,Ke=rs.nextSibling,kn=Ke.firstChild,ct=kn.nextSibling,Zs=ct.firstChild,Qs=Ut.nextSibling,Dt=Qs.firstChild,is=Dt.firstChild;return _e.$$contextmenu=_=>vn(_,Hs()),_e.addEventListener("mouseenter",()=>{oe(`ses:${q.sessionId}`),Be(q.sessionId)}),os.$$click=_=>{_.stopPropagation(),rt(q.sessionId,_.shiftKey)},Ut.$$click=_=>{if(_.shiftKey||_.ctrlKey||_.metaKey){_.preventDefault(),rt(q.sessionId,_.shiftKey);return}mn(q)},e.insert(lt,e.createComponent(r.Show,{get when(){return Te()==="running"},get children(){var _=xs();return _.firstChild,e.insert(_,e.createComponent(o.Icon,{name:"bolt",size:"small"}),null),_}}),It),e.insert(lt,e.createComponent(r.Show,{get when(){return Te()==="attention"},get children(){var _=Go();return _.firstChild,e.insert(_,e.createComponent(o.Icon,{name:"circle-exclamation",size:"small"}),null),_}}),It),e.insert(lt,e.createComponent(r.Show,{get when(){return Te()==="focused"},get children(){var _=Cs();return _.firstChild,e.insert(_,e.createComponent(o.Icon,{name:"status-active",size:"small"}),null),_}}),It),e.insert(lt,e.createComponent(r.Show,{get when(){return Te()==="open"},get children(){var _=Yo();return _.firstChild,e.insert(_,e.createComponent(o.Icon,{name:"eye",size:"small"}),null),_}}),It),e.insert(It,()=>q.title),e.insert(Xs,()=>Xt(q.timeUpdated)),e.insert(Ke,e.createComponent(Un,{get sessionId(){return q.sessionId}}),kn),e.insert(kn,()=>Zt(q.directory)),e.insert(Ke,e.createComponent(r.Show,{get when(){return Te()==="running"},get children(){return Uo()}}),ct),e.insert(Ke,e.createComponent(r.Show,{get when(){return Te()==="attention"},get children(){return Vo()}}),ct),e.insert(Ke,e.createComponent(r.Show,{get when(){return Vs()},children:_=>(()=>{var dt=Jo();return dt.firstChild,e.insert(dt,_,null),dt})()}),ct),e.insert(Ke,e.createComponent(r.Show,{get when(){return $t()},get children(){var _=Ss();return e.insert(_,$t),e.effect(()=>e.setAttribute(_,"title",q.lastModel)),_}}),ct),e.insert(ct,()=>q.promptCount,Zs),e.insert(Ke,e.createComponent(r.Show,{get when(){return q.archived},get children(){return Ho()}}),null),e.insert(Ke,e.createComponent(r.Show,{get when(){return q.outcome==="failed"},get children(){return Xo()}}),null),e.insert(Ut,e.createComponent(r.Show,{get when(){return e.memo(()=>!!q.snippet)()&&$().trim().length>0},get children(){var _=Zo();return e.insert(_,()=>q.snippet),_}}),null),Dt.$$click=_=>{_.stopPropagation(),Z([q.sessionId],!_t())},e.insert(Dt,e.createComponent(o.Icon,{get name(){return _t()?"circle-check":"clock"},size:"small"}),is),e.insert(is,()=>_t()?"Done":"TBC"),e.effect(_=>{var us,ms;var dt=`ses:${q.sessionId}`,as=q.sessionId,ls=ze()===`ses:${q.sessionId}`||!((us=ze())!=null&&us.startsWith("node:"))&&((ms=ot())==null?void 0:ms.sessionId)===q.sessionId?"true":"false",cs=R().has(q.sessionId)?"true":"false",ds=`oss-status-btn ${_t()?"oss-status-done":""}`,ps=_t()?"Marked Done — click to set To be continued":"To be continued — click to mark Done";return dt!==_.e&&e.setAttribute(_e,"data-nav-id",_.e=dt),as!==_.t&&e.setAttribute(_e,"data-session-id",_.t=as),ls!==_.a&&e.setAttribute(_e,"data-active",_.a=ls),cs!==_.o&&e.setAttribute(_e,"data-checked",_.o=cs),ds!==_.i&&e.className(Dt,_.i=ds),ps!==_.n&&e.setAttribute(Dt,"title",_.n=ps),_},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),e.effect(()=>os.checked=R().has(q.sessionId)),_e})()}})),Ce}}),null),e.effect(Ce=>{var q=`Select all ${me.items.length} sessions on ${me.key}`,Te=`node:${me.key}`,$t=ze()===`node:${me.key}`?"true":"false";return q!==Ce.e&&e.setAttribute(Yt,"title",Ce.e=q),Te!==Ce.t&&e.setAttribute(at,"data-nav-id",Ce.t=Te),$t!==Ce.a&&e.setAttribute(at,"data-active",Ce.a=$t),Ce},{e:void 0,t:void 0,a:void 0}),e.effect(()=>Yt.checked=yn().length>0&&yn().every(Ce=>R().has(Ce))),St})()}})),$e}}),null),e.effect($e=>{var me=`node:${N.key}`,Ct=ze()===`node:${N.key}`?"true":"false";return me!==$e.e&&e.setAttribute(k,"data-nav-id",$e.e=me),Ct!==$e.t&&e.setAttribute(k,"data-active",$e.t=Ct),$e},{e:void 0,t:void 0}),re})()}})),W}}),null),e.effect(W=>{var N=`node:${c.key}`,ie=ze()===`node:${c.key}`?"true":"false";return N!==W.e&&e.setAttribute(X,"data-nav-id",W.e=N),ie!==W.t&&e.setAttribute(X,"data-active",W.t=ie),W},{e:void 0,t:void 0}),C})()}}),e.createComponent(r.Show,{get when(){var c;return(((c=pe())==null?void 0:c.total)??0)>De().length},get children(){var c=Ao();return e.insert(c,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"arrow-down-to-line",onClick:()=>be(y=>y+500),get children(){return["Load 500 more (",e.memo(()=>{var y;return(((y=pe())==null?void 0:y.total)??0)-De().length})," remaining)",Po()]}})),c}})]}})}})),e.insert(a,e.createComponent(r.Show,{get when(){return d&&bt()},get children(){var c=Eo(),y=c.firstChild,C=y.firstChild;return e.insert(C,()=>{var B;return((B=ot())==null?void 0:B.title)??"Prompts"}),e.insert(y,e.createComponent(o.Tooltip,{value:"Refresh prompts preview",get children(){return e.createComponent(o.IconButton,{icon:"refresh",label:"Refresh prompts preview",size:"small",variant:"ghost",get busy(){return Kn()},onClick:Ws})}}),null),e.insert(c,e.createComponent(r.Show,{get when(){return!Kn()},get fallback(){return(()=>{var B=Ht();return e.insert(B,e.createComponent(o.Loader,{size:"small"})),B})()},get children(){var B=Bo();return e.insert(B,e.createComponent(r.Show,{get when(){return Rn().length>0},get fallback(){return er()},get children(){return e.createComponent(r.For,{get each(){return Rn()},children:X=>(()=>{var U=tr(),m=U.firstChild,h=m.nextSibling;return e.insert(m,()=>Xt(X.timeCreated)),e.insert(h,()=>X.text),U})()})}})),B}}),null),c}}),null),a})()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return g()==="openTabs"},get children(){return[(()=>{var a=Ko();return a.firstChild,e.insert(a,e.createComponent(r.Show,{get when(){return ue().length>0},get children(){return e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>kt(ue().map(p=>p.session.id)),get children(){return[e.memo(()=>ue().every(p=>R().has(p.session.id))?"Unselect all":"Select all"),bs()]}})}}),null),a})(),e.createComponent(r.Show,{get when(){return R().size>0},get children(){var a=vs(),p=a.firstChild,l=p.firstChild;return e.insert(l,()=>R().size),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"contrast",icon:"pin",onClick:hn,get children(){return["Bookmark group…",hs()]}}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"danger",icon:"close",onClick:()=>{const c=R();for(const y of ue())c.has(y.session.id)&&s.tabs.close(y.tabKey);H(new Set)},get children(){return["Close tabs",ys()]}}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"close-small",onClick:()=>H(new Set),get children(){return["Clear",gs()]}}),null),a}}),(()=>{var a=ws(),p=K;return typeof p=="function"?e.use(p,a):K=a,e.insert(a,e.createComponent(r.Show,{get when(){return ue().length>0},get fallback(){return nr()},get children(){return e.createComponent(r.For,{get each(){return ue()},children:l=>{const c=()=>Gn(l.session.id),y=()=>F(l.session.id);return(()=>{var C=or(),B=C.firstChild,X=B.firstChild,U=B.nextSibling,m=U.firstChild,h=m.firstChild,w=h.firstChild,W=m.nextSibling,N=W.firstChild,ie=U.nextSibling,re=ie.firstChild,he=re.firstChild;return C.$$contextmenu=k=>vn(k,l.session,l.tabKey),C.addEventListener("mouseenter",()=>{oe(`ses:${l.session.id}`),Be(l.session.id)}),X.$$click=k=>{k.stopPropagation(),rt(l.session.id,k.shiftKey)},U.$$click=k=>{var ae;if(k.shiftKey||k.ctrlKey||k.metaKey){k.preventDefault(),rt(l.session.id,k.shiftKey);return}s.tabs.focus(l.tabKey),(ae=n.onRequestClose)==null||ae.call(n)},e.insert(h,e.createComponent(r.Show,{get when(){return c()==="running"},get children(){var k=xs();return k.firstChild,e.insert(k,e.createComponent(o.Icon,{name:"bolt",size:"small"}),null),k}}),w),e.insert(h,e.createComponent(r.Show,{get when(){return l.active},get children(){var k=Cs();return k.firstChild,e.insert(k,e.createComponent(o.Icon,{name:"status-active",size:"small"}),null),k}}),w),e.insert(w,()=>l.session.title),e.insert(W,e.createComponent(Un,{get sessionId(){return l.session.id}}),N),e.insert(N,()=>Zt(l.session.directory)),e.insert(W,e.createComponent(r.Show,{get when(){return l.active},get children(){return sr()}}),null),e.insert(W,e.createComponent(r.Show,{get when(){return l.lastModel},get children(){var k=Ss();return e.insert(k,()=>zs(l.lastModel)),e.effect(()=>e.setAttribute(k,"title",l.lastModel)),k}}),null),re.$$click=k=>{k.stopPropagation(),Z([l.session.id],!y())},e.insert(re,e.createComponent(o.Icon,{get name(){return y()?"circle-check":"clock"},size:"small"}),he),e.insert(he,()=>y()?"Done":"TBC"),e.effect(k=>{var ae=`ses:${l.session.id}`,Le=l.session.id,xt=Se()===l.session.id?"true":"false",Gt=R().has(l.session.id)?"true":"false",$e=`oss-status-btn ${y()?"oss-status-done":""}`;return ae!==k.e&&e.setAttribute(C,"data-nav-id",k.e=ae),Le!==k.t&&e.setAttribute(C,"data-session-id",k.t=Le),xt!==k.a&&e.setAttribute(C,"data-active",k.a=xt),Gt!==k.o&&e.setAttribute(C,"data-checked",k.o=Gt),$e!==k.i&&e.className(re,k.i=$e),k},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),e.effect(()=>X.checked=R().has(l.session.id)),C})()}})}})),a})()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return g()==="bookmarks"},get children(){return[(()=>{var a=Fo(),p=a.firstChild,l=p.nextSibling;return e.insert(p,e.createComponent(o.TextInput,{label:"Filter labels",placeholder:d?"Filter labels by words in title… (Ctrl+F)":"Filter labels by title…",type:"search",get value(){return S()},onInput:z,get autofocus(){return d&&g()==="bookmarks"}})),e.insert(l,e.createComponent(o.Button,{size:"small",get variant(){return M()?"contrast":"neutral"},icon:"magnifying-glass",onClick:()=>x(c=>!c),get children(){return M()?"Title + sessions":"Title only"}}),null),e.insert(l,e.createComponent(r.Show,{get when(){return S().trim().length>0},get children(){return e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>z(""),get children(){return["Clear",zt()]}})}}),null),a})(),(()=>{var a=ws(),p=K;return typeof p=="function"?e.use(p,a):K=a,e.insert(a,e.createComponent(r.Show,{get when(){return qt().length>0},get fallback(){return(()=>{var l=Ht();return e.insert(l,(()=>{var c=e.memo(()=>Rt().length===0);return()=>c()?'No labels yet. Click "Bookmark" above, or select rows and right-click.':`No labels match "${S().trim()}".`})()),l})()},get children(){return e.createComponent(r.For,{get each(){return qt()},children:l=>(()=>{var c=pr(),y=c.firstChild,C=y.firstChild,B=C.firstChild,X=B.nextSibling,U=X.nextSibling,m=C.nextSibling,h=y.nextSibling;return c.addEventListener("mouseenter",()=>{oe(`grp:${l.id}`),gt(l.id)}),B.$$click=()=>{s.stores.bookmarks.update(w=>{const W=w.groups.find(N=>N.id===l.id);W&&(W.color=$r(W.color))})},e.insert(X,()=>l.name),e.insert(U,()=>l.sessions.length),e.insert(C,e.createComponent(r.Show,{get when(){return l.updatedAt},get children(){var w=rr();return e.insert(w,()=>Ds(l.updatedAt)),e.effect(()=>e.setAttribute(w,"title",new Date(l.updatedAt).toLocaleString())),w}}),null),e.insert(m,e.createComponent(o.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:()=>{var w;se(l.sessions,!1),(w=n.onRequestClose)==null||w.call(n)},get children(){return["Open",pt()]}}),null),e.insert(m,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"repeat",onClick:()=>{var w;se(l.sessions,!0),(w=n.onRequestClose)==null||w.call(n)},get children(){return["Replace",ir()]}}),null),e.insert(m,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"close",get disabled(){return Fe(l.sessions)===0},onClick:()=>Xe(l),get children(){return["Close (",e.memo(()=>Fe(l.sessions)),")",ys()]}}),null),e.insert(m,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"plus",onClick:()=>en(l.id,Pe()),get children(){return["Add open",ar()]}}),null),e.insert(m,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"pencil-line",onClick:()=>{tt(l.id),cn(l.name)},get children(){return["Rename",lr()]}}),null),e.insert(m,e.createComponent(o.Button,{size:"small",variant:"danger",icon:"trash",onClick:()=>{s.stores.bookmarks.update(w=>{w.groups=w.groups.filter(W=>W.id!==l.id)})},get children(){return["Delete",cr()]}}),null),e.insert(c,e.createComponent(r.Show,{get when(){return jn()===l.id},get children(){var w=dr(),W=w.firstChild;return e.insert(W,e.createComponent(o.TextInput,{label:"New group name",get value(){return ln()},onInput:cn,onSubmit:N=>{const ie=N.trim();ie&&(s.stores.bookmarks.update(re=>{const he=re.groups.find(k=>k.id===l.id);he&&(he.name=ie,he.updatedAt=Date.now())}),tt(null))},autofocus:!0})),e.insert(w,e.createComponent(o.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!ln().trim()},onClick:()=>{const N=ln().trim();N&&(s.stores.bookmarks.update(ie=>{const re=ie.groups.find(he=>he.id===l.id);re&&(re.name=N,re.updatedAt=Date.now())}),tt(null))},get children(){return["Save",pt()]}}),null),e.insert(w,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>tt(null),get children(){return["Cancel",zt()]}}),null),w}}),h),e.insert(h,e.createComponent(r.For,{get each(){return Os(l.sessions)},children:w=>{const W=()=>Yn(w);return(()=>{var N=ur(),ie=N.firstChild,re=ie.firstChild,he=re.nextSibling;return N.$$contextmenu=k=>vn(k,w),ie.$$click=()=>{var k;se([w],!1),(k=n.onRequestClose)==null||k.call(n)},e.insert(re,()=>w.title),e.insert(he,()=>Zt(w.directory)),e.insert(ie,e.createComponent(r.Show,{get when(){return W()},children:k=>(()=>{var ae=mr();return e.insert(ae,()=>Ds(k())),e.effect(()=>e.setAttribute(ae,"title",new Date(k()).toLocaleString())),ae})()}),null),e.insert(N,e.createComponent(o.IconButton,{icon:"close-small",label:"Remove from group",size:"small",variant:"ghost",onClick:()=>{s.stores.bookmarks.update(k=>{const ae=k.groups.find(Le=>Le.id===l.id);ae&&(ae.sessions=ae.sessions.filter(Le=>Le.id!==w.id),ae.updatedAt=Date.now())})}}),null),N})()}})),e.effect(w=>{var k;var W=`grp:${l.id}`,N=l.id,ie=((k=st())==null?void 0:k.id)===l.id?"true":"false",re=Tt(l.color),he=Tt(l.color);return W!==w.e&&e.setAttribute(c,"data-nav-id",w.e=W),N!==w.t&&e.setAttribute(c,"data-group-id",w.t=N),ie!==w.a&&e.setAttribute(c,"data-active",w.a=ie),re!==w.o&&e.setStyleProperty(B,"background",w.o=re),he!==w.i&&e.setStyleProperty(h,"border-left-color",w.i=he),w},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),c})()})}})),a})()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return d?ut():null},keyed:!0,children:a=>_n(a)}),null),t})()}const tn=(n,o)=>{var z,M,x;const d=s.sessions.current(),u=(n==null?void 0:n.id)??(d==null?void 0:d.id);if(!u){s.toast.show({variant:"default",title:"No active session to inspect"});return}const g=(z=s.servers.get(A()))==null?void 0:z.data,b=g==null?void 0:g.session.get(u),$=(n==null?void 0:n.title)??((M=b==null?void 0:b.title)==null?void 0:M.trim())??u,D=(n==null?void 0:n.directory)??(d==null?void 0:d.directory)??((x=b==null?void 0:b.location)==null?void 0:x.directory)??"",S=s.ui;s.dialogs.open(G=>{const[V,T]=r.createSignal(!0),[Y,P]=r.createSignal(null),[j,ve]=r.createSignal([]),[be,pe]=r.createSignal(o??""),Oe=async ee=>{T(!0),P(null);try{ee&&await s.client.rpc(Ue).refresh({});const Q=await s.client.rpc(Ue).prompts({sessionId:u});ve(Q.prompts)}catch(Q){P(Q instanceof Error?Q.message:String(Q))}finally{T(!1)}};Oe(!1);const et=r.createMemo(()=>{const ee=be().trim().toLowerCase(),Q=j();return ee?Q.filter(Ie=>Ie.text.toLowerCase().includes(ee)):Q}),Ne=()=>F(u);let ye;const ht=ee=>{if(!ye||!ye.isConnected)return;const Q=ye.closest('[data-slot="dialog-content"]');!Q||!(ee.target instanceof Node)||Q.contains(ee.target)||(ee.stopImmediatePropagation(),queueMicrotask(()=>ye==null?void 0:ye.focus({preventScroll:!0})))},Et=ee=>{!ye||!ye.isConnected||(ee.preventDefault(),ee.stopImmediatePropagation())};return document.addEventListener("focusin",ht,!0),document.addEventListener("interactOutside.focusOutside",Et,!0),r.onCleanup(()=>{document.removeEventListener("focusin",ht,!0),document.removeEventListener("interactOutside.focusOutside",Et,!0)}),e.createComponent(S.Dialog,{title:`Prompts: ${$}`,get description(){return D?`${Zt(D)} · ${u}`:u},size:"large",get footer(){return(()=>{var ee=hr(),Q=ee.firstChild;return e.insert(Q,e.createComponent(S.Button,{size:"small",get variant(){return Ne()?"contrast":"neutral"},get icon(){return Ne()?"circle-check":"clock"},onClick:()=>Z([u],!Ne()),get children(){return Ne()?"Marked Done":"To be continued"}}),null),e.insert(Q,e.createComponent(S.Button,{size:"small",variant:"ghost",icon:"copy",get disabled(){return j().length===0},onClick:()=>{const Ie=j().map((Ae,ke)=>`[#${ke+1} ${Xt(Ae.timeCreated)}]
${Ae.text}`).join(`

---

`);s.system.copy(Ie),s.toast.show({variant:"success",title:"Copied all prompts"})},get children(){return["Copy all (",e.memo(()=>j().length),")"]}}),null),e.insert(ee,e.createComponent(S.Button,{variant:"neutral",icon:"close",get onClick(){return G.close},get children(){return["Close",zt()]}}),null),ee})()},get children(){var ee=fr(),Q=ee.firstChild,Ie=Q.firstChild,Ae=Ie.nextSibling,ke=Ae.firstChild,Se=ke.nextSibling;Se.nextSibling;var Be=Q.nextSibling,ze=ye;return typeof ze=="function"?e.use(ze,ee):ye=ee,e.insert(Ie,e.createComponent(S.TextInput,{label:"Filter prompts",placeholder:"Filter user prompts in this session…",type:"search",get value(){return be()},onInput:pe,autofocus:!0})),e.insert(Ae,()=>et().length,ke),e.insert(Ae,()=>j().length,Se),e.insert(Q,e.createComponent(S.Tooltip,{value:"Refresh prompts",get children(){return e.createComponent(S.IconButton,{icon:"refresh",label:"Refresh prompts",size:"small",variant:"ghost",get busy(){return V()},onClick:()=>void Oe(!0)})}}),null),e.insert(ee,e.createComponent(r.Show,{get when(){return Y()},children:oe=>(()=>{var Ee=gr();return Ee.firstChild,e.insert(Ee,oe,null),Ee})()}),Be),e.insert(Be,e.createComponent(r.Show,{get when(){return!V()},get fallback(){return(()=>{var oe=Ht();return e.insert(oe,e.createComponent(S.Loader,{size:"normal"})),oe})()},get children(){return e.createComponent(r.Show,{get when(){return et().length>0},get fallback(){return vr()},get children(){return e.createComponent(r.For,{get each(){return et()},children:(oe,Ee)=>(()=>{var gt=br(),R=gt.firstChild,H=R.firstChild,sn=H.firstChild,vt=sn.nextSibling;vt.nextSibling;var bt=R.nextSibling;return e.insert(H,()=>Ee()+1,vt),e.insert(H,()=>Xt(oe.timeCreated),null),e.insert(R,e.createComponent(S.IconButton,{icon:"copy",label:"Copy prompt",size:"small",variant:"ghost",onClick:()=>{s.system.copy(oe.text),s.toast.show({variant:"success",title:"Copied prompt"})}}),null),e.insert(bt,()=>oe.text),gt})()})}})}})),ee}})})},qe=(n="sessions",o,d)=>{Ze&&(Ze.close(),Ze=void 0);const u=s.ui,g=s.dialogs.open(b=>{const[$,D]=r.createSignal(null);return r.onCleanup(()=>{Ze===g&&(Ze=void 0),Qe=void 0}),e.createComponent(u.Dialog,{title:"All sessions, prompts & tab groups",description:"Browse YY/MM/DD history, mark Done/TBC, find unfinished sessions with an LLM, or right-click multi-selected tabs to bookmark into Chrome-style groups.",size:"x-large",get footer(){return(()=>{var S=wr(),z=S.firstChild,M=z.nextSibling;return e.insert(M,e.createComponent(r.Show,{get when(){var x;return((x=$())==null?void 0:x.viewMode())==="sessions"},get children(){return e.createComponent(u.Button,{variant:"ghost",icon:"comment",onClick:()=>{var x;return(x=$())==null?void 0:x.togglePrompts()},get children(){return[e.memo(()=>{var x;return(x=$())!=null&&x.showPrompts()?"Hide prompts":"Inspect prompts"}),yr()]}})}}),null),e.insert(M,e.createComponent(u.Button,{variant:"neutral",icon:"close",get onClick(){return b.close},get children(){return["Close",zt()]}}),null),e.insert(M,e.createComponent(r.Show,{get when(){var x;return(((x=$())==null?void 0:x.checkedCount())??0)>0},get fallback(){return e.createComponent(r.Show,{get when(){var x;return((x=$())==null?void 0:x.viewMode())==="sessions"},get children(){return e.createComponent(u.Button,{variant:"contrast",icon:"arrow-up-right",get disabled(){var x;return!((x=$())!=null&&x.selectedItem())},onClick:()=>{var x;return(x=$())==null?void 0:x.openSelected()},get children(){return["Open session",pt()]}})}})},get children(){return e.createComponent(u.Button,{variant:"contrast",icon:"arrow-up-right",onClick:()=>{var x;return(x=$())==null?void 0:x.openChecked()},get children(){return["Open ",e.memo(()=>{var x;return(x=$())==null?void 0:x.checkedCount()})," selected",pt()]}})}}),null),S})()},get children(){return e.createComponent(Pn,{variant:"dialog",initialView:n,initialBookmarkDraft:o,initialQuery:d,get onRequestClose(){return b.close},registerInlineTrigger:S=>{Qe=S},renderFooterActions:S=>D(()=>S)})}})});Ze=g},[nn,An]=r.createSignal(null),Bn=()=>{var d;const n=document.querySelectorAll("main");for(const u of n){const g=u.parentElement;if(g&&g.classList.contains("flex-row")){g!==nn()&&An(g);return}}const o=(d=n[0])==null?void 0:d.parentElement;o&&o!==nn()&&An(o)},En=new MutationObserver(()=>Bn());En.observe(document.body,{childList:!0,subtree:!0}),Bn(),r.onCleanup(()=>En.disconnect());const Ps=n=>{n.preventDefault();const o=n.clientX,d=s.stores.explorer.value.width,u=b=>{const $=Math.min(640,Math.max(260,d+(b.clientX-o)));s.stores.explorer.update(D=>{D.width=$})},g=()=>{window.removeEventListener("mousemove",u,!0),window.removeEventListener("mouseup",g,!0)};window.addEventListener("mousemove",u,!0),window.addEventListener("mouseup",g,!0)},[As,Bs]=r.createSignal(!1);let At;const Bt=()=>{s.stores.explorer.update(n=>{n.open=!n.open})},Es=s.use(no.Changes);s.add(ce.Slot,{at:"session.panel.end",order:90,render:n=>{const[o,d]=r.createSignal(!1);let u;const g=async()=>{if(!o()){d(!0);try{const b=u==null?void 0:u.closest('[data-component="tabs"]'),$=b==null?void 0:b.querySelector('[data-slot="tabs-trigger"][data-selected]'),D=($==null?void 0:$.dataset.value)??"";if(D.startsWith("browser:")){s.commands.run("browser.reload");return}if(D==="file:open"||D.startsWith("file:open:")){await n.screen.file.tree.sync("",{force:!0});return}if(D.startsWith("file:")){const M=n.screen.file.resolve(D);await n.screen.file.sync(M,{force:!0});return}const S=Es(),z=S.status==="active"?S.value.active(n.session):void 0;z&&await n.screen.file.sync(z,{force:!0}),await n.screen.file.tree.sync("",{force:!0})}catch(b){s.toast.show({variant:"error",title:"Refresh failed",description:b instanceof Error?b.message:String(b)})}finally{d(!1)}}};return(()=>{var b=kr(),$=u;return typeof $=="function"?e.use($,b):u=b,e.insert(b,e.createComponent(s.ui.Tooltip,{value:"Force refresh preview",get children(){return e.createComponent(s.ui.IconButton,{icon:"refresh",label:"Force refresh preview",size:"small",variant:"ghost",get busy(){return o()},onClick:()=>void g()})}})),b})()}}),s.add(ce.Slot,{at:"window.bottom",render:()=>[e.createComponent(r.Show,{get when(){return e.memo(()=>!s.dialogs.active())()?ut():null},keyed:!0,children:n=>_n(n)}),e.createComponent(r.Show,{get when(){return nn()},keyed:!0,children:n=>e.createComponent(e.Portal,{mount:n,ref:o=>{o.className="oss-portal-left"},get children(){return e.createComponent(r.Show,{get when(){return s.stores.explorer.value.open},get fallback(){return(()=>{var o=Cr();return o.$$click=Bt,e.insert(o,e.createComponent(s.ui.Icon,{name:"chevron-double-right",size:"small"})),o})()},get children(){var o=xr(),d=o.firstChild,u=d.firstChild,g=u.firstChild,b=g.firstChild,$=g.nextSibling,D=d.nextSibling;return e.insert(g,e.createComponent(s.ui.Icon,{name:"calendar",size:"small"}),b),e.insert($,e.createComponent(s.ui.Tooltip,{value:"Force refresh session outline (Ctrl+R)",get children(){return e.createComponent(s.ui.IconButton,{icon:"refresh",label:"Force refresh session outline (Ctrl+R)",size:"small",variant:"ghost",get busy(){return As()},onClick:()=>void(At==null?void 0:At())})}}),null),e.insert($,e.createComponent(s.ui.IconButton,{icon:"outline-expand",label:"Open full dialog (Ctrl+Shift+K)",size:"small",variant:"ghost",onClick:()=>qe("sessions")}),null),e.insert($,e.createComponent(s.ui.IconButton,{icon:"chevron-left",label:"Collapse explorer (Ctrl+Shift+E)",size:"small",variant:"ghost",onClick:Bt}),null),e.insert(d,e.createComponent(Pn,{variant:"pane",registerInlineTrigger:S=>{mt=S},registerRefresh:S=>{At=S},onRefreshingChange:Bs}),null),D.$$mousedown=Ps,e.effect(S=>e.setStyleProperty(o,"width",`${Math.min(640,Math.max(260,s.stores.explorer.value.width))}px`)),o}})}})})]}),s.add(ce.Command,()=>({id:"inspect-current-session",title:"Inspect prompts of current session",description:"View and search all user prompts sent in the active session",keywords:"prompts inspect current session history",section:"session",bind:"alt+i",editable:!0,enabled:!!s.sessions.current(),run:()=>tn()})),s.add(ce.Command,()=>({id:"toggle-explorer",title:"Toggle left session explorer",description:"Show or collapse the persistent left YY/MM/DD session explorer pane",keywords:"sidebar explorer left pane tree sessions",section:"navigation",bind:"mod+shift+e",featured:!0,run:Bt})),s.add(ce.Command,()=>({id:"search",title:"Search all sessions & prompts",description:"Full-text search across all past sessions, user prompts, and bookmarked tab groups",keywords:"history past sessions prompts search fts unfinished",section:"navigation",bind:"mod+shift+k",slash:{name:"history"},featured:!0,run:()=>qe("sessions")})),s.add(ce.Command,()=>({id:"bookmark-open-tabs",title:"Bookmark open sessions as tab group",description:"Save all currently open session tabs into a named Chrome-style tab group",keywords:"bookmark tab group save open sessions",section:"navigation",run:()=>qe("bookmarks",Pe())})),s.add(ce.Command,()=>({id:"open-bookmark-group",title:"Bookmarked tab groups (open or create)",description:"Open, create, rename, or manage saved Chrome-style tab groups",keywords:"bookmark tab group open create restore",section:"navigation",bind:"mod+shift+b",run:()=>{const n=s.stores.bookmarks.value.groups;qe("bookmarks",n.length===0?Pe():void 0)}})),s.add(ce.TitlebarItem,()=>({id:"explorer",icon:"layout-left",label:s.stores.explorer.value.open?"Hide explorer":"Explorer",title:"Toggle left session explorer pane (Ctrl+Shift+E)",pressed:s.stores.explorer.value.open,run:Bt})),s.add(ce.TitlebarItem,()=>({id:"search",icon:"magnifying-glass",label:Re().size>0?`All sessions (${Re().size} tabs)`:"All sessions",title:"Search all past sessions, prompts & bookmarked tab groups (Ctrl+Shift+K)",run:()=>qe(Re().size>0?"openTabs":"sessions")}))},main(s){if(s.provide($s,{open:async({target:A,cwd:J})=>{let F=A.trim();if(/^file:\/\//i.test(F))try{F=to.fileURLToPath(F)}catch{}else F.startsWith("~/")?F=xn.join(eo.homedir(),F.slice(2)):!/^[a-z][a-z0-9+.-]*:\/\//i.test(F)&&!xn.isAbsolute(F)&&J&&(F=xn.resolve(J,F));const Z=process.platform==="darwin"?"open":"vlc",de=process.platform==="darwin"?["-a","VLC",F]:[F];await new Promise((ne,se)=>{const we=Js.spawn(Z,de,{detached:!0,stdio:"ignore"});we.once("error",se),we.once("spawn",()=>{we.unref(),ne()})})}}),s.provide(_s,{step:({zoomIn:A},J)=>{const F=s.windows.get(J.window)??Me.BrowserWindow.getFocusedWindow()??Me.BrowserWindow.getAllWindows().find(ne=>!ne.isDestroyed());if(!F||F.isDestroyed())return 1;const Z=F.webContents.getZoomFactor(),de=_r(Z,A);return F.webContents.setZoomFactor(de),de}}),process.platform==="darwin")return;const L=Me.Menu.getApplicationMenu(),E=Me.Menu.buildFromTemplate([{label:"View",submenu:[{role:"reload",accelerator:"Ctrl+R"},{role:"toggleDevTools",accelerator:"Ctrl+Shift+I"},{role:"togglefullscreen",accelerator:"F11"}]}]);Me.Menu.setApplicationMenu(E);const I=new Map,te=A=>{if(A.isDestroyed()||I.has(A))return;A.setMenuBarVisibility(!1);const J=(F,Z)=>{Z.control&&!Z.meta&&!Z.alt&&!Z.shift&&Z.key.toLowerCase()==="w"&&A.webContents.setIgnoreMenuShortcuts(!0)};A.webContents.on("before-input-event",J),I.set(A,()=>{A.isDestroyed()||A.webContents.off("before-input-event",J)})};for(const A of Me.BrowserWindow.getAllWindows())te(A);const le=(A,J)=>te(J);Me.app.on("browser-window-created",le),s.log.write("info","opencode-san main: disabled Electron default Ctrl+W window-close accelerator"),s.onCleanup(()=>{Me.app.off("browser-window-created",le);for(const A of I.values())A();I.clear(),Me.Menu.setApplicationMenu(L)})}});e.delegateEvents(["click","contextmenu","keydown","mousedown"]);exports.default=Er;
