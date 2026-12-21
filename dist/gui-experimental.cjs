"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),j=require("effect"),je=require("electron"),r=require("solid-js"),de=require("@opencode/plugin/gui"),Es=require("@opencode/plugin/rpc"),$t=Es.Rpc.define({id:"opencode-san.session-search",methods:{search:{input:{type:"object",properties:{query:{type:"string"},directory:{type:"string"},includeArchived:{type:"boolean"},includeEphemeral:{type:"boolean"},onlySessionIds:{type:"array",items:{type:"string"}},excludeSessionIds:{type:"array",items:{type:"string"}},limit:{type:"integer"},offset:{type:"integer"}},required:["query"],additionalProperties:!1},output:{type:"object",properties:{total:{type:"integer"},indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},items:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},title:{type:"string"},directory:{type:"string"},timeCreated:{type:"integer"},timeUpdated:{type:"integer"},archived:{type:"boolean"},outcome:{type:"string"},lastModel:{type:"string"},matchSource:{type:"string"},snippet:{type:"string"},promptCount:{type:"integer"}},required:["sessionId","title","directory","timeCreated","timeUpdated","archived","outcome","lastModel","matchSource","snippet","promptCount"],additionalProperties:!1}}},required:["total","indexedSessions","indexedPrompts","items"],additionalProperties:!1}},prompts:{input:{type:"object",properties:{sessionId:{type:"string"}},required:["sessionId"],additionalProperties:!1},output:{type:"object",properties:{sessionId:{type:"string"},prompts:{type:"array",items:{type:"object",properties:{messageId:{type:"string"},timeCreated:{type:"integer"},text:{type:"string"}},required:["messageId","timeCreated","text"],additionalProperties:!1}}},required:["sessionId","prompts"],additionalProperties:!1}},refresh:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},syncedMs:{type:"integer"}},required:["indexedSessions","indexedPrompts","syncedMs"],additionalProperties:!1}},findUnfinished:{input:{type:"object",properties:{excludeSessionIds:{type:"array",items:{type:"string"}},directory:{type:"string"},includeArchived:{type:"boolean"},limit:{type:"integer"}},additionalProperties:!1},output:{type:"object",properties:{scanned:{type:"integer"},model:{type:"string"},matches:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},reason:{type:"string"}},required:["sessionId","reason"],additionalProperties:!1}}},required:["scanned","model","matches"],additionalProperties:!1}}},events:{}});var Ks=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Find in session</span></span><span class=oss-kbd>Ctrl+F"),Ls=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Inspect session prompts</span></span><span class=oss-kbd>Alt+I"),ss=e.template("<div class=oss-ctx-sep>"),Rs=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Copy"),Fs=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label></div><button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Search all sessions…</span></span><span class=oss-kbd>Ctrl+Shift+K"),qs=e.template("<div class=oss-ctx-label>Add to tab group"),Ns=e.template("<button type=button class=oss-ctx-item><span>Open "),Os=e.template("<button type=button class=oss-ctx-item><span>Close <!> open tab(s)"),js=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label> <!> selected</div><button type=button class=oss-ctx-item><span>Bookmark to new tab group…</span></button><div class=oss-ctx-sep></div><button type=button class=oss-ctx-item><span>"),Gs=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px;overflow:hidden><span class=oss-dot></span><span style=overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span></span><span style=opacity:0.6;font-size:11px>"),Ys=e.template("<span class=oss-gchip><span class=oss-dot></span><span>"),Us=e.template("<span class=oss-kbd>Alt+1"),Ws=e.template("<span class=oss-kbd>Alt+2"),Hs=e.template("<span class=oss-kbd>Alt+3"),Xs=e.template("<span class=oss-kbd>Alt+B"),os=e.template("<span class=oss-kbd>Alt+U"),Vs=e.template("<span class=oss-kbd>Alt+S"),Qs=e.template("<span class=oss-kbd>Alt+P"),Js=e.template("<span class=oss-kbd>Alt+H"),Zs=e.template("<span class=oss-kbd>Alt+E"),eo=e.template("<span class=oss-kbd>Ctrl+R"),to=e.template("<div class=oss-toolbar><div class=oss-search-wrap></div><div class=oss-controls>"),at=e.template("<span class=oss-kbd>Enter"),rs=e.template("<span class=oss-kbd>Alt+G"),no=e.template("<span class=oss-kbd>Alt+M"),so=e.template("<span class=oss-kbd>Alt+T"),is=e.template("<span class=oss-kbd>Alt+0"),as=e.template("<div class=oss-bulk-bar><span><strong></strong> selected"),ls=e.template("<span class=oss-kbd>Ctrl+A"),oo=e.template("<div class=oss-meta-bar><span></span><div style=display:flex;align-items:center;gap:6px>"),ro=e.template("<span class=oss-kbd>Alt+L"),io=e.template("<div class=oss-footer-row>"),ao=e.template("<div class=oss-preview-list>"),lo=e.template("<div class=oss-preview><div style=font-size:12px;font-weight:600>"),co=e.template("<div class=oss-body><div class=oss-list tabindex=-1>"),po=e.template("<div class=oss-meta-bar><span>Select multiple &amp; <strong>right-click</strong> to bookmark into a group."),cs=e.template("<span class=oss-kbd>Alt+C"),ds=e.template("<div class=oss-list tabindex=-1>"),_t=e.template("<span class=oss-kbd>Esc"),uo=e.template('<div class=oss-toolbar><div class="oss-search-wrap oss-bookmark-search-wrap"></div><div class=oss-controls>'),mo=e.template("<div tabindex=-1><div class=oss-nav-tabs><div class=oss-nav-pills>"),fo=e.template("<div class=oss-inline-box><span style=font-size:12px;font-weight:600>Save <!> session(s):</span><div class=oss-inline-input-wrap>"),ho=e.template("<div class=oss-llm-bar><span>LLM: <strong></strong> unfinished (<!> scanned)"),go=e.template("<div class=oss-empty>Failed: "),Yt=e.template("<div class=oss-empty>"),vo=e.template("<div class=oss-empty>No sessions matched the current filter."),fn=e.template("<div class=oss-tree-children>"),ps=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label>/</span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),bo=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><input type=checkbox class=oss-check><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label></span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),us=e.template('<span class=oss-active-icon title="Running right now"><span class="oss-dot oss-dot-running">'),yo=e.template('<span class=oss-active-icon title="Needs approval or input"><span class="oss-dot oss-dot-attention">'),ms=e.template('<span class=oss-active-icon title="Current active tab"><span class="oss-dot oss-dot-open">'),ko=e.template('<span class=oss-active-icon title="Open in a tab"><span class="oss-dot oss-dot-open">'),xo=e.template('<span class="oss-badge oss-badge-running">running'),wo=e.template('<span class="oss-badge oss-badge-attention">needs input'),fs=e.template('<span class="oss-badge oss-badge-model">'),Co=e.template("<span class=oss-badge>archived"),So=e.template("<span class=oss-badge>failed"),$o=e.template("<div class=oss-snippet>"),_o=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div><span class=oss-row-date></span></div><div class=oss-row-sub><span class=oss-dir></span><span class=oss-badge>p</span></div></button><div class=oss-row-actions><button type=button><span>"),Io=e.template('<span class="oss-badge oss-badge-llm">LLM: '),Do=e.template("<div class=oss-empty>No user prompts recorded."),zo=e.template("<div class=oss-prompt-card><div class=oss-prompt-time></div><div>"),Ao=e.template("<div class=oss-empty>No session tabs currently open."),Mo=e.template('<span class="oss-badge oss-badge-open">current'),To=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div></div><div class=oss-row-sub><span class=oss-dir></span></div></button><div class=oss-row-actions><button type=button><span>"),Po=e.template("<span class=oss-row-date>"),Bo=e.template("<span class=oss-kbd>Shift+Enter"),Eo=e.template("<span class=oss-kbd>Alt+="),Ko=e.template("<span class=oss-kbd>F2"),Lo=e.template("<span class=oss-kbd>Del"),Ro=e.template("<div class=oss-inline-box><div class=oss-inline-input-wrap>"),Fo=e.template('<div class=oss-group-card><div class=oss-group-hdr><div class=oss-group-title-row><button type=button class=oss-group-pill title="Cycle group color"></button><strong style=font-size:13px></strong><span class=oss-badge></span></div><div style=display:flex;gap:4px;flex-wrap:wrap></div></div><div class=oss-group-items>'),qo=e.template("<div class=oss-group-item><button type=button class=oss-group-item-btn><span style=font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span><span class=oss-dir style=font-size:10.5px;opacity:0.65>"),No=e.template("<span class=oss-row-date style=margin-left:auto>"),Oo=e.template("<div class=oss-root tabindex=-1><div class=oss-toolbar><div class=oss-search-wrap></div><span style=font-size:12px;opacity:0.7> / <!> prompts</span></div><div class=oss-preview-list>"),jo=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><div style=display:flex;gap:6px>"),Go=e.template("<div class=oss-empty>Failed to load prompts: "),Yo=e.template("<div class=oss-empty>No matching prompts in this session."),Uo=e.template("<div class=oss-prompt-card><div class=oss-prompt-time style=display:flex;justify-content:space-between;align-items:center><span>#<!> · </span></div><div>"),Wo=e.template("<span class=oss-kbd>Alt+I"),Ho=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><span style=font-size:12px;opacity:0.68>↑/↓ navigate · Ctrl+Tab tabs · Space check · Enter open · Ctrl+F find · Esc clear</span><div style=display:flex;gap:8px>"),Xo=e.template('<aside class=oss-explorer-aside><div class=oss-explorer-inner><div class=oss-explorer-hdr><span class=oss-explorer-title><span>Session Explorer</span></span><div style=display:flex;align-items:center;gap:2px></div></div></div><div class=oss-explorer-resizer title="Drag to resize">'),Vo=e.template('<button type=button class=oss-explorer-rail title="Expand left Session Explorer (Ctrl+Shift+E)">');const Qo=`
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
`,Ge=[{id:"blue",label:"Steel",hex:"#3b82f6"},{id:"green",label:"Sage",hex:"#22c55e"},{id:"orange",label:"Copper",hex:"#f97316"},{id:"purple",label:"Iris",hex:"#8b5cf6"},{id:"pink",label:"Rose",hex:"#ec4899"},{id:"amber",label:"Amber",hex:"#eab308"}];function It(i){var A;return((A=Ge.find(U=>U.id===i))==null?void 0:A.hex)??Ge[0].hex}function Jo(i){const A=Ge.findIndex(U=>U.id===i);return Ge[(A+1)%Ge.length].id}const Zo=j.Schema.Struct({server:j.Schema.String,id:j.Schema.String}),er=j.Schema.Struct({server:j.Schema.String,id:j.Schema.String,title:j.Schema.String,directory:j.Schema.String}),tr=j.Schema.Struct({id:j.Schema.String,name:j.Schema.String,color:j.Schema.String,updatedAt:j.Schema.Number,sessions:j.Schema.Array(er)}),nr=de.Plugin.define({stores:{sessionTabs:de.Store.global(j.Schema.Struct({open:j.Schema.Array(Zo),activeId:j.Schema.String}),{open:[],activeId:""}),bookmarks:de.Store.global(j.Schema.Struct({groups:j.Schema.Array(tr)}),{groups:[]}),doneSessions:de.Store.global(j.Schema.Struct({ids:j.Schema.Array(j.Schema.String)}),{ids:[]}),explorer:de.Store.global(j.Schema.Struct({open:j.Schema.Boolean,width:j.Schema.Number}),{open:!0,width:360})}});function Ht(i){return String(i).padStart(2,"0")}function sr(i){const A=new Map;for(const H of i){const G=new Date(H.timeUpdated||H.timeCreated),oe=String(G.getFullYear()),Y=oe.slice(-2),X=Ht(G.getMonth()+1),Ae=Ht(G.getDate()),me=Y,_e=`${Y}/${X}`,Ye=`${Y}/${X}/${Ae}`;let re=A.get(me);re||(re={yy:Y,fullYear:oe,months:new Map,count:0},A.set(me,re)),re.count++;let Ie=re.months.get(_e);if(!Ie){const Ee=G.toLocaleDateString(void 0,{month:"short"});Ie={mm:X,monthName:Ee,days:new Map,count:0},re.months.set(_e,Ie)}Ie.count++;let Be=Ie.days.get(Ye);if(!Be){const Ee=G.toLocaleDateString(void 0,{weekday:"short"});Be={dd:Ae,weekday:Ee,items:[]},Ie.days.set(Ye,Be)}Be.items.push(H)}const U=[];for(const[H,G]of A){const oe=[];for(const[Y,X]of G.months){const Ae=[];for(const[me,_e]of X.days)Ae.push({key:me,dd:_e.dd,weekday:_e.weekday,items:_e.items});oe.push({key:Y,mm:X.mm,monthName:X.monthName,days:Ae,count:X.count})}U.push({key:H,yy:G.yy,fullYear:G.fullYear,months:oe,count:G.count})}return U}function Ut(i){if(!i)return"";const A=new Date(i),U=new Date;return A.getFullYear()===U.getFullYear()&&A.getMonth()===U.getMonth()&&A.getDate()===U.getDate()?A.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):A.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function hs(i){if(!i)return"";const A=new Date(i),U=new Date,H=A.getFullYear()===U.getFullYear();return A.toLocaleString(void 0,{month:"short",day:"numeric",...H?{}:{year:"numeric"},hour:"2-digit",minute:"2-digit"})}function Wt(i){return i.replace(/^\/home\/[^/]+/,"~")}function gs(i){if(!i)return"";const A=i.indexOf("/");return A>=0?i.slice(A+1):i}function or(i,A,U){const H=A.trim().toLowerCase().split(/\s+/).filter(Boolean);if(H.length===0)return!0;const G=U?`${i.name} ${i.sessions.map(oe=>oe.title).join(" ")}`.toLowerCase():i.name.toLowerCase();return H.every(oe=>G.includes(oe))}function rr(i){return[...i].sort((A,U)=>(U.updatedAt??0)-(A.updatedAt??0))}const ir=de.Plugin.define({...nr,setup(i){i.add(de.Style,Qo);const A=()=>i.servers.list().find(n=>{var s;return(s=i.servers.get(n))==null?void 0:s.builtin})??"sidecar",U=r.createMemo(()=>new Set(i.stores.doneSessions.value.ids)),H=n=>U().has(n),G=(n,s)=>{n.length!==0&&i.stores.doneSessions.update(f=>{const g=new Set(f.ids);for(const h of n)s?g.add(h):g.delete(h);f.ids=[...g]})};let oe=!1,Y="";r.createEffect(()=>{if(!i.layout.ready()||!i.stores.sessionTabs.ready()||i.servers.list().length===0)return;const s=i.tabs.list();if(!oe){oe=!0;const k=i.stores.sessionTabs.value;if(k.open.length>0){const S=new Set(s.map(x=>{var E;return(E=x.session)==null?void 0:E.id}).filter(x=>!!x)),I=A();for(const x of k.open){if(S.has(x.id))continue;const E=i.servers.get(x.server)?x.server:I;i.tabs.open({server:E,id:x.id},{focus:k.activeId===x.id})}return}}const f=[];let g="";for(const k of s)k.session&&(f.push({server:k.session.server.id,id:k.session.id}),k.active&&(g=k.session.id));const h=JSON.stringify({open:f,activeId:g});h!==Y&&(Y=h,i.stores.sessionTabs.set({open:f,activeId:g}))});const X=(n,s=!1)=>{if(n.length===0)return;const f=A();if(s){const g=new Set(n.map(h=>h.id));for(const h of i.tabs.list())h.session&&!g.has(h.session.id)&&i.tabs.close(h.key)}n.forEach((g,h)=>{const k=g.server&&i.servers.get(g.server)?g.server:f;i.tabs.open({server:k,id:g.id},{focus:h===n.length-1})})},Ae=r.createMemo(()=>{const n=new Set;for(const s of i.tabs.list())s.session&&n.add(s.session.id);return n}),me=n=>{const s=Ae();let f=0;for(const g of n)s.has(g.id)&&f++;return f},_e=n=>{const s=new Set(n.sessions.map(g=>g.id));let f=0;for(const g of i.tabs.list())g.session&&s.has(g.session.id)&&(i.tabs.close(g.key),f++);i.toast.show({variant:f>0?"success":"default",title:f>0?`Closed ${f} tab(s) from "${n.name}"`:`No open tabs in "${n.name}"`})},Ye=n=>{var g,h,k,S,I;if(!n.session)return;const s=((g=i.servers.get(n.session.server.id))==null?void 0:g.data)??((h=i.servers.get(A()))==null?void 0:h.data),f=s==null?void 0:s.session.get(n.session.id);return{server:n.session.server.id,id:n.session.id,title:((k=f==null?void 0:f.title)==null?void 0:k.trim())||n.session.id,directory:((S=n.session.location)==null?void 0:S.directory)||((I=f==null?void 0:f.location)==null?void 0:I.directory)||""}},re=()=>{const n=[],s=new Set;for(const f of i.tabs.list()){const g=Ye(f);!g||s.has(g.id)||(s.add(g.id),n.push(g))}return n},Ie=n=>{if(n.length===0)return"Tab group";const s=new Set(n.map(f=>f.directory).filter(Boolean));if(s.size===1){const g=[...s][0].split("/").filter(Boolean).pop();if(g)return g}return n[0].title.slice(0,40)||"Tab group"},Be=(n,s)=>{const f=n.trim();if(!f||s.length===0)return!1;const g=Ge[i.stores.bookmarks.value.groups.length%Ge.length].id,h={id:`grp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:f,color:g,updatedAt:Date.now(),sessions:s.map(k=>({...k}))};return i.stores.bookmarks.update(k=>{k.groups.unshift(h)}),i.toast.show({variant:"success",title:`Saved tab group "${h.name}"`,description:`${s.length} session${s.length===1?"":"s"}`}),!0},Ee=(n,s)=>{if(s.length===0)return;let f="",g=0;i.stores.bookmarks.update(h=>{const k=h.groups.find(I=>I.id===n);if(!k)return;f=k.name;const S=new Set(k.sessions.map(I=>I.id));for(const I of s)S.has(I.id)||(k.sessions.push({...I}),S.add(I.id),g++);k.updatedAt=Date.now()}),f&&i.toast.show({variant:"success",title:`Updated "${f}"`,description:g>0?`Added ${g} session(s)`:"All selected sessions were already in this group"})},[lt,Dt]=r.createSignal(null),he=()=>Dt(null);let Ue,We,ct;const hn=n=>{const s=Math.min(n.x,Math.max(8,window.innerWidth-270)),f=Math.min(n.y,Math.max(8,window.innerHeight-320));if(n.source==="main"){const S=n.selectedText?n.selectedText.length>26?`${n.selectedText.slice(0,26)}…`:n.selectedText:"",I=(x,E=0)=>{const M=document.querySelector('[data-component="timeline-search-bar"] input');M?(M.value=x,M.dispatchEvent(new Event("input",{bubbles:!0})),M.focus(),M.select()):E<6&&requestAnimationFrame(()=>I(x,E+1))};return(()=>{var x=Fs(),E=x.firstChild,M=E.nextSibling,_=M.firstChild,J=_.firstChild;return x.$$contextmenu=W=>W.preventDefault(),e.setStyleProperty(x,"left",`${s}px`),e.setStyleProperty(x,"top",`${f}px`),e.insert(E,S?`Search “${S}”`:"Main pane"),e.insert(x,e.createComponent(r.Show,{get when(){return n.hasCurrentSession},get children(){var W=Ks(),D=W.firstChild,N=D.firstChild;return W.$$click=()=>{const V=n.selectedText;he(),i.commands.run("session.search"),V&&requestAnimationFrame(()=>I(V))},e.insert(D,e.createComponent(i.ui.Icon,{name:"magnifying-glass",size:"small"}),N),W}}),M),M.$$click=()=>{const W=n.selectedText;he(),Le("sessions",void 0,W||void 0)},e.insert(_,e.createComponent(i.ui.Icon,{name:"magnifying-glass",size:"small"}),J),e.insert(x,e.createComponent(r.Show,{get when(){return n.hasCurrentSession},get children(){var W=Ls(),D=W.firstChild,N=D.firstChild;return W.$$click=()=>{const V=n.selectedText;he(),Xt(void 0,V||void 0)},e.insert(D,e.createComponent(i.ui.Icon,{name:"comment",size:"small"}),N),W}}),null),e.insert(x,e.createComponent(r.Show,{get when(){return n.selectedText},get children(){return[ss(),(()=>{var W=Rs(),D=W.firstChild,N=D.firstChild;return W.$$click=()=>{i.system.copy(n.selectedText),he()},e.insert(D,e.createComponent(i.ui.Icon,{name:"copy",size:"small"}),N),W})()]}}),null),x})()}const g=i.stores.bookmarks.value.groups,h=n.sessions.length,k=n.sessions.every(S=>H(S.id));return(()=>{var S=js(),I=S.firstChild,x=I.firstChild,E=x.nextSibling;E.nextSibling;var M=I.nextSibling;M.firstChild;var _=M.nextSibling,J=_.nextSibling,W=J.firstChild;return S.$$contextmenu=D=>D.preventDefault(),e.setStyleProperty(S,"left",`${s}px`),e.setStyleProperty(S,"top",`${f}px`),e.insert(I,h,x),e.insert(I,h===1?"session":"sessions",E),M.$$click=()=>{const D=n.sessions,N=n.onDone;he(),n.source==="dialog"&&i.dialogs.active()&&We?We(D,N):(n.source==="pane"||i.stores.explorer.value.open)&&ct?ct(D,N):(Le("bookmarks",D),N==null||N())},e.insert(M,e.createComponent(i.ui.Icon,{name:"plus",size:"small"}),null),e.insert(S,e.createComponent(r.Show,{get when(){return g.length>0},get children(){return[ss(),qs(),e.createComponent(r.For,{each:g,children:D=>(()=>{var N=Gs(),V=N.firstChild,pe=V.firstChild,De=pe.nextSibling,we=V.nextSibling;return N.$$click=()=>{var be;Ee(D.id,n.sessions),(be=n.onDone)==null||be.call(n),he()},e.insert(De,()=>D.name),e.insert(we,()=>D.sessions.length),e.effect(be=>e.setStyleProperty(pe,"background",It(D.color))),N})()})]}}),_),e.insert(S,e.createComponent(r.Show,{get when(){return n.showOpenAction},get children(){var D=Ns(),N=D.firstChild;return N.firstChild,D.$$click=()=>{var V;X(n.sessions,!1),(V=n.onDone)==null||V.call(n),he()},e.insert(N,h>1?`${h} sessions`:"session",null),D}}),J),e.insert(S,e.createComponent(r.Show,{get when(){return e.memo(()=>!!(n.showCloseTabsAction&&n.tabKeys))()&&n.tabKeys.length>0},get children(){var D=Os(),N=D.firstChild,V=N.firstChild,pe=V.nextSibling;return pe.nextSibling,D.$$click=()=>{var De;for(const we of n.tabKeys??[])i.tabs.close(we);(De=n.onDone)==null||De.call(n),he()},e.insert(N,()=>n.tabKeys.length,pe),D}}),J),J.$$click=()=>{G(n.sessions.map(D=>D.id),!k),he()},e.insert(W,k?"Mark as To be continued":"Mark as Done"),S})()},[Ke,He]=r.createSignal(new Set);let dt;r.createEffect(()=>{const n=Ke();document.querySelectorAll("[data-titlebar-tab-slot][data-tab-key]").forEach(f=>{const g=f.dataset.tabKey;g&&n.has(g)?f.setAttribute("data-oss-tab-selected","true"):f.removeAttribute("data-oss-tab-selected")})});const gn=n=>{var f;const s=n.target;lt()&&!((f=s==null?void 0:s.closest)!=null&&f.call(s,".oss-ctx-menu"))&&he()},vn=n=>{var h,k,S;if(n.button!==0)return;const s=n.target,f=(h=s==null?void 0:s.closest)==null?void 0:h.call(s,"[data-titlebar-tab-slot][data-tab-key]");if(!f){Ke().size>0&&!((k=s==null?void 0:s.closest)!=null&&k.call(s,".oss-ctx-menu"))&&He(new Set);return}const g=f.dataset.tabKey;if(g)if(n.ctrlKey||n.metaKey)n.preventDefault(),n.stopPropagation(),He(I=>{const x=new Set(I);return x.has(g)?x.delete(g):x.add(g),x}),dt=g;else if(n.shiftKey){n.preventDefault(),n.stopPropagation();const I=i.tabs.list().map(_=>_.key),x=dt??((S=i.tabs.list().find(_=>_.active))==null?void 0:S.key)??g,E=I.indexOf(x),M=I.indexOf(g);if(E!==-1&&M!==-1){const[_,J]=E<=M?[E,M]:[M,E];He(new Set(I.slice(_,J+1)))}else He(new Set([g]));dt=g}else Ke().size>0&&He(new Set),dt=g},bn=n=>{var E;const s=n.target,f=(E=s==null?void 0:s.closest)==null?void 0:E.call(s,"[data-titlebar-tab-slot][data-tab-key]");if(!f)return;const g=f.dataset.tabKey;if(!g)return;const h=Ke(),k=h.size>0&&h.has(g)?[...h]:n.ctrlKey||n.metaKey||n.shiftKey?[g]:[];if(k.length===0)return;const S=new Map(i.tabs.list().map(M=>[M.key,M])),I=[],x=[];for(const M of k){const _=S.get(M),J=_?Ye(_):void 0;J&&(I.push(J),x.push(M))}I.length!==0&&(n.preventDefault(),n.stopPropagation(),Dt({x:n.clientX,y:n.clientY,source:"tabbar",sessions:I,tabKeys:x,showCloseTabsAction:!0,onDone:()=>He(new Set)}))},yn=n=>{var g,h,k;if(n.defaultPrevented)return;const s=n.target;if(!((g=s==null?void 0:s.closest)!=null&&g.call(s,"main"))||s.closest('.oss-ctx-menu, .oss-explorer-aside, [data-slot="dialog-content"], [data-corvu-menu-content], [role="menu"], [data-component="terminal"], #browser-panel')||s.closest("img, video, a[href]")||s.isContentEditable||s.closest('input, textarea, select, [contenteditable="true"], [contenteditable=""]'))return;const f=((k=(h=window.getSelection())==null?void 0:h.toString())==null?void 0:k.trim())??"";n.preventDefault(),n.stopPropagation(),Dt({x:n.clientX,y:n.clientY,source:"main",selectedText:f,hasCurrentSession:!!i.sessions.current()})},kn=n=>{n.key==="Escape"&&lt()&&he()};document.addEventListener("pointerdown",gn,!0),document.addEventListener("click",vn,!0),document.addEventListener("contextmenu",bn,!0),document.addEventListener("contextmenu",yn,!1),document.addEventListener("keydown",kn,!0),r.onCleanup(()=>{document.removeEventListener("pointerdown",gn,!0),document.removeEventListener("click",vn,!0),document.removeEventListener("contextmenu",bn,!0),document.removeEventListener("contextmenu",yn,!1),document.removeEventListener("keydown",kn,!0)});function xn(n){var On,jn,Gn;const s=i.ui,f=n.variant==="dialog",g=()=>{var t;return(t=i.sessions.current())==null?void 0:t.directory},[h,k]=r.createSignal(n.initialView??"sessions"),[S,I]=r.createSignal(n.initialQuery??""),[x,E]=r.createSignal(""),[M,_]=r.createSignal(!1),[J,W]=r.createSignal(!1),[D,N]=r.createSignal(!1),[V,pe]=r.createSignal("tbc"),[De,we]=r.createSignal(500),[be,pt]=r.createSignal(null),[Re,fe]=r.createSignal(!0),[ut,mt]=r.createSignal(!1),[F,ie]=r.createSignal(!1),[ue,Ce]=r.createSignal(null),[Xe,Se]=r.createSignal(null),[ye,Me]=r.createSignal(void 0),[ae,te]=r.createSignal(void 0),[ft,Ve]=r.createSignal(void 0),[P,O]=r.createSignal(new Set),[Mt,Tt]=r.createSignal(void 0),[Qt,$n]=r.createSignal(!1),[ks,_n]=r.createSignal(!1),[In,Jt]=r.createSignal([]),[xs,Fe]=r.createSignal({}),[Zt,Dn]=r.createSignal("auto"),[zn,ht]=r.createSignal(n.initialBookmarkDraft&&n.initialBookmarkDraft.length>0?{sessions:n.initialBookmarkDraft}:null),[en,An]=r.createSignal(n.initialBookmarkDraft&&n.initialBookmarkDraft.length>0?Ie(n.initialBookmarkDraft):""),[Mn,Qe]=r.createSignal(null),[tn,nn]=r.createSignal("");let le,z,gt,qe=null,Pt=0,Bt=0;const ws=()=>{queueMicrotask(()=>{const t=gt==null?void 0:gt.querySelector("input");t==null||t.focus({preventScroll:!0}),t==null||t.select()})},Je=(t,o)=>{if(t.length===0){i.toast.show({variant:"default",title:"No sessions selected to bookmark"});return}An(Ie(t)),ht({sessions:t,onSaved:o}),ws()};(On=n.registerInlineTrigger)==null||On.call(n,Je),r.onCleanup(()=>{f&&We===Je?We=void 0:!f&&ct===Je&&(ct=void 0)});const Tn=r.createMemo(()=>{var l;const t=i.servers.get(A()),o=t==null?void 0:t.data,p=new Set,v=new Set;if(o){for(const c of o.session.active())p.add(o.session.root(c));for(const c of o.session.permission.sessions())v.add(o.session.root(c));for(const c of o.session.form.sessions())v.add(o.session.root(c))}const a=new Set;let d;for(const c of i.tabs.list()){const y=(l=c.session)==null?void 0:l.id;if(!y)continue;const b=o?o.session.root(y):y;a.add(b),c.active&&(d=b)}return{runningRoots:p,attentionRoots:v,openTabs:a,focusedSessionId:d}}),Pn=t=>{const o=Tn();return o.attentionRoots.has(t)?"attention":o.runningRoots.has(t)?"running":o.focusedSessionId===t?"focused":o.openTabs.has(t)?"open":"idle"},$e=r.createMemo(()=>{var t;return((t=be())==null?void 0:t.items)??[]}),Et=r.createMemo(()=>sr($e())),Kt=r.createMemo(()=>rr(i.stores.bookmarks.value.groups)),Cs=r.createMemo(()=>{const t=new Map;for(const o of $e())t.set(o.sessionId,o.timeUpdated||o.timeCreated||0);return t}),Bn=t=>{var l,c,y,b,T;const o=Cs(),p=A(),v=(l=i.servers.get(p))==null?void 0:l.data,a=(y=((c=i.servers.get(t.server))==null?void 0:c.data)??v)==null?void 0:y.session.get(t.id),d=((b=a==null?void 0:a.time)==null?void 0:b.updated)??((T=a==null?void 0:a.time)==null?void 0:T.created)??0;return Math.max(d,o.get(t.id)??0)},Ss=t=>t.map((o,p)=>({s:o,idx:p,ts:Bn(o)})).sort((o,p)=>p.ts!==o.ts?p.ts-o.ts:p.idx-o.idx).map(o=>o.s),$s=r.createMemo(()=>{const t=new Map;for(const o of Kt())for(const p of o.sessions){const v=t.get(p.id)??[];v.push({id:o.id,name:o.name,color:o.color}),t.set(p.id,v)}return t}),En=t=>e.createComponent(r.For,{get each(){return $s().get(t.sessionId)??[]},children:o=>(()=>{var p=Ys(),v=p.firstChild,a=v.nextSibling;return e.insert(a,()=>o.name),e.effect(d=>{var l=It(o.color),c=`Tab group: ${o.name}`,y=It(o.color);return l!==d.e&&e.setStyleProperty(p,"--oss-gcolor",d.e=l),c!==d.t&&e.setAttribute(p,"title",d.t=c),y!==d.a&&e.setStyleProperty(v,"background",d.a=y),d},{e:void 0,t:void 0,a:void 0}),p})()}),Lt=r.createMemo(()=>Kt().filter(t=>or(t,x(),M()))),Ze=()=>{const t=Lt(),o=ft();return(o?t.find(p=>p.id===o):void 0)??t[0]};let Rt;r.createEffect(()=>{if(f)return;const t=Tn().focusedSessionId;if(!t){Rt=void 0;return}if(Rt===t)return;const o=$e().find(y=>y.sessionId===t);if(!o)return;Rt=t;const p=new Date(o.timeUpdated||o.timeCreated),v=String(p.getFullYear()).slice(-2),a=Ht(p.getMonth()+1),d=Ht(p.getDate()),l=[v,`${v}/${a}`,`${v}/${a}/${d}`];Fe(y=>{const b={...y};for(const T of l)b[T]=!0;return b}),Me(t),te(`ses:${t}`);const c=y=>{const b=z==null?void 0:z.querySelector(`[data-nav-id="ses:${t}"]`);b?b.scrollIntoView({block:"nearest"}):y<5&&requestAnimationFrame(()=>c(y+1))};requestAnimationFrame(()=>c(0))});const ne=r.createMemo(()=>{var v;const t=A(),o=(v=i.servers.get(t))==null?void 0:v.data,p=[];for(const a of i.tabs.list()){const d=Ye(a);if(!d)continue;const l=o==null?void 0:o.session.get(d.id),c=l==null?void 0:l.model,y=c?`${c.providerID}/${c.id}`:"";p.push({tabKey:a.key,session:d,active:a.active,lastModel:y})}return p}),_s=r.createMemo(()=>{const t=new Set,o=Et();if(o.length===0)return t;const p=o[0];if(t.add(p.key),p.months.length>0){const v=p.months[0];t.add(v.key);for(const a of v.days.slice(0,2))t.add(a.key)}return t}),ge=t=>{const o=xs()[t];if(o!==void 0)return o;if(S().trim().length>0||ue()!==null)return!0;const p=Zt();return p==="expanded"?!0:p==="collapsed"?!1:_s().has(t)},Ft=t=>{const o=!ge(t);Fe(p=>({...p,[t]:o}))},Ne=r.createMemo(()=>{const t=[];for(const o of Et())if(ge(o.key)){for(const p of o.months)if(ge(p.key))for(const v of p.days)ge(v.key)&&t.push(...v.items)}return t}),et=r.createMemo(()=>{const t=ye(),o=Ne();return(t?o.find(p=>p.sessionId===t):void 0)??o[0]??$e()[0]}),sn=r.createMemo(()=>{const t=P(),o=A();return h()==="openTabs"?ne().filter(p=>t.has(p.session.id)).map(p=>p.session):$e().filter(p=>t.has(p.sessionId)).map(p=>({server:o,id:p.sessionId,title:p.title,directory:p.directory}))}),tt=(t,o=!1)=>{const p=h()==="openTabs"?ne().map(a=>a.session.id):Ne().map(a=>a.sessionId),v=Mt();if(o&&v&&v!==t){const a=p.indexOf(v),d=p.indexOf(t);if(a!==-1&&d!==-1){const[l,c]=a<=d?[a,d]:[d,a];O(y=>{const b=new Set(y);for(const T of p.slice(l,c+1))b.add(T);return b}),Tt(t);return}}O(a=>{const d=new Set(a);return d.has(t)?d.delete(t):d.add(t),d}),Tt(t)},vt=t=>{t.length!==0&&O(o=>{const p=new Set(o);if(t.every(a=>p.has(a)))for(const a of t)p.delete(a);else for(const a of t)p.add(a);return p})},Kn=async(t,o,p,v,a,d,l)=>{var y;const c=++Pt;fe(!0),Se(null);try{const b=g(),T=d?[...d.reasons.keys()]:v==="done"?a:void 0,q=!d&&v==="tbc"?a:void 0,R=await i.client.rpc($t).search({query:t,directory:o&&b?b:void 0,includeArchived:p,onlySessionIds:T,excludeSessionIds:q,limit:l,offset:0});if(c!==Pt)return;pt(R),(!ye()||!R.items.some(u=>u.sessionId===ye()))&&Me((y=R.items[0])==null?void 0:y.sessionId)}catch(b){if(c!==Pt)return;Se(b instanceof Error?b.message:String(b))}finally{c===Pt&&fe(!1)}};let on;r.createEffect(()=>{const t=S(),o=J(),p=D(),v=V(),a=i.stores.doneSessions.value.ids,d=ue(),l=De();i.tabs.list().length,clearTimeout(on),on=setTimeout(()=>{Kn(t,o,p,v,a,d,l)},t?110:0)}),r.onCleanup(()=>clearTimeout(on)),r.createEffect(()=>{const t=Qt(),o=et();if(!t||!o||h()!=="sessions"){Jt([]);return}const p=++Bt;_n(!0),i.client.rpc($t).prompts({sessionId:o.sessionId}).then(v=>{if(p!==Bt)return;Jt(v.prompts)}).catch(v=>{p===Bt&&(Jt([]),Se(v instanceof Error?v.message:String(v)))}).finally(()=>{p===Bt&&_n(!1)})});const rn=t=>{var p;const o=t??et();o&&(X([{id:o.sessionId}]),(p=n.onRequestClose)==null||p.call(n))},an=()=>{var o;const t=sn();t.length!==0&&(X(t),f||O(new Set),(o=n.onRequestClose)==null||o.call(n))},ln=()=>{const t=sn();t.length!==0&&Je(t,()=>O(new Set))},cn=async()=>{mt(!0),Se(null);try{await i.client.rpc($t).refresh({}),Rt=void 0,await Kn(S(),J(),D(),V(),i.stores.doneSessions.value.ids,ue(),De())}catch(t){Se(t instanceof Error?t.message:String(t))}finally{mt(!1)}};(jn=n.registerRefresh)==null||jn.call(n,cn),r.createEffect(()=>{var t;return(t=n.onRefreshingChange)==null?void 0:t.call(n,ut())}),r.onCleanup(()=>{var t;return(t=n.onRefreshingChange)==null?void 0:t.call(n,!1)});const Ln=async()=>{ie(!0),Se(null);try{const t=g(),o=await i.client.rpc($t).findUnfinished({excludeSessionIds:i.stores.doneSessions.value.ids,directory:J()&&t?t:void 0,includeArchived:D(),limit:120}),p=new Map;for(const v of o.matches)p.set(v.sessionId,v.reason);Ce({scanned:o.scanned,model:o.model,reasons:p}),k("sessions")}catch(t){Se(t instanceof Error?t.message:String(t))}finally{ie(!1)}},Rn=(t,o,p)=>{t.preventDefault(),t.stopPropagation();const v=P();let a,d;v.size>0&&v.has(o.id)?(a=sn(),h()==="openTabs"&&(d=ne().filter(l=>v.has(l.session.id)).map(l=>l.tabKey))):(a=[o],p&&(d=[p])),Dt({x:t.clientX,y:t.clientY,source:f?"dialog":"pane",sessions:a,tabKeys:d,showOpenAction:h()==="sessions",showCloseTabsAction:h()==="openTabs",onDone:()=>O(new Set)})},Fn=r.createMemo(()=>{const t=[];for(const o of Et()){const p=`node:${o.key}`,v=o.months.flatMap(d=>d.days.flatMap(l=>l.items.map(c=>c.sessionId))),a=o.months[0]?`node:${o.months[0].key}`:void 0;if(t.push({navId:p,kind:"node",nodeKey:o.key,parentNavId:void 0,firstChildNavId:a,sessionIds:v}),!!ge(o.key))for(const d of o.months){const l=`node:${d.key}`,c=d.days.flatMap(b=>b.items.map(T=>T.sessionId)),y=d.days[0]?`node:${d.days[0].key}`:void 0;if(t.push({navId:l,kind:"node",nodeKey:d.key,parentNavId:p,firstChildNavId:y,sessionIds:c}),!!ge(d.key))for(const b of d.days){const T=`node:${b.key}`,q=b.items.map(u=>u.sessionId),R=b.items[0]?`ses:${b.items[0].sessionId}`:void 0;if(t.push({navId:T,kind:"node",nodeKey:b.key,parentNavId:l,firstChildNavId:R,sessionIds:q}),!!ge(b.key))for(const u of b.items)t.push({navId:`ses:${u.sessionId}`,kind:"session",sessionId:u.sessionId,parentNavId:T,sessionIds:[u.sessionId]})}}}return t}),qt=r.createMemo(()=>new Map(Fn().map(t=>[t.navId,t]))),Nt=r.createMemo(()=>h()==="sessions"?Fn().map(t=>t.navId):h()==="openTabs"?ne().map(t=>`ses:${t.session.id}`):h()==="bookmarks"?Lt().map(t=>`grp:${t.id}`):[]),Oe=t=>{var o;te(t),t.startsWith("ses:")?Me(t.slice(4)):t.startsWith("grp:")&&Ve(t.slice(4)),(o=z==null?void 0:z.querySelector(`[data-nav-id="${t}"]`))==null||o.scrollIntoView({block:"nearest"})},nt=()=>{const t=ae(),o=Nt();if(t&&o.includes(t))return t;if(h()==="bookmarks"){const v=ft();return v&&o.includes(`grp:${v}`)?`grp:${v}`:void 0}const p=ye();return p&&o.includes(`ses:${p}`)?`ses:${p}`:void 0},Is=t=>{if(!z)return;const o=z.getBoundingClientRect(),v=Array.from(z.querySelectorAll("[data-nav-id]")).filter(c=>{const y=c.getBoundingClientRect();return y.bottom>o.top+6&&y.top<o.bottom-6});if(v.length===0)return;const a=v.filter(c=>{const y=c.getBoundingClientRect();return y.top>=o.top-2&&y.bottom<=o.bottom+2}),d=a.length>0?a:v,l=t==="first"?d[0]:d[d.length-1];return(l==null?void 0:l.getAttribute("data-nav-id"))??void 0},qn=t=>{if(!t||!z)return!1;const o=z.querySelector(`[data-nav-id="${t}"]`);if(!o)return!1;const p=z.getBoundingClientRect(),v=o.getBoundingClientRect();return v.bottom>p.top+4&&v.top<p.bottom-4},Nn=t=>{const o=Nt();if(o.length===0)return;const p=document.activeElement;p&&(p.tagName==="INPUT"||p.tagName==="TEXTAREA")&&(z==null||z.focus({preventScroll:!0}));const v=nt(),a=t>0&&qe==="down"||t>0&&!qn(v)?"first":t<0&&qe==="up"||t<0&&!qn(v)?"last":null;if(qe=null,a){const c=Is(a);if(c){Oe(c);return}}const d=v?o.indexOf(v):-1,l=d===-1?t>0?0:o.length-1:(d+t+o.length)%o.length;Oe(o[l])},dn=t=>{var d,l,c,y,b,T,q,R;const o=t.target,p=(o==null?void 0:o.tagName)==="INPUT"&&o.type!=="checkbox"&&o.type!=="button",v=(o==null?void 0:o.tagName)==="TEXTAREA",a=p||v;if(t.key==="Escape"){if(lt()){t.preventDefault(),t.stopPropagation(),he();return}if(zn()){t.preventDefault(),t.stopPropagation(),ht(null);return}if(Mn()){t.preventDefault(),t.stopPropagation(),Qe(null);return}if(h()==="bookmarks"&&x().trim().length>0){t.preventDefault(),t.stopPropagation(),E("");return}if(S().trim().length>0){t.preventDefault(),t.stopPropagation(),I("");return}return}if(!((d=o==null?void 0:o.closest)!=null&&d.call(o,".oss-inline-box"))){if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="f"){t.preventDefault(),t.stopPropagation();const u=le==null?void 0:le.querySelector(".oss-search-wrap input");u==null||u.focus(),u==null||u.select();return}if(t.ctrlKey&&!t.altKey&&!t.metaKey&&t.key==="Tab"){t.preventDefault(),t.stopPropagation(),(l=t.stopImmediatePropagation)==null||l.call(t);const u=["sessions","openTabs","bookmarks"],m=u.indexOf(h()),w=u[(m+(t.shiftKey?-1:1)+u.length)%u.length];O(new Set),k(w),queueMicrotask(()=>{if(!le)return;const L=document.activeElement;(!L||!le.contains(L))&&(z??le).focus({preventScroll:!0})});return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="r"){t.preventDefault(),t.stopPropagation(),cn();return}if(t.altKey&&!t.ctrlKey&&!t.metaKey){const u=t.key.toLowerCase();if(u==="1"){t.preventDefault(),t.stopPropagation(),O(new Set),k("sessions");return}if(u==="2"){t.preventDefault(),t.stopPropagation(),O(new Set),k("openTabs");return}if(u==="3"){t.preventDefault(),t.stopPropagation(),O(new Set),k("bookmarks");return}if(u==="w"){t.preventDefault(),t.stopPropagation(),O(new Set),k(m=>m==="sessions"?"openTabs":m==="openTabs"?"bookmarks":"sessions");return}if(u==="b"){t.preventDefault(),t.stopPropagation(),Je(re());return}if(u==="u"){t.preventDefault(),t.stopPropagation(),ue()?Ce(null):Ln();return}if(u==="l"&&h()==="sessions"){(((c=be())==null?void 0:c.total)??0)>$e().length&&(t.preventDefault(),t.stopPropagation(),we(m=>m+500));return}if(u==="s"){t.preventDefault(),t.stopPropagation(),pe(m=>m==="tbc"?"all":m==="all"?"done":"tbc");return}if(u==="p"&&g()){t.preventDefault(),t.stopPropagation(),W(m=>!m);return}if(u==="h"){t.preventDefault(),t.stopPropagation(),N(m=>!m);return}if(u==="e"){t.preventDefault(),t.stopPropagation(),Fe({}),Dn(m=>m==="expanded"?"collapsed":"expanded");return}if(u==="i"&&h()==="sessions"){if(t.preventDefault(),t.stopPropagation(),f)$n(m=>!m);else{const m=et();m&&Xt({id:m.sessionId,title:m.title,directory:m.directory})}return}if(u==="g"&&P().size>0){t.preventDefault(),t.stopPropagation(),ln();return}if(u==="m"&&P().size>0){t.preventDefault(),t.stopPropagation(),G([...P()],!0),O(new Set);return}if(u==="t"&&P().size>0){t.preventDefault(),t.stopPropagation(),G([...P()],!1),O(new Set);return}if(u==="c"){if(h()==="bookmarks"){const m=Ze();m&&(t.preventDefault(),t.stopPropagation(),_e(m));return}if(h()==="openTabs"&&P().size>0){t.preventDefault(),t.stopPropagation();const m=P();for(const w of ne())m.has(w.session.id)&&i.tabs.close(w.tabKey);O(new Set);return}}if((u==="="||u==="+")&&h()==="bookmarks"){const m=Ze();m&&(t.preventDefault(),t.stopPropagation(),Ee(m.id,re()));return}if(u==="0"&&P().size>0){t.preventDefault(),t.stopPropagation(),O(new Set);return}}if(t.key==="F2"&&h()==="bookmarks"){const u=Ze();u&&(t.preventDefault(),t.stopPropagation(),Qe(u.id),nn(u.name));return}if(t.key==="Delete"&&!a&&h()==="bookmarks"){const u=Ze();u&&(t.preventDefault(),t.stopPropagation(),i.stores.bookmarks.update(m=>{m.groups=m.groups.filter(w=>w.id!==u.id)}));return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="a"&&!a){const u=h()==="sessions"?Ne().map(m=>m.sessionId):h()==="openTabs"?ne().map(m=>m.session.id):[];u.length>0&&(t.preventDefault(),t.stopPropagation(),vt(u));return}if(t.key==="ArrowLeft"&&!a&&h()==="sessions"){const u=nt(),m=u?qt().get(u):void 0;if(!m)return;t.preventDefault(),t.stopPropagation(),m.kind==="node"&&m.nodeKey&&ge(m.nodeKey)?Fe(w=>({...w,[m.nodeKey]:!1})):m.parentNavId&&Oe(m.parentNavId);return}if(t.key==="ArrowRight"&&!a&&h()==="sessions"){const u=nt(),m=u?qt().get(u):void 0;if(!m)return;t.preventDefault(),t.stopPropagation(),m.kind==="node"&&m.nodeKey&&(ge(m.nodeKey)?m.firstChildNavId&&Oe(m.firstChildNavId):Fe(w=>({...w,[m.nodeKey]:!0})));return}if(t.key==="PageDown"){if(z){t.preventDefault(),t.stopPropagation();const u=Math.max(100,z.clientHeight-40);z.scrollTop=Math.min(z.scrollHeight-z.clientHeight,z.scrollTop+u),qe="down";const m=document.activeElement;m&&(m.tagName==="INPUT"||m.tagName==="TEXTAREA")&&z.focus({preventScroll:!0})}return}if(t.key==="PageUp"){if(z){t.preventDefault(),t.stopPropagation();const u=Math.max(100,z.clientHeight-40);z.scrollTop=Math.max(0,z.scrollTop-u),qe="up";const m=document.activeElement;m&&(m.tagName==="INPUT"||m.tagName==="TEXTAREA")&&z.focus({preventScroll:!0})}return}if(t.key==="ArrowDown"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="n"){t.preventDefault(),t.stopPropagation(),Nn(1);return}if(t.key==="ArrowUp"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="p"){t.preventDefault(),t.stopPropagation(),Nn(-1);return}if(t.key==="Home"&&!a){const u=Nt();u.length>0&&(t.preventDefault(),t.stopPropagation(),qe=null,Oe(u[0]));return}if(t.key==="End"&&!a){const u=Nt();u.length>0&&(t.preventDefault(),t.stopPropagation(),qe=null,Oe(u[u.length-1]));return}if(t.code==="Space"&&(!a||t.ctrlKey||t.metaKey)){if(h()==="sessions"){const u=nt(),m=u?qt().get(u):void 0;if((m==null?void 0:m.kind)==="node"){t.preventDefault(),t.stopPropagation(),vt(m.sessionIds);return}const w=(m==null?void 0:m.sessionId)??ye()??((y=Ne()[0])==null?void 0:y.sessionId);w&&(t.preventDefault(),t.stopPropagation(),tt(w,t.shiftKey));return}if(h()==="openTabs"){const u=nt(),m=u!=null&&u.startsWith("ses:")?u.slice(4):ye()??((b=ne()[0])==null?void 0:b.session.id);m&&(t.preventDefault(),t.stopPropagation(),tt(m,t.shiftKey))}return}if(t.key==="Enter"&&!t.isComposing){if(t.preventDefault(),t.stopPropagation(),h()==="bookmarks"){const u=Ze();u&&(X(u.sessions,t.shiftKey),(T=n.onRequestClose)==null||T.call(n));return}if(h()==="sessions"){const u=nt(),m=u?qt().get(u):void 0;if((m==null?void 0:m.kind)==="node"&&m.nodeKey&&P().size===0){Ft(m.nodeKey);return}}if(P().size>0)an();else if(h()==="openTabs"){const u=ye()??((q=ne()[0])==null?void 0:q.session.id),m=ne().find(w=>w.session.id===u);m&&(i.tabs.focus(m.tabKey),(R=n.onRequestClose)==null||R.call(n))}else rn()}}};if(f){document.addEventListener("keydown",dn,!0),r.onCleanup(()=>document.removeEventListener("keydown",dn,!0));const t=()=>{if(!le||!le.isConnected)return!1;const v=le.closest("[data-dialog-layer]");if(!v)return!1;const a=document.querySelectorAll("[data-dialog-layer]");return a.length>0&&a[a.length-1]===v},o=v=>{if(!t())return;const a=le==null?void 0:le.closest('[data-slot="dialog-content"]');if(!a)return;const d=v.target;d instanceof Node&&(a.contains(d)||d instanceof Element&&d.closest(".oss-ctx-menu"))||(v.stopImmediatePropagation(),queueMicrotask(()=>{if(!t())return;const l=(z&&z.isConnected?z:le)??a.querySelector("input, button");l==null||l.focus({preventScroll:!0})}))},p=v=>{t()&&(v.preventDefault(),v.stopImmediatePropagation())};document.addEventListener("focusin",o,!0),document.addEventListener("interactOutside.focusOutside",p,!0),r.onCleanup(()=>{document.removeEventListener("focusin",o,!0),document.removeEventListener("interactOutside.focusOutside",p,!0)})}return(Gn=n.renderFooterActions)==null||Gn.call(n,{viewMode:h,checkedCount:()=>P().size,selectedItem:et,showPrompts:Qt,togglePrompts:()=>$n(t=>!t),openSelected:()=>rn(),openChecked:an}),(()=>{var t=mo(),o=t.firstChild,p=o.firstChild;e.addEventListener(t,"keydown",f?void 0:dn,!0);var v=le;return typeof v=="function"?e.use(v,t):le=t,e.className(t,f?"oss-root":"oss-pane-root"),e.insert(p,e.createComponent(s.Button,{size:"small",get variant(){return h()==="sessions"?"contrast":"ghost"},icon:"calendar",onClick:()=>{O(new Set),k("sessions")},get children(){return[f?"Sessions (YY/MM/DD)":"Sessions",Us()]}}),null),e.insert(p,e.createComponent(s.Button,{size:"small",get variant(){return h()==="openTabs"?"contrast":"ghost"},icon:"sessions-stack",onClick:()=>{O(new Set),k("openTabs")},get children(){return[e.memo(()=>f?`Open tabs (${ne().length})`:`Open (${ne().length})`),Ws()]}}),null),e.insert(p,e.createComponent(s.Button,{size:"small",get variant(){return h()==="bookmarks"?"contrast":"ghost"},icon:"pin",onClick:()=>{O(new Set),k("bookmarks")},get children(){return[e.memo(()=>`Labels (${Kt().length})`),Hs()]}}),null),e.insert(o,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"plus",onClick:()=>Je(re()),get children(){return[e.memo(()=>f?`Bookmark all open (${re().length})`:`Bookmark (${re().length})`),Xs()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return zn()},children:a=>(()=>{var d=fo(),l=d.firstChild,c=l.firstChild,y=c.nextSibling;y.nextSibling;var b=l.nextSibling,T=gt;return typeof T=="function"?e.use(T,d):gt=d,e.insert(l,()=>a().sessions.length,y),e.insert(b,e.createComponent(s.TextInput,{label:"Tab group name",placeholder:"Group name (e.g. vedAH-svara)",get value(){return en()},onInput:An,onSubmit:q=>{var R,u;Be(q,a().sessions)&&((u=(R=a()).onSaved)==null||u.call(R),ht(null))},autofocus:!0})),e.insert(d,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!en().trim()},onClick:()=>{var q,R;Be(en(),a().sessions)&&((R=(q=a()).onSaved)==null||R.call(q),ht(null))},get children(){return["Save",at()]}}),null),e.insert(d,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>ht(null),get children(){return["Cancel",_t()]}}),null),d})()}),null),e.insert(t,e.createComponent(r.Show,{get when(){return h()==="sessions"},get children(){return[(()=>{var a=to(),d=a.firstChild,l=d.nextSibling;return e.insert(d,e.createComponent(s.TextInput,{label:"Search sessions and prompts",placeholder:f?"Search titles, prompts, folder, or ses_... ID (Ctrl+F)":"Search titles & prompts… (Ctrl+F)",type:"search",get value(){return S()},onInput:c=>{Fe({}),we(500),I(c)},autofocus:f})),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return ue()?"contrast":"neutral"},icon:"bolt",get busy(){return F()},onClick:()=>void Ln(),get children(){return[f?"Find unfinished (LLM)":"Unfinished",os()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return V()==="tbc"?"contrast":"neutral"},icon:"checklist",onClick:()=>pe(c=>c==="tbc"?"all":c==="all"?"done":"tbc"),get children(){return[e.memo(()=>e.memo(()=>V()==="tbc")()?"TBC":V()==="done"?"Done":"All"),Vs()]}}),null),e.insert(l,e.createComponent(r.Show,{get when(){return g()},get children(){return e.createComponent(s.Button,{size:"small",get variant(){return J()?"contrast":"neutral"},icon:"folder",onClick:()=>W(c=>!c),get children(){return[e.memo(()=>J()?"Folder":"All dirs"),Qs()]}})}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return D()?"contrast":"neutral"},icon:"archive",onClick:()=>N(c=>!c),get children(){return[e.memo(()=>D()?"Arch: on":"Arch: off"),Js()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",variant:"ghost",get icon(){return Zt()==="expanded"?"collapse":"expand"},onClick:()=>{Fe({}),Dn(c=>c==="expanded"?"collapsed":"expanded")},get children(){return[e.memo(()=>Zt()==="expanded"?"Collapse":"Expand"),Zs()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"refresh",get busy(){return ut()},onClick:()=>void cn(),get children(){return[f?"Refresh":"",eo()]}}),null),a})(),e.createComponent(r.Show,{get when(){return ue()},children:a=>(()=>{var d=ho(),l=d.firstChild,c=l.firstChild,y=c.nextSibling,b=y.nextSibling,T=b.nextSibling;return T.nextSibling,e.insert(y,()=>a().reasons.size),e.insert(l,()=>a().scanned,T),e.insert(d,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Ce(null),get children(){return["Clear",os()]}}),null),d})()}),e.createComponent(r.Show,{get when(){return P().size>0},get children(){var a=as(),d=a.firstChild,l=d.firstChild;return e.insert(l,()=>P().size),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:an,get children(){return["Open ",e.memo(()=>P().size),at()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"pin",onClick:ln,get children(){return["Group",rs()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"circle-check",onClick:()=>{G([...P()],!0),O(new Set)},get children(){return["Done",no()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"clock",onClick:()=>{G([...P()],!1),O(new Set)},get children(){return["TBC",so()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>O(new Set),get children(){return["Clear",is()]}}),null),a}}),(()=>{var a=oo(),d=a.firstChild,l=d.nextSibling;return e.insert(d,e.createComponent(r.Show,{get when(){return be()},fallback:"Indexing…",children:c=>f?`Showing ${c().items.length} of ${c().total} matches (${c().indexedSessions} sessions · ${c().indexedPrompts} user prompts · ${U().size} done)`:`${c().items.length}/${c().total} · ${c().indexedPrompts} prompts · ${U().size} done`})),e.insert(l,e.createComponent(r.Show,{get when(){return Ne().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>vt(Ne().map(c=>c.sessionId)),get children(){return[e.memo(()=>Ne().every(c=>P().has(c.sessionId))?"None":"Select all"),ls()]}})}}),null),e.insert(l,e.createComponent(r.Show,{get when(){return Re()},get children(){return e.createComponent(s.Loader,{size:"small"})}}),null),a})(),e.createComponent(r.Show,{get when(){return Xe()},children:a=>(()=>{var d=go();return d.firstChild,e.insert(d,a,null),d})()}),(()=>{var a=co(),d=a.firstChild,l=z;return typeof l=="function"?e.use(l,d):z=d,e.insert(d,e.createComponent(r.Show,{get when(){return!Re()||$e().length>0},get fallback(){return(()=>{var c=Yt();return e.insert(c,e.createComponent(s.Loader,{size:"normal"})),c})()},get children(){return e.createComponent(r.Show,{get when(){return $e().length>0},get fallback(){return vo()},get children(){return[e.createComponent(r.For,{get each(){return Et()},children:c=>{const y=()=>ge(c.key);return(()=>{var b=ps(),T=b.firstChild,q=T.firstChild,R=q.firstChild,u=R.firstChild,m=R.nextSibling,w=m.nextSibling;return q.$$click=()=>{te(`node:${c.key}`),Ft(c.key)},q.addEventListener("mouseenter",()=>te(`node:${c.key}`)),e.insert(q,e.createComponent(s.Icon,{get name(){return y()?"chevron-down":"chevron-right"},size:"small"}),R),e.insert(R,()=>c.yy,u),e.insert(m,()=>c.fullYear),e.insert(w,()=>c.count),e.insert(b,e.createComponent(r.Show,{get when(){return y()},get children(){var L=fn();return e.insert(L,e.createComponent(r.For,{get each(){return c.months},children:K=>{const Z=()=>ge(K.key);return(()=>{var Q=ps(),ce=Q.firstChild,C=ce.firstChild,ee=C.firstChild,Te=ee.firstChild,bt=ee.nextSibling,Ot=bt.nextSibling;return C.$$click=()=>{te(`node:${K.key}`),Ft(K.key)},C.addEventListener("mouseenter",()=>te(`node:${K.key}`)),e.insert(C,e.createComponent(s.Icon,{get name(){return Z()?"chevron-down":"chevron-right"},size:"small"}),ee),e.insert(ee,()=>K.key,Te),e.insert(bt,()=>K.monthName),e.insert(Ot,()=>K.count),e.insert(Q,e.createComponent(r.Show,{get when(){return Z()},get children(){var ke=fn();return e.insert(ke,e.createComponent(r.For,{get each(){return K.days},children:se=>{const yt=()=>ge(se.key),pn=()=>se.items.map(kt=>kt.sessionId);return(()=>{var kt=bo(),Ds=kt.firstChild,jt=Ds.firstChild,st=jt.nextSibling,un=st.firstChild,Yn=un.nextSibling,zs=Yn.nextSibling;return jt.addEventListener("change",()=>vt(pn())),st.$$click=()=>{te(`node:${se.key}`),Ft(se.key)},st.addEventListener("mouseenter",()=>te(`node:${se.key}`)),e.insert(st,e.createComponent(s.Icon,{get name(){return yt()?"chevron-down":"chevron-right"},size:"small"}),un),e.insert(un,()=>se.key),e.insert(Yn,()=>se.weekday),e.insert(zs,()=>se.items.length),e.insert(kt,e.createComponent(r.Show,{get when(){return yt()},get children(){var ve=fn();return e.insert(ve,e.createComponent(r.For,{get each(){return se.items},children:B=>{const ze=()=>Pn(B.sessionId),xt=()=>gs(B.lastModel),wt=()=>H(B.sessionId),As=()=>{var xe;return(xe=ue())==null?void 0:xe.reasons.get(B.sessionId)},Ms=()=>({server:A(),id:B.sessionId,title:B.title,directory:B.directory});return(()=>{var xe=_o(),Un=xe.firstChild,Wn=Un.firstChild,Gt=Un.nextSibling,Hn=Gt.firstChild,ot=Hn.firstChild,Ct=ot.firstChild,Ts=ot.nextSibling,Pe=Hn.nextSibling,mn=Pe.firstChild,rt=mn.nextSibling,Ps=rt.firstChild,Bs=Gt.nextSibling,St=Bs.firstChild,Xn=St.firstChild;return xe.$$contextmenu=$=>Rn($,Ms()),xe.addEventListener("mouseenter",()=>{te(`ses:${B.sessionId}`),Me(B.sessionId)}),Wn.$$click=$=>{$.stopPropagation(),tt(B.sessionId,$.shiftKey)},Gt.$$click=$=>{if($.shiftKey||$.ctrlKey||$.metaKey){$.preventDefault(),tt(B.sessionId,$.shiftKey);return}rn(B)},e.insert(ot,e.createComponent(r.Show,{get when(){return ze()==="running"},get children(){var $=us();return $.firstChild,e.insert($,e.createComponent(s.Icon,{name:"bolt",size:"small"}),null),$}}),Ct),e.insert(ot,e.createComponent(r.Show,{get when(){return ze()==="attention"},get children(){var $=yo();return $.firstChild,e.insert($,e.createComponent(s.Icon,{name:"circle-exclamation",size:"small"}),null),$}}),Ct),e.insert(ot,e.createComponent(r.Show,{get when(){return ze()==="focused"},get children(){var $=ms();return $.firstChild,e.insert($,e.createComponent(s.Icon,{name:"status-active",size:"small"}),null),$}}),Ct),e.insert(ot,e.createComponent(r.Show,{get when(){return ze()==="open"},get children(){var $=ko();return $.firstChild,e.insert($,e.createComponent(s.Icon,{name:"eye",size:"small"}),null),$}}),Ct),e.insert(Ct,()=>B.title),e.insert(Ts,()=>Ut(B.timeUpdated)),e.insert(Pe,e.createComponent(En,{get sessionId(){return B.sessionId}}),mn),e.insert(mn,()=>Wt(B.directory)),e.insert(Pe,e.createComponent(r.Show,{get when(){return ze()==="running"},get children(){return xo()}}),rt),e.insert(Pe,e.createComponent(r.Show,{get when(){return ze()==="attention"},get children(){return wo()}}),rt),e.insert(Pe,e.createComponent(r.Show,{get when(){return As()},children:$=>(()=>{var it=Io();return it.firstChild,e.insert(it,$,null),it})()}),rt),e.insert(Pe,e.createComponent(r.Show,{get when(){return xt()},get children(){var $=fs();return e.insert($,xt),e.effect(()=>e.setAttribute($,"title",B.lastModel)),$}}),rt),e.insert(rt,()=>B.promptCount,Ps),e.insert(Pe,e.createComponent(r.Show,{get when(){return B.archived},get children(){return Co()}}),null),e.insert(Pe,e.createComponent(r.Show,{get when(){return B.outcome==="failed"},get children(){return So()}}),null),e.insert(Gt,e.createComponent(r.Show,{get when(){return e.memo(()=>!!B.snippet)()&&S().trim().length>0},get children(){var $=$o();return e.insert($,()=>B.snippet),$}}),null),St.$$click=$=>{$.stopPropagation(),G([B.sessionId],!wt())},e.insert(St,e.createComponent(s.Icon,{get name(){return wt()?"circle-check":"clock"},size:"small"}),Xn),e.insert(Xn,()=>wt()?"Done":"TBC"),e.effect($=>{var ts,ns;var it=`ses:${B.sessionId}`,Vn=B.sessionId,Qn=ae()===`ses:${B.sessionId}`||!((ts=ae())!=null&&ts.startsWith("node:"))&&((ns=et())==null?void 0:ns.sessionId)===B.sessionId?"true":"false",Jn=P().has(B.sessionId)?"true":"false",Zn=`oss-status-btn ${wt()?"oss-status-done":""}`,es=wt()?"Marked Done — click to set To be continued":"To be continued — click to mark Done";return it!==$.e&&e.setAttribute(xe,"data-nav-id",$.e=it),Vn!==$.t&&e.setAttribute(xe,"data-session-id",$.t=Vn),Qn!==$.a&&e.setAttribute(xe,"data-active",$.a=Qn),Jn!==$.o&&e.setAttribute(xe,"data-checked",$.o=Jn),Zn!==$.i&&e.className(St,$.i=Zn),es!==$.n&&e.setAttribute(St,"title",$.n=es),$},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),e.effect(()=>Wn.checked=P().has(B.sessionId)),xe})()}})),ve}}),null),e.effect(ve=>{var B=`Select all ${se.items.length} sessions on ${se.key}`,ze=`node:${se.key}`,xt=ae()===`node:${se.key}`?"true":"false";return B!==ve.e&&e.setAttribute(jt,"title",ve.e=B),ze!==ve.t&&e.setAttribute(st,"data-nav-id",ve.t=ze),xt!==ve.a&&e.setAttribute(st,"data-active",ve.a=xt),ve},{e:void 0,t:void 0,a:void 0}),e.effect(()=>jt.checked=pn().length>0&&pn().every(ve=>P().has(ve))),kt})()}})),ke}}),null),e.effect(ke=>{var se=`node:${K.key}`,yt=ae()===`node:${K.key}`?"true":"false";return se!==ke.e&&e.setAttribute(C,"data-nav-id",ke.e=se),yt!==ke.t&&e.setAttribute(C,"data-active",ke.t=yt),ke},{e:void 0,t:void 0}),Q})()}})),L}}),null),e.effect(L=>{var K=`node:${c.key}`,Z=ae()===`node:${c.key}`?"true":"false";return K!==L.e&&e.setAttribute(q,"data-nav-id",L.e=K),Z!==L.t&&e.setAttribute(q,"data-active",L.t=Z),L},{e:void 0,t:void 0}),b})()}}),e.createComponent(r.Show,{get when(){var c;return(((c=be())==null?void 0:c.total)??0)>$e().length},get children(){var c=io();return e.insert(c,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"arrow-down-to-line",onClick:()=>we(y=>y+500),get children(){return["Load 500 more (",e.memo(()=>{var y;return(((y=be())==null?void 0:y.total)??0)-$e().length})," remaining)",ro()]}})),c}})]}})}})),e.insert(a,e.createComponent(r.Show,{get when(){return f&&Qt()},get children(){var c=lo(),y=c.firstChild;return e.insert(y,()=>{var b;return((b=et())==null?void 0:b.title)??"Prompts"}),e.insert(c,e.createComponent(r.Show,{get when(){return!ks()},get fallback(){return(()=>{var b=Yt();return e.insert(b,e.createComponent(s.Loader,{size:"small"})),b})()},get children(){var b=ao();return e.insert(b,e.createComponent(r.Show,{get when(){return In().length>0},get fallback(){return Do()},get children(){return e.createComponent(r.For,{get each(){return In()},children:T=>(()=>{var q=zo(),R=q.firstChild,u=R.nextSibling;return e.insert(R,()=>Ut(T.timeCreated)),e.insert(u,()=>T.text),q})()})}})),b}}),null),c}}),null),a})()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return h()==="openTabs"},get children(){return[(()=>{var a=po();return a.firstChild,e.insert(a,e.createComponent(r.Show,{get when(){return ne().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>vt(ne().map(d=>d.session.id)),get children(){return[e.memo(()=>ne().every(d=>P().has(d.session.id))?"Unselect all":"Select all"),ls()]}})}}),null),a})(),e.createComponent(r.Show,{get when(){return P().size>0},get children(){var a=as(),d=a.firstChild,l=d.firstChild;return e.insert(l,()=>P().size),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"pin",onClick:ln,get children(){return["Bookmark group…",rs()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"danger",icon:"close",onClick:()=>{const c=P();for(const y of ne())c.has(y.session.id)&&i.tabs.close(y.tabKey);O(new Set)},get children(){return["Close tabs",cs()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close-small",onClick:()=>O(new Set),get children(){return["Clear",is()]}}),null),a}}),(()=>{var a=ds(),d=z;return typeof d=="function"?e.use(d,a):z=a,e.insert(a,e.createComponent(r.Show,{get when(){return ne().length>0},get fallback(){return Ao()},get children(){return e.createComponent(r.For,{get each(){return ne()},children:l=>{const c=()=>Pn(l.session.id),y=()=>H(l.session.id);return(()=>{var b=To(),T=b.firstChild,q=T.firstChild,R=T.nextSibling,u=R.firstChild,m=u.firstChild,w=m.firstChild,L=u.nextSibling,K=L.firstChild,Z=R.nextSibling,Q=Z.firstChild,ce=Q.firstChild;return b.$$contextmenu=C=>Rn(C,l.session,l.tabKey),b.addEventListener("mouseenter",()=>{te(`ses:${l.session.id}`),Me(l.session.id)}),q.$$click=C=>{C.stopPropagation(),tt(l.session.id,C.shiftKey)},R.$$click=C=>{var ee;if(C.shiftKey||C.ctrlKey||C.metaKey){C.preventDefault(),tt(l.session.id,C.shiftKey);return}i.tabs.focus(l.tabKey),(ee=n.onRequestClose)==null||ee.call(n)},e.insert(m,e.createComponent(r.Show,{get when(){return c()==="running"},get children(){var C=us();return C.firstChild,e.insert(C,e.createComponent(s.Icon,{name:"bolt",size:"small"}),null),C}}),w),e.insert(m,e.createComponent(r.Show,{get when(){return l.active},get children(){var C=ms();return C.firstChild,e.insert(C,e.createComponent(s.Icon,{name:"status-active",size:"small"}),null),C}}),w),e.insert(w,()=>l.session.title),e.insert(L,e.createComponent(En,{get sessionId(){return l.session.id}}),K),e.insert(K,()=>Wt(l.session.directory)),e.insert(L,e.createComponent(r.Show,{get when(){return l.active},get children(){return Mo()}}),null),e.insert(L,e.createComponent(r.Show,{get when(){return l.lastModel},get children(){var C=fs();return e.insert(C,()=>gs(l.lastModel)),e.effect(()=>e.setAttribute(C,"title",l.lastModel)),C}}),null),Q.$$click=C=>{C.stopPropagation(),G([l.session.id],!y())},e.insert(Q,e.createComponent(s.Icon,{get name(){return y()?"circle-check":"clock"},size:"small"}),ce),e.insert(ce,()=>y()?"Done":"TBC"),e.effect(C=>{var ee=`ses:${l.session.id}`,Te=l.session.id,bt=ye()===l.session.id?"true":"false",Ot=P().has(l.session.id)?"true":"false",ke=`oss-status-btn ${y()?"oss-status-done":""}`;return ee!==C.e&&e.setAttribute(b,"data-nav-id",C.e=ee),Te!==C.t&&e.setAttribute(b,"data-session-id",C.t=Te),bt!==C.a&&e.setAttribute(b,"data-active",C.a=bt),Ot!==C.o&&e.setAttribute(b,"data-checked",C.o=Ot),ke!==C.i&&e.className(Q,C.i=ke),C},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),e.effect(()=>q.checked=P().has(l.session.id)),b})()}})}})),a})()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return h()==="bookmarks"},get children(){return[(()=>{var a=uo(),d=a.firstChild,l=d.nextSibling;return e.insert(d,e.createComponent(s.TextInput,{label:"Filter labels",placeholder:f?"Filter labels by words in title… (Ctrl+F)":"Filter labels by title…",type:"search",get value(){return x()},onInput:E,get autofocus(){return f&&h()==="bookmarks"}})),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return M()?"contrast":"neutral"},icon:"magnifying-glass",onClick:()=>_(c=>!c),get children(){return M()?"Title + sessions":"Title only"}}),null),e.insert(l,e.createComponent(r.Show,{get when(){return x().trim().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>E(""),get children(){return["Clear",_t()]}})}}),null),a})(),(()=>{var a=ds(),d=z;return typeof d=="function"?e.use(d,a):z=a,e.insert(a,e.createComponent(r.Show,{get when(){return Lt().length>0},get fallback(){return(()=>{var l=Yt();return e.insert(l,(()=>{var c=e.memo(()=>Kt().length===0);return()=>c()?'No labels yet. Click "Bookmark" above, or select rows and right-click.':`No labels match "${x().trim()}".`})()),l})()},get children(){return e.createComponent(r.For,{get each(){return Lt()},children:l=>(()=>{var c=Fo(),y=c.firstChild,b=y.firstChild,T=b.firstChild,q=T.nextSibling,R=q.nextSibling,u=b.nextSibling,m=y.nextSibling;return c.addEventListener("mouseenter",()=>{te(`grp:${l.id}`),Ve(l.id)}),T.$$click=()=>{i.stores.bookmarks.update(w=>{const L=w.groups.find(K=>K.id===l.id);L&&(L.color=Jo(L.color))})},e.insert(q,()=>l.name),e.insert(R,()=>l.sessions.length),e.insert(b,e.createComponent(r.Show,{get when(){return l.updatedAt},get children(){var w=Po();return e.insert(w,()=>hs(l.updatedAt)),e.effect(()=>e.setAttribute(w,"title",new Date(l.updatedAt).toLocaleString())),w}}),null),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:()=>{var w;X(l.sessions,!1),(w=n.onRequestClose)==null||w.call(n)},get children(){return["Open",at()]}}),null),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"repeat",onClick:()=>{var w;X(l.sessions,!0),(w=n.onRequestClose)==null||w.call(n)},get children(){return["Replace",Bo()]}}),null),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"close",get disabled(){return me(l.sessions)===0},onClick:()=>_e(l),get children(){return["Close (",e.memo(()=>me(l.sessions)),")",cs()]}}),null),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"plus",onClick:()=>Ee(l.id,re()),get children(){return["Add open",Eo()]}}),null),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"pencil-line",onClick:()=>{Qe(l.id),nn(l.name)},get children(){return["Rename",Ko()]}}),null),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"danger",icon:"trash",onClick:()=>{i.stores.bookmarks.update(w=>{w.groups=w.groups.filter(L=>L.id!==l.id)})},get children(){return["Delete",Lo()]}}),null),e.insert(c,e.createComponent(r.Show,{get when(){return Mn()===l.id},get children(){var w=Ro(),L=w.firstChild;return e.insert(L,e.createComponent(s.TextInput,{label:"New group name",get value(){return tn()},onInput:nn,onSubmit:K=>{const Z=K.trim();Z&&(i.stores.bookmarks.update(Q=>{const ce=Q.groups.find(C=>C.id===l.id);ce&&(ce.name=Z,ce.updatedAt=Date.now())}),Qe(null))},autofocus:!0})),e.insert(w,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!tn().trim()},onClick:()=>{const K=tn().trim();K&&(i.stores.bookmarks.update(Z=>{const Q=Z.groups.find(ce=>ce.id===l.id);Q&&(Q.name=K,Q.updatedAt=Date.now())}),Qe(null))},get children(){return["Save",at()]}}),null),e.insert(w,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Qe(null),get children(){return["Cancel",_t()]}}),null),w}}),m),e.insert(m,e.createComponent(r.For,{get each(){return Ss(l.sessions)},children:w=>{const L=()=>Bn(w);return(()=>{var K=qo(),Z=K.firstChild,Q=Z.firstChild,ce=Q.nextSibling;return Z.$$click=()=>{var C;X([w],!1),(C=n.onRequestClose)==null||C.call(n)},e.insert(Q,()=>w.title),e.insert(ce,()=>Wt(w.directory)),e.insert(Z,e.createComponent(r.Show,{get when(){return L()},children:C=>(()=>{var ee=No();return e.insert(ee,()=>hs(C())),e.effect(()=>e.setAttribute(ee,"title",new Date(C()).toLocaleString())),ee})()}),null),e.insert(K,e.createComponent(s.IconButton,{icon:"close-small",label:"Remove from group",size:"small",variant:"ghost",onClick:()=>{i.stores.bookmarks.update(C=>{const ee=C.groups.find(Te=>Te.id===l.id);ee&&(ee.sessions=ee.sessions.filter(Te=>Te.id!==w.id),ee.updatedAt=Date.now())})}}),null),K})()}})),e.effect(w=>{var C;var L=`grp:${l.id}`,K=l.id,Z=((C=Ze())==null?void 0:C.id)===l.id?"true":"false",Q=It(l.color),ce=It(l.color);return L!==w.e&&e.setAttribute(c,"data-nav-id",w.e=L),K!==w.t&&e.setAttribute(c,"data-group-id",w.t=K),Z!==w.a&&e.setAttribute(c,"data-active",w.a=Z),Q!==w.o&&e.setStyleProperty(T,"background",w.o=Q),ce!==w.i&&e.setStyleProperty(m,"border-left-color",w.i=ce),w},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),c})()})}})),a})()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return f?lt():null},keyed:!0,children:a=>hn(a)}),null),t})()}const Xt=(n,s)=>{var E,M,_;const f=i.sessions.current(),g=(n==null?void 0:n.id)??(f==null?void 0:f.id);if(!g){i.toast.show({variant:"default",title:"No active session to inspect"});return}const h=(E=i.servers.get(A()))==null?void 0:E.data,k=h==null?void 0:h.session.get(g),S=(n==null?void 0:n.title)??((M=k==null?void 0:k.title)==null?void 0:M.trim())??g,I=(n==null?void 0:n.directory)??(f==null?void 0:f.directory)??((_=k==null?void 0:k.location)==null?void 0:_.directory)??"",x=i.ui;i.dialogs.open(J=>{const[W,D]=r.createSignal(!0),[N,V]=r.createSignal(null),[pe,De]=r.createSignal([]),[we,be]=r.createSignal(s??"");i.client.rpc($t).prompts({sessionId:g}).then(F=>{De(F.prompts)}).catch(F=>{V(F instanceof Error?F.message:String(F))}).finally(()=>D(!1));const pt=r.createMemo(()=>{const F=we().trim().toLowerCase(),ie=pe();return F?ie.filter(ue=>ue.text.toLowerCase().includes(F)):ie}),Re=()=>H(g);let fe;const ut=F=>{if(!fe||!fe.isConnected)return;const ie=fe.closest('[data-slot="dialog-content"]');!ie||!(F.target instanceof Node)||ie.contains(F.target)||(F.stopImmediatePropagation(),queueMicrotask(()=>fe==null?void 0:fe.focus({preventScroll:!0})))},mt=F=>{!fe||!fe.isConnected||(F.preventDefault(),F.stopImmediatePropagation())};return document.addEventListener("focusin",ut,!0),document.addEventListener("interactOutside.focusOutside",mt,!0),r.onCleanup(()=>{document.removeEventListener("focusin",ut,!0),document.removeEventListener("interactOutside.focusOutside",mt,!0)}),e.createComponent(x.Dialog,{title:`Prompts: ${S}`,get description(){return I?`${Wt(I)} · ${g}`:g},size:"large",get footer(){return(()=>{var F=jo(),ie=F.firstChild;return e.insert(ie,e.createComponent(x.Button,{size:"small",get variant(){return Re()?"contrast":"neutral"},get icon(){return Re()?"circle-check":"clock"},onClick:()=>G([g],!Re()),get children(){return Re()?"Marked Done":"To be continued"}}),null),e.insert(ie,e.createComponent(x.Button,{size:"small",variant:"ghost",icon:"copy",get disabled(){return pe().length===0},onClick:()=>{const ue=pe().map((Ce,Xe)=>`[#${Xe+1} ${Ut(Ce.timeCreated)}]
${Ce.text}`).join(`

---

`);i.system.copy(ue),i.toast.show({variant:"success",title:"Copied all prompts"})},get children(){return["Copy all (",e.memo(()=>pe().length),")"]}}),null),e.insert(F,e.createComponent(x.Button,{variant:"neutral",icon:"close",get onClick(){return J.close},get children(){return["Close",_t()]}}),null),F})()},get children(){var F=Oo(),ie=F.firstChild,ue=ie.firstChild,Ce=ue.nextSibling,Xe=Ce.firstChild,Se=Xe.nextSibling;Se.nextSibling;var ye=ie.nextSibling,Me=fe;return typeof Me=="function"?e.use(Me,F):fe=F,e.insert(ue,e.createComponent(x.TextInput,{label:"Filter prompts",placeholder:"Filter user prompts in this session…",type:"search",get value(){return we()},onInput:be,autofocus:!0})),e.insert(Ce,()=>pt().length,Xe),e.insert(Ce,()=>pe().length,Se),e.insert(F,e.createComponent(r.Show,{get when(){return N()},children:ae=>(()=>{var te=Go();return te.firstChild,e.insert(te,ae,null),te})()}),ye),e.insert(ye,e.createComponent(r.Show,{get when(){return!W()},get fallback(){return(()=>{var ae=Yt();return e.insert(ae,e.createComponent(x.Loader,{size:"normal"})),ae})()},get children(){return e.createComponent(r.Show,{get when(){return pt().length>0},get fallback(){return Yo()},get children(){return e.createComponent(r.For,{get each(){return pt()},children:(ae,te)=>(()=>{var ft=Uo(),Ve=ft.firstChild,P=Ve.firstChild,O=P.firstChild,Mt=O.nextSibling;Mt.nextSibling;var Tt=Ve.nextSibling;return e.insert(P,()=>te()+1,Mt),e.insert(P,()=>Ut(ae.timeCreated),null),e.insert(Ve,e.createComponent(x.IconButton,{icon:"copy",label:"Copy prompt",size:"small",variant:"ghost",onClick:()=>{i.system.copy(ae.text),i.toast.show({variant:"success",title:"Copied prompt"})}}),null),e.insert(Tt,()=>ae.text),ft})()})}})}})),F}})})},Le=(n="sessions",s,f)=>{Ue&&(Ue.close(),Ue=void 0);const g=i.ui,h=i.dialogs.open(k=>{const[S,I]=r.createSignal(null);return r.onCleanup(()=>{Ue===h&&(Ue=void 0),We=void 0}),e.createComponent(g.Dialog,{title:"All sessions, prompts & tab groups",description:"Browse YY/MM/DD history, mark Done/TBC, find unfinished sessions with an LLM, or right-click multi-selected tabs to bookmark into Chrome-style groups.",size:"x-large",get footer(){return(()=>{var x=Ho(),E=x.firstChild,M=E.nextSibling;return e.insert(M,e.createComponent(r.Show,{get when(){var _;return((_=S())==null?void 0:_.viewMode())==="sessions"},get children(){return e.createComponent(g.Button,{variant:"ghost",icon:"comment",onClick:()=>{var _;return(_=S())==null?void 0:_.togglePrompts()},get children(){return[e.memo(()=>{var _;return(_=S())!=null&&_.showPrompts()?"Hide prompts":"Inspect prompts"}),Wo()]}})}}),null),e.insert(M,e.createComponent(g.Button,{variant:"neutral",icon:"close",get onClick(){return k.close},get children(){return["Close",_t()]}}),null),e.insert(M,e.createComponent(r.Show,{get when(){var _;return(((_=S())==null?void 0:_.checkedCount())??0)>0},get fallback(){return e.createComponent(r.Show,{get when(){var _;return((_=S())==null?void 0:_.viewMode())==="sessions"},get children(){return e.createComponent(g.Button,{variant:"contrast",icon:"arrow-up-right",get disabled(){var _;return!((_=S())!=null&&_.selectedItem())},onClick:()=>{var _;return(_=S())==null?void 0:_.openSelected()},get children(){return["Open session",at()]}})}})},get children(){return e.createComponent(g.Button,{variant:"contrast",icon:"arrow-up-right",onClick:()=>{var _;return(_=S())==null?void 0:_.openChecked()},get children(){return["Open ",e.memo(()=>{var _;return(_=S())==null?void 0:_.checkedCount()})," selected",at()]}})}}),null),x})()},get children(){return e.createComponent(xn,{variant:"dialog",initialView:n,initialBookmarkDraft:s,initialQuery:f,get onRequestClose(){return k.close},registerInlineTrigger:x=>{We=x},renderFooterActions:x=>I(()=>x)})}})});Ue=h},[Vt,wn]=r.createSignal(null),Cn=()=>{var f;const n=document.querySelectorAll("main");for(const g of n){const h=g.parentElement;if(h&&h.classList.contains("flex-row")){h!==Vt()&&wn(h);return}}const s=(f=n[0])==null?void 0:f.parentElement;s&&s!==Vt()&&wn(s)},Sn=new MutationObserver(()=>Cn());Sn.observe(document.body,{childList:!0,subtree:!0}),Cn(),r.onCleanup(()=>Sn.disconnect());const vs=n=>{n.preventDefault();const s=n.clientX,f=i.stores.explorer.value.width,g=k=>{const S=Math.min(640,Math.max(260,f+(k.clientX-s)));i.stores.explorer.update(I=>{I.width=S})},h=()=>{window.removeEventListener("mousemove",g,!0),window.removeEventListener("mouseup",h,!0)};window.addEventListener("mousemove",g,!0),window.addEventListener("mouseup",h,!0)},[bs,ys]=r.createSignal(!1);let zt;const At=()=>{i.stores.explorer.update(n=>{n.open=!n.open})};i.add(de.Slot,{at:"window.bottom",render:()=>[e.createComponent(r.Show,{get when(){return e.memo(()=>!i.dialogs.active())()?lt():null},keyed:!0,children:n=>hn(n)}),e.createComponent(r.Show,{get when(){return Vt()},keyed:!0,children:n=>e.createComponent(e.Portal,{mount:n,ref:s=>{s.className="oss-portal-left"},get children(){return e.createComponent(r.Show,{get when(){return i.stores.explorer.value.open},get fallback(){return(()=>{var s=Vo();return s.$$click=At,e.insert(s,e.createComponent(i.ui.Icon,{name:"chevron-double-right",size:"small"})),s})()},get children(){var s=Xo(),f=s.firstChild,g=f.firstChild,h=g.firstChild,k=h.firstChild,S=h.nextSibling,I=f.nextSibling;return e.insert(h,e.createComponent(i.ui.Icon,{name:"calendar",size:"small"}),k),e.insert(S,e.createComponent(i.ui.Tooltip,{value:"Force refresh session outline (Ctrl+R)",get children(){return e.createComponent(i.ui.IconButton,{icon:"refresh",label:"Force refresh session outline (Ctrl+R)",size:"small",variant:"ghost",get busy(){return bs()},onClick:()=>void(zt==null?void 0:zt())})}}),null),e.insert(S,e.createComponent(i.ui.IconButton,{icon:"outline-expand",label:"Open full dialog (Ctrl+Shift+K)",size:"small",variant:"ghost",onClick:()=>Le("sessions")}),null),e.insert(S,e.createComponent(i.ui.IconButton,{icon:"chevron-left",label:"Collapse explorer (Ctrl+Shift+E)",size:"small",variant:"ghost",onClick:At}),null),e.insert(f,e.createComponent(xn,{variant:"pane",registerInlineTrigger:x=>{ct=x},registerRefresh:x=>{zt=x},onRefreshingChange:ys}),null),I.$$mousedown=vs,e.effect(x=>e.setStyleProperty(s,"width",`${Math.min(640,Math.max(260,i.stores.explorer.value.width))}px`)),s}})}})})]}),i.add(de.Command,()=>({id:"inspect-current-session",title:"Inspect prompts of current session",description:"View and search all user prompts sent in the active session",keywords:"prompts inspect current session history",section:"session",bind:"alt+i",editable:!0,enabled:!!i.sessions.current(),run:()=>Xt()})),i.add(de.Command,()=>({id:"toggle-explorer",title:"Toggle left session explorer",description:"Show or collapse the persistent left YY/MM/DD session explorer pane",keywords:"sidebar explorer left pane tree sessions",section:"navigation",bind:"mod+shift+e",featured:!0,run:At})),i.add(de.Command,()=>({id:"search",title:"Search all sessions & prompts",description:"Full-text search across all past sessions, user prompts, and bookmarked tab groups",keywords:"history past sessions prompts search fts unfinished",section:"navigation",bind:"mod+shift+k",slash:{name:"history"},featured:!0,run:()=>Le("sessions")})),i.add(de.Command,()=>({id:"bookmark-open-tabs",title:"Bookmark open sessions as tab group",description:"Save all currently open session tabs into a named Chrome-style tab group",keywords:"bookmark tab group save open sessions",section:"navigation",run:()=>Le("bookmarks",re())})),i.add(de.Command,()=>({id:"open-bookmark-group",title:"Bookmarked tab groups (open or create)",description:"Open, create, rename, or manage saved Chrome-style tab groups",keywords:"bookmark tab group open create restore",section:"navigation",bind:"mod+shift+b",run:()=>{const n=i.stores.bookmarks.value.groups;Le("bookmarks",n.length===0?re():void 0)}})),i.add(de.TitlebarItem,()=>({id:"explorer",icon:"layout-left",label:i.stores.explorer.value.open?"Hide explorer":"Explorer",title:"Toggle left session explorer pane (Ctrl+Shift+E)",pressed:i.stores.explorer.value.open,run:At})),i.add(de.TitlebarItem,()=>({id:"search",icon:"magnifying-glass",label:Ke().size>0?`All sessions (${Ke().size} tabs)`:"All sessions",title:"Search all past sessions, prompts & bookmarked tab groups (Ctrl+Shift+K)",run:()=>Le(Ke().size>0?"openTabs":"sessions")}))},main(i){if(process.platform==="darwin")return;const A=je.Menu.getApplicationMenu(),U=je.Menu.buildFromTemplate([{label:"View",submenu:[{role:"reload",accelerator:"Ctrl+R"},{role:"toggleDevTools",accelerator:"Ctrl+Shift+I"},{role:"togglefullscreen",accelerator:"F11"}]}]);je.Menu.setApplicationMenu(U);const H=new Map,G=Y=>{if(Y.isDestroyed()||H.has(Y))return;Y.setMenuBarVisibility(!1);const X=(Ae,me)=>{me.control&&!me.meta&&!me.alt&&!me.shift&&me.key.toLowerCase()==="w"&&Y.webContents.setIgnoreMenuShortcuts(!0)};Y.webContents.on("before-input-event",X),H.set(Y,()=>{Y.isDestroyed()||Y.webContents.off("before-input-event",X)})};for(const Y of je.BrowserWindow.getAllWindows())G(Y);const oe=(Y,X)=>G(X);je.app.on("browser-window-created",oe),i.log.write("info","opencode-san main: disabled Electron default Ctrl+W window-close accelerator"),i.onCleanup(()=>{je.app.off("browser-window-created",oe);for(const Y of H.values())Y();H.clear(),je.Menu.setApplicationMenu(A)})}});e.delegateEvents(["contextmenu","click","keydown","mousedown"]);exports.default=ir;
