"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),N=require("effect"),Fe=require("electron"),r=require("solid-js"),re=require("@opencode/plugin/gui"),Is=require("@opencode/plugin/rpc"),wt=Is.Rpc.define({id:"opencode-san.session-search",methods:{search:{input:{type:"object",properties:{query:{type:"string"},directory:{type:"string"},includeArchived:{type:"boolean"},includeEphemeral:{type:"boolean"},onlySessionIds:{type:"array",items:{type:"string"}},excludeSessionIds:{type:"array",items:{type:"string"}},limit:{type:"integer"},offset:{type:"integer"}},required:["query"],additionalProperties:!1},output:{type:"object",properties:{total:{type:"integer"},indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},items:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},title:{type:"string"},directory:{type:"string"},timeCreated:{type:"integer"},timeUpdated:{type:"integer"},archived:{type:"boolean"},outcome:{type:"string"},lastModel:{type:"string"},matchSource:{type:"string"},snippet:{type:"string"},promptCount:{type:"integer"}},required:["sessionId","title","directory","timeCreated","timeUpdated","archived","outcome","lastModel","matchSource","snippet","promptCount"],additionalProperties:!1}}},required:["total","indexedSessions","indexedPrompts","items"],additionalProperties:!1}},prompts:{input:{type:"object",properties:{sessionId:{type:"string"}},required:["sessionId"],additionalProperties:!1},output:{type:"object",properties:{sessionId:{type:"string"},prompts:{type:"array",items:{type:"object",properties:{messageId:{type:"string"},timeCreated:{type:"integer"},text:{type:"string"}},required:["messageId","timeCreated","text"],additionalProperties:!1}}},required:["sessionId","prompts"],additionalProperties:!1}},refresh:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},syncedMs:{type:"integer"}},required:["indexedSessions","indexedPrompts","syncedMs"],additionalProperties:!1}},findUnfinished:{input:{type:"object",properties:{excludeSessionIds:{type:"array",items:{type:"string"}},directory:{type:"string"},includeArchived:{type:"boolean"},limit:{type:"integer"}},additionalProperties:!1},output:{type:"object",properties:{scanned:{type:"integer"},model:{type:"string"},matches:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},reason:{type:"string"}},required:["sessionId","reason"],additionalProperties:!1}}},required:["scanned","model","matches"],additionalProperties:!1}}},events:{}});var Ds=e.template("<div class=oss-ctx-sep>"),zs=e.template("<div class=oss-ctx-label>Add to tab group"),Ms=e.template("<button type=button class=oss-ctx-item><span>Open "),As=e.template("<button type=button class=oss-ctx-item><span>Close <!> open tab(s)"),Ps=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label> <!> selected</div><button type=button class=oss-ctx-item><span>Bookmark to new tab group…</span></button><div class=oss-ctx-sep></div><button type=button class=oss-ctx-item><span>"),Bs=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px;overflow:hidden><span class=oss-dot></span><span style=overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span></span><span style=opacity:0.6;font-size:11px>"),Ts=e.template("<span class=oss-gchip><span class=oss-dot></span><span>"),Ks=e.template("<span class=oss-kbd>Alt+1"),Es=e.template("<span class=oss-kbd>Alt+2"),Ls=e.template("<span class=oss-kbd>Alt+3"),Rs=e.template("<span class=oss-kbd>Alt+B"),Zn=e.template("<span class=oss-kbd>Alt+U"),qs=e.template("<span class=oss-kbd>Alt+S"),Fs=e.template("<span class=oss-kbd>Alt+P"),Ns=e.template("<span class=oss-kbd>Alt+H"),Os=e.template("<span class=oss-kbd>Alt+E"),js=e.template("<span class=oss-kbd>Ctrl+R"),Gs=e.template("<div class=oss-toolbar><div class=oss-search-wrap></div><div class=oss-controls>"),at=e.template("<span class=oss-kbd>Enter"),es=e.template("<span class=oss-kbd>Alt+G"),Us=e.template("<span class=oss-kbd>Alt+M"),Ys=e.template("<span class=oss-kbd>Alt+T"),ts=e.template("<span class=oss-kbd>Alt+0"),ns=e.template("<div class=oss-bulk-bar><span><strong></strong> selected"),ss=e.template("<span class=oss-kbd>Ctrl+A"),Ws=e.template("<div class=oss-meta-bar><span></span><div style=display:flex;align-items:center;gap:6px>"),Hs=e.template("<span class=oss-kbd>Alt+L"),Vs=e.template("<div class=oss-footer-row>"),Xs=e.template("<div class=oss-preview-list>"),Js=e.template("<div class=oss-preview><div style=font-size:12px;font-weight:600>"),Qs=e.template("<div class=oss-body><div class=oss-list tabindex=-1>"),Zs=e.template("<div class=oss-meta-bar><span>Select multiple &amp; <strong>right-click</strong> to bookmark into a group."),os=e.template("<span class=oss-kbd>Alt+C"),rs=e.template("<div class=oss-list tabindex=-1>"),Ct=e.template("<span class=oss-kbd>Esc"),eo=e.template('<div class=oss-toolbar><div class="oss-search-wrap oss-bookmark-search-wrap"></div><div class=oss-controls>'),to=e.template("<div tabindex=-1><div class=oss-nav-tabs><div class=oss-nav-pills>"),no=e.template("<div class=oss-inline-box><span style=font-size:12px;font-weight:600>Save <!> session(s):</span><div class=oss-inline-input-wrap>"),so=e.template("<div class=oss-llm-bar><span>LLM: <strong></strong> unfinished (<!> scanned)"),oo=e.template("<div class=oss-empty>Failed: "),Ft=e.template("<div class=oss-empty>"),ro=e.template("<div class=oss-empty>No sessions matched the current filter."),dn=e.template("<div class=oss-tree-children>"),is=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label>/</span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),io=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><input type=checkbox class=oss-check><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label></span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),as=e.template('<span class=oss-active-icon title="Running right now"><span class="oss-dot oss-dot-running">'),ao=e.template('<span class=oss-active-icon title="Needs approval or input"><span class="oss-dot oss-dot-attention">'),ls=e.template('<span class=oss-active-icon title="Current active tab"><span class="oss-dot oss-dot-open">'),lo=e.template('<span class=oss-active-icon title="Open in a tab"><span class="oss-dot oss-dot-open">'),co=e.template('<span class="oss-badge oss-badge-running">running'),po=e.template('<span class="oss-badge oss-badge-attention">needs input'),cs=e.template('<span class="oss-badge oss-badge-model">'),uo=e.template("<span class=oss-badge>archived"),mo=e.template("<span class=oss-badge>failed"),fo=e.template("<div class=oss-snippet>"),go=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div><span class=oss-row-date></span></div><div class=oss-row-sub><span class=oss-dir></span><span class=oss-badge>p</span></div></button><div class=oss-row-actions><button type=button><span>"),ho=e.template('<span class="oss-badge oss-badge-llm">LLM: '),vo=e.template("<div class=oss-empty>No user prompts recorded."),bo=e.template("<div class=oss-prompt-card><div class=oss-prompt-time></div><div>"),ko=e.template("<div class=oss-empty>No session tabs currently open."),yo=e.template('<span class="oss-badge oss-badge-open">current'),xo=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div></div><div class=oss-row-sub><span class=oss-dir></span></div></button><div class=oss-row-actions><button type=button><span>"),wo=e.template("<span class=oss-kbd>Shift+Enter"),Co=e.template("<span class=oss-kbd>Alt+="),So=e.template("<span class=oss-kbd>F2"),$o=e.template("<span class=oss-kbd>Del"),_o=e.template("<div class=oss-inline-box><div class=oss-inline-input-wrap>"),Io=e.template('<div class=oss-group-card><div class=oss-group-hdr><div class=oss-group-title-row><button type=button class=oss-group-pill title="Cycle group color"></button><strong style=font-size:13px></strong><span class=oss-badge></span></div><div style=display:flex;gap:4px;flex-wrap:wrap></div></div><div class=oss-group-items>'),Do=e.template("<div class=oss-group-item><button type=button class=oss-group-item-btn><span style=font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span><span class=oss-dir style=font-size:10.5px;opacity:0.65>"),zo=e.template("<div class=oss-root tabindex=-1><div class=oss-toolbar><div class=oss-search-wrap></div><span style=font-size:12px;opacity:0.7> / <!> prompts</span></div><div class=oss-preview-list>"),Mo=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><div style=display:flex;gap:6px>"),Ao=e.template("<div class=oss-empty>Failed to load prompts: "),Po=e.template("<div class=oss-empty>No matching prompts in this session."),Bo=e.template("<div class=oss-prompt-card><div class=oss-prompt-time style=display:flex;justify-content:space-between;align-items:center><span>#<!> · </span></div><div>"),To=e.template("<span class=oss-kbd>Alt+I"),Ko=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><span style=font-size:12px;opacity:0.68>↑/↓ navigate · Ctrl+Tab tabs · Space check · Enter open · Ctrl+F find · Esc clear</span><div style=display:flex;gap:8px>"),Eo=e.template('<aside class=oss-explorer-aside><div class=oss-explorer-inner><div class=oss-explorer-hdr><span class=oss-explorer-title><span>Session Explorer</span></span><div style=display:flex;align-items:center;gap:2px></div></div></div><div class=oss-explorer-resizer title="Drag to resize">'),Lo=e.template('<button type=button class=oss-explorer-rail title="Expand left Session Explorer (Ctrl+Shift+E)">');const Ro=`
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
`,Ne=[{id:"blue",label:"Steel",hex:"#3b82f6"},{id:"green",label:"Sage",hex:"#22c55e"},{id:"orange",label:"Copper",hex:"#f97316"},{id:"purple",label:"Iris",hex:"#8b5cf6"},{id:"pink",label:"Rose",hex:"#ec4899"},{id:"amber",label:"Amber",hex:"#eab308"}];function St(a){var M;return((M=Ne.find(U=>U.id===a))==null?void 0:M.hex)??Ne[0].hex}function qo(a){const M=Ne.findIndex(U=>U.id===a);return Ne[(M+1)%Ne.length].id}const Fo=N.Schema.Struct({server:N.Schema.String,id:N.Schema.String}),No=N.Schema.Struct({server:N.Schema.String,id:N.Schema.String,title:N.Schema.String,directory:N.Schema.String}),Oo=N.Schema.Struct({id:N.Schema.String,name:N.Schema.String,color:N.Schema.String,updatedAt:N.Schema.Number,sessions:N.Schema.Array(No)}),jo=re.Plugin.define({stores:{sessionTabs:re.Store.global(N.Schema.Struct({open:N.Schema.Array(Fo),activeId:N.Schema.String}),{open:[],activeId:""}),bookmarks:re.Store.global(N.Schema.Struct({groups:N.Schema.Array(Oo)}),{groups:[]}),doneSessions:re.Store.global(N.Schema.Struct({ids:N.Schema.Array(N.Schema.String)}),{ids:[]}),explorer:re.Store.global(N.Schema.Struct({open:N.Schema.Boolean,width:N.Schema.Number}),{open:!0,width:360})}});function jt(a){return String(a).padStart(2,"0")}function Go(a){const M=new Map;for(const W of a){const O=new Date(W.timeUpdated||W.timeCreated),te=String(O.getFullYear()),j=te.slice(-2),G=jt(O.getMonth()+1),ze=jt(O.getDate()),pe=j,Se=`${j}/${G}`,Oe=`${j}/${G}/${ze}`;let ne=M.get(pe);ne||(ne={yy:j,fullYear:te,months:new Map,count:0},M.set(pe,ne)),ne.count++;let $e=ne.months.get(Se);if(!$e){const Te=O.toLocaleDateString(void 0,{month:"short"});$e={mm:G,monthName:Te,days:new Map,count:0},ne.months.set(Se,$e)}$e.count++;let Be=$e.days.get(Oe);if(!Be){const Te=O.toLocaleDateString(void 0,{weekday:"short"});Be={dd:ze,weekday:Te,items:[]},$e.days.set(Oe,Be)}Be.items.push(W)}const U=[];for(const[W,O]of M){const te=[];for(const[j,G]of O.months){const ze=[];for(const[pe,Se]of G.days)ze.push({key:pe,dd:Se.dd,weekday:Se.weekday,items:Se.items});te.push({key:j,mm:G.mm,monthName:G.monthName,days:ze,count:G.count})}U.push({key:W,yy:O.yy,fullYear:O.fullYear,months:te,count:O.count})}return U}function Nt(a){if(!a)return"";const M=new Date(a),U=new Date;return M.getFullYear()===U.getFullYear()&&M.getMonth()===U.getMonth()&&M.getDate()===U.getDate()?M.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):M.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function Ot(a){return a.replace(/^\/home\/[^/]+/,"~")}function ds(a){if(!a)return"";const M=a.indexOf("/");return M>=0?a.slice(M+1):a}function Uo(a,M,U){const W=M.trim().toLowerCase().split(/\s+/).filter(Boolean);if(W.length===0)return!0;const O=U?`${a.name} ${a.sessions.map(te=>te.title).join(" ")}`.toLowerCase():a.name.toLowerCase();return W.every(te=>O.includes(te))}function Yo(a){return[...a].sort((M,U)=>(U.updatedAt??0)-(M.updatedAt??0))}const Wo=re.Plugin.define({...jo,setup(a){a.add(re.Style,Ro);const M=()=>a.servers.list().find(n=>{var s;return(s=a.servers.get(n))==null?void 0:s.builtin})??"sidecar",U=r.createMemo(()=>new Set(a.stores.doneSessions.value.ids)),W=n=>U().has(n),O=(n,s)=>{n.length!==0&&a.stores.doneSessions.update(p=>{const h=new Set(p.ids);for(const g of n)s?h.add(g):h.delete(g);p.ids=[...h]})};let te=!1,j="";r.createEffect(()=>{if(!a.layout.ready()||!a.stores.sessionTabs.ready()||a.servers.list().length===0)return;const s=a.tabs.list();if(!te){te=!0;const y=a.stores.sessionTabs.value;if(y.open.length>0){const _=new Set(s.map(D=>{var q;return(q=D.session)==null?void 0:q.id}).filter(D=>!!D)),S=M();for(const D of y.open){if(_.has(D.id))continue;const q=a.servers.get(D.server)?D.server:S;a.tabs.open({server:q,id:D.id},{focus:y.activeId===D.id})}return}}const p=[];let h="";for(const y of s)y.session&&(p.push({server:y.session.server.id,id:y.session.id}),y.active&&(h=y.session.id));const g=JSON.stringify({open:p,activeId:h});g!==j&&(j=g,a.stores.sessionTabs.set({open:p,activeId:h}))});const G=(n,s=!1)=>{if(n.length===0)return;const p=M();if(s){const h=new Set(n.map(g=>g.id));for(const g of a.tabs.list())g.session&&!h.has(g.session.id)&&a.tabs.close(g.key)}n.forEach((h,g)=>{const y=h.server&&a.servers.get(h.server)?h.server:p;a.tabs.open({server:y,id:h.id},{focus:g===n.length-1})})},ze=r.createMemo(()=>{const n=new Set;for(const s of a.tabs.list())s.session&&n.add(s.session.id);return n}),pe=n=>{const s=ze();let p=0;for(const h of n)s.has(h.id)&&p++;return p},Se=n=>{const s=new Set(n.sessions.map(h=>h.id));let p=0;for(const h of a.tabs.list())h.session&&s.has(h.session.id)&&(a.tabs.close(h.key),p++);a.toast.show({variant:p>0?"success":"default",title:p>0?`Closed ${p} tab(s) from "${n.name}"`:`No open tabs in "${n.name}"`})},Oe=n=>{var h,g,y,_,S;if(!n.session)return;const s=((h=a.servers.get(n.session.server.id))==null?void 0:h.data)??((g=a.servers.get(M()))==null?void 0:g.data),p=s==null?void 0:s.session.get(n.session.id);return{server:n.session.server.id,id:n.session.id,title:((y=p==null?void 0:p.title)==null?void 0:y.trim())||n.session.id,directory:((_=n.session.location)==null?void 0:_.directory)||((S=p==null?void 0:p.location)==null?void 0:S.directory)||""}},ne=()=>{const n=[],s=new Set;for(const p of a.tabs.list()){const h=Oe(p);!h||s.has(h.id)||(s.add(h.id),n.push(h))}return n},$e=n=>{if(n.length===0)return"Tab group";const s=new Set(n.map(p=>p.directory).filter(Boolean));if(s.size===1){const h=[...s][0].split("/").filter(Boolean).pop();if(h)return h}return n[0].title.slice(0,40)||"Tab group"},Be=(n,s)=>{const p=n.trim();if(!p||s.length===0)return!1;const h=Ne[a.stores.bookmarks.value.groups.length%Ne.length].id,g={id:`grp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:p,color:h,updatedAt:Date.now(),sessions:s.map(y=>({...y}))};return a.stores.bookmarks.update(y=>{y.groups.unshift(g)}),a.toast.show({variant:"success",title:`Saved tab group "${g.name}"`,description:`${s.length} session${s.length===1?"":"s"}`}),!0},Te=(n,s)=>{if(s.length===0)return;let p="",h=0;a.stores.bookmarks.update(g=>{const y=g.groups.find(S=>S.id===n);if(!y)return;p=y.name;const _=new Set(y.sessions.map(S=>S.id));for(const S of s)_.has(S.id)||(y.sessions.push({...S}),_.add(S.id),h++);y.updatedAt=Date.now()}),p&&a.toast.show({variant:"success",title:`Updated "${p}"`,description:h>0?`Added ${h} session(s)`:"All selected sessions were already in this group"})},[lt,Gt]=r.createSignal(null),Me=()=>Gt(null);let je,Ge,ct;const pn=n=>{const s=a.stores.bookmarks.value.groups,p=n.sessions.length,h=n.sessions.every(_=>W(_.id)),g=Math.min(n.x,Math.max(8,window.innerWidth-270)),y=Math.min(n.y,Math.max(8,window.innerHeight-320));return(()=>{var _=Ps(),S=_.firstChild,D=S.firstChild,q=D.nextSibling;q.nextSibling;var $=S.nextSibling;$.firstChild;var se=$.nextSibling,Q=se.nextSibling,We=Q.firstChild;return _.$$contextmenu=L=>L.preventDefault(),e.setStyleProperty(_,"left",`${g}px`),e.setStyleProperty(_,"top",`${y}px`),e.insert(S,p,D),e.insert(S,p===1?"session":"sessions",q),$.$$click=()=>{const L=n.sessions,Y=n.onDone;Me(),n.source==="dialog"&&a.dialogs.active()&&Ge?Ge(L,Y):(n.source==="pane"||a.stores.explorer.value.open)&&ct?ct(L,Y):(Ye("bookmarks",L),Y==null||Y())},e.insert($,e.createComponent(a.ui.Icon,{name:"plus",size:"small"}),null),e.insert(_,e.createComponent(r.Show,{get when(){return s.length>0},get children(){return[Ds(),zs(),e.createComponent(r.For,{each:s,children:L=>(()=>{var Y=Bs(),H=Y.firstChild,ye=H.firstChild,xe=ye.nextSibling,_e=H.nextSibling;return Y.$$click=()=>{var ue;Te(L.id,n.sessions),(ue=n.onDone)==null||ue.call(n),Me()},e.insert(xe,()=>L.name),e.insert(_e,()=>L.sessions.length),e.effect(ue=>e.setStyleProperty(ye,"background",St(L.color))),Y})()})]}}),se),e.insert(_,e.createComponent(r.Show,{get when(){return n.showOpenAction},get children(){var L=Ms(),Y=L.firstChild;return Y.firstChild,L.$$click=()=>{var H;G(n.sessions,!1),(H=n.onDone)==null||H.call(n),Me()},e.insert(Y,p>1?`${p} sessions`:"session",null),L}}),Q),e.insert(_,e.createComponent(r.Show,{get when(){return e.memo(()=>!!(n.showCloseTabsAction&&n.tabKeys))()&&n.tabKeys.length>0},get children(){var L=As(),Y=L.firstChild,H=Y.firstChild,ye=H.nextSibling;return ye.nextSibling,L.$$click=()=>{var xe;for(const _e of n.tabKeys??[])a.tabs.close(_e);(xe=n.onDone)==null||xe.call(n),Me()},e.insert(Y,()=>n.tabKeys.length,ye),L}}),Q),Q.$$click=()=>{O(n.sessions.map(L=>L.id),!h),Me()},e.insert(We,h?"Mark as To be continued":"Mark as Done"),_})()},[Ke,Ue]=r.createSignal(new Set);let dt;r.createEffect(()=>{const n=Ke();document.querySelectorAll("[data-titlebar-tab-slot][data-tab-key]").forEach(p=>{const h=p.dataset.tabKey;h&&n.has(h)?p.setAttribute("data-oss-tab-selected","true"):p.removeAttribute("data-oss-tab-selected")})});const un=n=>{var p;const s=n.target;lt()&&!((p=s==null?void 0:s.closest)!=null&&p.call(s,".oss-ctx-menu"))&&Me()},mn=n=>{var g,y,_;if(n.button!==0)return;const s=n.target,p=(g=s==null?void 0:s.closest)==null?void 0:g.call(s,"[data-titlebar-tab-slot][data-tab-key]");if(!p){Ke().size>0&&!((y=s==null?void 0:s.closest)!=null&&y.call(s,".oss-ctx-menu"))&&Ue(new Set);return}const h=p.dataset.tabKey;if(h)if(n.ctrlKey||n.metaKey)n.preventDefault(),n.stopPropagation(),Ue(S=>{const D=new Set(S);return D.has(h)?D.delete(h):D.add(h),D}),dt=h;else if(n.shiftKey){n.preventDefault(),n.stopPropagation();const S=a.tabs.list().map(se=>se.key),D=dt??((_=a.tabs.list().find(se=>se.active))==null?void 0:_.key)??h,q=S.indexOf(D),$=S.indexOf(h);if(q!==-1&&$!==-1){const[se,Q]=q<=$?[q,$]:[$,q];Ue(new Set(S.slice(se,Q+1)))}else Ue(new Set([h]));dt=h}else Ke().size>0&&Ue(new Set),dt=h},fn=n=>{var q;const s=n.target,p=(q=s==null?void 0:s.closest)==null?void 0:q.call(s,"[data-titlebar-tab-slot][data-tab-key]");if(!p)return;const h=p.dataset.tabKey;if(!h)return;const g=Ke(),y=g.size>0&&g.has(h)?[...g]:n.ctrlKey||n.metaKey||n.shiftKey?[h]:[];if(y.length===0)return;const _=new Map(a.tabs.list().map($=>[$.key,$])),S=[],D=[];for(const $ of y){const se=_.get($),Q=se?Oe(se):void 0;Q&&(S.push(Q),D.push($))}S.length!==0&&(n.preventDefault(),n.stopPropagation(),Gt({x:n.clientX,y:n.clientY,source:"tabbar",sessions:S,tabKeys:D,showCloseTabsAction:!0,onDone:()=>Ue(new Set)}))},gn=n=>{n.key==="Escape"&&lt()&&Me()};document.addEventListener("pointerdown",un,!0),document.addEventListener("click",mn,!0),document.addEventListener("contextmenu",fn,!0),document.addEventListener("keydown",gn,!0),r.onCleanup(()=>{document.removeEventListener("pointerdown",un,!0),document.removeEventListener("click",mn,!0),document.removeEventListener("contextmenu",fn,!0),document.removeEventListener("keydown",gn,!0)});function hn(n){var qn,Fn;const s=a.ui,p=n.variant==="dialog",h=()=>{var t;return(t=a.sessions.current())==null?void 0:t.directory},[g,y]=r.createSignal(n.initialView??"sessions"),[_,S]=r.createSignal(""),[D,q]=r.createSignal(""),[$,se]=r.createSignal(!1),[Q,We]=r.createSignal(!1),[L,Y]=r.createSignal(!1),[H,ye]=r.createSignal("tbc"),[xe,_e]=r.createSignal(500),[ue,He]=r.createSignal(null),[me,pt]=r.createSignal(!0),[_t,R]=r.createSignal(!1),[ie,Ie]=r.createSignal(!1),[ae,Ae]=r.createSignal(null),[It,we]=r.createSignal(null),[ve,le]=r.createSignal(void 0),[fe,ce]=r.createSignal(void 0),[Ve,Xe]=r.createSignal(void 0),[T,F]=r.createSignal(new Set),[Yt,xn]=r.createSignal(void 0),[Wt,wn]=r.createSignal(!1),[us,Cn]=r.createSignal(!1),[Sn,Ht]=r.createSignal([]),[ms,Ee]=r.createSignal({}),[Vt,$n]=r.createSignal("auto"),[_n,ut]=r.createSignal(n.initialBookmarkDraft&&n.initialBookmarkDraft.length>0?{sessions:n.initialBookmarkDraft}:null),[Xt,In]=r.createSignal(n.initialBookmarkDraft&&n.initialBookmarkDraft.length>0?$e(n.initialBookmarkDraft):""),[Dn,Je]=r.createSignal(null),[Jt,Qt]=r.createSignal("");let oe,I,mt,Le=null,Dt=0,zt=0;const fs=()=>{queueMicrotask(()=>{const t=mt==null?void 0:mt.querySelector("input");t==null||t.focus({preventScroll:!0}),t==null||t.select()})},Qe=(t,o)=>{if(t.length===0){a.toast.show({variant:"default",title:"No sessions selected to bookmark"});return}In($e(t)),ut({sessions:t,onSaved:o}),fs()};(qn=n.registerInlineTrigger)==null||qn.call(n,Qe),r.onCleanup(()=>{p&&Ge===Qe?Ge=void 0:!p&&ct===Qe&&(ct=void 0)});const zn=r.createMemo(()=>{var i;const t=a.servers.get(M()),o=t==null?void 0:t.data,m=new Set,v=new Set;if(o){for(const c of o.session.active())m.add(o.session.root(c));for(const c of o.session.permission.sessions())v.add(o.session.root(c));for(const c of o.session.form.sessions())v.add(o.session.root(c))}const l=new Set;let d;for(const c of a.tabs.list()){const k=(i=c.session)==null?void 0:i.id;if(!k)continue;const b=o?o.session.root(k):k;l.add(b),c.active&&(d=b)}return{runningRoots:m,attentionRoots:v,openTabs:l,focusedSessionId:d}}),Mn=t=>{const o=zn();return o.attentionRoots.has(t)?"attention":o.runningRoots.has(t)?"running":o.focusedSessionId===t?"focused":o.openTabs.has(t)?"open":"idle"},Ce=r.createMemo(()=>{var t;return((t=ue())==null?void 0:t.items)??[]}),Mt=r.createMemo(()=>Go(Ce())),At=r.createMemo(()=>Yo(a.stores.bookmarks.value.groups)),gs=r.createMemo(()=>{const t=new Map;for(const o of Ce())t.set(o.sessionId,o.timeUpdated||o.timeCreated||0);return t}),hs=t=>{var d;const o=gs(),m=M(),v=(d=a.servers.get(m))==null?void 0:d.data,l=i=>{var b,z,K,P;const c=(z=((b=a.servers.get(i.server))==null?void 0:b.data)??v)==null?void 0:z.session.get(i.id),k=((K=c==null?void 0:c.time)==null?void 0:K.updated)??((P=c==null?void 0:c.time)==null?void 0:P.created)??0;return Math.max(k,o.get(i.id)??0)};return t.map((i,c)=>({s:i,idx:c,ts:l(i)})).sort((i,c)=>c.ts!==i.ts?c.ts-i.ts:c.idx-i.idx).map(i=>i.s)},vs=r.createMemo(()=>{const t=new Map;for(const o of At())for(const m of o.sessions){const v=t.get(m.id)??[];v.push({id:o.id,name:o.name,color:o.color}),t.set(m.id,v)}return t}),An=t=>e.createComponent(r.For,{get each(){return vs().get(t.sessionId)??[]},children:o=>(()=>{var m=Ts(),v=m.firstChild,l=v.nextSibling;return e.insert(l,()=>o.name),e.effect(d=>{var i=St(o.color),c=`Tab group: ${o.name}`,k=St(o.color);return i!==d.e&&e.setStyleProperty(m,"--oss-gcolor",d.e=i),c!==d.t&&e.setAttribute(m,"title",d.t=c),k!==d.a&&e.setStyleProperty(v,"background",d.a=k),d},{e:void 0,t:void 0,a:void 0}),m})()}),Pt=r.createMemo(()=>At().filter(t=>Uo(t,D(),$()))),Ze=()=>{const t=Pt(),o=Ve();return(o?t.find(m=>m.id===o):void 0)??t[0]};let Zt;r.createEffect(()=>{if(p)return;const t=zn().focusedSessionId;if(!t){Zt=void 0;return}if(Zt===t)return;const o=Ce().find(k=>k.sessionId===t);if(!o)return;Zt=t;const m=new Date(o.timeUpdated||o.timeCreated),v=String(m.getFullYear()).slice(-2),l=jt(m.getMonth()+1),d=jt(m.getDate()),i=[v,`${v}/${l}`,`${v}/${l}/${d}`];Ee(k=>{const b={...k};for(const z of i)b[z]=!0;return b}),le(t),ce(`ses:${t}`);const c=k=>{const b=I==null?void 0:I.querySelector(`[data-nav-id="ses:${t}"]`);b?b.scrollIntoView({block:"nearest"}):k<5&&requestAnimationFrame(()=>c(k+1))};requestAnimationFrame(()=>c(0))});const Z=r.createMemo(()=>{var v;const t=M(),o=(v=a.servers.get(t))==null?void 0:v.data,m=[];for(const l of a.tabs.list()){const d=Oe(l);if(!d)continue;const i=o==null?void 0:o.session.get(d.id),c=i==null?void 0:i.model,k=c?`${c.providerID}/${c.id}`:"";m.push({tabKey:l.key,session:d,active:l.active,lastModel:k})}return m}),bs=r.createMemo(()=>{const t=new Set,o=Mt();if(o.length===0)return t;const m=o[0];if(t.add(m.key),m.months.length>0){const v=m.months[0];t.add(v.key);for(const l of v.days.slice(0,2))t.add(l.key)}return t}),ge=t=>{const o=ms()[t];if(o!==void 0)return o;if(_().trim().length>0||ae()!==null)return!0;const m=Vt();return m==="expanded"?!0:m==="collapsed"?!1:bs().has(t)},Bt=t=>{const o=!ge(t);Ee(m=>({...m,[t]:o}))},Re=r.createMemo(()=>{const t=[];for(const o of Mt())if(ge(o.key)){for(const m of o.months)if(ge(m.key))for(const v of m.days)ge(v.key)&&t.push(...v.items)}return t}),et=r.createMemo(()=>{const t=ve(),o=Re();return(t?o.find(m=>m.sessionId===t):void 0)??o[0]??Ce()[0]}),en=r.createMemo(()=>{const t=T(),o=M();return g()==="openTabs"?Z().filter(m=>t.has(m.session.id)).map(m=>m.session):Ce().filter(m=>t.has(m.sessionId)).map(m=>({server:o,id:m.sessionId,title:m.title,directory:m.directory}))}),tt=(t,o=!1)=>{const m=g()==="openTabs"?Z().map(l=>l.session.id):Re().map(l=>l.sessionId),v=Yt();if(o&&v&&v!==t){const l=m.indexOf(v),d=m.indexOf(t);if(l!==-1&&d!==-1){const[i,c]=l<=d?[l,d]:[d,l];F(k=>{const b=new Set(k);for(const z of m.slice(i,c+1))b.add(z);return b}),xn(t);return}}F(l=>{const d=new Set(l);return d.has(t)?d.delete(t):d.add(t),d}),xn(t)},ft=t=>{t.length!==0&&F(o=>{const m=new Set(o);if(t.every(l=>m.has(l)))for(const l of t)m.delete(l);else for(const l of t)m.add(l);return m})},Pn=async(t,o,m,v,l,d,i)=>{var k;const c=++Dt;pt(!0),we(null);try{const b=h(),z=d?[...d.reasons.keys()]:v==="done"?l:void 0,K=!d&&v==="tbc"?l:void 0,P=await a.client.rpc(wt).search({query:t,directory:o&&b?b:void 0,includeArchived:m,onlySessionIds:z,excludeSessionIds:K,limit:i,offset:0});if(c!==Dt)return;He(P),(!ve()||!P.items.some(u=>u.sessionId===ve()))&&le((k=P.items[0])==null?void 0:k.sessionId)}catch(b){if(c!==Dt)return;we(b instanceof Error?b.message:String(b))}finally{c===Dt&&pt(!1)}};let tn;r.createEffect(()=>{const t=_(),o=Q(),m=L(),v=H(),l=a.stores.doneSessions.value.ids,d=ae(),i=xe();a.tabs.list().length,clearTimeout(tn),tn=setTimeout(()=>{Pn(t,o,m,v,l,d,i)},t?110:0)}),r.onCleanup(()=>clearTimeout(tn)),r.createEffect(()=>{const t=Wt(),o=et();if(!t||!o||g()!=="sessions"){Ht([]);return}const m=++zt;Cn(!0),a.client.rpc(wt).prompts({sessionId:o.sessionId}).then(v=>{if(m!==zt)return;Ht(v.prompts)}).catch(v=>{m===zt&&(Ht([]),we(v instanceof Error?v.message:String(v)))}).finally(()=>{m===zt&&Cn(!1)})});const nn=t=>{var m;const o=t??et();o&&(G([{id:o.sessionId}]),(m=n.onRequestClose)==null||m.call(n))},sn=()=>{var o;const t=en();t.length!==0&&(G(t),p||F(new Set),(o=n.onRequestClose)==null||o.call(n))},on=()=>{const t=en();t.length!==0&&Qe(t,()=>F(new Set))},Bn=async()=>{R(!0),we(null);try{await a.client.rpc(wt).refresh({}),await Pn(_(),Q(),L(),H(),a.stores.doneSessions.value.ids,ae(),xe())}catch(t){we(t instanceof Error?t.message:String(t))}finally{R(!1)}},Tn=async()=>{Ie(!0),we(null);try{const t=h(),o=await a.client.rpc(wt).findUnfinished({excludeSessionIds:a.stores.doneSessions.value.ids,directory:Q()&&t?t:void 0,includeArchived:L(),limit:120}),m=new Map;for(const v of o.matches)m.set(v.sessionId,v.reason);Ae({scanned:o.scanned,model:o.model,reasons:m}),y("sessions")}catch(t){we(t instanceof Error?t.message:String(t))}finally{Ie(!1)}},Kn=(t,o,m)=>{t.preventDefault(),t.stopPropagation();const v=T();let l,d;v.size>0&&v.has(o.id)?(l=en(),g()==="openTabs"&&(d=Z().filter(i=>v.has(i.session.id)).map(i=>i.tabKey))):(l=[o],m&&(d=[m])),Gt({x:t.clientX,y:t.clientY,source:p?"dialog":"pane",sessions:l,tabKeys:d,showOpenAction:g()==="sessions",showCloseTabsAction:g()==="openTabs",onDone:()=>F(new Set)})},En=r.createMemo(()=>{const t=[];for(const o of Mt()){const m=`node:${o.key}`,v=o.months.flatMap(d=>d.days.flatMap(i=>i.items.map(c=>c.sessionId))),l=o.months[0]?`node:${o.months[0].key}`:void 0;if(t.push({navId:m,kind:"node",nodeKey:o.key,parentNavId:void 0,firstChildNavId:l,sessionIds:v}),!!ge(o.key))for(const d of o.months){const i=`node:${d.key}`,c=d.days.flatMap(b=>b.items.map(z=>z.sessionId)),k=d.days[0]?`node:${d.days[0].key}`:void 0;if(t.push({navId:i,kind:"node",nodeKey:d.key,parentNavId:m,firstChildNavId:k,sessionIds:c}),!!ge(d.key))for(const b of d.days){const z=`node:${b.key}`,K=b.items.map(u=>u.sessionId),P=b.items[0]?`ses:${b.items[0].sessionId}`:void 0;if(t.push({navId:z,kind:"node",nodeKey:b.key,parentNavId:i,firstChildNavId:P,sessionIds:K}),!!ge(b.key))for(const u of b.items)t.push({navId:`ses:${u.sessionId}`,kind:"session",sessionId:u.sessionId,parentNavId:z,sessionIds:[u.sessionId]})}}}return t}),Tt=r.createMemo(()=>new Map(En().map(t=>[t.navId,t]))),Kt=r.createMemo(()=>g()==="sessions"?En().map(t=>t.navId):g()==="openTabs"?Z().map(t=>`ses:${t.session.id}`):g()==="bookmarks"?Pt().map(t=>`grp:${t.id}`):[]),qe=t=>{var o;ce(t),t.startsWith("ses:")?le(t.slice(4)):t.startsWith("grp:")&&Xe(t.slice(4)),(o=I==null?void 0:I.querySelector(`[data-nav-id="${t}"]`))==null||o.scrollIntoView({block:"nearest"})},nt=()=>{const t=fe(),o=Kt();if(t&&o.includes(t))return t;if(g()==="bookmarks"){const v=Ve();return v&&o.includes(`grp:${v}`)?`grp:${v}`:void 0}const m=ve();return m&&o.includes(`ses:${m}`)?`ses:${m}`:void 0},ks=t=>{if(!I)return;const o=I.getBoundingClientRect(),v=Array.from(I.querySelectorAll("[data-nav-id]")).filter(c=>{const k=c.getBoundingClientRect();return k.bottom>o.top+6&&k.top<o.bottom-6});if(v.length===0)return;const l=v.filter(c=>{const k=c.getBoundingClientRect();return k.top>=o.top-2&&k.bottom<=o.bottom+2}),d=l.length>0?l:v,i=t==="first"?d[0]:d[d.length-1];return(i==null?void 0:i.getAttribute("data-nav-id"))??void 0},Ln=t=>{if(!t||!I)return!1;const o=I.querySelector(`[data-nav-id="${t}"]`);if(!o)return!1;const m=I.getBoundingClientRect(),v=o.getBoundingClientRect();return v.bottom>m.top+4&&v.top<m.bottom-4},Rn=t=>{const o=Kt();if(o.length===0)return;const m=document.activeElement;m&&(m.tagName==="INPUT"||m.tagName==="TEXTAREA")&&(I==null||I.focus({preventScroll:!0}));const v=nt(),l=t>0&&Le==="down"||t>0&&!Ln(v)?"first":t<0&&Le==="up"||t<0&&!Ln(v)?"last":null;if(Le=null,l){const c=ks(l);if(c){qe(c);return}}const d=v?o.indexOf(v):-1,i=d===-1?t>0?0:o.length-1:(d+t+o.length)%o.length;qe(o[i])},rn=t=>{var d,i,c,k,b,z,K,P;const o=t.target,m=(o==null?void 0:o.tagName)==="INPUT"&&o.type!=="checkbox"&&o.type!=="button",v=(o==null?void 0:o.tagName)==="TEXTAREA",l=m||v;if(t.key==="Escape"){if(lt()){t.preventDefault(),t.stopPropagation(),Me();return}if(_n()){t.preventDefault(),t.stopPropagation(),ut(null);return}if(Dn()){t.preventDefault(),t.stopPropagation(),Je(null);return}if(g()==="bookmarks"&&D().trim().length>0){t.preventDefault(),t.stopPropagation(),q("");return}if(_().trim().length>0){t.preventDefault(),t.stopPropagation(),S("");return}return}if(!((d=o==null?void 0:o.closest)!=null&&d.call(o,".oss-inline-box"))){if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="f"){t.preventDefault(),t.stopPropagation();const u=oe==null?void 0:oe.querySelector(".oss-search-wrap input");u==null||u.focus(),u==null||u.select();return}if(t.ctrlKey&&!t.altKey&&!t.metaKey&&t.key==="Tab"){t.preventDefault(),t.stopPropagation(),(i=t.stopImmediatePropagation)==null||i.call(t);const u=["sessions","openTabs","bookmarks"],f=u.indexOf(g()),x=u[(f+(t.shiftKey?-1:1)+u.length)%u.length];F(new Set),y(x),queueMicrotask(()=>{if(!oe)return;const B=document.activeElement;(!B||!oe.contains(B))&&(I??oe).focus({preventScroll:!0})});return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="r"){t.preventDefault(),t.stopPropagation(),Bn();return}if(t.altKey&&!t.ctrlKey&&!t.metaKey){const u=t.key.toLowerCase();if(u==="1"){t.preventDefault(),t.stopPropagation(),F(new Set),y("sessions");return}if(u==="2"){t.preventDefault(),t.stopPropagation(),F(new Set),y("openTabs");return}if(u==="3"){t.preventDefault(),t.stopPropagation(),F(new Set),y("bookmarks");return}if(u==="w"){t.preventDefault(),t.stopPropagation(),F(new Set),y(f=>f==="sessions"?"openTabs":f==="openTabs"?"bookmarks":"sessions");return}if(u==="b"){t.preventDefault(),t.stopPropagation(),Qe(ne());return}if(u==="u"){t.preventDefault(),t.stopPropagation(),ae()?Ae(null):Tn();return}if(u==="l"&&g()==="sessions"){(((c=ue())==null?void 0:c.total)??0)>Ce().length&&(t.preventDefault(),t.stopPropagation(),_e(f=>f+500));return}if(u==="s"){t.preventDefault(),t.stopPropagation(),ye(f=>f==="tbc"?"all":f==="all"?"done":"tbc");return}if(u==="p"&&h()){t.preventDefault(),t.stopPropagation(),We(f=>!f);return}if(u==="h"){t.preventDefault(),t.stopPropagation(),Y(f=>!f);return}if(u==="e"){t.preventDefault(),t.stopPropagation(),Ee({}),$n(f=>f==="expanded"?"collapsed":"expanded");return}if(u==="i"&&g()==="sessions"){if(t.preventDefault(),t.stopPropagation(),p)wn(f=>!f);else{const f=et();f&&vn({id:f.sessionId,title:f.title,directory:f.directory})}return}if(u==="g"&&T().size>0){t.preventDefault(),t.stopPropagation(),on();return}if(u==="m"&&T().size>0){t.preventDefault(),t.stopPropagation(),O([...T()],!0),F(new Set);return}if(u==="t"&&T().size>0){t.preventDefault(),t.stopPropagation(),O([...T()],!1),F(new Set);return}if(u==="c"){if(g()==="bookmarks"){const f=Ze();f&&(t.preventDefault(),t.stopPropagation(),Se(f));return}if(g()==="openTabs"&&T().size>0){t.preventDefault(),t.stopPropagation();const f=T();for(const x of Z())f.has(x.session.id)&&a.tabs.close(x.tabKey);F(new Set);return}}if((u==="="||u==="+")&&g()==="bookmarks"){const f=Ze();f&&(t.preventDefault(),t.stopPropagation(),Te(f.id,ne()));return}if(u==="0"&&T().size>0){t.preventDefault(),t.stopPropagation(),F(new Set);return}}if(t.key==="F2"&&g()==="bookmarks"){const u=Ze();u&&(t.preventDefault(),t.stopPropagation(),Je(u.id),Qt(u.name));return}if(t.key==="Delete"&&!l&&g()==="bookmarks"){const u=Ze();u&&(t.preventDefault(),t.stopPropagation(),a.stores.bookmarks.update(f=>{f.groups=f.groups.filter(x=>x.id!==u.id)}));return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="a"&&!l){const u=g()==="sessions"?Re().map(f=>f.sessionId):g()==="openTabs"?Z().map(f=>f.session.id):[];u.length>0&&(t.preventDefault(),t.stopPropagation(),ft(u));return}if(t.key==="ArrowLeft"&&!l&&g()==="sessions"){const u=nt(),f=u?Tt().get(u):void 0;if(!f)return;t.preventDefault(),t.stopPropagation(),f.kind==="node"&&f.nodeKey&&ge(f.nodeKey)?Ee(x=>({...x,[f.nodeKey]:!1})):f.parentNavId&&qe(f.parentNavId);return}if(t.key==="ArrowRight"&&!l&&g()==="sessions"){const u=nt(),f=u?Tt().get(u):void 0;if(!f)return;t.preventDefault(),t.stopPropagation(),f.kind==="node"&&f.nodeKey&&(ge(f.nodeKey)?f.firstChildNavId&&qe(f.firstChildNavId):Ee(x=>({...x,[f.nodeKey]:!0})));return}if(t.key==="PageDown"){if(I){t.preventDefault(),t.stopPropagation();const u=Math.max(100,I.clientHeight-40);I.scrollTop=Math.min(I.scrollHeight-I.clientHeight,I.scrollTop+u),Le="down";const f=document.activeElement;f&&(f.tagName==="INPUT"||f.tagName==="TEXTAREA")&&I.focus({preventScroll:!0})}return}if(t.key==="PageUp"){if(I){t.preventDefault(),t.stopPropagation();const u=Math.max(100,I.clientHeight-40);I.scrollTop=Math.max(0,I.scrollTop-u),Le="up";const f=document.activeElement;f&&(f.tagName==="INPUT"||f.tagName==="TEXTAREA")&&I.focus({preventScroll:!0})}return}if(t.key==="ArrowDown"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="n"){t.preventDefault(),t.stopPropagation(),Rn(1);return}if(t.key==="ArrowUp"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="p"){t.preventDefault(),t.stopPropagation(),Rn(-1);return}if(t.key==="Home"&&!l){const u=Kt();u.length>0&&(t.preventDefault(),t.stopPropagation(),Le=null,qe(u[0]));return}if(t.key==="End"&&!l){const u=Kt();u.length>0&&(t.preventDefault(),t.stopPropagation(),Le=null,qe(u[u.length-1]));return}if(t.code==="Space"&&(!l||t.ctrlKey||t.metaKey)){if(g()==="sessions"){const u=nt(),f=u?Tt().get(u):void 0;if((f==null?void 0:f.kind)==="node"){t.preventDefault(),t.stopPropagation(),ft(f.sessionIds);return}const x=(f==null?void 0:f.sessionId)??ve()??((k=Re()[0])==null?void 0:k.sessionId);x&&(t.preventDefault(),t.stopPropagation(),tt(x,t.shiftKey));return}if(g()==="openTabs"){const u=nt(),f=u!=null&&u.startsWith("ses:")?u.slice(4):ve()??((b=Z()[0])==null?void 0:b.session.id);f&&(t.preventDefault(),t.stopPropagation(),tt(f,t.shiftKey))}return}if(t.key==="Enter"&&!t.isComposing){if(t.preventDefault(),t.stopPropagation(),g()==="bookmarks"){const u=Ze();u&&(G(u.sessions,t.shiftKey),(z=n.onRequestClose)==null||z.call(n));return}if(g()==="sessions"){const u=nt(),f=u?Tt().get(u):void 0;if((f==null?void 0:f.kind)==="node"&&f.nodeKey&&T().size===0){Bt(f.nodeKey);return}}if(T().size>0)sn();else if(g()==="openTabs"){const u=ve()??((K=Z()[0])==null?void 0:K.session.id),f=Z().find(x=>x.session.id===u);f&&(a.tabs.focus(f.tabKey),(P=n.onRequestClose)==null||P.call(n))}else nn()}}};if(p){document.addEventListener("keydown",rn,!0),r.onCleanup(()=>document.removeEventListener("keydown",rn,!0));const t=()=>{if(!oe||!oe.isConnected)return!1;const v=oe.closest("[data-dialog-layer]");if(!v)return!1;const l=document.querySelectorAll("[data-dialog-layer]");return l.length>0&&l[l.length-1]===v},o=v=>{if(!t())return;const l=oe==null?void 0:oe.closest('[data-slot="dialog-content"]');if(!l)return;const d=v.target;d instanceof Node&&(l.contains(d)||d instanceof Element&&d.closest(".oss-ctx-menu"))||(v.stopImmediatePropagation(),queueMicrotask(()=>{if(!t())return;const i=(I&&I.isConnected?I:oe)??l.querySelector("input, button");i==null||i.focus({preventScroll:!0})}))},m=v=>{t()&&(v.preventDefault(),v.stopImmediatePropagation())};document.addEventListener("focusin",o,!0),document.addEventListener("interactOutside.focusOutside",m,!0),r.onCleanup(()=>{document.removeEventListener("focusin",o,!0),document.removeEventListener("interactOutside.focusOutside",m,!0)})}return(Fn=n.renderFooterActions)==null||Fn.call(n,{viewMode:g,checkedCount:()=>T().size,selectedItem:et,showPrompts:Wt,togglePrompts:()=>wn(t=>!t),openSelected:()=>nn(),openChecked:sn}),(()=>{var t=to(),o=t.firstChild,m=o.firstChild;e.addEventListener(t,"keydown",p?void 0:rn,!0);var v=oe;return typeof v=="function"?e.use(v,t):oe=t,e.className(t,p?"oss-root":"oss-pane-root"),e.insert(m,e.createComponent(s.Button,{size:"small",get variant(){return g()==="sessions"?"contrast":"ghost"},icon:"calendar",onClick:()=>{F(new Set),y("sessions")},get children(){return[p?"Sessions (YY/MM/DD)":"Sessions",Ks()]}}),null),e.insert(m,e.createComponent(s.Button,{size:"small",get variant(){return g()==="openTabs"?"contrast":"ghost"},icon:"sessions-stack",onClick:()=>{F(new Set),y("openTabs")},get children(){return[e.memo(()=>p?`Open tabs (${Z().length})`:`Open (${Z().length})`),Es()]}}),null),e.insert(m,e.createComponent(s.Button,{size:"small",get variant(){return g()==="bookmarks"?"contrast":"ghost"},icon:"pin",onClick:()=>{F(new Set),y("bookmarks")},get children(){return[e.memo(()=>`Labels (${At().length})`),Ls()]}}),null),e.insert(o,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"plus",onClick:()=>Qe(ne()),get children(){return[e.memo(()=>p?`Bookmark all open (${ne().length})`:`Bookmark (${ne().length})`),Rs()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return _n()},children:l=>(()=>{var d=no(),i=d.firstChild,c=i.firstChild,k=c.nextSibling;k.nextSibling;var b=i.nextSibling,z=mt;return typeof z=="function"?e.use(z,d):mt=d,e.insert(i,()=>l().sessions.length,k),e.insert(b,e.createComponent(s.TextInput,{label:"Tab group name",placeholder:"Group name (e.g. vedAH-svara)",get value(){return Xt()},onInput:In,onSubmit:K=>{var P,u;Be(K,l().sessions)&&((u=(P=l()).onSaved)==null||u.call(P),ut(null))},autofocus:!0})),e.insert(d,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!Xt().trim()},onClick:()=>{var K,P;Be(Xt(),l().sessions)&&((P=(K=l()).onSaved)==null||P.call(K),ut(null))},get children(){return["Save",at()]}}),null),e.insert(d,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>ut(null),get children(){return["Cancel",Ct()]}}),null),d})()}),null),e.insert(t,e.createComponent(r.Show,{get when(){return g()==="sessions"},get children(){return[(()=>{var l=Gs(),d=l.firstChild,i=d.nextSibling;return e.insert(d,e.createComponent(s.TextInput,{label:"Search sessions and prompts",placeholder:p?"Search titles, prompts, folder, or ses_... ID (Ctrl+F)":"Search titles & prompts… (Ctrl+F)",type:"search",get value(){return _()},onInput:c=>{Ee({}),_e(500),S(c)},autofocus:p})),e.insert(i,e.createComponent(s.Button,{size:"small",get variant(){return ae()?"contrast":"neutral"},icon:"bolt",get busy(){return ie()},onClick:()=>void Tn(),get children(){return[p?"Find unfinished (LLM)":"Unfinished",Zn()]}}),null),e.insert(i,e.createComponent(s.Button,{size:"small",get variant(){return H()==="tbc"?"contrast":"neutral"},icon:"checklist",onClick:()=>ye(c=>c==="tbc"?"all":c==="all"?"done":"tbc"),get children(){return[e.memo(()=>e.memo(()=>H()==="tbc")()?"TBC":H()==="done"?"Done":"All"),qs()]}}),null),e.insert(i,e.createComponent(r.Show,{get when(){return h()},get children(){return e.createComponent(s.Button,{size:"small",get variant(){return Q()?"contrast":"neutral"},icon:"folder",onClick:()=>We(c=>!c),get children(){return[e.memo(()=>Q()?"Folder":"All dirs"),Fs()]}})}}),null),e.insert(i,e.createComponent(s.Button,{size:"small",get variant(){return L()?"contrast":"neutral"},icon:"archive",onClick:()=>Y(c=>!c),get children(){return[e.memo(()=>L()?"Arch: on":"Arch: off"),Ns()]}}),null),e.insert(i,e.createComponent(s.Button,{size:"small",variant:"ghost",get icon(){return Vt()==="expanded"?"collapse":"expand"},onClick:()=>{Ee({}),$n(c=>c==="expanded"?"collapsed":"expanded")},get children(){return[e.memo(()=>Vt()==="expanded"?"Collapse":"Expand"),Os()]}}),null),e.insert(i,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"refresh",get busy(){return _t()},onClick:()=>void Bn(),get children(){return[p?"Refresh":"",js()]}}),null),l})(),e.createComponent(r.Show,{get when(){return ae()},children:l=>(()=>{var d=so(),i=d.firstChild,c=i.firstChild,k=c.nextSibling,b=k.nextSibling,z=b.nextSibling;return z.nextSibling,e.insert(k,()=>l().reasons.size),e.insert(i,()=>l().scanned,z),e.insert(d,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Ae(null),get children(){return["Clear",Zn()]}}),null),d})()}),e.createComponent(r.Show,{get when(){return T().size>0},get children(){var l=ns(),d=l.firstChild,i=d.firstChild;return e.insert(i,()=>T().size),e.insert(l,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:sn,get children(){return["Open ",e.memo(()=>T().size),at()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"pin",onClick:on,get children(){return["Group",es()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"circle-check",onClick:()=>{O([...T()],!0),F(new Set)},get children(){return["Done",Us()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"clock",onClick:()=>{O([...T()],!1),F(new Set)},get children(){return["TBC",Ys()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>F(new Set),get children(){return["Clear",ts()]}}),null),l}}),(()=>{var l=Ws(),d=l.firstChild,i=d.nextSibling;return e.insert(d,e.createComponent(r.Show,{get when(){return ue()},fallback:"Indexing…",children:c=>p?`Showing ${c().items.length} of ${c().total} matches (${c().indexedSessions} sessions · ${c().indexedPrompts} user prompts · ${U().size} done)`:`${c().items.length}/${c().total} · ${c().indexedPrompts} prompts · ${U().size} done`})),e.insert(i,e.createComponent(r.Show,{get when(){return Re().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>ft(Re().map(c=>c.sessionId)),get children(){return[e.memo(()=>Re().every(c=>T().has(c.sessionId))?"None":"Select all"),ss()]}})}}),null),e.insert(i,e.createComponent(r.Show,{get when(){return me()},get children(){return e.createComponent(s.Loader,{size:"small"})}}),null),l})(),e.createComponent(r.Show,{get when(){return It()},children:l=>(()=>{var d=oo();return d.firstChild,e.insert(d,l,null),d})()}),(()=>{var l=Qs(),d=l.firstChild,i=I;return typeof i=="function"?e.use(i,d):I=d,e.insert(d,e.createComponent(r.Show,{get when(){return!me()||Ce().length>0},get fallback(){return(()=>{var c=Ft();return e.insert(c,e.createComponent(s.Loader,{size:"normal"})),c})()},get children(){return e.createComponent(r.Show,{get when(){return Ce().length>0},get fallback(){return ro()},get children(){return[e.createComponent(r.For,{get each(){return Mt()},children:c=>{const k=()=>ge(c.key);return(()=>{var b=is(),z=b.firstChild,K=z.firstChild,P=K.firstChild,u=P.firstChild,f=P.nextSibling,x=f.nextSibling;return K.$$click=()=>{ce(`node:${c.key}`),Bt(c.key)},K.addEventListener("mouseenter",()=>ce(`node:${c.key}`)),e.insert(K,e.createComponent(s.Icon,{get name(){return k()?"chevron-down":"chevron-right"},size:"small"}),P),e.insert(P,()=>c.yy,u),e.insert(f,()=>c.fullYear),e.insert(x,()=>c.count),e.insert(b,e.createComponent(r.Show,{get when(){return k()},get children(){var B=dn();return e.insert(B,e.createComponent(r.For,{get each(){return c.months},children:E=>{const X=()=>ge(E.key);return(()=>{var V=is(),J=V.firstChild,w=J.firstChild,de=w.firstChild,Et=de.firstChild,gt=de.nextSibling,Lt=gt.nextSibling;return w.$$click=()=>{ce(`node:${E.key}`),Bt(E.key)},w.addEventListener("mouseenter",()=>ce(`node:${E.key}`)),e.insert(w,e.createComponent(s.Icon,{get name(){return X()?"chevron-down":"chevron-right"},size:"small"}),de),e.insert(de,()=>E.key,Et),e.insert(gt,()=>E.monthName),e.insert(Lt,()=>E.count),e.insert(V,e.createComponent(r.Show,{get when(){return X()},get children(){var be=dn();return e.insert(be,e.createComponent(r.For,{get each(){return E.days},children:ee=>{const ht=()=>ge(ee.key),an=()=>ee.items.map(vt=>vt.sessionId);return(()=>{var vt=io(),ys=vt.firstChild,Rt=ys.firstChild,st=Rt.nextSibling,ln=st.firstChild,Nn=ln.nextSibling,xs=Nn.nextSibling;return Rt.addEventListener("change",()=>ft(an())),st.$$click=()=>{ce(`node:${ee.key}`),Bt(ee.key)},st.addEventListener("mouseenter",()=>ce(`node:${ee.key}`)),e.insert(st,e.createComponent(s.Icon,{get name(){return ht()?"chevron-down":"chevron-right"},size:"small"}),ln),e.insert(ln,()=>ee.key),e.insert(Nn,()=>ee.weekday),e.insert(xs,()=>ee.items.length),e.insert(vt,e.createComponent(r.Show,{get when(){return ht()},get children(){var he=dn();return e.insert(he,e.createComponent(r.For,{get each(){return ee.items},children:A=>{const De=()=>Mn(A.sessionId),bt=()=>ds(A.lastModel),kt=()=>W(A.sessionId),ws=()=>{var ke;return(ke=ae())==null?void 0:ke.reasons.get(A.sessionId)},Cs=()=>({server:M(),id:A.sessionId,title:A.title,directory:A.directory});return(()=>{var ke=go(),On=ke.firstChild,jn=On.firstChild,qt=On.nextSibling,Gn=qt.firstChild,ot=Gn.firstChild,yt=ot.firstChild,Ss=ot.nextSibling,Pe=Gn.nextSibling,cn=Pe.firstChild,rt=cn.nextSibling,$s=rt.firstChild,_s=qt.nextSibling,xt=_s.firstChild,Un=xt.firstChild;return ke.$$contextmenu=C=>Kn(C,Cs()),ke.addEventListener("mouseenter",()=>{ce(`ses:${A.sessionId}`),le(A.sessionId)}),jn.$$click=C=>{C.stopPropagation(),tt(A.sessionId,C.shiftKey)},qt.$$click=C=>{if(C.shiftKey||C.ctrlKey||C.metaKey){C.preventDefault(),tt(A.sessionId,C.shiftKey);return}nn(A)},e.insert(ot,e.createComponent(r.Show,{get when(){return De()==="running"},get children(){var C=as();return C.firstChild,e.insert(C,e.createComponent(s.Icon,{name:"bolt",size:"small"}),null),C}}),yt),e.insert(ot,e.createComponent(r.Show,{get when(){return De()==="attention"},get children(){var C=ao();return C.firstChild,e.insert(C,e.createComponent(s.Icon,{name:"circle-exclamation",size:"small"}),null),C}}),yt),e.insert(ot,e.createComponent(r.Show,{get when(){return De()==="focused"},get children(){var C=ls();return C.firstChild,e.insert(C,e.createComponent(s.Icon,{name:"status-active",size:"small"}),null),C}}),yt),e.insert(ot,e.createComponent(r.Show,{get when(){return De()==="open"},get children(){var C=lo();return C.firstChild,e.insert(C,e.createComponent(s.Icon,{name:"eye",size:"small"}),null),C}}),yt),e.insert(yt,()=>A.title),e.insert(Ss,()=>Nt(A.timeUpdated)),e.insert(Pe,e.createComponent(An,{get sessionId(){return A.sessionId}}),cn),e.insert(cn,()=>Ot(A.directory)),e.insert(Pe,e.createComponent(r.Show,{get when(){return De()==="running"},get children(){return co()}}),rt),e.insert(Pe,e.createComponent(r.Show,{get when(){return De()==="attention"},get children(){return po()}}),rt),e.insert(Pe,e.createComponent(r.Show,{get when(){return ws()},children:C=>(()=>{var it=ho();return it.firstChild,e.insert(it,C,null),it})()}),rt),e.insert(Pe,e.createComponent(r.Show,{get when(){return bt()},get children(){var C=cs();return e.insert(C,bt),e.effect(()=>e.setAttribute(C,"title",A.lastModel)),C}}),rt),e.insert(rt,()=>A.promptCount,$s),e.insert(Pe,e.createComponent(r.Show,{get when(){return A.archived},get children(){return uo()}}),null),e.insert(Pe,e.createComponent(r.Show,{get when(){return A.outcome==="failed"},get children(){return mo()}}),null),e.insert(qt,e.createComponent(r.Show,{get when(){return e.memo(()=>!!A.snippet)()&&_().trim().length>0},get children(){var C=fo();return e.insert(C,()=>A.snippet),C}}),null),xt.$$click=C=>{C.stopPropagation(),O([A.sessionId],!kt())},e.insert(xt,e.createComponent(s.Icon,{get name(){return kt()?"circle-check":"clock"},size:"small"}),Un),e.insert(Un,()=>kt()?"Done":"TBC"),e.effect(C=>{var Jn,Qn;var it=`ses:${A.sessionId}`,Yn=A.sessionId,Wn=fe()===`ses:${A.sessionId}`||!((Jn=fe())!=null&&Jn.startsWith("node:"))&&((Qn=et())==null?void 0:Qn.sessionId)===A.sessionId?"true":"false",Hn=T().has(A.sessionId)?"true":"false",Vn=`oss-status-btn ${kt()?"oss-status-done":""}`,Xn=kt()?"Marked Done — click to set To be continued":"To be continued — click to mark Done";return it!==C.e&&e.setAttribute(ke,"data-nav-id",C.e=it),Yn!==C.t&&e.setAttribute(ke,"data-session-id",C.t=Yn),Wn!==C.a&&e.setAttribute(ke,"data-active",C.a=Wn),Hn!==C.o&&e.setAttribute(ke,"data-checked",C.o=Hn),Vn!==C.i&&e.className(xt,C.i=Vn),Xn!==C.n&&e.setAttribute(xt,"title",C.n=Xn),C},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),e.effect(()=>jn.checked=T().has(A.sessionId)),ke})()}})),he}}),null),e.effect(he=>{var A=`Select all ${ee.items.length} sessions on ${ee.key}`,De=`node:${ee.key}`,bt=fe()===`node:${ee.key}`?"true":"false";return A!==he.e&&e.setAttribute(Rt,"title",he.e=A),De!==he.t&&e.setAttribute(st,"data-nav-id",he.t=De),bt!==he.a&&e.setAttribute(st,"data-active",he.a=bt),he},{e:void 0,t:void 0,a:void 0}),e.effect(()=>Rt.checked=an().length>0&&an().every(he=>T().has(he))),vt})()}})),be}}),null),e.effect(be=>{var ee=`node:${E.key}`,ht=fe()===`node:${E.key}`?"true":"false";return ee!==be.e&&e.setAttribute(w,"data-nav-id",be.e=ee),ht!==be.t&&e.setAttribute(w,"data-active",be.t=ht),be},{e:void 0,t:void 0}),V})()}})),B}}),null),e.effect(B=>{var E=`node:${c.key}`,X=fe()===`node:${c.key}`?"true":"false";return E!==B.e&&e.setAttribute(K,"data-nav-id",B.e=E),X!==B.t&&e.setAttribute(K,"data-active",B.t=X),B},{e:void 0,t:void 0}),b})()}}),e.createComponent(r.Show,{get when(){var c;return(((c=ue())==null?void 0:c.total)??0)>Ce().length},get children(){var c=Vs();return e.insert(c,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"arrow-down-to-line",onClick:()=>_e(k=>k+500),get children(){return["Load 500 more (",e.memo(()=>{var k;return(((k=ue())==null?void 0:k.total)??0)-Ce().length})," remaining)",Hs()]}})),c}})]}})}})),e.insert(l,e.createComponent(r.Show,{get when(){return p&&Wt()},get children(){var c=Js(),k=c.firstChild;return e.insert(k,()=>{var b;return((b=et())==null?void 0:b.title)??"Prompts"}),e.insert(c,e.createComponent(r.Show,{get when(){return!us()},get fallback(){return(()=>{var b=Ft();return e.insert(b,e.createComponent(s.Loader,{size:"small"})),b})()},get children(){var b=Xs();return e.insert(b,e.createComponent(r.Show,{get when(){return Sn().length>0},get fallback(){return vo()},get children(){return e.createComponent(r.For,{get each(){return Sn()},children:z=>(()=>{var K=bo(),P=K.firstChild,u=P.nextSibling;return e.insert(P,()=>Nt(z.timeCreated)),e.insert(u,()=>z.text),K})()})}})),b}}),null),c}}),null),l})()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return g()==="openTabs"},get children(){return[(()=>{var l=Zs();return l.firstChild,e.insert(l,e.createComponent(r.Show,{get when(){return Z().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>ft(Z().map(d=>d.session.id)),get children(){return[e.memo(()=>Z().every(d=>T().has(d.session.id))?"Unselect all":"Select all"),ss()]}})}}),null),l})(),e.createComponent(r.Show,{get when(){return T().size>0},get children(){var l=ns(),d=l.firstChild,i=d.firstChild;return e.insert(i,()=>T().size),e.insert(l,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"pin",onClick:on,get children(){return["Bookmark group…",es()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",variant:"danger",icon:"close",onClick:()=>{const c=T();for(const k of Z())c.has(k.session.id)&&a.tabs.close(k.tabKey);F(new Set)},get children(){return["Close tabs",os()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close-small",onClick:()=>F(new Set),get children(){return["Clear",ts()]}}),null),l}}),(()=>{var l=rs(),d=I;return typeof d=="function"?e.use(d,l):I=l,e.insert(l,e.createComponent(r.Show,{get when(){return Z().length>0},get fallback(){return ko()},get children(){return e.createComponent(r.For,{get each(){return Z()},children:i=>{const c=()=>Mn(i.session.id),k=()=>W(i.session.id);return(()=>{var b=xo(),z=b.firstChild,K=z.firstChild,P=z.nextSibling,u=P.firstChild,f=u.firstChild,x=f.firstChild,B=u.nextSibling,E=B.firstChild,X=P.nextSibling,V=X.firstChild,J=V.firstChild;return b.$$contextmenu=w=>Kn(w,i.session,i.tabKey),b.addEventListener("mouseenter",()=>{ce(`ses:${i.session.id}`),le(i.session.id)}),K.$$click=w=>{w.stopPropagation(),tt(i.session.id,w.shiftKey)},P.$$click=w=>{var de;if(w.shiftKey||w.ctrlKey||w.metaKey){w.preventDefault(),tt(i.session.id,w.shiftKey);return}a.tabs.focus(i.tabKey),(de=n.onRequestClose)==null||de.call(n)},e.insert(f,e.createComponent(r.Show,{get when(){return c()==="running"},get children(){var w=as();return w.firstChild,e.insert(w,e.createComponent(s.Icon,{name:"bolt",size:"small"}),null),w}}),x),e.insert(f,e.createComponent(r.Show,{get when(){return i.active},get children(){var w=ls();return w.firstChild,e.insert(w,e.createComponent(s.Icon,{name:"status-active",size:"small"}),null),w}}),x),e.insert(x,()=>i.session.title),e.insert(B,e.createComponent(An,{get sessionId(){return i.session.id}}),E),e.insert(E,()=>Ot(i.session.directory)),e.insert(B,e.createComponent(r.Show,{get when(){return i.active},get children(){return yo()}}),null),e.insert(B,e.createComponent(r.Show,{get when(){return i.lastModel},get children(){var w=cs();return e.insert(w,()=>ds(i.lastModel)),e.effect(()=>e.setAttribute(w,"title",i.lastModel)),w}}),null),V.$$click=w=>{w.stopPropagation(),O([i.session.id],!k())},e.insert(V,e.createComponent(s.Icon,{get name(){return k()?"circle-check":"clock"},size:"small"}),J),e.insert(J,()=>k()?"Done":"TBC"),e.effect(w=>{var de=`ses:${i.session.id}`,Et=i.session.id,gt=ve()===i.session.id?"true":"false",Lt=T().has(i.session.id)?"true":"false",be=`oss-status-btn ${k()?"oss-status-done":""}`;return de!==w.e&&e.setAttribute(b,"data-nav-id",w.e=de),Et!==w.t&&e.setAttribute(b,"data-session-id",w.t=Et),gt!==w.a&&e.setAttribute(b,"data-active",w.a=gt),Lt!==w.o&&e.setAttribute(b,"data-checked",w.o=Lt),be!==w.i&&e.className(V,w.i=be),w},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),e.effect(()=>K.checked=T().has(i.session.id)),b})()}})}})),l})()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return g()==="bookmarks"},get children(){return[(()=>{var l=eo(),d=l.firstChild,i=d.nextSibling;return e.insert(d,e.createComponent(s.TextInput,{label:"Filter labels",placeholder:p?"Filter labels by words in title… (Ctrl+F)":"Filter labels by title…",type:"search",get value(){return D()},onInput:q,get autofocus(){return p&&g()==="bookmarks"}})),e.insert(i,e.createComponent(s.Button,{size:"small",get variant(){return $()?"contrast":"neutral"},icon:"magnifying-glass",onClick:()=>se(c=>!c),get children(){return $()?"Title + sessions":"Title only"}}),null),e.insert(i,e.createComponent(r.Show,{get when(){return D().trim().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>q(""),get children(){return["Clear",Ct()]}})}}),null),l})(),(()=>{var l=rs(),d=I;return typeof d=="function"?e.use(d,l):I=l,e.insert(l,e.createComponent(r.Show,{get when(){return Pt().length>0},get fallback(){return(()=>{var i=Ft();return e.insert(i,(()=>{var c=e.memo(()=>At().length===0);return()=>c()?'No labels yet. Click "Bookmark" above, or select rows and right-click.':`No labels match "${D().trim()}".`})()),i})()},get children(){return e.createComponent(r.For,{get each(){return Pt()},children:i=>(()=>{var c=Io(),k=c.firstChild,b=k.firstChild,z=b.firstChild,K=z.nextSibling,P=K.nextSibling,u=b.nextSibling,f=k.nextSibling;return c.addEventListener("mouseenter",()=>{ce(`grp:${i.id}`),Xe(i.id)}),z.$$click=()=>{a.stores.bookmarks.update(x=>{const B=x.groups.find(E=>E.id===i.id);B&&(B.color=qo(B.color))})},e.insert(K,()=>i.name),e.insert(P,()=>i.sessions.length),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:()=>{var x;G(i.sessions,!1),(x=n.onRequestClose)==null||x.call(n)},get children(){return["Open",at()]}}),null),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"repeat",onClick:()=>{var x;G(i.sessions,!0),(x=n.onRequestClose)==null||x.call(n)},get children(){return["Replace",wo()]}}),null),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"close",get disabled(){return pe(i.sessions)===0},onClick:()=>Se(i),get children(){return["Close (",e.memo(()=>pe(i.sessions)),")",os()]}}),null),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"plus",onClick:()=>Te(i.id,ne()),get children(){return["Add open",Co()]}}),null),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"pencil-line",onClick:()=>{Je(i.id),Qt(i.name)},get children(){return["Rename",So()]}}),null),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"danger",icon:"trash",onClick:()=>{a.stores.bookmarks.update(x=>{x.groups=x.groups.filter(B=>B.id!==i.id)})},get children(){return["Delete",$o()]}}),null),e.insert(c,e.createComponent(r.Show,{get when(){return Dn()===i.id},get children(){var x=_o(),B=x.firstChild;return e.insert(B,e.createComponent(s.TextInput,{label:"New group name",get value(){return Jt()},onInput:Qt,onSubmit:E=>{const X=E.trim();X&&(a.stores.bookmarks.update(V=>{const J=V.groups.find(w=>w.id===i.id);J&&(J.name=X,J.updatedAt=Date.now())}),Je(null))},autofocus:!0})),e.insert(x,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!Jt().trim()},onClick:()=>{const E=Jt().trim();E&&(a.stores.bookmarks.update(X=>{const V=X.groups.find(J=>J.id===i.id);V&&(V.name=E,V.updatedAt=Date.now())}),Je(null))},get children(){return["Save",at()]}}),null),e.insert(x,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Je(null),get children(){return["Cancel",Ct()]}}),null),x}}),f),e.insert(f,e.createComponent(r.For,{get each(){return hs(i.sessions)},children:x=>(()=>{var B=Do(),E=B.firstChild,X=E.firstChild,V=X.nextSibling;return E.$$click=()=>{var J;G([x],!1),(J=n.onRequestClose)==null||J.call(n)},e.insert(X,()=>x.title),e.insert(V,()=>Ot(x.directory)),e.insert(B,e.createComponent(s.IconButton,{icon:"close-small",label:"Remove from group",size:"small",variant:"ghost",onClick:()=>{a.stores.bookmarks.update(J=>{const w=J.groups.find(de=>de.id===i.id);w&&(w.sessions=w.sessions.filter(de=>de.id!==x.id),w.updatedAt=Date.now())})}}),null),B})()})),e.effect(x=>{var w;var B=`grp:${i.id}`,E=i.id,X=((w=Ze())==null?void 0:w.id)===i.id?"true":"false",V=St(i.color),J=St(i.color);return B!==x.e&&e.setAttribute(c,"data-nav-id",x.e=B),E!==x.t&&e.setAttribute(c,"data-group-id",x.t=E),X!==x.a&&e.setAttribute(c,"data-active",x.a=X),V!==x.o&&e.setStyleProperty(z,"background",x.o=V),J!==x.i&&e.setStyleProperty(f,"border-left-color",x.i=J),x},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),c})()})}})),l})()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return p?lt():null},keyed:!0,children:l=>pn(l)}),null),t})()}const vn=n=>{var D,q,$;const s=a.sessions.current(),p=(n==null?void 0:n.id)??(s==null?void 0:s.id);if(!p){a.toast.show({variant:"default",title:"No active session to inspect"});return}const h=(D=a.servers.get(M()))==null?void 0:D.data,g=h==null?void 0:h.session.get(p),y=(n==null?void 0:n.title)??((q=g==null?void 0:g.title)==null?void 0:q.trim())??p,_=(n==null?void 0:n.directory)??(s==null?void 0:s.directory)??(($=g==null?void 0:g.location)==null?void 0:$.directory)??"",S=a.ui;a.dialogs.open(se=>{const[Q,We]=r.createSignal(!0),[L,Y]=r.createSignal(null),[H,ye]=r.createSignal([]),[xe,_e]=r.createSignal("");a.client.rpc(wt).prompts({sessionId:p}).then(R=>{ye(R.prompts)}).catch(R=>{Y(R instanceof Error?R.message:String(R))}).finally(()=>We(!1));const ue=r.createMemo(()=>{const R=xe().trim().toLowerCase(),ie=H();return R?ie.filter(Ie=>Ie.text.toLowerCase().includes(R)):ie}),He=()=>W(p);let me;const pt=R=>{if(!me||!me.isConnected)return;const ie=me.closest('[data-slot="dialog-content"]');!ie||!(R.target instanceof Node)||ie.contains(R.target)||(R.stopImmediatePropagation(),queueMicrotask(()=>me==null?void 0:me.focus({preventScroll:!0})))},_t=R=>{!me||!me.isConnected||(R.preventDefault(),R.stopImmediatePropagation())};return document.addEventListener("focusin",pt,!0),document.addEventListener("interactOutside.focusOutside",_t,!0),r.onCleanup(()=>{document.removeEventListener("focusin",pt,!0),document.removeEventListener("interactOutside.focusOutside",_t,!0)}),e.createComponent(S.Dialog,{title:`Prompts: ${y}`,get description(){return _?`${Ot(_)} · ${p}`:p},size:"large",get footer(){return(()=>{var R=Mo(),ie=R.firstChild;return e.insert(ie,e.createComponent(S.Button,{size:"small",get variant(){return He()?"contrast":"neutral"},get icon(){return He()?"circle-check":"clock"},onClick:()=>O([p],!He()),get children(){return He()?"Marked Done":"To be continued"}}),null),e.insert(ie,e.createComponent(S.Button,{size:"small",variant:"ghost",icon:"copy",get disabled(){return H().length===0},onClick:()=>{const Ie=H().map((ae,Ae)=>`[#${Ae+1} ${Nt(ae.timeCreated)}]
${ae.text}`).join(`

---

`);a.system.copy(Ie),a.toast.show({variant:"success",title:"Copied all prompts"})},get children(){return["Copy all (",e.memo(()=>H().length),")"]}}),null),e.insert(R,e.createComponent(S.Button,{variant:"neutral",icon:"close",get onClick(){return se.close},get children(){return["Close",Ct()]}}),null),R})()},get children(){var R=zo(),ie=R.firstChild,Ie=ie.firstChild,ae=Ie.nextSibling,Ae=ae.firstChild,It=Ae.nextSibling;It.nextSibling;var we=ie.nextSibling,ve=me;return typeof ve=="function"?e.use(ve,R):me=R,e.insert(Ie,e.createComponent(S.TextInput,{label:"Filter prompts",placeholder:"Filter user prompts in this session…",type:"search",get value(){return xe()},onInput:_e,autofocus:!0})),e.insert(ae,()=>ue().length,Ae),e.insert(ae,()=>H().length,It),e.insert(R,e.createComponent(r.Show,{get when(){return L()},children:le=>(()=>{var fe=Ao();return fe.firstChild,e.insert(fe,le,null),fe})()}),we),e.insert(we,e.createComponent(r.Show,{get when(){return!Q()},get fallback(){return(()=>{var le=Ft();return e.insert(le,e.createComponent(S.Loader,{size:"normal"})),le})()},get children(){return e.createComponent(r.Show,{get when(){return ue().length>0},get fallback(){return Po()},get children(){return e.createComponent(r.For,{get each(){return ue()},children:(le,fe)=>(()=>{var ce=Bo(),Ve=ce.firstChild,Xe=Ve.firstChild,T=Xe.firstChild,F=T.nextSibling;F.nextSibling;var Yt=Ve.nextSibling;return e.insert(Xe,()=>fe()+1,F),e.insert(Xe,()=>Nt(le.timeCreated),null),e.insert(Ve,e.createComponent(S.IconButton,{icon:"copy",label:"Copy prompt",size:"small",variant:"ghost",onClick:()=>{a.system.copy(le.text),a.toast.show({variant:"success",title:"Copied prompt"})}}),null),e.insert(Yt,()=>le.text),ce})()})}})}})),R}})})},Ye=(n="sessions",s)=>{je&&(je.close(),je=void 0);const p=a.ui,h=a.dialogs.open(g=>{const[y,_]=r.createSignal(null);return r.onCleanup(()=>{je===h&&(je=void 0),Ge=void 0}),e.createComponent(p.Dialog,{title:"All sessions, prompts & tab groups",description:"Browse YY/MM/DD history, mark Done/TBC, find unfinished sessions with an LLM, or right-click multi-selected tabs to bookmark into Chrome-style groups.",size:"x-large",get footer(){return(()=>{var S=Ko(),D=S.firstChild,q=D.nextSibling;return e.insert(q,e.createComponent(r.Show,{get when(){var $;return(($=y())==null?void 0:$.viewMode())==="sessions"},get children(){return e.createComponent(p.Button,{variant:"ghost",icon:"comment",onClick:()=>{var $;return($=y())==null?void 0:$.togglePrompts()},get children(){return[e.memo(()=>{var $;return($=y())!=null&&$.showPrompts()?"Hide prompts":"Inspect prompts"}),To()]}})}}),null),e.insert(q,e.createComponent(p.Button,{variant:"neutral",icon:"close",get onClick(){return g.close},get children(){return["Close",Ct()]}}),null),e.insert(q,e.createComponent(r.Show,{get when(){var $;return((($=y())==null?void 0:$.checkedCount())??0)>0},get fallback(){return e.createComponent(r.Show,{get when(){var $;return(($=y())==null?void 0:$.viewMode())==="sessions"},get children(){return e.createComponent(p.Button,{variant:"contrast",icon:"arrow-up-right",get disabled(){var $;return!(($=y())!=null&&$.selectedItem())},onClick:()=>{var $;return($=y())==null?void 0:$.openSelected()},get children(){return["Open session",at()]}})}})},get children(){return e.createComponent(p.Button,{variant:"contrast",icon:"arrow-up-right",onClick:()=>{var $;return($=y())==null?void 0:$.openChecked()},get children(){return["Open ",e.memo(()=>{var $;return($=y())==null?void 0:$.checkedCount()})," selected",at()]}})}}),null),S})()},get children(){return e.createComponent(hn,{variant:"dialog",initialView:n,initialBookmarkDraft:s,get onRequestClose(){return g.close},registerInlineTrigger:S=>{Ge=S},renderFooterActions:S=>_(()=>S)})}})});je=h},[Ut,bn]=r.createSignal(null),kn=()=>{var p;const n=document.querySelectorAll("main");for(const h of n){const g=h.parentElement;if(g&&g.classList.contains("flex-row")){g!==Ut()&&bn(g);return}}const s=(p=n[0])==null?void 0:p.parentElement;s&&s!==Ut()&&bn(s)},yn=new MutationObserver(()=>kn());yn.observe(document.body,{childList:!0,subtree:!0}),kn(),r.onCleanup(()=>yn.disconnect());const ps=n=>{n.preventDefault();const s=n.clientX,p=a.stores.explorer.value.width,h=y=>{const _=Math.min(640,Math.max(260,p+(y.clientX-s)));a.stores.explorer.update(S=>{S.width=_})},g=()=>{window.removeEventListener("mousemove",h,!0),window.removeEventListener("mouseup",g,!0)};window.addEventListener("mousemove",h,!0),window.addEventListener("mouseup",g,!0)},$t=()=>{a.stores.explorer.update(n=>{n.open=!n.open})};a.add(re.Slot,{at:"window.bottom",render:()=>[e.createComponent(r.Show,{get when(){return e.memo(()=>!a.dialogs.active())()?lt():null},keyed:!0,children:n=>pn(n)}),e.createComponent(r.Show,{get when(){return Ut()},keyed:!0,children:n=>e.createComponent(e.Portal,{mount:n,ref:s=>{s.className="oss-portal-left"},get children(){return e.createComponent(r.Show,{get when(){return a.stores.explorer.value.open},get fallback(){return(()=>{var s=Lo();return s.$$click=$t,e.insert(s,e.createComponent(a.ui.Icon,{name:"chevron-double-right",size:"small"})),s})()},get children(){var s=Eo(),p=s.firstChild,h=p.firstChild,g=h.firstChild,y=g.firstChild,_=g.nextSibling,S=p.nextSibling;return e.insert(g,e.createComponent(a.ui.Icon,{name:"calendar",size:"small"}),y),e.insert(_,e.createComponent(a.ui.IconButton,{icon:"outline-expand",label:"Open full dialog (Ctrl+Shift+K)",size:"small",variant:"ghost",onClick:()=>Ye("sessions")}),null),e.insert(_,e.createComponent(a.ui.IconButton,{icon:"chevron-left",label:"Collapse explorer (Ctrl+Shift+E)",size:"small",variant:"ghost",onClick:$t}),null),e.insert(p,e.createComponent(hn,{variant:"pane",registerInlineTrigger:D=>{ct=D}}),null),S.$$mousedown=ps,e.effect(D=>e.setStyleProperty(s,"width",`${Math.min(640,Math.max(260,a.stores.explorer.value.width))}px`)),s}})}})})]}),a.add(re.Command,()=>({id:"inspect-current-session",title:"Inspect prompts of current session",description:"View and search all user prompts sent in the active session",keywords:"prompts inspect current session history",section:"session",bind:"alt+i",editable:!0,enabled:!!a.sessions.current(),run:()=>vn()})),a.add(re.Command,()=>({id:"toggle-explorer",title:"Toggle left session explorer",description:"Show or collapse the persistent left YY/MM/DD session explorer pane",keywords:"sidebar explorer left pane tree sessions",section:"navigation",bind:"mod+shift+e",featured:!0,run:$t})),a.add(re.Command,()=>({id:"search",title:"Search all sessions & prompts",description:"Full-text search across all past sessions, user prompts, and bookmarked tab groups",keywords:"history past sessions prompts search fts unfinished",section:"navigation",bind:"mod+shift+k",slash:{name:"history"},featured:!0,run:()=>Ye("sessions")})),a.add(re.Command,()=>({id:"bookmark-open-tabs",title:"Bookmark open sessions as tab group",description:"Save all currently open session tabs into a named Chrome-style tab group",keywords:"bookmark tab group save open sessions",section:"navigation",run:()=>Ye("bookmarks",ne())})),a.add(re.Command,()=>({id:"open-bookmark-group",title:"Bookmarked tab groups (open or create)",description:"Open, create, rename, or manage saved Chrome-style tab groups",keywords:"bookmark tab group open create restore",section:"navigation",bind:"mod+shift+b",run:()=>{const n=a.stores.bookmarks.value.groups;Ye("bookmarks",n.length===0?ne():void 0)}})),a.add(re.TitlebarItem,()=>({id:"explorer",icon:"layout-left",label:a.stores.explorer.value.open?"Hide explorer":"Explorer",title:"Toggle left session explorer pane (Ctrl+Shift+E)",pressed:a.stores.explorer.value.open,run:$t})),a.add(re.TitlebarItem,()=>({id:"search",icon:"magnifying-glass",label:Ke().size>0?`All sessions (${Ke().size} tabs)`:"All sessions",title:"Search all past sessions, prompts & bookmarked tab groups (Ctrl+Shift+K)",run:()=>Ye(Ke().size>0?"openTabs":"sessions")}))},main(a){if(process.platform==="darwin")return;const M=Fe.Menu.getApplicationMenu(),U=Fe.Menu.buildFromTemplate([{label:"View",submenu:[{role:"reload",accelerator:"Ctrl+R"},{role:"toggleDevTools",accelerator:"Ctrl+Shift+I"},{role:"togglefullscreen",accelerator:"F11"}]}]);Fe.Menu.setApplicationMenu(U);const W=new Map,O=j=>{if(j.isDestroyed()||W.has(j))return;j.setMenuBarVisibility(!1);const G=(ze,pe)=>{pe.control&&!pe.meta&&!pe.alt&&!pe.shift&&pe.key.toLowerCase()==="w"&&j.webContents.setIgnoreMenuShortcuts(!0)};j.webContents.on("before-input-event",G),W.set(j,()=>{j.isDestroyed()||j.webContents.off("before-input-event",G)})};for(const j of Fe.BrowserWindow.getAllWindows())O(j);const te=(j,G)=>O(G);Fe.app.on("browser-window-created",te),a.log.write("info","opencode-san main: disabled Electron default Ctrl+W window-close accelerator"),a.onCleanup(()=>{Fe.app.off("browser-window-created",te);for(const j of W.values())j();W.clear(),Fe.Menu.setApplicationMenu(M)})}});e.delegateEvents(["contextmenu","click","keydown","mousedown"]);exports.default=Wo;
