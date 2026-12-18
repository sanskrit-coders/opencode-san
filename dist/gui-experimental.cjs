"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),N=require("effect"),Ne=require("electron"),r=require("solid-js"),ie=require("@opencode/plugin/gui"),Bs=require("@opencode/plugin/rpc"),St=Bs.Rpc.define({id:"opencode-san.session-search",methods:{search:{input:{type:"object",properties:{query:{type:"string"},directory:{type:"string"},includeArchived:{type:"boolean"},includeEphemeral:{type:"boolean"},onlySessionIds:{type:"array",items:{type:"string"}},excludeSessionIds:{type:"array",items:{type:"string"}},limit:{type:"integer"},offset:{type:"integer"}},required:["query"],additionalProperties:!1},output:{type:"object",properties:{total:{type:"integer"},indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},items:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},title:{type:"string"},directory:{type:"string"},timeCreated:{type:"integer"},timeUpdated:{type:"integer"},archived:{type:"boolean"},outcome:{type:"string"},lastModel:{type:"string"},matchSource:{type:"string"},snippet:{type:"string"},promptCount:{type:"integer"}},required:["sessionId","title","directory","timeCreated","timeUpdated","archived","outcome","lastModel","matchSource","snippet","promptCount"],additionalProperties:!1}}},required:["total","indexedSessions","indexedPrompts","items"],additionalProperties:!1}},prompts:{input:{type:"object",properties:{sessionId:{type:"string"}},required:["sessionId"],additionalProperties:!1},output:{type:"object",properties:{sessionId:{type:"string"},prompts:{type:"array",items:{type:"object",properties:{messageId:{type:"string"},timeCreated:{type:"integer"},text:{type:"string"}},required:["messageId","timeCreated","text"],additionalProperties:!1}}},required:["sessionId","prompts"],additionalProperties:!1}},refresh:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},syncedMs:{type:"integer"}},required:["indexedSessions","indexedPrompts","syncedMs"],additionalProperties:!1}},findUnfinished:{input:{type:"object",properties:{excludeSessionIds:{type:"array",items:{type:"string"}},directory:{type:"string"},includeArchived:{type:"boolean"},limit:{type:"integer"}},additionalProperties:!1},output:{type:"object",properties:{scanned:{type:"integer"},model:{type:"string"},matches:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},reason:{type:"string"}},required:["sessionId","reason"],additionalProperties:!1}}},required:["scanned","model","matches"],additionalProperties:!1}}},events:{}});var Ts=e.template("<div class=oss-ctx-sep>"),Ks=e.template("<div class=oss-ctx-label>Add to tab group"),Es=e.template("<button type=button class=oss-ctx-item><span>Open "),Ls=e.template("<button type=button class=oss-ctx-item><span>Close <!> open tab(s)"),Rs=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label> <!> selected</div><button type=button class=oss-ctx-item><span>Bookmark to new tab group…</span></button><div class=oss-ctx-sep></div><button type=button class=oss-ctx-item><span>"),Fs=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px;overflow:hidden><span class=oss-dot></span><span style=overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span></span><span style=opacity:0.6;font-size:11px>"),qs=e.template("<span class=oss-gchip><span class=oss-dot></span><span>"),Ns=e.template("<span class=oss-kbd>Alt+1"),Os=e.template("<span class=oss-kbd>Alt+2"),js=e.template("<span class=oss-kbd>Alt+3"),Gs=e.template("<span class=oss-kbd>Alt+B"),ns=e.template("<span class=oss-kbd>Alt+U"),Us=e.template("<span class=oss-kbd>Alt+S"),Ys=e.template("<span class=oss-kbd>Alt+P"),Ws=e.template("<span class=oss-kbd>Alt+H"),Hs=e.template("<span class=oss-kbd>Alt+E"),Vs=e.template("<span class=oss-kbd>Ctrl+R"),Xs=e.template("<div class=oss-toolbar><div class=oss-search-wrap></div><div class=oss-controls>"),lt=e.template("<span class=oss-kbd>Enter"),ss=e.template("<span class=oss-kbd>Alt+G"),Js=e.template("<span class=oss-kbd>Alt+M"),Qs=e.template("<span class=oss-kbd>Alt+T"),os=e.template("<span class=oss-kbd>Alt+0"),rs=e.template("<div class=oss-bulk-bar><span><strong></strong> selected"),is=e.template("<span class=oss-kbd>Ctrl+A"),Zs=e.template("<div class=oss-meta-bar><span></span><div style=display:flex;align-items:center;gap:6px>"),eo=e.template("<span class=oss-kbd>Alt+L"),to=e.template("<div class=oss-footer-row>"),no=e.template("<div class=oss-preview-list>"),so=e.template("<div class=oss-preview><div style=font-size:12px;font-weight:600>"),oo=e.template("<div class=oss-body><div class=oss-list tabindex=-1>"),ro=e.template("<div class=oss-meta-bar><span>Select multiple &amp; <strong>right-click</strong> to bookmark into a group."),as=e.template("<span class=oss-kbd>Alt+C"),ls=e.template("<div class=oss-list tabindex=-1>"),$t=e.template("<span class=oss-kbd>Esc"),io=e.template('<div class=oss-toolbar><div class="oss-search-wrap oss-bookmark-search-wrap"></div><div class=oss-controls>'),ao=e.template("<div tabindex=-1><div class=oss-nav-tabs><div class=oss-nav-pills>"),lo=e.template("<div class=oss-inline-box><span style=font-size:12px;font-weight:600>Save <!> session(s):</span><div class=oss-inline-input-wrap>"),co=e.template("<div class=oss-llm-bar><span>LLM: <strong></strong> unfinished (<!> scanned)"),po=e.template("<div class=oss-empty>Failed: "),Ot=e.template("<div class=oss-empty>"),uo=e.template("<div class=oss-empty>No sessions matched the current filter."),un=e.template("<div class=oss-tree-children>"),cs=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label>/</span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),mo=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><input type=checkbox class=oss-check><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label></span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),ds=e.template('<span class=oss-active-icon title="Running right now"><span class="oss-dot oss-dot-running">'),fo=e.template('<span class=oss-active-icon title="Needs approval or input"><span class="oss-dot oss-dot-attention">'),ps=e.template('<span class=oss-active-icon title="Current active tab"><span class="oss-dot oss-dot-open">'),ho=e.template('<span class=oss-active-icon title="Open in a tab"><span class="oss-dot oss-dot-open">'),go=e.template('<span class="oss-badge oss-badge-running">running'),vo=e.template('<span class="oss-badge oss-badge-attention">needs input'),us=e.template('<span class="oss-badge oss-badge-model">'),bo=e.template("<span class=oss-badge>archived"),ko=e.template("<span class=oss-badge>failed"),yo=e.template("<div class=oss-snippet>"),xo=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div><span class=oss-row-date></span></div><div class=oss-row-sub><span class=oss-dir></span><span class=oss-badge>p</span></div></button><div class=oss-row-actions><button type=button><span>"),wo=e.template('<span class="oss-badge oss-badge-llm">LLM: '),Co=e.template("<div class=oss-empty>No user prompts recorded."),So=e.template("<div class=oss-prompt-card><div class=oss-prompt-time></div><div>"),$o=e.template("<div class=oss-empty>No session tabs currently open."),_o=e.template('<span class="oss-badge oss-badge-open">current'),Io=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div></div><div class=oss-row-sub><span class=oss-dir></span></div></button><div class=oss-row-actions><button type=button><span>"),Do=e.template("<span class=oss-row-date>"),zo=e.template("<span class=oss-kbd>Shift+Enter"),Ao=e.template("<span class=oss-kbd>Alt+="),Mo=e.template("<span class=oss-kbd>F2"),Po=e.template("<span class=oss-kbd>Del"),Bo=e.template("<div class=oss-inline-box><div class=oss-inline-input-wrap>"),To=e.template('<div class=oss-group-card><div class=oss-group-hdr><div class=oss-group-title-row><button type=button class=oss-group-pill title="Cycle group color"></button><strong style=font-size:13px></strong><span class=oss-badge></span></div><div style=display:flex;gap:4px;flex-wrap:wrap></div></div><div class=oss-group-items>'),Ko=e.template("<div class=oss-group-item><button type=button class=oss-group-item-btn><span style=font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span><span class=oss-dir style=font-size:10.5px;opacity:0.65>"),Eo=e.template("<span class=oss-row-date style=margin-left:auto>"),Lo=e.template("<div class=oss-root tabindex=-1><div class=oss-toolbar><div class=oss-search-wrap></div><span style=font-size:12px;opacity:0.7> / <!> prompts</span></div><div class=oss-preview-list>"),Ro=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><div style=display:flex;gap:6px>"),Fo=e.template("<div class=oss-empty>Failed to load prompts: "),qo=e.template("<div class=oss-empty>No matching prompts in this session."),No=e.template("<div class=oss-prompt-card><div class=oss-prompt-time style=display:flex;justify-content:space-between;align-items:center><span>#<!> · </span></div><div>"),Oo=e.template("<span class=oss-kbd>Alt+I"),jo=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><span style=font-size:12px;opacity:0.68>↑/↓ navigate · Ctrl+Tab tabs · Space check · Enter open · Ctrl+F find · Esc clear</span><div style=display:flex;gap:8px>"),Go=e.template('<aside class=oss-explorer-aside><div class=oss-explorer-inner><div class=oss-explorer-hdr><span class=oss-explorer-title><span>Session Explorer</span></span><div style=display:flex;align-items:center;gap:2px></div></div></div><div class=oss-explorer-resizer title="Drag to resize">'),Uo=e.template('<button type=button class=oss-explorer-rail title="Expand left Session Explorer (Ctrl+Shift+E)">');const Yo=`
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
`,Oe=[{id:"blue",label:"Steel",hex:"#3b82f6"},{id:"green",label:"Sage",hex:"#22c55e"},{id:"orange",label:"Copper",hex:"#f97316"},{id:"purple",label:"Iris",hex:"#8b5cf6"},{id:"pink",label:"Rose",hex:"#ec4899"},{id:"amber",label:"Amber",hex:"#eab308"}];function _t(i){var z;return((z=Oe.find(G=>G.id===i))==null?void 0:z.hex)??Oe[0].hex}function Wo(i){const z=Oe.findIndex(G=>G.id===i);return Oe[(z+1)%Oe.length].id}const Ho=N.Schema.Struct({server:N.Schema.String,id:N.Schema.String}),Vo=N.Schema.Struct({server:N.Schema.String,id:N.Schema.String,title:N.Schema.String,directory:N.Schema.String}),Xo=N.Schema.Struct({id:N.Schema.String,name:N.Schema.String,color:N.Schema.String,updatedAt:N.Schema.Number,sessions:N.Schema.Array(Vo)}),Jo=ie.Plugin.define({stores:{sessionTabs:ie.Store.global(N.Schema.Struct({open:N.Schema.Array(Ho),activeId:N.Schema.String}),{open:[],activeId:""}),bookmarks:ie.Store.global(N.Schema.Struct({groups:N.Schema.Array(Xo)}),{groups:[]}),doneSessions:ie.Store.global(N.Schema.Struct({ids:N.Schema.Array(N.Schema.String)}),{ids:[]}),explorer:ie.Store.global(N.Schema.Struct({open:N.Schema.Boolean,width:N.Schema.Number}),{open:!0,width:360})}});function Ut(i){return String(i).padStart(2,"0")}function Qo(i){const z=new Map;for(const U of i){const O=new Date(U.timeUpdated||U.timeCreated),te=String(O.getFullYear()),j=te.slice(-2),Y=Ut(O.getMonth()+1),ze=Ut(O.getDate()),pe=j,Se=`${j}/${Y}`,je=`${j}/${Y}/${ze}`;let ne=z.get(pe);ne||(ne={yy:j,fullYear:te,months:new Map,count:0},z.set(pe,ne)),ne.count++;let $e=ne.months.get(Se);if(!$e){const Ke=O.toLocaleDateString(void 0,{month:"short"});$e={mm:Y,monthName:Ke,days:new Map,count:0},ne.months.set(Se,$e)}$e.count++;let Te=$e.days.get(je);if(!Te){const Ke=O.toLocaleDateString(void 0,{weekday:"short"});Te={dd:ze,weekday:Ke,items:[]},$e.days.set(je,Te)}Te.items.push(U)}const G=[];for(const[U,O]of z){const te=[];for(const[j,Y]of O.months){const ze=[];for(const[pe,Se]of Y.days)ze.push({key:pe,dd:Se.dd,weekday:Se.weekday,items:Se.items});te.push({key:j,mm:Y.mm,monthName:Y.monthName,days:ze,count:Y.count})}G.push({key:U,yy:O.yy,fullYear:O.fullYear,months:te,count:O.count})}return G}function jt(i){if(!i)return"";const z=new Date(i),G=new Date;return z.getFullYear()===G.getFullYear()&&z.getMonth()===G.getMonth()&&z.getDate()===G.getDate()?z.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):z.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function ms(i){if(!i)return"";const z=new Date(i),G=new Date,U=z.getFullYear()===G.getFullYear();return z.toLocaleString(void 0,{month:"short",day:"numeric",...U?{}:{year:"numeric"},hour:"2-digit",minute:"2-digit"})}function Gt(i){return i.replace(/^\/home\/[^/]+/,"~")}function fs(i){if(!i)return"";const z=i.indexOf("/");return z>=0?i.slice(z+1):i}function Zo(i,z,G){const U=z.trim().toLowerCase().split(/\s+/).filter(Boolean);if(U.length===0)return!0;const O=G?`${i.name} ${i.sessions.map(te=>te.title).join(" ")}`.toLowerCase():i.name.toLowerCase();return U.every(te=>O.includes(te))}function er(i){return[...i].sort((z,G)=>(G.updatedAt??0)-(z.updatedAt??0))}const tr=ie.Plugin.define({...Jo,setup(i){i.add(ie.Style,Yo);const z=()=>i.servers.list().find(n=>{var o;return(o=i.servers.get(n))==null?void 0:o.builtin})??"sidecar",G=r.createMemo(()=>new Set(i.stores.doneSessions.value.ids)),U=n=>G().has(n),O=(n,o)=>{n.length!==0&&i.stores.doneSessions.update(u=>{const g=new Set(u.ids);for(const h of n)o?g.add(h):g.delete(h);u.ids=[...g]})};let te=!1,j="";r.createEffect(()=>{if(!i.layout.ready()||!i.stores.sessionTabs.ready()||i.servers.list().length===0)return;const o=i.tabs.list();if(!te){te=!0;const x=i.stores.sessionTabs.value;if(x.open.length>0){const _=new Set(o.map(I=>{var F;return(F=I.session)==null?void 0:F.id}).filter(I=>!!I)),S=z();for(const I of x.open){if(_.has(I.id))continue;const F=i.servers.get(I.server)?I.server:S;i.tabs.open({server:F,id:I.id},{focus:x.activeId===I.id})}return}}const u=[];let g="";for(const x of o)x.session&&(u.push({server:x.session.server.id,id:x.session.id}),x.active&&(g=x.session.id));const h=JSON.stringify({open:u,activeId:g});h!==j&&(j=h,i.stores.sessionTabs.set({open:u,activeId:g}))});const Y=(n,o=!1)=>{if(n.length===0)return;const u=z();if(o){const g=new Set(n.map(h=>h.id));for(const h of i.tabs.list())h.session&&!g.has(h.session.id)&&i.tabs.close(h.key)}n.forEach((g,h)=>{const x=g.server&&i.servers.get(g.server)?g.server:u;i.tabs.open({server:x,id:g.id},{focus:h===n.length-1})})},ze=r.createMemo(()=>{const n=new Set;for(const o of i.tabs.list())o.session&&n.add(o.session.id);return n}),pe=n=>{const o=ze();let u=0;for(const g of n)o.has(g.id)&&u++;return u},Se=n=>{const o=new Set(n.sessions.map(g=>g.id));let u=0;for(const g of i.tabs.list())g.session&&o.has(g.session.id)&&(i.tabs.close(g.key),u++);i.toast.show({variant:u>0?"success":"default",title:u>0?`Closed ${u} tab(s) from "${n.name}"`:`No open tabs in "${n.name}"`})},je=n=>{var g,h,x,_,S;if(!n.session)return;const o=((g=i.servers.get(n.session.server.id))==null?void 0:g.data)??((h=i.servers.get(z()))==null?void 0:h.data),u=o==null?void 0:o.session.get(n.session.id);return{server:n.session.server.id,id:n.session.id,title:((x=u==null?void 0:u.title)==null?void 0:x.trim())||n.session.id,directory:((_=n.session.location)==null?void 0:_.directory)||((S=u==null?void 0:u.location)==null?void 0:S.directory)||""}},ne=()=>{const n=[],o=new Set;for(const u of i.tabs.list()){const g=je(u);!g||o.has(g.id)||(o.add(g.id),n.push(g))}return n},$e=n=>{if(n.length===0)return"Tab group";const o=new Set(n.map(u=>u.directory).filter(Boolean));if(o.size===1){const g=[...o][0].split("/").filter(Boolean).pop();if(g)return g}return n[0].title.slice(0,40)||"Tab group"},Te=(n,o)=>{const u=n.trim();if(!u||o.length===0)return!1;const g=Oe[i.stores.bookmarks.value.groups.length%Oe.length].id,h={id:`grp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:u,color:g,updatedAt:Date.now(),sessions:o.map(x=>({...x}))};return i.stores.bookmarks.update(x=>{x.groups.unshift(h)}),i.toast.show({variant:"success",title:`Saved tab group "${h.name}"`,description:`${o.length} session${o.length===1?"":"s"}`}),!0},Ke=(n,o)=>{if(o.length===0)return;let u="",g=0;i.stores.bookmarks.update(h=>{const x=h.groups.find(S=>S.id===n);if(!x)return;u=x.name;const _=new Set(x.sessions.map(S=>S.id));for(const S of o)_.has(S.id)||(x.sessions.push({...S}),_.add(S.id),g++);x.updatedAt=Date.now()}),u&&i.toast.show({variant:"success",title:`Updated "${u}"`,description:g>0?`Added ${g} session(s)`:"All selected sessions were already in this group"})},[ct,Yt]=r.createSignal(null),Ae=()=>Yt(null);let Ge,Ue,dt;const mn=n=>{const o=i.stores.bookmarks.value.groups,u=n.sessions.length,g=n.sessions.every(_=>U(_.id)),h=Math.min(n.x,Math.max(8,window.innerWidth-270)),x=Math.min(n.y,Math.max(8,window.innerHeight-320));return(()=>{var _=Rs(),S=_.firstChild,I=S.firstChild,F=I.nextSibling;F.nextSibling;var $=S.nextSibling;$.firstChild;var se=$.nextSibling,Q=se.nextSibling,He=Q.firstChild;return _.$$contextmenu=K=>K.preventDefault(),e.setStyleProperty(_,"left",`${h}px`),e.setStyleProperty(_,"top",`${x}px`),e.insert(S,u,I),e.insert(S,u===1?"session":"sessions",F),$.$$click=()=>{const K=n.sessions,W=n.onDone;Ae(),n.source==="dialog"&&i.dialogs.active()&&Ue?Ue(K,W):(n.source==="pane"||i.stores.explorer.value.open)&&dt?dt(K,W):(We("bookmarks",K),W==null||W())},e.insert($,e.createComponent(i.ui.Icon,{name:"plus",size:"small"}),null),e.insert(_,e.createComponent(r.Show,{get when(){return o.length>0},get children(){return[Ts(),Ks(),e.createComponent(r.For,{each:o,children:K=>(()=>{var W=Fs(),V=W.firstChild,ye=V.firstChild,xe=ye.nextSibling,_e=V.nextSibling;return W.$$click=()=>{var ue;Ke(K.id,n.sessions),(ue=n.onDone)==null||ue.call(n),Ae()},e.insert(xe,()=>K.name),e.insert(_e,()=>K.sessions.length),e.effect(ue=>e.setStyleProperty(ye,"background",_t(K.color))),W})()})]}}),se),e.insert(_,e.createComponent(r.Show,{get when(){return n.showOpenAction},get children(){var K=Es(),W=K.firstChild;return W.firstChild,K.$$click=()=>{var V;Y(n.sessions,!1),(V=n.onDone)==null||V.call(n),Ae()},e.insert(W,u>1?`${u} sessions`:"session",null),K}}),Q),e.insert(_,e.createComponent(r.Show,{get when(){return e.memo(()=>!!(n.showCloseTabsAction&&n.tabKeys))()&&n.tabKeys.length>0},get children(){var K=Ls(),W=K.firstChild,V=W.firstChild,ye=V.nextSibling;return ye.nextSibling,K.$$click=()=>{var xe;for(const _e of n.tabKeys??[])i.tabs.close(_e);(xe=n.onDone)==null||xe.call(n),Ae()},e.insert(W,()=>n.tabKeys.length,ye),K}}),Q),Q.$$click=()=>{O(n.sessions.map(K=>K.id),!g),Ae()},e.insert(He,g?"Mark as To be continued":"Mark as Done"),_})()},[Ee,Ye]=r.createSignal(new Set);let pt;r.createEffect(()=>{const n=Ee();document.querySelectorAll("[data-titlebar-tab-slot][data-tab-key]").forEach(u=>{const g=u.dataset.tabKey;g&&n.has(g)?u.setAttribute("data-oss-tab-selected","true"):u.removeAttribute("data-oss-tab-selected")})});const fn=n=>{var u;const o=n.target;ct()&&!((u=o==null?void 0:o.closest)!=null&&u.call(o,".oss-ctx-menu"))&&Ae()},hn=n=>{var h,x,_;if(n.button!==0)return;const o=n.target,u=(h=o==null?void 0:o.closest)==null?void 0:h.call(o,"[data-titlebar-tab-slot][data-tab-key]");if(!u){Ee().size>0&&!((x=o==null?void 0:o.closest)!=null&&x.call(o,".oss-ctx-menu"))&&Ye(new Set);return}const g=u.dataset.tabKey;if(g)if(n.ctrlKey||n.metaKey)n.preventDefault(),n.stopPropagation(),Ye(S=>{const I=new Set(S);return I.has(g)?I.delete(g):I.add(g),I}),pt=g;else if(n.shiftKey){n.preventDefault(),n.stopPropagation();const S=i.tabs.list().map(se=>se.key),I=pt??((_=i.tabs.list().find(se=>se.active))==null?void 0:_.key)??g,F=S.indexOf(I),$=S.indexOf(g);if(F!==-1&&$!==-1){const[se,Q]=F<=$?[F,$]:[$,F];Ye(new Set(S.slice(se,Q+1)))}else Ye(new Set([g]));pt=g}else Ee().size>0&&Ye(new Set),pt=g},gn=n=>{var F;const o=n.target,u=(F=o==null?void 0:o.closest)==null?void 0:F.call(o,"[data-titlebar-tab-slot][data-tab-key]");if(!u)return;const g=u.dataset.tabKey;if(!g)return;const h=Ee(),x=h.size>0&&h.has(g)?[...h]:n.ctrlKey||n.metaKey||n.shiftKey?[g]:[];if(x.length===0)return;const _=new Map(i.tabs.list().map($=>[$.key,$])),S=[],I=[];for(const $ of x){const se=_.get($),Q=se?je(se):void 0;Q&&(S.push(Q),I.push($))}S.length!==0&&(n.preventDefault(),n.stopPropagation(),Yt({x:n.clientX,y:n.clientY,source:"tabbar",sessions:S,tabKeys:I,showCloseTabsAction:!0,onDone:()=>Ye(new Set)}))},vn=n=>{n.key==="Escape"&&ct()&&Ae()};document.addEventListener("pointerdown",fn,!0),document.addEventListener("click",hn,!0),document.addEventListener("contextmenu",gn,!0),document.addEventListener("keydown",vn,!0),r.onCleanup(()=>{document.removeEventListener("pointerdown",fn,!0),document.removeEventListener("click",hn,!0),document.removeEventListener("contextmenu",gn,!0),document.removeEventListener("keydown",vn,!0)});function bn(n){var Nn,On,jn;const o=i.ui,u=n.variant==="dialog",g=()=>{var t;return(t=i.sessions.current())==null?void 0:t.directory},[h,x]=r.createSignal(n.initialView??"sessions"),[_,S]=r.createSignal(""),[I,F]=r.createSignal(""),[$,se]=r.createSignal(!1),[Q,He]=r.createSignal(!1),[K,W]=r.createSignal(!1),[V,ye]=r.createSignal("tbc"),[xe,_e]=r.createSignal(500),[ue,Ve]=r.createSignal(null),[me,ut]=r.createSignal(!0),[mt,E]=r.createSignal(!1),[ae,Ie]=r.createSignal(!1),[le,Me]=r.createSignal(null),[zt,we]=r.createSignal(null),[ve,ce]=r.createSignal(void 0),[fe,de]=r.createSignal(void 0),[Xe,Je]=r.createSignal(void 0),[P,q]=r.createSignal(new Set),[Ht,Cn]=r.createSignal(void 0),[Vt,Sn]=r.createSignal(!1),[bs,$n]=r.createSignal(!1),[_n,Xt]=r.createSignal([]),[ks,Le]=r.createSignal({}),[Jt,In]=r.createSignal("auto"),[Dn,ft]=r.createSignal(n.initialBookmarkDraft&&n.initialBookmarkDraft.length>0?{sessions:n.initialBookmarkDraft}:null),[Qt,zn]=r.createSignal(n.initialBookmarkDraft&&n.initialBookmarkDraft.length>0?$e(n.initialBookmarkDraft):""),[An,Qe]=r.createSignal(null),[Zt,en]=r.createSignal("");let oe,D,ht,Re=null,At=0,Mt=0;const ys=()=>{queueMicrotask(()=>{const t=ht==null?void 0:ht.querySelector("input");t==null||t.focus({preventScroll:!0}),t==null||t.select()})},Ze=(t,s)=>{if(t.length===0){i.toast.show({variant:"default",title:"No sessions selected to bookmark"});return}zn($e(t)),ft({sessions:t,onSaved:s}),ys()};(Nn=n.registerInlineTrigger)==null||Nn.call(n,Ze),r.onCleanup(()=>{u&&Ue===Ze?Ue=void 0:!u&&dt===Ze&&(dt=void 0)});const Mn=r.createMemo(()=>{var l;const t=i.servers.get(z()),s=t==null?void 0:t.data,p=new Set,v=new Set;if(s){for(const c of s.session.active())p.add(s.session.root(c));for(const c of s.session.permission.sessions())v.add(s.session.root(c));for(const c of s.session.form.sessions())v.add(s.session.root(c))}const a=new Set;let d;for(const c of i.tabs.list()){const k=(l=c.session)==null?void 0:l.id;if(!k)continue;const b=s?s.session.root(k):k;a.add(b),c.active&&(d=b)}return{runningRoots:p,attentionRoots:v,openTabs:a,focusedSessionId:d}}),Pn=t=>{const s=Mn();return s.attentionRoots.has(t)?"attention":s.runningRoots.has(t)?"running":s.focusedSessionId===t?"focused":s.openTabs.has(t)?"open":"idle"},Ce=r.createMemo(()=>{var t;return((t=ue())==null?void 0:t.items)??[]}),Pt=r.createMemo(()=>Qo(Ce())),Bt=r.createMemo(()=>er(i.stores.bookmarks.value.groups)),xs=r.createMemo(()=>{const t=new Map;for(const s of Ce())t.set(s.sessionId,s.timeUpdated||s.timeCreated||0);return t}),Bn=t=>{var l,c,k,b,A;const s=xs(),p=z(),v=(l=i.servers.get(p))==null?void 0:l.data,a=(k=((c=i.servers.get(t.server))==null?void 0:c.data)??v)==null?void 0:k.session.get(t.id),d=((b=a==null?void 0:a.time)==null?void 0:b.updated)??((A=a==null?void 0:a.time)==null?void 0:A.created)??0;return Math.max(d,s.get(t.id)??0)},ws=t=>t.map((s,p)=>({s,idx:p,ts:Bn(s)})).sort((s,p)=>p.ts!==s.ts?p.ts-s.ts:p.idx-s.idx).map(s=>s.s),Cs=r.createMemo(()=>{const t=new Map;for(const s of Bt())for(const p of s.sessions){const v=t.get(p.id)??[];v.push({id:s.id,name:s.name,color:s.color}),t.set(p.id,v)}return t}),Tn=t=>e.createComponent(r.For,{get each(){return Cs().get(t.sessionId)??[]},children:s=>(()=>{var p=qs(),v=p.firstChild,a=v.nextSibling;return e.insert(a,()=>s.name),e.effect(d=>{var l=_t(s.color),c=`Tab group: ${s.name}`,k=_t(s.color);return l!==d.e&&e.setStyleProperty(p,"--oss-gcolor",d.e=l),c!==d.t&&e.setAttribute(p,"title",d.t=c),k!==d.a&&e.setStyleProperty(v,"background",d.a=k),d},{e:void 0,t:void 0,a:void 0}),p})()}),Tt=r.createMemo(()=>Bt().filter(t=>Zo(t,I(),$()))),et=()=>{const t=Tt(),s=Xe();return(s?t.find(p=>p.id===s):void 0)??t[0]};let Kt;r.createEffect(()=>{if(u)return;const t=Mn().focusedSessionId;if(!t){Kt=void 0;return}if(Kt===t)return;const s=Ce().find(k=>k.sessionId===t);if(!s)return;Kt=t;const p=new Date(s.timeUpdated||s.timeCreated),v=String(p.getFullYear()).slice(-2),a=Ut(p.getMonth()+1),d=Ut(p.getDate()),l=[v,`${v}/${a}`,`${v}/${a}/${d}`];Le(k=>{const b={...k};for(const A of l)b[A]=!0;return b}),ce(t),de(`ses:${t}`);const c=k=>{const b=D==null?void 0:D.querySelector(`[data-nav-id="ses:${t}"]`);b?b.scrollIntoView({block:"nearest"}):k<5&&requestAnimationFrame(()=>c(k+1))};requestAnimationFrame(()=>c(0))});const Z=r.createMemo(()=>{var v;const t=z(),s=(v=i.servers.get(t))==null?void 0:v.data,p=[];for(const a of i.tabs.list()){const d=je(a);if(!d)continue;const l=s==null?void 0:s.session.get(d.id),c=l==null?void 0:l.model,k=c?`${c.providerID}/${c.id}`:"";p.push({tabKey:a.key,session:d,active:a.active,lastModel:k})}return p}),Ss=r.createMemo(()=>{const t=new Set,s=Pt();if(s.length===0)return t;const p=s[0];if(t.add(p.key),p.months.length>0){const v=p.months[0];t.add(v.key);for(const a of v.days.slice(0,2))t.add(a.key)}return t}),he=t=>{const s=ks()[t];if(s!==void 0)return s;if(_().trim().length>0||le()!==null)return!0;const p=Jt();return p==="expanded"?!0:p==="collapsed"?!1:Ss().has(t)},Et=t=>{const s=!he(t);Le(p=>({...p,[t]:s}))},Fe=r.createMemo(()=>{const t=[];for(const s of Pt())if(he(s.key)){for(const p of s.months)if(he(p.key))for(const v of p.days)he(v.key)&&t.push(...v.items)}return t}),tt=r.createMemo(()=>{const t=ve(),s=Fe();return(t?s.find(p=>p.sessionId===t):void 0)??s[0]??Ce()[0]}),tn=r.createMemo(()=>{const t=P(),s=z();return h()==="openTabs"?Z().filter(p=>t.has(p.session.id)).map(p=>p.session):Ce().filter(p=>t.has(p.sessionId)).map(p=>({server:s,id:p.sessionId,title:p.title,directory:p.directory}))}),nt=(t,s=!1)=>{const p=h()==="openTabs"?Z().map(a=>a.session.id):Fe().map(a=>a.sessionId),v=Ht();if(s&&v&&v!==t){const a=p.indexOf(v),d=p.indexOf(t);if(a!==-1&&d!==-1){const[l,c]=a<=d?[a,d]:[d,a];q(k=>{const b=new Set(k);for(const A of p.slice(l,c+1))b.add(A);return b}),Cn(t);return}}q(a=>{const d=new Set(a);return d.has(t)?d.delete(t):d.add(t),d}),Cn(t)},gt=t=>{t.length!==0&&q(s=>{const p=new Set(s);if(t.every(a=>p.has(a)))for(const a of t)p.delete(a);else for(const a of t)p.add(a);return p})},Kn=async(t,s,p,v,a,d,l)=>{var k;const c=++At;ut(!0),we(null);try{const b=g(),A=d?[...d.reasons.keys()]:v==="done"?a:void 0,R=!d&&v==="tbc"?a:void 0,L=await i.client.rpc(St).search({query:t,directory:s&&b?b:void 0,includeArchived:p,onlySessionIds:A,excludeSessionIds:R,limit:l,offset:0});if(c!==At)return;Ve(L),(!ve()||!L.items.some(m=>m.sessionId===ve()))&&ce((k=L.items[0])==null?void 0:k.sessionId)}catch(b){if(c!==At)return;we(b instanceof Error?b.message:String(b))}finally{c===At&&ut(!1)}};let nn;r.createEffect(()=>{const t=_(),s=Q(),p=K(),v=V(),a=i.stores.doneSessions.value.ids,d=le(),l=xe();i.tabs.list().length,clearTimeout(nn),nn=setTimeout(()=>{Kn(t,s,p,v,a,d,l)},t?110:0)}),r.onCleanup(()=>clearTimeout(nn)),r.createEffect(()=>{const t=Vt(),s=tt();if(!t||!s||h()!=="sessions"){Xt([]);return}const p=++Mt;$n(!0),i.client.rpc(St).prompts({sessionId:s.sessionId}).then(v=>{if(p!==Mt)return;Xt(v.prompts)}).catch(v=>{p===Mt&&(Xt([]),we(v instanceof Error?v.message:String(v)))}).finally(()=>{p===Mt&&$n(!1)})});const sn=t=>{var p;const s=t??tt();s&&(Y([{id:s.sessionId}]),(p=n.onRequestClose)==null||p.call(n))},on=()=>{var s;const t=tn();t.length!==0&&(Y(t),u||q(new Set),(s=n.onRequestClose)==null||s.call(n))},rn=()=>{const t=tn();t.length!==0&&Ze(t,()=>q(new Set))},an=async()=>{E(!0),we(null);try{await i.client.rpc(St).refresh({}),Kt=void 0,await Kn(_(),Q(),K(),V(),i.stores.doneSessions.value.ids,le(),xe())}catch(t){we(t instanceof Error?t.message:String(t))}finally{E(!1)}};(On=n.registerRefresh)==null||On.call(n,an),r.createEffect(()=>{var t;return(t=n.onRefreshingChange)==null?void 0:t.call(n,mt())}),r.onCleanup(()=>{var t;return(t=n.onRefreshingChange)==null?void 0:t.call(n,!1)});const En=async()=>{Ie(!0),we(null);try{const t=g(),s=await i.client.rpc(St).findUnfinished({excludeSessionIds:i.stores.doneSessions.value.ids,directory:Q()&&t?t:void 0,includeArchived:K(),limit:120}),p=new Map;for(const v of s.matches)p.set(v.sessionId,v.reason);Me({scanned:s.scanned,model:s.model,reasons:p}),x("sessions")}catch(t){we(t instanceof Error?t.message:String(t))}finally{Ie(!1)}},Ln=(t,s,p)=>{t.preventDefault(),t.stopPropagation();const v=P();let a,d;v.size>0&&v.has(s.id)?(a=tn(),h()==="openTabs"&&(d=Z().filter(l=>v.has(l.session.id)).map(l=>l.tabKey))):(a=[s],p&&(d=[p])),Yt({x:t.clientX,y:t.clientY,source:u?"dialog":"pane",sessions:a,tabKeys:d,showOpenAction:h()==="sessions",showCloseTabsAction:h()==="openTabs",onDone:()=>q(new Set)})},Rn=r.createMemo(()=>{const t=[];for(const s of Pt()){const p=`node:${s.key}`,v=s.months.flatMap(d=>d.days.flatMap(l=>l.items.map(c=>c.sessionId))),a=s.months[0]?`node:${s.months[0].key}`:void 0;if(t.push({navId:p,kind:"node",nodeKey:s.key,parentNavId:void 0,firstChildNavId:a,sessionIds:v}),!!he(s.key))for(const d of s.months){const l=`node:${d.key}`,c=d.days.flatMap(b=>b.items.map(A=>A.sessionId)),k=d.days[0]?`node:${d.days[0].key}`:void 0;if(t.push({navId:l,kind:"node",nodeKey:d.key,parentNavId:p,firstChildNavId:k,sessionIds:c}),!!he(d.key))for(const b of d.days){const A=`node:${b.key}`,R=b.items.map(m=>m.sessionId),L=b.items[0]?`ses:${b.items[0].sessionId}`:void 0;if(t.push({navId:A,kind:"node",nodeKey:b.key,parentNavId:l,firstChildNavId:L,sessionIds:R}),!!he(b.key))for(const m of b.items)t.push({navId:`ses:${m.sessionId}`,kind:"session",sessionId:m.sessionId,parentNavId:A,sessionIds:[m.sessionId]})}}}return t}),Lt=r.createMemo(()=>new Map(Rn().map(t=>[t.navId,t]))),Rt=r.createMemo(()=>h()==="sessions"?Rn().map(t=>t.navId):h()==="openTabs"?Z().map(t=>`ses:${t.session.id}`):h()==="bookmarks"?Tt().map(t=>`grp:${t.id}`):[]),qe=t=>{var s;de(t),t.startsWith("ses:")?ce(t.slice(4)):t.startsWith("grp:")&&Je(t.slice(4)),(s=D==null?void 0:D.querySelector(`[data-nav-id="${t}"]`))==null||s.scrollIntoView({block:"nearest"})},st=()=>{const t=fe(),s=Rt();if(t&&s.includes(t))return t;if(h()==="bookmarks"){const v=Xe();return v&&s.includes(`grp:${v}`)?`grp:${v}`:void 0}const p=ve();return p&&s.includes(`ses:${p}`)?`ses:${p}`:void 0},$s=t=>{if(!D)return;const s=D.getBoundingClientRect(),v=Array.from(D.querySelectorAll("[data-nav-id]")).filter(c=>{const k=c.getBoundingClientRect();return k.bottom>s.top+6&&k.top<s.bottom-6});if(v.length===0)return;const a=v.filter(c=>{const k=c.getBoundingClientRect();return k.top>=s.top-2&&k.bottom<=s.bottom+2}),d=a.length>0?a:v,l=t==="first"?d[0]:d[d.length-1];return(l==null?void 0:l.getAttribute("data-nav-id"))??void 0},Fn=t=>{if(!t||!D)return!1;const s=D.querySelector(`[data-nav-id="${t}"]`);if(!s)return!1;const p=D.getBoundingClientRect(),v=s.getBoundingClientRect();return v.bottom>p.top+4&&v.top<p.bottom-4},qn=t=>{const s=Rt();if(s.length===0)return;const p=document.activeElement;p&&(p.tagName==="INPUT"||p.tagName==="TEXTAREA")&&(D==null||D.focus({preventScroll:!0}));const v=st(),a=t>0&&Re==="down"||t>0&&!Fn(v)?"first":t<0&&Re==="up"||t<0&&!Fn(v)?"last":null;if(Re=null,a){const c=$s(a);if(c){qe(c);return}}const d=v?s.indexOf(v):-1,l=d===-1?t>0?0:s.length-1:(d+t+s.length)%s.length;qe(s[l])},ln=t=>{var d,l,c,k,b,A,R,L;const s=t.target,p=(s==null?void 0:s.tagName)==="INPUT"&&s.type!=="checkbox"&&s.type!=="button",v=(s==null?void 0:s.tagName)==="TEXTAREA",a=p||v;if(t.key==="Escape"){if(ct()){t.preventDefault(),t.stopPropagation(),Ae();return}if(Dn()){t.preventDefault(),t.stopPropagation(),ft(null);return}if(An()){t.preventDefault(),t.stopPropagation(),Qe(null);return}if(h()==="bookmarks"&&I().trim().length>0){t.preventDefault(),t.stopPropagation(),F("");return}if(_().trim().length>0){t.preventDefault(),t.stopPropagation(),S("");return}return}if(!((d=s==null?void 0:s.closest)!=null&&d.call(s,".oss-inline-box"))){if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="f"){t.preventDefault(),t.stopPropagation();const m=oe==null?void 0:oe.querySelector(".oss-search-wrap input");m==null||m.focus(),m==null||m.select();return}if(t.ctrlKey&&!t.altKey&&!t.metaKey&&t.key==="Tab"){t.preventDefault(),t.stopPropagation(),(l=t.stopImmediatePropagation)==null||l.call(t);const m=["sessions","openTabs","bookmarks"],f=m.indexOf(h()),y=m[(f+(t.shiftKey?-1:1)+m.length)%m.length];q(new Set),x(y),queueMicrotask(()=>{if(!oe)return;const T=document.activeElement;(!T||!oe.contains(T))&&(D??oe).focus({preventScroll:!0})});return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="r"){t.preventDefault(),t.stopPropagation(),an();return}if(t.altKey&&!t.ctrlKey&&!t.metaKey){const m=t.key.toLowerCase();if(m==="1"){t.preventDefault(),t.stopPropagation(),q(new Set),x("sessions");return}if(m==="2"){t.preventDefault(),t.stopPropagation(),q(new Set),x("openTabs");return}if(m==="3"){t.preventDefault(),t.stopPropagation(),q(new Set),x("bookmarks");return}if(m==="w"){t.preventDefault(),t.stopPropagation(),q(new Set),x(f=>f==="sessions"?"openTabs":f==="openTabs"?"bookmarks":"sessions");return}if(m==="b"){t.preventDefault(),t.stopPropagation(),Ze(ne());return}if(m==="u"){t.preventDefault(),t.stopPropagation(),le()?Me(null):En();return}if(m==="l"&&h()==="sessions"){(((c=ue())==null?void 0:c.total)??0)>Ce().length&&(t.preventDefault(),t.stopPropagation(),_e(f=>f+500));return}if(m==="s"){t.preventDefault(),t.stopPropagation(),ye(f=>f==="tbc"?"all":f==="all"?"done":"tbc");return}if(m==="p"&&g()){t.preventDefault(),t.stopPropagation(),He(f=>!f);return}if(m==="h"){t.preventDefault(),t.stopPropagation(),W(f=>!f);return}if(m==="e"){t.preventDefault(),t.stopPropagation(),Le({}),In(f=>f==="expanded"?"collapsed":"expanded");return}if(m==="i"&&h()==="sessions"){if(t.preventDefault(),t.stopPropagation(),u)Sn(f=>!f);else{const f=tt();f&&kn({id:f.sessionId,title:f.title,directory:f.directory})}return}if(m==="g"&&P().size>0){t.preventDefault(),t.stopPropagation(),rn();return}if(m==="m"&&P().size>0){t.preventDefault(),t.stopPropagation(),O([...P()],!0),q(new Set);return}if(m==="t"&&P().size>0){t.preventDefault(),t.stopPropagation(),O([...P()],!1),q(new Set);return}if(m==="c"){if(h()==="bookmarks"){const f=et();f&&(t.preventDefault(),t.stopPropagation(),Se(f));return}if(h()==="openTabs"&&P().size>0){t.preventDefault(),t.stopPropagation();const f=P();for(const y of Z())f.has(y.session.id)&&i.tabs.close(y.tabKey);q(new Set);return}}if((m==="="||m==="+")&&h()==="bookmarks"){const f=et();f&&(t.preventDefault(),t.stopPropagation(),Ke(f.id,ne()));return}if(m==="0"&&P().size>0){t.preventDefault(),t.stopPropagation(),q(new Set);return}}if(t.key==="F2"&&h()==="bookmarks"){const m=et();m&&(t.preventDefault(),t.stopPropagation(),Qe(m.id),en(m.name));return}if(t.key==="Delete"&&!a&&h()==="bookmarks"){const m=et();m&&(t.preventDefault(),t.stopPropagation(),i.stores.bookmarks.update(f=>{f.groups=f.groups.filter(y=>y.id!==m.id)}));return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="a"&&!a){const m=h()==="sessions"?Fe().map(f=>f.sessionId):h()==="openTabs"?Z().map(f=>f.session.id):[];m.length>0&&(t.preventDefault(),t.stopPropagation(),gt(m));return}if(t.key==="ArrowLeft"&&!a&&h()==="sessions"){const m=st(),f=m?Lt().get(m):void 0;if(!f)return;t.preventDefault(),t.stopPropagation(),f.kind==="node"&&f.nodeKey&&he(f.nodeKey)?Le(y=>({...y,[f.nodeKey]:!1})):f.parentNavId&&qe(f.parentNavId);return}if(t.key==="ArrowRight"&&!a&&h()==="sessions"){const m=st(),f=m?Lt().get(m):void 0;if(!f)return;t.preventDefault(),t.stopPropagation(),f.kind==="node"&&f.nodeKey&&(he(f.nodeKey)?f.firstChildNavId&&qe(f.firstChildNavId):Le(y=>({...y,[f.nodeKey]:!0})));return}if(t.key==="PageDown"){if(D){t.preventDefault(),t.stopPropagation();const m=Math.max(100,D.clientHeight-40);D.scrollTop=Math.min(D.scrollHeight-D.clientHeight,D.scrollTop+m),Re="down";const f=document.activeElement;f&&(f.tagName==="INPUT"||f.tagName==="TEXTAREA")&&D.focus({preventScroll:!0})}return}if(t.key==="PageUp"){if(D){t.preventDefault(),t.stopPropagation();const m=Math.max(100,D.clientHeight-40);D.scrollTop=Math.max(0,D.scrollTop-m),Re="up";const f=document.activeElement;f&&(f.tagName==="INPUT"||f.tagName==="TEXTAREA")&&D.focus({preventScroll:!0})}return}if(t.key==="ArrowDown"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="n"){t.preventDefault(),t.stopPropagation(),qn(1);return}if(t.key==="ArrowUp"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="p"){t.preventDefault(),t.stopPropagation(),qn(-1);return}if(t.key==="Home"&&!a){const m=Rt();m.length>0&&(t.preventDefault(),t.stopPropagation(),Re=null,qe(m[0]));return}if(t.key==="End"&&!a){const m=Rt();m.length>0&&(t.preventDefault(),t.stopPropagation(),Re=null,qe(m[m.length-1]));return}if(t.code==="Space"&&(!a||t.ctrlKey||t.metaKey)){if(h()==="sessions"){const m=st(),f=m?Lt().get(m):void 0;if((f==null?void 0:f.kind)==="node"){t.preventDefault(),t.stopPropagation(),gt(f.sessionIds);return}const y=(f==null?void 0:f.sessionId)??ve()??((k=Fe()[0])==null?void 0:k.sessionId);y&&(t.preventDefault(),t.stopPropagation(),nt(y,t.shiftKey));return}if(h()==="openTabs"){const m=st(),f=m!=null&&m.startsWith("ses:")?m.slice(4):ve()??((b=Z()[0])==null?void 0:b.session.id);f&&(t.preventDefault(),t.stopPropagation(),nt(f,t.shiftKey))}return}if(t.key==="Enter"&&!t.isComposing){if(t.preventDefault(),t.stopPropagation(),h()==="bookmarks"){const m=et();m&&(Y(m.sessions,t.shiftKey),(A=n.onRequestClose)==null||A.call(n));return}if(h()==="sessions"){const m=st(),f=m?Lt().get(m):void 0;if((f==null?void 0:f.kind)==="node"&&f.nodeKey&&P().size===0){Et(f.nodeKey);return}}if(P().size>0)on();else if(h()==="openTabs"){const m=ve()??((R=Z()[0])==null?void 0:R.session.id),f=Z().find(y=>y.session.id===m);f&&(i.tabs.focus(f.tabKey),(L=n.onRequestClose)==null||L.call(n))}else sn()}}};if(u){document.addEventListener("keydown",ln,!0),r.onCleanup(()=>document.removeEventListener("keydown",ln,!0));const t=()=>{if(!oe||!oe.isConnected)return!1;const v=oe.closest("[data-dialog-layer]");if(!v)return!1;const a=document.querySelectorAll("[data-dialog-layer]");return a.length>0&&a[a.length-1]===v},s=v=>{if(!t())return;const a=oe==null?void 0:oe.closest('[data-slot="dialog-content"]');if(!a)return;const d=v.target;d instanceof Node&&(a.contains(d)||d instanceof Element&&d.closest(".oss-ctx-menu"))||(v.stopImmediatePropagation(),queueMicrotask(()=>{if(!t())return;const l=(D&&D.isConnected?D:oe)??a.querySelector("input, button");l==null||l.focus({preventScroll:!0})}))},p=v=>{t()&&(v.preventDefault(),v.stopImmediatePropagation())};document.addEventListener("focusin",s,!0),document.addEventListener("interactOutside.focusOutside",p,!0),r.onCleanup(()=>{document.removeEventListener("focusin",s,!0),document.removeEventListener("interactOutside.focusOutside",p,!0)})}return(jn=n.renderFooterActions)==null||jn.call(n,{viewMode:h,checkedCount:()=>P().size,selectedItem:tt,showPrompts:Vt,togglePrompts:()=>Sn(t=>!t),openSelected:()=>sn(),openChecked:on}),(()=>{var t=ao(),s=t.firstChild,p=s.firstChild;e.addEventListener(t,"keydown",u?void 0:ln,!0);var v=oe;return typeof v=="function"?e.use(v,t):oe=t,e.className(t,u?"oss-root":"oss-pane-root"),e.insert(p,e.createComponent(o.Button,{size:"small",get variant(){return h()==="sessions"?"contrast":"ghost"},icon:"calendar",onClick:()=>{q(new Set),x("sessions")},get children(){return[u?"Sessions (YY/MM/DD)":"Sessions",Ns()]}}),null),e.insert(p,e.createComponent(o.Button,{size:"small",get variant(){return h()==="openTabs"?"contrast":"ghost"},icon:"sessions-stack",onClick:()=>{q(new Set),x("openTabs")},get children(){return[e.memo(()=>u?`Open tabs (${Z().length})`:`Open (${Z().length})`),Os()]}}),null),e.insert(p,e.createComponent(o.Button,{size:"small",get variant(){return h()==="bookmarks"?"contrast":"ghost"},icon:"pin",onClick:()=>{q(new Set),x("bookmarks")},get children(){return[e.memo(()=>`Labels (${Bt().length})`),js()]}}),null),e.insert(s,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"plus",onClick:()=>Ze(ne()),get children(){return[e.memo(()=>u?`Bookmark all open (${ne().length})`:`Bookmark (${ne().length})`),Gs()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return Dn()},children:a=>(()=>{var d=lo(),l=d.firstChild,c=l.firstChild,k=c.nextSibling;k.nextSibling;var b=l.nextSibling,A=ht;return typeof A=="function"?e.use(A,d):ht=d,e.insert(l,()=>a().sessions.length,k),e.insert(b,e.createComponent(o.TextInput,{label:"Tab group name",placeholder:"Group name (e.g. vedAH-svara)",get value(){return Qt()},onInput:zn,onSubmit:R=>{var L,m;Te(R,a().sessions)&&((m=(L=a()).onSaved)==null||m.call(L),ft(null))},autofocus:!0})),e.insert(d,e.createComponent(o.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!Qt().trim()},onClick:()=>{var R,L;Te(Qt(),a().sessions)&&((L=(R=a()).onSaved)==null||L.call(R),ft(null))},get children(){return["Save",lt()]}}),null),e.insert(d,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>ft(null),get children(){return["Cancel",$t()]}}),null),d})()}),null),e.insert(t,e.createComponent(r.Show,{get when(){return h()==="sessions"},get children(){return[(()=>{var a=Xs(),d=a.firstChild,l=d.nextSibling;return e.insert(d,e.createComponent(o.TextInput,{label:"Search sessions and prompts",placeholder:u?"Search titles, prompts, folder, or ses_... ID (Ctrl+F)":"Search titles & prompts… (Ctrl+F)",type:"search",get value(){return _()},onInput:c=>{Le({}),_e(500),S(c)},autofocus:u})),e.insert(l,e.createComponent(o.Button,{size:"small",get variant(){return le()?"contrast":"neutral"},icon:"bolt",get busy(){return ae()},onClick:()=>void En(),get children(){return[u?"Find unfinished (LLM)":"Unfinished",ns()]}}),null),e.insert(l,e.createComponent(o.Button,{size:"small",get variant(){return V()==="tbc"?"contrast":"neutral"},icon:"checklist",onClick:()=>ye(c=>c==="tbc"?"all":c==="all"?"done":"tbc"),get children(){return[e.memo(()=>e.memo(()=>V()==="tbc")()?"TBC":V()==="done"?"Done":"All"),Us()]}}),null),e.insert(l,e.createComponent(r.Show,{get when(){return g()},get children(){return e.createComponent(o.Button,{size:"small",get variant(){return Q()?"contrast":"neutral"},icon:"folder",onClick:()=>He(c=>!c),get children(){return[e.memo(()=>Q()?"Folder":"All dirs"),Ys()]}})}}),null),e.insert(l,e.createComponent(o.Button,{size:"small",get variant(){return K()?"contrast":"neutral"},icon:"archive",onClick:()=>W(c=>!c),get children(){return[e.memo(()=>K()?"Arch: on":"Arch: off"),Ws()]}}),null),e.insert(l,e.createComponent(o.Button,{size:"small",variant:"ghost",get icon(){return Jt()==="expanded"?"collapse":"expand"},onClick:()=>{Le({}),In(c=>c==="expanded"?"collapsed":"expanded")},get children(){return[e.memo(()=>Jt()==="expanded"?"Collapse":"Expand"),Hs()]}}),null),e.insert(l,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"refresh",get busy(){return mt()},onClick:()=>void an(),get children(){return[u?"Refresh":"",Vs()]}}),null),a})(),e.createComponent(r.Show,{get when(){return le()},children:a=>(()=>{var d=co(),l=d.firstChild,c=l.firstChild,k=c.nextSibling,b=k.nextSibling,A=b.nextSibling;return A.nextSibling,e.insert(k,()=>a().reasons.size),e.insert(l,()=>a().scanned,A),e.insert(d,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Me(null),get children(){return["Clear",ns()]}}),null),d})()}),e.createComponent(r.Show,{get when(){return P().size>0},get children(){var a=rs(),d=a.firstChild,l=d.firstChild;return e.insert(l,()=>P().size),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:on,get children(){return["Open ",e.memo(()=>P().size),lt()]}}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"pin",onClick:rn,get children(){return["Group",ss()]}}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"circle-check",onClick:()=>{O([...P()],!0),q(new Set)},get children(){return["Done",Js()]}}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"clock",onClick:()=>{O([...P()],!1),q(new Set)},get children(){return["TBC",Qs()]}}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>q(new Set),get children(){return["Clear",os()]}}),null),a}}),(()=>{var a=Zs(),d=a.firstChild,l=d.nextSibling;return e.insert(d,e.createComponent(r.Show,{get when(){return ue()},fallback:"Indexing…",children:c=>u?`Showing ${c().items.length} of ${c().total} matches (${c().indexedSessions} sessions · ${c().indexedPrompts} user prompts · ${G().size} done)`:`${c().items.length}/${c().total} · ${c().indexedPrompts} prompts · ${G().size} done`})),e.insert(l,e.createComponent(r.Show,{get when(){return Fe().length>0},get children(){return e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>gt(Fe().map(c=>c.sessionId)),get children(){return[e.memo(()=>Fe().every(c=>P().has(c.sessionId))?"None":"Select all"),is()]}})}}),null),e.insert(l,e.createComponent(r.Show,{get when(){return me()},get children(){return e.createComponent(o.Loader,{size:"small"})}}),null),a})(),e.createComponent(r.Show,{get when(){return zt()},children:a=>(()=>{var d=po();return d.firstChild,e.insert(d,a,null),d})()}),(()=>{var a=oo(),d=a.firstChild,l=D;return typeof l=="function"?e.use(l,d):D=d,e.insert(d,e.createComponent(r.Show,{get when(){return!me()||Ce().length>0},get fallback(){return(()=>{var c=Ot();return e.insert(c,e.createComponent(o.Loader,{size:"normal"})),c})()},get children(){return e.createComponent(r.Show,{get when(){return Ce().length>0},get fallback(){return uo()},get children(){return[e.createComponent(r.For,{get each(){return Pt()},children:c=>{const k=()=>he(c.key);return(()=>{var b=cs(),A=b.firstChild,R=A.firstChild,L=R.firstChild,m=L.firstChild,f=L.nextSibling,y=f.nextSibling;return R.$$click=()=>{de(`node:${c.key}`),Et(c.key)},R.addEventListener("mouseenter",()=>de(`node:${c.key}`)),e.insert(R,e.createComponent(o.Icon,{get name(){return k()?"chevron-down":"chevron-right"},size:"small"}),L),e.insert(L,()=>c.yy,m),e.insert(f,()=>c.fullYear),e.insert(y,()=>c.count),e.insert(b,e.createComponent(r.Show,{get when(){return k()},get children(){var T=un();return e.insert(T,e.createComponent(r.For,{get each(){return c.months},children:B=>{const X=()=>he(B.key);return(()=>{var H=cs(),re=H.firstChild,w=re.firstChild,J=w.firstChild,Pe=J.firstChild,vt=J.nextSibling,Ft=vt.nextSibling;return w.$$click=()=>{de(`node:${B.key}`),Et(B.key)},w.addEventListener("mouseenter",()=>de(`node:${B.key}`)),e.insert(w,e.createComponent(o.Icon,{get name(){return X()?"chevron-down":"chevron-right"},size:"small"}),J),e.insert(J,()=>B.key,Pe),e.insert(vt,()=>B.monthName),e.insert(Ft,()=>B.count),e.insert(H,e.createComponent(r.Show,{get when(){return X()},get children(){var be=un();return e.insert(be,e.createComponent(r.For,{get each(){return B.days},children:ee=>{const bt=()=>he(ee.key),cn=()=>ee.items.map(kt=>kt.sessionId);return(()=>{var kt=mo(),_s=kt.firstChild,qt=_s.firstChild,ot=qt.nextSibling,dn=ot.firstChild,Gn=dn.nextSibling,Is=Gn.nextSibling;return qt.addEventListener("change",()=>gt(cn())),ot.$$click=()=>{de(`node:${ee.key}`),Et(ee.key)},ot.addEventListener("mouseenter",()=>de(`node:${ee.key}`)),e.insert(ot,e.createComponent(o.Icon,{get name(){return bt()?"chevron-down":"chevron-right"},size:"small"}),dn),e.insert(dn,()=>ee.key),e.insert(Gn,()=>ee.weekday),e.insert(Is,()=>ee.items.length),e.insert(kt,e.createComponent(r.Show,{get when(){return bt()},get children(){var ge=un();return e.insert(ge,e.createComponent(r.For,{get each(){return ee.items},children:M=>{const De=()=>Pn(M.sessionId),yt=()=>fs(M.lastModel),xt=()=>U(M.sessionId),Ds=()=>{var ke;return(ke=le())==null?void 0:ke.reasons.get(M.sessionId)},zs=()=>({server:z(),id:M.sessionId,title:M.title,directory:M.directory});return(()=>{var ke=xo(),Un=ke.firstChild,Yn=Un.firstChild,Nt=Un.nextSibling,Wn=Nt.firstChild,rt=Wn.firstChild,wt=rt.firstChild,As=rt.nextSibling,Be=Wn.nextSibling,pn=Be.firstChild,it=pn.nextSibling,Ms=it.firstChild,Ps=Nt.nextSibling,Ct=Ps.firstChild,Hn=Ct.firstChild;return ke.$$contextmenu=C=>Ln(C,zs()),ke.addEventListener("mouseenter",()=>{de(`ses:${M.sessionId}`),ce(M.sessionId)}),Yn.$$click=C=>{C.stopPropagation(),nt(M.sessionId,C.shiftKey)},Nt.$$click=C=>{if(C.shiftKey||C.ctrlKey||C.metaKey){C.preventDefault(),nt(M.sessionId,C.shiftKey);return}sn(M)},e.insert(rt,e.createComponent(r.Show,{get when(){return De()==="running"},get children(){var C=ds();return C.firstChild,e.insert(C,e.createComponent(o.Icon,{name:"bolt",size:"small"}),null),C}}),wt),e.insert(rt,e.createComponent(r.Show,{get when(){return De()==="attention"},get children(){var C=fo();return C.firstChild,e.insert(C,e.createComponent(o.Icon,{name:"circle-exclamation",size:"small"}),null),C}}),wt),e.insert(rt,e.createComponent(r.Show,{get when(){return De()==="focused"},get children(){var C=ps();return C.firstChild,e.insert(C,e.createComponent(o.Icon,{name:"status-active",size:"small"}),null),C}}),wt),e.insert(rt,e.createComponent(r.Show,{get when(){return De()==="open"},get children(){var C=ho();return C.firstChild,e.insert(C,e.createComponent(o.Icon,{name:"eye",size:"small"}),null),C}}),wt),e.insert(wt,()=>M.title),e.insert(As,()=>jt(M.timeUpdated)),e.insert(Be,e.createComponent(Tn,{get sessionId(){return M.sessionId}}),pn),e.insert(pn,()=>Gt(M.directory)),e.insert(Be,e.createComponent(r.Show,{get when(){return De()==="running"},get children(){return go()}}),it),e.insert(Be,e.createComponent(r.Show,{get when(){return De()==="attention"},get children(){return vo()}}),it),e.insert(Be,e.createComponent(r.Show,{get when(){return Ds()},children:C=>(()=>{var at=wo();return at.firstChild,e.insert(at,C,null),at})()}),it),e.insert(Be,e.createComponent(r.Show,{get when(){return yt()},get children(){var C=us();return e.insert(C,yt),e.effect(()=>e.setAttribute(C,"title",M.lastModel)),C}}),it),e.insert(it,()=>M.promptCount,Ms),e.insert(Be,e.createComponent(r.Show,{get when(){return M.archived},get children(){return bo()}}),null),e.insert(Be,e.createComponent(r.Show,{get when(){return M.outcome==="failed"},get children(){return ko()}}),null),e.insert(Nt,e.createComponent(r.Show,{get when(){return e.memo(()=>!!M.snippet)()&&_().trim().length>0},get children(){var C=yo();return e.insert(C,()=>M.snippet),C}}),null),Ct.$$click=C=>{C.stopPropagation(),O([M.sessionId],!xt())},e.insert(Ct,e.createComponent(o.Icon,{get name(){return xt()?"circle-check":"clock"},size:"small"}),Hn),e.insert(Hn,()=>xt()?"Done":"TBC"),e.effect(C=>{var es,ts;var at=`ses:${M.sessionId}`,Vn=M.sessionId,Xn=fe()===`ses:${M.sessionId}`||!((es=fe())!=null&&es.startsWith("node:"))&&((ts=tt())==null?void 0:ts.sessionId)===M.sessionId?"true":"false",Jn=P().has(M.sessionId)?"true":"false",Qn=`oss-status-btn ${xt()?"oss-status-done":""}`,Zn=xt()?"Marked Done — click to set To be continued":"To be continued — click to mark Done";return at!==C.e&&e.setAttribute(ke,"data-nav-id",C.e=at),Vn!==C.t&&e.setAttribute(ke,"data-session-id",C.t=Vn),Xn!==C.a&&e.setAttribute(ke,"data-active",C.a=Xn),Jn!==C.o&&e.setAttribute(ke,"data-checked",C.o=Jn),Qn!==C.i&&e.className(Ct,C.i=Qn),Zn!==C.n&&e.setAttribute(Ct,"title",C.n=Zn),C},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),e.effect(()=>Yn.checked=P().has(M.sessionId)),ke})()}})),ge}}),null),e.effect(ge=>{var M=`Select all ${ee.items.length} sessions on ${ee.key}`,De=`node:${ee.key}`,yt=fe()===`node:${ee.key}`?"true":"false";return M!==ge.e&&e.setAttribute(qt,"title",ge.e=M),De!==ge.t&&e.setAttribute(ot,"data-nav-id",ge.t=De),yt!==ge.a&&e.setAttribute(ot,"data-active",ge.a=yt),ge},{e:void 0,t:void 0,a:void 0}),e.effect(()=>qt.checked=cn().length>0&&cn().every(ge=>P().has(ge))),kt})()}})),be}}),null),e.effect(be=>{var ee=`node:${B.key}`,bt=fe()===`node:${B.key}`?"true":"false";return ee!==be.e&&e.setAttribute(w,"data-nav-id",be.e=ee),bt!==be.t&&e.setAttribute(w,"data-active",be.t=bt),be},{e:void 0,t:void 0}),H})()}})),T}}),null),e.effect(T=>{var B=`node:${c.key}`,X=fe()===`node:${c.key}`?"true":"false";return B!==T.e&&e.setAttribute(R,"data-nav-id",T.e=B),X!==T.t&&e.setAttribute(R,"data-active",T.t=X),T},{e:void 0,t:void 0}),b})()}}),e.createComponent(r.Show,{get when(){var c;return(((c=ue())==null?void 0:c.total)??0)>Ce().length},get children(){var c=to();return e.insert(c,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"arrow-down-to-line",onClick:()=>_e(k=>k+500),get children(){return["Load 500 more (",e.memo(()=>{var k;return(((k=ue())==null?void 0:k.total)??0)-Ce().length})," remaining)",eo()]}})),c}})]}})}})),e.insert(a,e.createComponent(r.Show,{get when(){return u&&Vt()},get children(){var c=so(),k=c.firstChild;return e.insert(k,()=>{var b;return((b=tt())==null?void 0:b.title)??"Prompts"}),e.insert(c,e.createComponent(r.Show,{get when(){return!bs()},get fallback(){return(()=>{var b=Ot();return e.insert(b,e.createComponent(o.Loader,{size:"small"})),b})()},get children(){var b=no();return e.insert(b,e.createComponent(r.Show,{get when(){return _n().length>0},get fallback(){return Co()},get children(){return e.createComponent(r.For,{get each(){return _n()},children:A=>(()=>{var R=So(),L=R.firstChild,m=L.nextSibling;return e.insert(L,()=>jt(A.timeCreated)),e.insert(m,()=>A.text),R})()})}})),b}}),null),c}}),null),a})()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return h()==="openTabs"},get children(){return[(()=>{var a=ro();return a.firstChild,e.insert(a,e.createComponent(r.Show,{get when(){return Z().length>0},get children(){return e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>gt(Z().map(d=>d.session.id)),get children(){return[e.memo(()=>Z().every(d=>P().has(d.session.id))?"Unselect all":"Select all"),is()]}})}}),null),a})(),e.createComponent(r.Show,{get when(){return P().size>0},get children(){var a=rs(),d=a.firstChild,l=d.firstChild;return e.insert(l,()=>P().size),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"contrast",icon:"pin",onClick:rn,get children(){return["Bookmark group…",ss()]}}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"danger",icon:"close",onClick:()=>{const c=P();for(const k of Z())c.has(k.session.id)&&i.tabs.close(k.tabKey);q(new Set)},get children(){return["Close tabs",as()]}}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"close-small",onClick:()=>q(new Set),get children(){return["Clear",os()]}}),null),a}}),(()=>{var a=ls(),d=D;return typeof d=="function"?e.use(d,a):D=a,e.insert(a,e.createComponent(r.Show,{get when(){return Z().length>0},get fallback(){return $o()},get children(){return e.createComponent(r.For,{get each(){return Z()},children:l=>{const c=()=>Pn(l.session.id),k=()=>U(l.session.id);return(()=>{var b=Io(),A=b.firstChild,R=A.firstChild,L=A.nextSibling,m=L.firstChild,f=m.firstChild,y=f.firstChild,T=m.nextSibling,B=T.firstChild,X=L.nextSibling,H=X.firstChild,re=H.firstChild;return b.$$contextmenu=w=>Ln(w,l.session,l.tabKey),b.addEventListener("mouseenter",()=>{de(`ses:${l.session.id}`),ce(l.session.id)}),R.$$click=w=>{w.stopPropagation(),nt(l.session.id,w.shiftKey)},L.$$click=w=>{var J;if(w.shiftKey||w.ctrlKey||w.metaKey){w.preventDefault(),nt(l.session.id,w.shiftKey);return}i.tabs.focus(l.tabKey),(J=n.onRequestClose)==null||J.call(n)},e.insert(f,e.createComponent(r.Show,{get when(){return c()==="running"},get children(){var w=ds();return w.firstChild,e.insert(w,e.createComponent(o.Icon,{name:"bolt",size:"small"}),null),w}}),y),e.insert(f,e.createComponent(r.Show,{get when(){return l.active},get children(){var w=ps();return w.firstChild,e.insert(w,e.createComponent(o.Icon,{name:"status-active",size:"small"}),null),w}}),y),e.insert(y,()=>l.session.title),e.insert(T,e.createComponent(Tn,{get sessionId(){return l.session.id}}),B),e.insert(B,()=>Gt(l.session.directory)),e.insert(T,e.createComponent(r.Show,{get when(){return l.active},get children(){return _o()}}),null),e.insert(T,e.createComponent(r.Show,{get when(){return l.lastModel},get children(){var w=us();return e.insert(w,()=>fs(l.lastModel)),e.effect(()=>e.setAttribute(w,"title",l.lastModel)),w}}),null),H.$$click=w=>{w.stopPropagation(),O([l.session.id],!k())},e.insert(H,e.createComponent(o.Icon,{get name(){return k()?"circle-check":"clock"},size:"small"}),re),e.insert(re,()=>k()?"Done":"TBC"),e.effect(w=>{var J=`ses:${l.session.id}`,Pe=l.session.id,vt=ve()===l.session.id?"true":"false",Ft=P().has(l.session.id)?"true":"false",be=`oss-status-btn ${k()?"oss-status-done":""}`;return J!==w.e&&e.setAttribute(b,"data-nav-id",w.e=J),Pe!==w.t&&e.setAttribute(b,"data-session-id",w.t=Pe),vt!==w.a&&e.setAttribute(b,"data-active",w.a=vt),Ft!==w.o&&e.setAttribute(b,"data-checked",w.o=Ft),be!==w.i&&e.className(H,w.i=be),w},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),e.effect(()=>R.checked=P().has(l.session.id)),b})()}})}})),a})()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return h()==="bookmarks"},get children(){return[(()=>{var a=io(),d=a.firstChild,l=d.nextSibling;return e.insert(d,e.createComponent(o.TextInput,{label:"Filter labels",placeholder:u?"Filter labels by words in title… (Ctrl+F)":"Filter labels by title…",type:"search",get value(){return I()},onInput:F,get autofocus(){return u&&h()==="bookmarks"}})),e.insert(l,e.createComponent(o.Button,{size:"small",get variant(){return $()?"contrast":"neutral"},icon:"magnifying-glass",onClick:()=>se(c=>!c),get children(){return $()?"Title + sessions":"Title only"}}),null),e.insert(l,e.createComponent(r.Show,{get when(){return I().trim().length>0},get children(){return e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>F(""),get children(){return["Clear",$t()]}})}}),null),a})(),(()=>{var a=ls(),d=D;return typeof d=="function"?e.use(d,a):D=a,e.insert(a,e.createComponent(r.Show,{get when(){return Tt().length>0},get fallback(){return(()=>{var l=Ot();return e.insert(l,(()=>{var c=e.memo(()=>Bt().length===0);return()=>c()?'No labels yet. Click "Bookmark" above, or select rows and right-click.':`No labels match "${I().trim()}".`})()),l})()},get children(){return e.createComponent(r.For,{get each(){return Tt()},children:l=>(()=>{var c=To(),k=c.firstChild,b=k.firstChild,A=b.firstChild,R=A.nextSibling,L=R.nextSibling,m=b.nextSibling,f=k.nextSibling;return c.addEventListener("mouseenter",()=>{de(`grp:${l.id}`),Je(l.id)}),A.$$click=()=>{i.stores.bookmarks.update(y=>{const T=y.groups.find(B=>B.id===l.id);T&&(T.color=Wo(T.color))})},e.insert(R,()=>l.name),e.insert(L,()=>l.sessions.length),e.insert(b,e.createComponent(r.Show,{get when(){return l.updatedAt},get children(){var y=Do();return e.insert(y,()=>ms(l.updatedAt)),e.effect(()=>e.setAttribute(y,"title",new Date(l.updatedAt).toLocaleString())),y}}),null),e.insert(m,e.createComponent(o.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:()=>{var y;Y(l.sessions,!1),(y=n.onRequestClose)==null||y.call(n)},get children(){return["Open",lt()]}}),null),e.insert(m,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"repeat",onClick:()=>{var y;Y(l.sessions,!0),(y=n.onRequestClose)==null||y.call(n)},get children(){return["Replace",zo()]}}),null),e.insert(m,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"close",get disabled(){return pe(l.sessions)===0},onClick:()=>Se(l),get children(){return["Close (",e.memo(()=>pe(l.sessions)),")",as()]}}),null),e.insert(m,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"plus",onClick:()=>Ke(l.id,ne()),get children(){return["Add open",Ao()]}}),null),e.insert(m,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"pencil-line",onClick:()=>{Qe(l.id),en(l.name)},get children(){return["Rename",Mo()]}}),null),e.insert(m,e.createComponent(o.Button,{size:"small",variant:"danger",icon:"trash",onClick:()=>{i.stores.bookmarks.update(y=>{y.groups=y.groups.filter(T=>T.id!==l.id)})},get children(){return["Delete",Po()]}}),null),e.insert(c,e.createComponent(r.Show,{get when(){return An()===l.id},get children(){var y=Bo(),T=y.firstChild;return e.insert(T,e.createComponent(o.TextInput,{label:"New group name",get value(){return Zt()},onInput:en,onSubmit:B=>{const X=B.trim();X&&(i.stores.bookmarks.update(H=>{const re=H.groups.find(w=>w.id===l.id);re&&(re.name=X,re.updatedAt=Date.now())}),Qe(null))},autofocus:!0})),e.insert(y,e.createComponent(o.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!Zt().trim()},onClick:()=>{const B=Zt().trim();B&&(i.stores.bookmarks.update(X=>{const H=X.groups.find(re=>re.id===l.id);H&&(H.name=B,H.updatedAt=Date.now())}),Qe(null))},get children(){return["Save",lt()]}}),null),e.insert(y,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Qe(null),get children(){return["Cancel",$t()]}}),null),y}}),f),e.insert(f,e.createComponent(r.For,{get each(){return ws(l.sessions)},children:y=>{const T=()=>Bn(y);return(()=>{var B=Ko(),X=B.firstChild,H=X.firstChild,re=H.nextSibling;return X.$$click=()=>{var w;Y([y],!1),(w=n.onRequestClose)==null||w.call(n)},e.insert(H,()=>y.title),e.insert(re,()=>Gt(y.directory)),e.insert(X,e.createComponent(r.Show,{get when(){return T()},children:w=>(()=>{var J=Eo();return e.insert(J,()=>ms(w())),e.effect(()=>e.setAttribute(J,"title",new Date(w()).toLocaleString())),J})()}),null),e.insert(B,e.createComponent(o.IconButton,{icon:"close-small",label:"Remove from group",size:"small",variant:"ghost",onClick:()=>{i.stores.bookmarks.update(w=>{const J=w.groups.find(Pe=>Pe.id===l.id);J&&(J.sessions=J.sessions.filter(Pe=>Pe.id!==y.id),J.updatedAt=Date.now())})}}),null),B})()}})),e.effect(y=>{var w;var T=`grp:${l.id}`,B=l.id,X=((w=et())==null?void 0:w.id)===l.id?"true":"false",H=_t(l.color),re=_t(l.color);return T!==y.e&&e.setAttribute(c,"data-nav-id",y.e=T),B!==y.t&&e.setAttribute(c,"data-group-id",y.t=B),X!==y.a&&e.setAttribute(c,"data-active",y.a=X),H!==y.o&&e.setStyleProperty(A,"background",y.o=H),re!==y.i&&e.setStyleProperty(f,"border-left-color",y.i=re),y},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),c})()})}})),a})()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return u?ct():null},keyed:!0,children:a=>mn(a)}),null),t})()}const kn=n=>{var I,F,$;const o=i.sessions.current(),u=(n==null?void 0:n.id)??(o==null?void 0:o.id);if(!u){i.toast.show({variant:"default",title:"No active session to inspect"});return}const g=(I=i.servers.get(z()))==null?void 0:I.data,h=g==null?void 0:g.session.get(u),x=(n==null?void 0:n.title)??((F=h==null?void 0:h.title)==null?void 0:F.trim())??u,_=(n==null?void 0:n.directory)??(o==null?void 0:o.directory)??(($=h==null?void 0:h.location)==null?void 0:$.directory)??"",S=i.ui;i.dialogs.open(se=>{const[Q,He]=r.createSignal(!0),[K,W]=r.createSignal(null),[V,ye]=r.createSignal([]),[xe,_e]=r.createSignal("");i.client.rpc(St).prompts({sessionId:u}).then(E=>{ye(E.prompts)}).catch(E=>{W(E instanceof Error?E.message:String(E))}).finally(()=>He(!1));const ue=r.createMemo(()=>{const E=xe().trim().toLowerCase(),ae=V();return E?ae.filter(Ie=>Ie.text.toLowerCase().includes(E)):ae}),Ve=()=>U(u);let me;const ut=E=>{if(!me||!me.isConnected)return;const ae=me.closest('[data-slot="dialog-content"]');!ae||!(E.target instanceof Node)||ae.contains(E.target)||(E.stopImmediatePropagation(),queueMicrotask(()=>me==null?void 0:me.focus({preventScroll:!0})))},mt=E=>{!me||!me.isConnected||(E.preventDefault(),E.stopImmediatePropagation())};return document.addEventListener("focusin",ut,!0),document.addEventListener("interactOutside.focusOutside",mt,!0),r.onCleanup(()=>{document.removeEventListener("focusin",ut,!0),document.removeEventListener("interactOutside.focusOutside",mt,!0)}),e.createComponent(S.Dialog,{title:`Prompts: ${x}`,get description(){return _?`${Gt(_)} · ${u}`:u},size:"large",get footer(){return(()=>{var E=Ro(),ae=E.firstChild;return e.insert(ae,e.createComponent(S.Button,{size:"small",get variant(){return Ve()?"contrast":"neutral"},get icon(){return Ve()?"circle-check":"clock"},onClick:()=>O([u],!Ve()),get children(){return Ve()?"Marked Done":"To be continued"}}),null),e.insert(ae,e.createComponent(S.Button,{size:"small",variant:"ghost",icon:"copy",get disabled(){return V().length===0},onClick:()=>{const Ie=V().map((le,Me)=>`[#${Me+1} ${jt(le.timeCreated)}]
${le.text}`).join(`

---

`);i.system.copy(Ie),i.toast.show({variant:"success",title:"Copied all prompts"})},get children(){return["Copy all (",e.memo(()=>V().length),")"]}}),null),e.insert(E,e.createComponent(S.Button,{variant:"neutral",icon:"close",get onClick(){return se.close},get children(){return["Close",$t()]}}),null),E})()},get children(){var E=Lo(),ae=E.firstChild,Ie=ae.firstChild,le=Ie.nextSibling,Me=le.firstChild,zt=Me.nextSibling;zt.nextSibling;var we=ae.nextSibling,ve=me;return typeof ve=="function"?e.use(ve,E):me=E,e.insert(Ie,e.createComponent(S.TextInput,{label:"Filter prompts",placeholder:"Filter user prompts in this session…",type:"search",get value(){return xe()},onInput:_e,autofocus:!0})),e.insert(le,()=>ue().length,Me),e.insert(le,()=>V().length,zt),e.insert(E,e.createComponent(r.Show,{get when(){return K()},children:ce=>(()=>{var fe=Fo();return fe.firstChild,e.insert(fe,ce,null),fe})()}),we),e.insert(we,e.createComponent(r.Show,{get when(){return!Q()},get fallback(){return(()=>{var ce=Ot();return e.insert(ce,e.createComponent(S.Loader,{size:"normal"})),ce})()},get children(){return e.createComponent(r.Show,{get when(){return ue().length>0},get fallback(){return qo()},get children(){return e.createComponent(r.For,{get each(){return ue()},children:(ce,fe)=>(()=>{var de=No(),Xe=de.firstChild,Je=Xe.firstChild,P=Je.firstChild,q=P.nextSibling;q.nextSibling;var Ht=Xe.nextSibling;return e.insert(Je,()=>fe()+1,q),e.insert(Je,()=>jt(ce.timeCreated),null),e.insert(Xe,e.createComponent(S.IconButton,{icon:"copy",label:"Copy prompt",size:"small",variant:"ghost",onClick:()=>{i.system.copy(ce.text),i.toast.show({variant:"success",title:"Copied prompt"})}}),null),e.insert(Ht,()=>ce.text),de})()})}})}})),E}})})},We=(n="sessions",o)=>{Ge&&(Ge.close(),Ge=void 0);const u=i.ui,g=i.dialogs.open(h=>{const[x,_]=r.createSignal(null);return r.onCleanup(()=>{Ge===g&&(Ge=void 0),Ue=void 0}),e.createComponent(u.Dialog,{title:"All sessions, prompts & tab groups",description:"Browse YY/MM/DD history, mark Done/TBC, find unfinished sessions with an LLM, or right-click multi-selected tabs to bookmark into Chrome-style groups.",size:"x-large",get footer(){return(()=>{var S=jo(),I=S.firstChild,F=I.nextSibling;return e.insert(F,e.createComponent(r.Show,{get when(){var $;return(($=x())==null?void 0:$.viewMode())==="sessions"},get children(){return e.createComponent(u.Button,{variant:"ghost",icon:"comment",onClick:()=>{var $;return($=x())==null?void 0:$.togglePrompts()},get children(){return[e.memo(()=>{var $;return($=x())!=null&&$.showPrompts()?"Hide prompts":"Inspect prompts"}),Oo()]}})}}),null),e.insert(F,e.createComponent(u.Button,{variant:"neutral",icon:"close",get onClick(){return h.close},get children(){return["Close",$t()]}}),null),e.insert(F,e.createComponent(r.Show,{get when(){var $;return((($=x())==null?void 0:$.checkedCount())??0)>0},get fallback(){return e.createComponent(r.Show,{get when(){var $;return(($=x())==null?void 0:$.viewMode())==="sessions"},get children(){return e.createComponent(u.Button,{variant:"contrast",icon:"arrow-up-right",get disabled(){var $;return!(($=x())!=null&&$.selectedItem())},onClick:()=>{var $;return($=x())==null?void 0:$.openSelected()},get children(){return["Open session",lt()]}})}})},get children(){return e.createComponent(u.Button,{variant:"contrast",icon:"arrow-up-right",onClick:()=>{var $;return($=x())==null?void 0:$.openChecked()},get children(){return["Open ",e.memo(()=>{var $;return($=x())==null?void 0:$.checkedCount()})," selected",lt()]}})}}),null),S})()},get children(){return e.createComponent(bn,{variant:"dialog",initialView:n,initialBookmarkDraft:o,get onRequestClose(){return h.close},registerInlineTrigger:S=>{Ue=S},renderFooterActions:S=>_(()=>S)})}})});Ge=g},[Wt,yn]=r.createSignal(null),xn=()=>{var u;const n=document.querySelectorAll("main");for(const g of n){const h=g.parentElement;if(h&&h.classList.contains("flex-row")){h!==Wt()&&yn(h);return}}const o=(u=n[0])==null?void 0:u.parentElement;o&&o!==Wt()&&yn(o)},wn=new MutationObserver(()=>xn());wn.observe(document.body,{childList:!0,subtree:!0}),xn(),r.onCleanup(()=>wn.disconnect());const hs=n=>{n.preventDefault();const o=n.clientX,u=i.stores.explorer.value.width,g=x=>{const _=Math.min(640,Math.max(260,u+(x.clientX-o)));i.stores.explorer.update(S=>{S.width=_})},h=()=>{window.removeEventListener("mousemove",g,!0),window.removeEventListener("mouseup",h,!0)};window.addEventListener("mousemove",g,!0),window.addEventListener("mouseup",h,!0)},[gs,vs]=r.createSignal(!1);let It;const Dt=()=>{i.stores.explorer.update(n=>{n.open=!n.open})};i.add(ie.Slot,{at:"window.bottom",render:()=>[e.createComponent(r.Show,{get when(){return e.memo(()=>!i.dialogs.active())()?ct():null},keyed:!0,children:n=>mn(n)}),e.createComponent(r.Show,{get when(){return Wt()},keyed:!0,children:n=>e.createComponent(e.Portal,{mount:n,ref:o=>{o.className="oss-portal-left"},get children(){return e.createComponent(r.Show,{get when(){return i.stores.explorer.value.open},get fallback(){return(()=>{var o=Uo();return o.$$click=Dt,e.insert(o,e.createComponent(i.ui.Icon,{name:"chevron-double-right",size:"small"})),o})()},get children(){var o=Go(),u=o.firstChild,g=u.firstChild,h=g.firstChild,x=h.firstChild,_=h.nextSibling,S=u.nextSibling;return e.insert(h,e.createComponent(i.ui.Icon,{name:"calendar",size:"small"}),x),e.insert(_,e.createComponent(i.ui.Tooltip,{value:"Force refresh session outline (Ctrl+R)",get children(){return e.createComponent(i.ui.IconButton,{icon:"refresh",label:"Force refresh session outline (Ctrl+R)",size:"small",variant:"ghost",get busy(){return gs()},onClick:()=>void(It==null?void 0:It())})}}),null),e.insert(_,e.createComponent(i.ui.IconButton,{icon:"outline-expand",label:"Open full dialog (Ctrl+Shift+K)",size:"small",variant:"ghost",onClick:()=>We("sessions")}),null),e.insert(_,e.createComponent(i.ui.IconButton,{icon:"chevron-left",label:"Collapse explorer (Ctrl+Shift+E)",size:"small",variant:"ghost",onClick:Dt}),null),e.insert(u,e.createComponent(bn,{variant:"pane",registerInlineTrigger:I=>{dt=I},registerRefresh:I=>{It=I},onRefreshingChange:vs}),null),S.$$mousedown=hs,e.effect(I=>e.setStyleProperty(o,"width",`${Math.min(640,Math.max(260,i.stores.explorer.value.width))}px`)),o}})}})})]}),i.add(ie.Command,()=>({id:"inspect-current-session",title:"Inspect prompts of current session",description:"View and search all user prompts sent in the active session",keywords:"prompts inspect current session history",section:"session",bind:"alt+i",editable:!0,enabled:!!i.sessions.current(),run:()=>kn()})),i.add(ie.Command,()=>({id:"toggle-explorer",title:"Toggle left session explorer",description:"Show or collapse the persistent left YY/MM/DD session explorer pane",keywords:"sidebar explorer left pane tree sessions",section:"navigation",bind:"mod+shift+e",featured:!0,run:Dt})),i.add(ie.Command,()=>({id:"search",title:"Search all sessions & prompts",description:"Full-text search across all past sessions, user prompts, and bookmarked tab groups",keywords:"history past sessions prompts search fts unfinished",section:"navigation",bind:"mod+shift+k",slash:{name:"history"},featured:!0,run:()=>We("sessions")})),i.add(ie.Command,()=>({id:"bookmark-open-tabs",title:"Bookmark open sessions as tab group",description:"Save all currently open session tabs into a named Chrome-style tab group",keywords:"bookmark tab group save open sessions",section:"navigation",run:()=>We("bookmarks",ne())})),i.add(ie.Command,()=>({id:"open-bookmark-group",title:"Bookmarked tab groups (open or create)",description:"Open, create, rename, or manage saved Chrome-style tab groups",keywords:"bookmark tab group open create restore",section:"navigation",bind:"mod+shift+b",run:()=>{const n=i.stores.bookmarks.value.groups;We("bookmarks",n.length===0?ne():void 0)}})),i.add(ie.TitlebarItem,()=>({id:"explorer",icon:"layout-left",label:i.stores.explorer.value.open?"Hide explorer":"Explorer",title:"Toggle left session explorer pane (Ctrl+Shift+E)",pressed:i.stores.explorer.value.open,run:Dt})),i.add(ie.TitlebarItem,()=>({id:"search",icon:"magnifying-glass",label:Ee().size>0?`All sessions (${Ee().size} tabs)`:"All sessions",title:"Search all past sessions, prompts & bookmarked tab groups (Ctrl+Shift+K)",run:()=>We(Ee().size>0?"openTabs":"sessions")}))},main(i){if(process.platform==="darwin")return;const z=Ne.Menu.getApplicationMenu(),G=Ne.Menu.buildFromTemplate([{label:"View",submenu:[{role:"reload",accelerator:"Ctrl+R"},{role:"toggleDevTools",accelerator:"Ctrl+Shift+I"},{role:"togglefullscreen",accelerator:"F11"}]}]);Ne.Menu.setApplicationMenu(G);const U=new Map,O=j=>{if(j.isDestroyed()||U.has(j))return;j.setMenuBarVisibility(!1);const Y=(ze,pe)=>{pe.control&&!pe.meta&&!pe.alt&&!pe.shift&&pe.key.toLowerCase()==="w"&&j.webContents.setIgnoreMenuShortcuts(!0)};j.webContents.on("before-input-event",Y),U.set(j,()=>{j.isDestroyed()||j.webContents.off("before-input-event",Y)})};for(const j of Ne.BrowserWindow.getAllWindows())O(j);const te=(j,Y)=>O(Y);Ne.app.on("browser-window-created",te),i.log.write("info","opencode-san main: disabled Electron default Ctrl+W window-close accelerator"),i.onCleanup(()=>{Ne.app.off("browser-window-created",te);for(const j of U.values())j();U.clear(),Ne.Menu.setApplicationMenu(z)})}});e.delegateEvents(["contextmenu","click","keydown","mousedown"]);exports.default=tr;
