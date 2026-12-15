"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),N=require("effect"),Ne=require("electron"),o=require("solid-js"),re=require("@opencode/plugin/gui"),Ss=require("@opencode/plugin/rpc"),wt=Ss.Rpc.define({id:"opencode-san.session-search",methods:{search:{input:{type:"object",properties:{query:{type:"string"},directory:{type:"string"},includeArchived:{type:"boolean"},includeEphemeral:{type:"boolean"},onlySessionIds:{type:"array",items:{type:"string"}},excludeSessionIds:{type:"array",items:{type:"string"}},limit:{type:"integer"},offset:{type:"integer"}},required:["query"],additionalProperties:!1},output:{type:"object",properties:{total:{type:"integer"},indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},items:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},title:{type:"string"},directory:{type:"string"},timeCreated:{type:"integer"},timeUpdated:{type:"integer"},archived:{type:"boolean"},outcome:{type:"string"},lastModel:{type:"string"},matchSource:{type:"string"},snippet:{type:"string"},promptCount:{type:"integer"}},required:["sessionId","title","directory","timeCreated","timeUpdated","archived","outcome","lastModel","matchSource","snippet","promptCount"],additionalProperties:!1}}},required:["total","indexedSessions","indexedPrompts","items"],additionalProperties:!1}},prompts:{input:{type:"object",properties:{sessionId:{type:"string"}},required:["sessionId"],additionalProperties:!1},output:{type:"object",properties:{sessionId:{type:"string"},prompts:{type:"array",items:{type:"object",properties:{messageId:{type:"string"},timeCreated:{type:"integer"},text:{type:"string"}},required:["messageId","timeCreated","text"],additionalProperties:!1}}},required:["sessionId","prompts"],additionalProperties:!1}},refresh:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},syncedMs:{type:"integer"}},required:["indexedSessions","indexedPrompts","syncedMs"],additionalProperties:!1}},findUnfinished:{input:{type:"object",properties:{excludeSessionIds:{type:"array",items:{type:"string"}},directory:{type:"string"},includeArchived:{type:"boolean"},limit:{type:"integer"}},additionalProperties:!1},output:{type:"object",properties:{scanned:{type:"integer"},model:{type:"string"},matches:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},reason:{type:"string"}},required:["sessionId","reason"],additionalProperties:!1}}},required:["scanned","model","matches"],additionalProperties:!1}}},events:{}});var $s=e.template("<div class=oss-ctx-sep>"),_s=e.template("<div class=oss-ctx-label>Add to tab group"),Is=e.template("<button type=button class=oss-ctx-item><span>Open "),Ds=e.template("<button type=button class=oss-ctx-item><span>Close <!> open tab(s)"),zs=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label> <!> selected</div><button type=button class=oss-ctx-item><span>Bookmark to new tab group…</span></button><div class=oss-ctx-sep></div><button type=button class=oss-ctx-item><span>"),Ms=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px;overflow:hidden><span class=oss-dot></span><span style=overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span></span><span style=opacity:0.6;font-size:11px>"),Ps=e.template("<span class=oss-kbd>Alt+1"),As=e.template("<span class=oss-kbd>Alt+2"),Bs=e.template("<span class=oss-kbd>Alt+3"),Ts=e.template("<span class=oss-kbd>Alt+B"),Qn=e.template("<span class=oss-kbd>Alt+U"),Ks=e.template("<span class=oss-kbd>Alt+S"),Es=e.template("<span class=oss-kbd>Alt+P"),Ls=e.template("<span class=oss-kbd>Alt+H"),qs=e.template("<span class=oss-kbd>Alt+E"),Rs=e.template("<span class=oss-kbd>Ctrl+R"),Fs=e.template("<div class=oss-toolbar><div class=oss-search-wrap></div><div class=oss-controls>"),at=e.template("<span class=oss-kbd>Enter"),Zn=e.template("<span class=oss-kbd>Alt+G"),Ns=e.template("<span class=oss-kbd>Alt+M"),Os=e.template("<span class=oss-kbd>Alt+T"),es=e.template("<span class=oss-kbd>Alt+0"),ts=e.template("<div class=oss-bulk-bar><span><strong></strong> selected"),ns=e.template("<span class=oss-kbd>Ctrl+A"),js=e.template("<div class=oss-meta-bar><span></span><div style=display:flex;align-items:center;gap:6px>"),Gs=e.template("<span class=oss-kbd>Alt+L"),Us=e.template("<div class=oss-footer-row>"),Ys=e.template("<div class=oss-preview-list>"),Ws=e.template("<div class=oss-preview><div style=font-size:12px;font-weight:600>"),Hs=e.template("<div class=oss-body><div class=oss-list tabindex=-1>"),Vs=e.template("<div class=oss-meta-bar><span>Select multiple &amp; <strong>right-click</strong> to bookmark into a group."),ss=e.template("<span class=oss-kbd>Alt+C"),os=e.template("<div class=oss-list tabindex=-1>"),Ct=e.template("<span class=oss-kbd>Esc"),Xs=e.template('<div class=oss-toolbar><div class="oss-search-wrap oss-bookmark-search-wrap"></div><div class=oss-controls>'),Js=e.template("<div tabindex=-1><div class=oss-nav-tabs><div class=oss-nav-pills>"),Qs=e.template("<div class=oss-inline-box><span style=font-size:12px;font-weight:600>Save <!> session(s):</span><div class=oss-inline-input-wrap>"),Zs=e.template("<div class=oss-llm-bar><span>LLM: <strong></strong> unfinished (<!> scanned)"),eo=e.template("<div class=oss-empty>Failed: "),Rt=e.template("<div class=oss-empty>"),to=e.template("<div class=oss-empty>No sessions matched the current filter."),ln=e.template("<div class=oss-tree-children>"),rs=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label>/</span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),no=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><input type=checkbox class=oss-check><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label></span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),is=e.template('<span class=oss-active-icon title="Running right now"><span class="oss-dot oss-dot-running">'),so=e.template('<span class=oss-active-icon title="Needs approval or input"><span class="oss-dot oss-dot-attention">'),as=e.template('<span class=oss-active-icon title="Current active tab"><span class="oss-dot oss-dot-open">'),oo=e.template('<span class=oss-active-icon title="Open in a tab"><span class="oss-dot oss-dot-open">'),ro=e.template('<span class="oss-badge oss-badge-running">running'),io=e.template('<span class="oss-badge oss-badge-attention">needs input'),ls=e.template('<span class="oss-badge oss-badge-open">current'),ao=e.template('<span class="oss-badge oss-badge-open">open'),cs=e.template('<span class="oss-badge oss-badge-model">'),lo=e.template("<span class=oss-badge>archived"),co=e.template("<span class=oss-badge>failed"),po=e.template("<div class=oss-snippet>"),uo=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div><span class=oss-row-date></span></div><div class=oss-row-sub><span class=oss-dir></span><span class=oss-badge>p</span></div></button><div class=oss-row-actions><button type=button><span>"),mo=e.template('<span class="oss-badge oss-badge-llm">LLM: '),fo=e.template("<div class=oss-empty>No user prompts recorded."),go=e.template("<div class=oss-prompt-card><div class=oss-prompt-time></div><div>"),ho=e.template("<div class=oss-empty>No session tabs currently open."),vo=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div></div><div class=oss-row-sub><span class=oss-dir></span></div></button><div class=oss-row-actions><button type=button><span>"),bo=e.template("<span class=oss-kbd>Shift+Enter"),ko=e.template("<span class=oss-kbd>Alt+="),yo=e.template("<span class=oss-kbd>F2"),xo=e.template("<span class=oss-kbd>Del"),wo=e.template("<div class=oss-inline-box><div class=oss-inline-input-wrap>"),Co=e.template('<div class=oss-group-card><div class=oss-group-hdr><div class=oss-group-title-row><button type=button class=oss-group-pill title="Cycle group color"></button><strong style=font-size:13px></strong><span class=oss-badge></span></div><div style=display:flex;gap:4px;flex-wrap:wrap></div></div><div class=oss-group-items>'),So=e.template("<div class=oss-group-item><button type=button class=oss-group-item-btn><span style=font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span><span class=oss-dir style=font-size:10.5px;opacity:0.65>"),$o=e.template("<div class=oss-root tabindex=-1><div class=oss-toolbar><div class=oss-search-wrap></div><span style=font-size:12px;opacity:0.7> / <!> prompts</span></div><div class=oss-preview-list>"),_o=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><div style=display:flex;gap:6px>"),Io=e.template("<div class=oss-empty>Failed to load prompts: "),Do=e.template("<div class=oss-empty>No matching prompts in this session."),zo=e.template("<div class=oss-prompt-card><div class=oss-prompt-time style=display:flex;justify-content:space-between;align-items:center><span>#<!> · </span></div><div>"),Mo=e.template("<span class=oss-kbd>Alt+I"),Po=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><span style=font-size:12px;opacity:0.68>↑/↓ navigate · Ctrl+Tab tabs · Space check · Enter open · Ctrl+F find · Esc clear</span><div style=display:flex;gap:8px>"),Ao=e.template('<aside class=oss-explorer-aside><div class=oss-explorer-inner><div class=oss-explorer-hdr><span class=oss-explorer-title><span>Session Explorer</span></span><div style=display:flex;align-items:center;gap:2px></div></div></div><div class=oss-explorer-resizer title="Drag to resize">'),Bo=e.template('<button type=button class=oss-explorer-rail title="Expand left Session Explorer (Ctrl+Shift+E)">');const To=`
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
`,Oe=[{id:"blue",label:"Steel",hex:"#3b82f6"},{id:"green",label:"Sage",hex:"#22c55e"},{id:"orange",label:"Copper",hex:"#f97316"},{id:"purple",label:"Iris",hex:"#8b5cf6"},{id:"pink",label:"Rose",hex:"#ec4899"},{id:"amber",label:"Amber",hex:"#eab308"}];function cn(r){var P;return((P=Oe.find(V=>V.id===r))==null?void 0:P.hex)??Oe[0].hex}function Ko(r){const P=Oe.findIndex(V=>V.id===r);return Oe[(P+1)%Oe.length].id}const Eo=N.Schema.Struct({server:N.Schema.String,id:N.Schema.String}),Lo=N.Schema.Struct({server:N.Schema.String,id:N.Schema.String,title:N.Schema.String,directory:N.Schema.String}),qo=N.Schema.Struct({id:N.Schema.String,name:N.Schema.String,color:N.Schema.String,updatedAt:N.Schema.Number,sessions:N.Schema.Array(Lo)}),Ro=re.Plugin.define({stores:{sessionTabs:re.Store.global(N.Schema.Struct({open:N.Schema.Array(Eo),activeId:N.Schema.String}),{open:[],activeId:""}),bookmarks:re.Store.global(N.Schema.Struct({groups:N.Schema.Array(qo)}),{groups:[]}),doneSessions:re.Store.global(N.Schema.Struct({ids:N.Schema.Array(N.Schema.String)}),{ids:[]}),explorer:re.Store.global(N.Schema.Struct({open:N.Schema.Boolean,width:N.Schema.Number}),{open:!0,width:360})}});function Ot(r){return String(r).padStart(2,"0")}function Fo(r){const P=new Map;for(const Y of r){const O=new Date(Y.timeUpdated||Y.timeCreated),te=String(O.getFullYear()),j=te.slice(-2),G=Ot(O.getMonth()+1),ze=Ot(O.getDate()),pe=j,Ce=`${j}/${G}`,je=`${j}/${G}/${ze}`;let ne=P.get(pe);ne||(ne={yy:j,fullYear:te,months:new Map,count:0},P.set(pe,ne)),ne.count++;let Se=ne.months.get(Ce);if(!Se){const Te=O.toLocaleDateString(void 0,{month:"short"});Se={mm:G,monthName:Te,days:new Map,count:0},ne.months.set(Ce,Se)}Se.count++;let Be=Se.days.get(je);if(!Be){const Te=O.toLocaleDateString(void 0,{weekday:"short"});Be={dd:ze,weekday:Te,items:[]},Se.days.set(je,Be)}Be.items.push(Y)}const V=[];for(const[Y,O]of P){const te=[];for(const[j,G]of O.months){const ze=[];for(const[pe,Ce]of G.days)ze.push({key:pe,dd:Ce.dd,weekday:Ce.weekday,items:Ce.items});te.push({key:j,mm:G.mm,monthName:G.monthName,days:ze,count:G.count})}V.push({key:Y,yy:O.yy,fullYear:O.fullYear,months:te,count:O.count})}return V}function Ft(r){if(!r)return"";const P=new Date(r),V=new Date;return P.getFullYear()===V.getFullYear()&&P.getMonth()===V.getMonth()&&P.getDate()===V.getDate()?P.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):P.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function Nt(r){return r.replace(/^\/home\/[^/]+/,"~")}function ds(r){if(!r)return"";const P=r.indexOf("/");return P>=0?r.slice(P+1):r}function No(r,P,V){const Y=P.trim().toLowerCase().split(/\s+/).filter(Boolean);if(Y.length===0)return!0;const O=V?`${r.name} ${r.sessions.map(te=>te.title).join(" ")}`.toLowerCase():r.name.toLowerCase();return Y.every(te=>O.includes(te))}const Oo=re.Plugin.define({...Ro,setup(r){r.add(re.Style,To);const P=()=>r.servers.list().find(n=>{var s;return(s=r.servers.get(n))==null?void 0:s.builtin})??"sidecar",V=o.createMemo(()=>new Set(r.stores.doneSessions.value.ids)),Y=n=>V().has(n),O=(n,s)=>{n.length!==0&&r.stores.doneSessions.update(d=>{const h=new Set(d.ids);for(const f of n)s?h.add(f):h.delete(f);d.ids=[...h]})};let te=!1,j="";o.createEffect(()=>{if(!r.layout.ready()||!r.stores.sessionTabs.ready()||r.servers.list().length===0)return;const s=r.tabs.list();if(!te){te=!0;const k=r.stores.sessionTabs.value;if(k.open.length>0){const _=new Set(s.map(D=>{var R;return(R=D.session)==null?void 0:R.id}).filter(D=>!!D)),S=P();for(const D of k.open){if(_.has(D.id))continue;const R=r.servers.get(D.server)?D.server:S;r.tabs.open({server:R,id:D.id},{focus:k.activeId===D.id})}return}}const d=[];let h="";for(const k of s)k.session&&(d.push({server:k.session.server.id,id:k.session.id}),k.active&&(h=k.session.id));const f=JSON.stringify({open:d,activeId:h});f!==j&&(j=f,r.stores.sessionTabs.set({open:d,activeId:h}))});const G=(n,s=!1)=>{if(n.length===0)return;const d=P();if(s){const h=new Set(n.map(f=>f.id));for(const f of r.tabs.list())f.session&&!h.has(f.session.id)&&r.tabs.close(f.key)}n.forEach((h,f)=>{const k=h.server&&r.servers.get(h.server)?h.server:d;r.tabs.open({server:k,id:h.id},{focus:f===n.length-1})})},ze=o.createMemo(()=>{const n=new Set;for(const s of r.tabs.list())s.session&&n.add(s.session.id);return n}),pe=n=>{const s=ze();let d=0;for(const h of n)s.has(h.id)&&d++;return d},Ce=n=>{const s=new Set(n.sessions.map(h=>h.id));let d=0;for(const h of r.tabs.list())h.session&&s.has(h.session.id)&&(r.tabs.close(h.key),d++);r.toast.show({variant:d>0?"success":"default",title:d>0?`Closed ${d} tab(s) from "${n.name}"`:`No open tabs in "${n.name}"`})},je=n=>{var h,f,k,_,S;if(!n.session)return;const s=((h=r.servers.get(n.session.server.id))==null?void 0:h.data)??((f=r.servers.get(P()))==null?void 0:f.data),d=s==null?void 0:s.session.get(n.session.id);return{server:n.session.server.id,id:n.session.id,title:((k=d==null?void 0:d.title)==null?void 0:k.trim())||n.session.id,directory:((_=n.session.location)==null?void 0:_.directory)||((S=d==null?void 0:d.location)==null?void 0:S.directory)||""}},ne=()=>{const n=[],s=new Set;for(const d of r.tabs.list()){const h=je(d);!h||s.has(h.id)||(s.add(h.id),n.push(h))}return n},Se=n=>{if(n.length===0)return"Tab group";const s=new Set(n.map(d=>d.directory).filter(Boolean));if(s.size===1){const h=[...s][0].split("/").filter(Boolean).pop();if(h)return h}return n[0].title.slice(0,40)||"Tab group"},Be=(n,s)=>{const d=n.trim();if(!d||s.length===0)return!1;const h=Oe[r.stores.bookmarks.value.groups.length%Oe.length].id,f={id:`grp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:d,color:h,updatedAt:Date.now(),sessions:s.map(k=>({...k}))};return r.stores.bookmarks.update(k=>{k.groups.unshift(f)}),r.toast.show({variant:"success",title:`Saved tab group "${f.name}"`,description:`${s.length} session${s.length===1?"":"s"}`}),!0},Te=(n,s)=>{if(s.length===0)return;let d="",h=0;r.stores.bookmarks.update(f=>{const k=f.groups.find(S=>S.id===n);if(!k)return;d=k.name;const _=new Set(k.sessions.map(S=>S.id));for(const S of s)_.has(S.id)||(k.sessions.push({...S}),_.add(S.id),h++);k.updatedAt=Date.now()}),d&&r.toast.show({variant:"success",title:`Updated "${d}"`,description:h>0?`Added ${h} session(s)`:"All selected sessions were already in this group"})},[lt,jt]=o.createSignal(null),Me=()=>jt(null);let Ge,Ue,ct;const dn=n=>{const s=r.stores.bookmarks.value.groups,d=n.sessions.length,h=n.sessions.every(_=>Y(_.id)),f=Math.min(n.x,Math.max(8,window.innerWidth-270)),k=Math.min(n.y,Math.max(8,window.innerHeight-320));return(()=>{var _=zs(),S=_.firstChild,D=S.firstChild,R=D.nextSibling;R.nextSibling;var $=S.nextSibling;$.firstChild;var se=$.nextSibling,Q=se.nextSibling,He=Q.firstChild;return _.$$contextmenu=T=>T.preventDefault(),e.setStyleProperty(_,"left",`${f}px`),e.setStyleProperty(_,"top",`${k}px`),e.insert(S,d,D),e.insert(S,d===1?"session":"sessions",R),$.$$click=()=>{const T=n.sessions,U=n.onDone;Me(),n.source==="dialog"&&r.dialogs.active()&&Ue?Ue(T,U):(n.source==="pane"||r.stores.explorer.value.open)&&ct?ct(T,U):(We("bookmarks",T),U==null||U())},e.insert($,e.createComponent(r.ui.Icon,{name:"plus",size:"small"}),null),e.insert(_,e.createComponent(o.Show,{get when(){return s.length>0},get children(){return[$s(),_s(),e.createComponent(o.For,{each:s,children:T=>(()=>{var U=Ms(),W=U.firstChild,xe=W.firstChild,we=xe.nextSibling,$e=W.nextSibling;return U.$$click=()=>{var ue;Te(T.id,n.sessions),(ue=n.onDone)==null||ue.call(n),Me()},e.insert(we,()=>T.name),e.insert($e,()=>T.sessions.length),e.effect(ue=>e.setStyleProperty(xe,"background",cn(T.color))),U})()})]}}),se),e.insert(_,e.createComponent(o.Show,{get when(){return n.showOpenAction},get children(){var T=Is(),U=T.firstChild;return U.firstChild,T.$$click=()=>{var W;G(n.sessions,!1),(W=n.onDone)==null||W.call(n),Me()},e.insert(U,d>1?`${d} sessions`:"session",null),T}}),Q),e.insert(_,e.createComponent(o.Show,{get when(){return e.memo(()=>!!(n.showCloseTabsAction&&n.tabKeys))()&&n.tabKeys.length>0},get children(){var T=Ds(),U=T.firstChild,W=U.firstChild,xe=W.nextSibling;return xe.nextSibling,T.$$click=()=>{var we;for(const $e of n.tabKeys??[])r.tabs.close($e);(we=n.onDone)==null||we.call(n),Me()},e.insert(U,()=>n.tabKeys.length,xe),T}}),Q),Q.$$click=()=>{O(n.sessions.map(T=>T.id),!h),Me()},e.insert(He,h?"Mark as To be continued":"Mark as Done"),_})()},[Ke,Ye]=o.createSignal(new Set);let dt;o.createEffect(()=>{const n=Ke();document.querySelectorAll("[data-titlebar-tab-slot][data-tab-key]").forEach(d=>{const h=d.dataset.tabKey;h&&n.has(h)?d.setAttribute("data-oss-tab-selected","true"):d.removeAttribute("data-oss-tab-selected")})});const pn=n=>{var d;const s=n.target;lt()&&!((d=s==null?void 0:s.closest)!=null&&d.call(s,".oss-ctx-menu"))&&Me()},un=n=>{var f,k,_;if(n.button!==0)return;const s=n.target,d=(f=s==null?void 0:s.closest)==null?void 0:f.call(s,"[data-titlebar-tab-slot][data-tab-key]");if(!d){Ke().size>0&&!((k=s==null?void 0:s.closest)!=null&&k.call(s,".oss-ctx-menu"))&&Ye(new Set);return}const h=d.dataset.tabKey;if(h)if(n.ctrlKey||n.metaKey)n.preventDefault(),n.stopPropagation(),Ye(S=>{const D=new Set(S);return D.has(h)?D.delete(h):D.add(h),D}),dt=h;else if(n.shiftKey){n.preventDefault(),n.stopPropagation();const S=r.tabs.list().map(se=>se.key),D=dt??((_=r.tabs.list().find(se=>se.active))==null?void 0:_.key)??h,R=S.indexOf(D),$=S.indexOf(h);if(R!==-1&&$!==-1){const[se,Q]=R<=$?[R,$]:[$,R];Ye(new Set(S.slice(se,Q+1)))}else Ye(new Set([h]));dt=h}else Ke().size>0&&Ye(new Set),dt=h},mn=n=>{var R;const s=n.target,d=(R=s==null?void 0:s.closest)==null?void 0:R.call(s,"[data-titlebar-tab-slot][data-tab-key]");if(!d)return;const h=d.dataset.tabKey;if(!h)return;const f=Ke(),k=f.size>0&&f.has(h)?[...f]:n.ctrlKey||n.metaKey||n.shiftKey?[h]:[];if(k.length===0)return;const _=new Map(r.tabs.list().map($=>[$.key,$])),S=[],D=[];for(const $ of k){const se=_.get($),Q=se?je(se):void 0;Q&&(S.push(Q),D.push($))}S.length!==0&&(n.preventDefault(),n.stopPropagation(),jt({x:n.clientX,y:n.clientY,source:"tabbar",sessions:S,tabKeys:D,showCloseTabsAction:!0,onDone:()=>Ye(new Set)}))},fn=n=>{n.key==="Escape"&&lt()&&Me()};document.addEventListener("pointerdown",pn,!0),document.addEventListener("click",un,!0),document.addEventListener("contextmenu",mn,!0),document.addEventListener("keydown",fn,!0),o.onCleanup(()=>{document.removeEventListener("pointerdown",pn,!0),document.removeEventListener("click",un,!0),document.removeEventListener("contextmenu",mn,!0),document.removeEventListener("keydown",fn,!0)});function gn(n){var Ln,qn;const s=r.ui,d=n.variant==="dialog",h=()=>{var t;return(t=r.sessions.current())==null?void 0:t.directory},[f,k]=o.createSignal(n.initialView??"sessions"),[_,S]=o.createSignal(""),[D,R]=o.createSignal(""),[$,se]=o.createSignal(!1),[Q,He]=o.createSignal(!1),[T,U]=o.createSignal(!1),[W,xe]=o.createSignal("tbc"),[we,$e]=o.createSignal(500),[ue,Ve]=o.createSignal(null),[me,pt]=o.createSignal(!0),[$t,K]=o.createSignal(!1),[ie,_e]=o.createSignal(!1),[ae,Pe]=o.createSignal(null),[_t,Ee]=o.createSignal(null),[ve,le]=o.createSignal(void 0),[fe,ce]=o.createSignal(void 0),[Xe,Je]=o.createSignal(void 0),[A,F]=o.createSignal(new Set),[Ut,yn]=o.createSignal(void 0),[Yt,xn]=o.createSignal(!1),[us,wn]=o.createSignal(!1),[Cn,Wt]=o.createSignal([]),[ms,Le]=o.createSignal({}),[Ht,Sn]=o.createSignal("auto"),[$n,ut]=o.createSignal(n.initialBookmarkDraft&&n.initialBookmarkDraft.length>0?{sessions:n.initialBookmarkDraft}:null),[Vt,_n]=o.createSignal(n.initialBookmarkDraft&&n.initialBookmarkDraft.length>0?Se(n.initialBookmarkDraft):""),[In,Qe]=o.createSignal(null),[Xt,Jt]=o.createSignal("");let oe,I,mt,qe=null,It=0,Dt=0;const fs=()=>{queueMicrotask(()=>{const t=mt==null?void 0:mt.querySelector("input");t==null||t.focus({preventScroll:!0}),t==null||t.select()})},Ze=(t,i)=>{if(t.length===0){r.toast.show({variant:"default",title:"No sessions selected to bookmark"});return}_n(Se(t)),ut({sessions:t,onSaved:i}),fs()};(Ln=n.registerInlineTrigger)==null||Ln.call(n,Ze),o.onCleanup(()=>{d&&Ue===Ze?Ue=void 0:!d&&ct===Ze&&(ct=void 0)});const Dn=o.createMemo(()=>{var l;const t=r.servers.get(P()),i=t==null?void 0:t.data,g=new Set,v=new Set;if(i){for(const c of i.session.active())g.add(i.session.root(c));for(const c of i.session.permission.sessions())v.add(i.session.root(c));for(const c of i.session.form.sessions())v.add(i.session.root(c))}const a=new Set;let u;for(const c of r.tabs.list()){const y=(l=c.session)==null?void 0:l.id;if(!y)continue;const b=i?i.session.root(y):y;a.add(b),c.active&&(u=b)}return{runningRoots:g,attentionRoots:v,openTabs:a,focusedSessionId:u}}),zn=t=>{const i=Dn();return i.attentionRoots.has(t)?"attention":i.runningRoots.has(t)?"running":i.focusedSessionId===t?"focused":i.openTabs.has(t)?"open":"idle"},Ie=o.createMemo(()=>{var t;return((t=ue())==null?void 0:t.items)??[]}),zt=o.createMemo(()=>Fo(Ie())),Mt=o.createMemo(()=>r.stores.bookmarks.value.groups),Pt=o.createMemo(()=>Mt().filter(t=>No(t,D(),$()))),et=()=>{const t=Pt(),i=Xe();return(i?t.find(g=>g.id===i):void 0)??t[0]};let Qt;o.createEffect(()=>{if(d)return;const t=Dn().focusedSessionId;if(!t){Qt=void 0;return}if(Qt===t)return;const i=Ie().find(y=>y.sessionId===t);if(!i)return;Qt=t;const g=new Date(i.timeUpdated||i.timeCreated),v=String(g.getFullYear()).slice(-2),a=Ot(g.getMonth()+1),u=Ot(g.getDate()),l=[v,`${v}/${a}`,`${v}/${a}/${u}`];Le(y=>{const b={...y};for(const z of l)b[z]=!0;return b}),le(t),ce(`ses:${t}`);const c=y=>{const b=I==null?void 0:I.querySelector(`[data-nav-id="ses:${t}"]`);b?b.scrollIntoView({block:"nearest"}):y<5&&requestAnimationFrame(()=>c(y+1))};requestAnimationFrame(()=>c(0))});const Z=o.createMemo(()=>{var v;const t=P(),i=(v=r.servers.get(t))==null?void 0:v.data,g=[];for(const a of r.tabs.list()){const u=je(a);if(!u)continue;const l=i==null?void 0:i.session.get(u.id),c=l==null?void 0:l.model,y=c?`${c.providerID}/${c.id}`:"";g.push({tabKey:a.key,session:u,active:a.active,lastModel:y})}return g}),gs=o.createMemo(()=>{const t=new Set,i=zt();if(i.length===0)return t;const g=i[0];if(t.add(g.key),g.months.length>0){const v=g.months[0];t.add(v.key);for(const a of v.days.slice(0,2))t.add(a.key)}return t}),ge=t=>{const i=ms()[t];if(i!==void 0)return i;if(_().trim().length>0||ae()!==null)return!0;const g=Ht();return g==="expanded"?!0:g==="collapsed"?!1:gs().has(t)},At=t=>{const i=!ge(t);Le(g=>({...g,[t]:i}))},Re=o.createMemo(()=>{const t=[];for(const i of zt())if(ge(i.key)){for(const g of i.months)if(ge(g.key))for(const v of g.days)ge(v.key)&&t.push(...v.items)}return t}),tt=o.createMemo(()=>{const t=ve(),i=Re();return(t?i.find(g=>g.sessionId===t):void 0)??i[0]??Ie()[0]}),Zt=o.createMemo(()=>{const t=A(),i=P();return f()==="openTabs"?Z().filter(g=>t.has(g.session.id)).map(g=>g.session):Ie().filter(g=>t.has(g.sessionId)).map(g=>({server:i,id:g.sessionId,title:g.title,directory:g.directory}))}),nt=(t,i=!1)=>{const g=f()==="openTabs"?Z().map(a=>a.session.id):Re().map(a=>a.sessionId),v=Ut();if(i&&v&&v!==t){const a=g.indexOf(v),u=g.indexOf(t);if(a!==-1&&u!==-1){const[l,c]=a<=u?[a,u]:[u,a];F(y=>{const b=new Set(y);for(const z of g.slice(l,c+1))b.add(z);return b}),yn(t);return}}F(a=>{const u=new Set(a);return u.has(t)?u.delete(t):u.add(t),u}),yn(t)},ft=t=>{t.length!==0&&F(i=>{const g=new Set(i);if(t.every(a=>g.has(a)))for(const a of t)g.delete(a);else for(const a of t)g.add(a);return g})},Mn=async(t,i,g,v,a,u,l)=>{var y;const c=++It;pt(!0),Ee(null);try{const b=h(),z=u?[...u.reasons.keys()]:v==="done"?a:void 0,q=!u&&v==="tbc"?a:void 0,E=await r.client.rpc(wt).search({query:t,directory:i&&b?b:void 0,includeArchived:g,onlySessionIds:z,excludeSessionIds:q,limit:l,offset:0});if(c!==It)return;Ve(E),(!ve()||!E.items.some(p=>p.sessionId===ve()))&&le((y=E.items[0])==null?void 0:y.sessionId)}catch(b){if(c!==It)return;Ee(b instanceof Error?b.message:String(b))}finally{c===It&&pt(!1)}};let en;o.createEffect(()=>{const t=_(),i=Q(),g=T(),v=W(),a=r.stores.doneSessions.value.ids,u=ae(),l=we();r.tabs.list().length,clearTimeout(en),en=setTimeout(()=>{Mn(t,i,g,v,a,u,l)},t?110:0)}),o.onCleanup(()=>clearTimeout(en)),o.createEffect(()=>{const t=Yt(),i=tt();if(!t||!i||f()!=="sessions"){Wt([]);return}const g=++Dt;wn(!0),r.client.rpc(wt).prompts({sessionId:i.sessionId}).then(v=>{if(g!==Dt)return;Wt(v.prompts)}).catch(()=>{g===Dt&&Wt([])}).finally(()=>{g===Dt&&wn(!1)})});const tn=t=>{var g;const i=t??tt();i&&(G([{id:i.sessionId}]),(g=n.onRequestClose)==null||g.call(n))},nn=()=>{var i;const t=Zt();t.length!==0&&(G(t),d||F(new Set),(i=n.onRequestClose)==null||i.call(n))},sn=()=>{const t=Zt();t.length!==0&&Ze(t,()=>F(new Set))},Pn=async()=>{K(!0);try{await r.client.rpc(wt).refresh({}),await Mn(_(),Q(),T(),W(),r.stores.doneSessions.value.ids,ae(),we())}finally{K(!1)}},An=async()=>{_e(!0),Ee(null);try{const t=h(),i=await r.client.rpc(wt).findUnfinished({excludeSessionIds:r.stores.doneSessions.value.ids,directory:Q()&&t?t:void 0,includeArchived:T(),limit:120}),g=new Map;for(const v of i.matches)g.set(v.sessionId,v.reason);Pe({scanned:i.scanned,model:i.model,reasons:g}),k("sessions")}catch(t){Ee(t instanceof Error?t.message:String(t))}finally{_e(!1)}},Bn=(t,i,g)=>{t.preventDefault(),t.stopPropagation();const v=A();let a,u;v.size>0&&v.has(i.id)?(a=Zt(),f()==="openTabs"&&(u=Z().filter(l=>v.has(l.session.id)).map(l=>l.tabKey))):(a=[i],g&&(u=[g])),jt({x:t.clientX,y:t.clientY,source:d?"dialog":"pane",sessions:a,tabKeys:u,showOpenAction:f()==="sessions",showCloseTabsAction:f()==="openTabs",onDone:()=>F(new Set)})},Tn=o.createMemo(()=>{const t=[];for(const i of zt()){const g=`node:${i.key}`,v=i.months.flatMap(u=>u.days.flatMap(l=>l.items.map(c=>c.sessionId))),a=i.months[0]?`node:${i.months[0].key}`:void 0;if(t.push({navId:g,kind:"node",nodeKey:i.key,parentNavId:void 0,firstChildNavId:a,sessionIds:v}),!!ge(i.key))for(const u of i.months){const l=`node:${u.key}`,c=u.days.flatMap(b=>b.items.map(z=>z.sessionId)),y=u.days[0]?`node:${u.days[0].key}`:void 0;if(t.push({navId:l,kind:"node",nodeKey:u.key,parentNavId:g,firstChildNavId:y,sessionIds:c}),!!ge(u.key))for(const b of u.days){const z=`node:${b.key}`,q=b.items.map(p=>p.sessionId),E=b.items[0]?`ses:${b.items[0].sessionId}`:void 0;if(t.push({navId:z,kind:"node",nodeKey:b.key,parentNavId:l,firstChildNavId:E,sessionIds:q}),!!ge(b.key))for(const p of b.items)t.push({navId:`ses:${p.sessionId}`,kind:"session",sessionId:p.sessionId,parentNavId:z,sessionIds:[p.sessionId]})}}}return t}),Bt=o.createMemo(()=>new Map(Tn().map(t=>[t.navId,t]))),Tt=o.createMemo(()=>f()==="sessions"?Tn().map(t=>t.navId):f()==="openTabs"?Z().map(t=>`ses:${t.session.id}`):f()==="bookmarks"?Pt().map(t=>`grp:${t.id}`):[]),Fe=t=>{var i;ce(t),t.startsWith("ses:")?le(t.slice(4)):t.startsWith("grp:")&&Je(t.slice(4)),(i=I==null?void 0:I.querySelector(`[data-nav-id="${t}"]`))==null||i.scrollIntoView({block:"nearest"})},st=()=>{const t=fe(),i=Tt();if(t&&i.includes(t))return t;if(f()==="bookmarks"){const v=Xe();return v&&i.includes(`grp:${v}`)?`grp:${v}`:void 0}const g=ve();return g&&i.includes(`ses:${g}`)?`ses:${g}`:void 0},hs=t=>{if(!I)return;const i=I.getBoundingClientRect(),v=Array.from(I.querySelectorAll("[data-nav-id]")).filter(c=>{const y=c.getBoundingClientRect();return y.bottom>i.top+6&&y.top<i.bottom-6});if(v.length===0)return;const a=v.filter(c=>{const y=c.getBoundingClientRect();return y.top>=i.top-2&&y.bottom<=i.bottom+2}),u=a.length>0?a:v,l=t==="first"?u[0]:u[u.length-1];return(l==null?void 0:l.getAttribute("data-nav-id"))??void 0},Kn=t=>{if(!t||!I)return!1;const i=I.querySelector(`[data-nav-id="${t}"]`);if(!i)return!1;const g=I.getBoundingClientRect(),v=i.getBoundingClientRect();return v.bottom>g.top+4&&v.top<g.bottom-4},En=t=>{const i=Tt();if(i.length===0)return;const g=document.activeElement;g&&(g.tagName==="INPUT"||g.tagName==="TEXTAREA")&&(I==null||I.focus({preventScroll:!0}));const v=st(),a=t>0&&qe==="down"||t>0&&!Kn(v)?"first":t<0&&qe==="up"||t<0&&!Kn(v)?"last":null;if(qe=null,a){const c=hs(a);if(c){Fe(c);return}}const u=v?i.indexOf(v):-1,l=u===-1?t>0?0:i.length-1:(u+t+i.length)%i.length;Fe(i[l])},on=t=>{var u,l,c,y,b,z,q,E;const i=t.target,g=(i==null?void 0:i.tagName)==="INPUT"&&i.type!=="checkbox"&&i.type!=="button",v=(i==null?void 0:i.tagName)==="TEXTAREA",a=g||v;if(t.key==="Escape"){if(lt()){t.preventDefault(),t.stopPropagation(),Me();return}if($n()){t.preventDefault(),t.stopPropagation(),ut(null);return}if(In()){t.preventDefault(),t.stopPropagation(),Qe(null);return}if(f()==="bookmarks"&&D().trim().length>0){t.preventDefault(),t.stopPropagation(),R("");return}if(_().trim().length>0){t.preventDefault(),t.stopPropagation(),S("");return}return}if(!((u=i==null?void 0:i.closest)!=null&&u.call(i,".oss-inline-box"))){if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="f"){t.preventDefault(),t.stopPropagation();const p=oe==null?void 0:oe.querySelector(".oss-search-wrap input");p==null||p.focus(),p==null||p.select();return}if(t.ctrlKey&&!t.altKey&&!t.metaKey&&t.key==="Tab"){t.preventDefault(),t.stopPropagation(),(l=t.stopImmediatePropagation)==null||l.call(t);const p=["sessions","openTabs","bookmarks"],m=p.indexOf(f()),x=p[(m+(t.shiftKey?-1:1)+p.length)%p.length];F(new Set),k(x),queueMicrotask(()=>{if(!oe)return;const B=document.activeElement;(!B||!oe.contains(B))&&(I??oe).focus({preventScroll:!0})});return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="r"){t.preventDefault(),t.stopPropagation(),Pn();return}if(t.altKey&&!t.ctrlKey&&!t.metaKey){const p=t.key.toLowerCase();if(p==="1"){t.preventDefault(),t.stopPropagation(),F(new Set),k("sessions");return}if(p==="2"){t.preventDefault(),t.stopPropagation(),F(new Set),k("openTabs");return}if(p==="3"){t.preventDefault(),t.stopPropagation(),F(new Set),k("bookmarks");return}if(p==="w"){t.preventDefault(),t.stopPropagation(),F(new Set),k(m=>m==="sessions"?"openTabs":m==="openTabs"?"bookmarks":"sessions");return}if(p==="b"){t.preventDefault(),t.stopPropagation(),Ze(ne());return}if(p==="u"){t.preventDefault(),t.stopPropagation(),ae()?Pe(null):An();return}if(p==="l"&&f()==="sessions"){(((c=ue())==null?void 0:c.total)??0)>Ie().length&&(t.preventDefault(),t.stopPropagation(),$e(m=>m+500));return}if(p==="s"){t.preventDefault(),t.stopPropagation(),xe(m=>m==="tbc"?"all":m==="all"?"done":"tbc");return}if(p==="p"&&h()){t.preventDefault(),t.stopPropagation(),He(m=>!m);return}if(p==="h"){t.preventDefault(),t.stopPropagation(),U(m=>!m);return}if(p==="e"){t.preventDefault(),t.stopPropagation(),Le({}),Sn(m=>m==="expanded"?"collapsed":"expanded");return}if(p==="i"&&f()==="sessions"){if(t.preventDefault(),t.stopPropagation(),d)xn(m=>!m);else{const m=tt();m&&hn({id:m.sessionId,title:m.title,directory:m.directory})}return}if(p==="g"&&A().size>0){t.preventDefault(),t.stopPropagation(),sn();return}if(p==="m"&&A().size>0){t.preventDefault(),t.stopPropagation(),O([...A()],!0),F(new Set);return}if(p==="t"&&A().size>0){t.preventDefault(),t.stopPropagation(),O([...A()],!1),F(new Set);return}if(p==="c"){if(f()==="bookmarks"){const m=et();m&&(t.preventDefault(),t.stopPropagation(),Ce(m));return}if(f()==="openTabs"&&A().size>0){t.preventDefault(),t.stopPropagation();const m=A();for(const x of Z())m.has(x.session.id)&&r.tabs.close(x.tabKey);F(new Set);return}}if((p==="="||p==="+")&&f()==="bookmarks"){const m=et();m&&(t.preventDefault(),t.stopPropagation(),Te(m.id,ne()));return}if(p==="0"&&A().size>0){t.preventDefault(),t.stopPropagation(),F(new Set);return}}if(t.key==="F2"&&f()==="bookmarks"){const p=et();p&&(t.preventDefault(),t.stopPropagation(),Qe(p.id),Jt(p.name));return}if(t.key==="Delete"&&!a&&f()==="bookmarks"){const p=et();p&&(t.preventDefault(),t.stopPropagation(),r.stores.bookmarks.update(m=>{m.groups=m.groups.filter(x=>x.id!==p.id)}));return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="a"&&!a){const p=f()==="sessions"?Re().map(m=>m.sessionId):f()==="openTabs"?Z().map(m=>m.session.id):[];p.length>0&&(t.preventDefault(),t.stopPropagation(),ft(p));return}if(t.key==="ArrowLeft"&&!a&&f()==="sessions"){const p=st(),m=p?Bt().get(p):void 0;if(!m)return;t.preventDefault(),t.stopPropagation(),m.kind==="node"&&m.nodeKey&&ge(m.nodeKey)?Le(x=>({...x,[m.nodeKey]:!1})):m.parentNavId&&Fe(m.parentNavId);return}if(t.key==="ArrowRight"&&!a&&f()==="sessions"){const p=st(),m=p?Bt().get(p):void 0;if(!m)return;t.preventDefault(),t.stopPropagation(),m.kind==="node"&&m.nodeKey&&(ge(m.nodeKey)?m.firstChildNavId&&Fe(m.firstChildNavId):Le(x=>({...x,[m.nodeKey]:!0})));return}if(t.key==="PageDown"){if(I){t.preventDefault(),t.stopPropagation();const p=Math.max(100,I.clientHeight-40);I.scrollTop=Math.min(I.scrollHeight-I.clientHeight,I.scrollTop+p),qe="down";const m=document.activeElement;m&&(m.tagName==="INPUT"||m.tagName==="TEXTAREA")&&I.focus({preventScroll:!0})}return}if(t.key==="PageUp"){if(I){t.preventDefault(),t.stopPropagation();const p=Math.max(100,I.clientHeight-40);I.scrollTop=Math.max(0,I.scrollTop-p),qe="up";const m=document.activeElement;m&&(m.tagName==="INPUT"||m.tagName==="TEXTAREA")&&I.focus({preventScroll:!0})}return}if(t.key==="ArrowDown"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="n"){t.preventDefault(),t.stopPropagation(),En(1);return}if(t.key==="ArrowUp"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="p"){t.preventDefault(),t.stopPropagation(),En(-1);return}if(t.key==="Home"&&!a){const p=Tt();p.length>0&&(t.preventDefault(),t.stopPropagation(),qe=null,Fe(p[0]));return}if(t.key==="End"&&!a){const p=Tt();p.length>0&&(t.preventDefault(),t.stopPropagation(),qe=null,Fe(p[p.length-1]));return}if(t.code==="Space"&&(!a||t.ctrlKey||t.metaKey)){if(f()==="sessions"){const p=st(),m=p?Bt().get(p):void 0;if((m==null?void 0:m.kind)==="node"){t.preventDefault(),t.stopPropagation(),ft(m.sessionIds);return}const x=(m==null?void 0:m.sessionId)??ve()??((y=Re()[0])==null?void 0:y.sessionId);x&&(t.preventDefault(),t.stopPropagation(),nt(x,t.shiftKey));return}if(f()==="openTabs"){const p=st(),m=p!=null&&p.startsWith("ses:")?p.slice(4):ve()??((b=Z()[0])==null?void 0:b.session.id);m&&(t.preventDefault(),t.stopPropagation(),nt(m,t.shiftKey))}return}if(t.key==="Enter"&&!t.isComposing){if(t.preventDefault(),t.stopPropagation(),f()==="bookmarks"){const p=et();p&&(G(p.sessions,t.shiftKey),(z=n.onRequestClose)==null||z.call(n));return}if(f()==="sessions"){const p=st(),m=p?Bt().get(p):void 0;if((m==null?void 0:m.kind)==="node"&&m.nodeKey&&A().size===0){At(m.nodeKey);return}}if(A().size>0)nn();else if(f()==="openTabs"){const p=ve()??((q=Z()[0])==null?void 0:q.session.id),m=Z().find(x=>x.session.id===p);m&&(r.tabs.focus(m.tabKey),(E=n.onRequestClose)==null||E.call(n))}else tn()}}};if(d){document.addEventListener("keydown",on,!0),o.onCleanup(()=>document.removeEventListener("keydown",on,!0));const t=()=>{if(!oe||!oe.isConnected)return!1;const v=oe.closest("[data-dialog-layer]");if(!v)return!1;const a=document.querySelectorAll("[data-dialog-layer]");return a.length>0&&a[a.length-1]===v},i=v=>{if(!t())return;const a=oe==null?void 0:oe.closest('[data-slot="dialog-content"]');if(!a)return;const u=v.target;u instanceof Node&&(a.contains(u)||u instanceof Element&&u.closest(".oss-ctx-menu"))||(v.stopImmediatePropagation(),queueMicrotask(()=>{if(!t())return;const l=(I&&I.isConnected?I:oe)??a.querySelector("input, button");l==null||l.focus({preventScroll:!0})}))},g=v=>{t()&&(v.preventDefault(),v.stopImmediatePropagation())};document.addEventListener("focusin",i,!0),document.addEventListener("interactOutside.focusOutside",g,!0),o.onCleanup(()=>{document.removeEventListener("focusin",i,!0),document.removeEventListener("interactOutside.focusOutside",g,!0)})}return(qn=n.renderFooterActions)==null||qn.call(n,{viewMode:f,checkedCount:()=>A().size,selectedItem:tt,showPrompts:Yt,togglePrompts:()=>xn(t=>!t),openSelected:()=>tn(),openChecked:nn}),(()=>{var t=Js(),i=t.firstChild,g=i.firstChild;e.addEventListener(t,"keydown",d?void 0:on,!0);var v=oe;return typeof v=="function"?e.use(v,t):oe=t,e.className(t,d?"oss-root":"oss-pane-root"),e.insert(g,e.createComponent(s.Button,{size:"small",get variant(){return f()==="sessions"?"contrast":"ghost"},icon:"calendar",onClick:()=>{F(new Set),k("sessions")},get children(){return[d?"Sessions (YY/MM/DD)":"Sessions",Ps()]}}),null),e.insert(g,e.createComponent(s.Button,{size:"small",get variant(){return f()==="openTabs"?"contrast":"ghost"},icon:"sessions-stack",onClick:()=>{F(new Set),k("openTabs")},get children(){return[e.memo(()=>d?`Open tabs (${Z().length})`:`Open (${Z().length})`),As()]}}),null),e.insert(g,e.createComponent(s.Button,{size:"small",get variant(){return f()==="bookmarks"?"contrast":"ghost"},icon:"pin",onClick:()=>{F(new Set),k("bookmarks")},get children(){return[e.memo(()=>d?`Bookmarked tab groups (${Mt().length})`:`Groups (${Mt().length})`),Bs()]}}),null),e.insert(i,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"plus",onClick:()=>Ze(ne()),get children(){return[e.memo(()=>d?`Bookmark all open (${ne().length})`:`Bookmark (${ne().length})`),Ts()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return $n()},children:a=>(()=>{var u=Qs(),l=u.firstChild,c=l.firstChild,y=c.nextSibling;y.nextSibling;var b=l.nextSibling,z=mt;return typeof z=="function"?e.use(z,u):mt=u,e.insert(l,()=>a().sessions.length,y),e.insert(b,e.createComponent(s.TextInput,{label:"Tab group name",placeholder:"Group name (e.g. vedAH-svara)",get value(){return Vt()},onInput:_n,onSubmit:q=>{var E,p;Be(q,a().sessions)&&((p=(E=a()).onSaved)==null||p.call(E),ut(null))},autofocus:!0})),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!Vt().trim()},onClick:()=>{var q,E;Be(Vt(),a().sessions)&&((E=(q=a()).onSaved)==null||E.call(q),ut(null))},get children(){return["Save",at()]}}),null),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>ut(null),get children(){return["Cancel",Ct()]}}),null),u})()}),null),e.insert(t,e.createComponent(o.Show,{get when(){return f()==="sessions"},get children(){return[(()=>{var a=Fs(),u=a.firstChild,l=u.nextSibling;return e.insert(u,e.createComponent(s.TextInput,{label:"Search sessions and prompts",placeholder:d?"Search titles, prompts, folder, or ses_... ID (Ctrl+F)":"Search titles & prompts… (Ctrl+F)",type:"search",get value(){return _()},onInput:c=>{Le({}),$e(500),S(c)},autofocus:d})),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return ae()?"contrast":"neutral"},icon:"bolt",get busy(){return ie()},onClick:()=>void An(),get children(){return[d?"Find unfinished (LLM)":"Unfinished",Qn()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return W()==="tbc"?"contrast":"neutral"},icon:"checklist",onClick:()=>xe(c=>c==="tbc"?"all":c==="all"?"done":"tbc"),get children(){return[e.memo(()=>e.memo(()=>W()==="tbc")()?"TBC":W()==="done"?"Done":"All"),Ks()]}}),null),e.insert(l,e.createComponent(o.Show,{get when(){return h()},get children(){return e.createComponent(s.Button,{size:"small",get variant(){return Q()?"contrast":"neutral"},icon:"folder",onClick:()=>He(c=>!c),get children(){return[e.memo(()=>Q()?"Folder":"All dirs"),Es()]}})}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return T()?"contrast":"neutral"},icon:"archive",onClick:()=>U(c=>!c),get children(){return[e.memo(()=>T()?"Arch: on":"Arch: off"),Ls()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",variant:"ghost",get icon(){return Ht()==="expanded"?"collapse":"expand"},onClick:()=>{Le({}),Sn(c=>c==="expanded"?"collapsed":"expanded")},get children(){return[e.memo(()=>Ht()==="expanded"?"Collapse":"Expand"),qs()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"refresh",get busy(){return $t()},onClick:()=>void Pn(),get children(){return[d?"Refresh":"",Rs()]}}),null),a})(),e.createComponent(o.Show,{get when(){return ae()},children:a=>(()=>{var u=Zs(),l=u.firstChild,c=l.firstChild,y=c.nextSibling,b=y.nextSibling,z=b.nextSibling;return z.nextSibling,e.insert(y,()=>a().reasons.size),e.insert(l,()=>a().scanned,z),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Pe(null),get children(){return["Clear",Qn()]}}),null),u})()}),e.createComponent(o.Show,{get when(){return A().size>0},get children(){var a=ts(),u=a.firstChild,l=u.firstChild;return e.insert(l,()=>A().size),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:nn,get children(){return["Open ",e.memo(()=>A().size),at()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"pin",onClick:sn,get children(){return["Group",Zn()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"circle-check",onClick:()=>{O([...A()],!0),F(new Set)},get children(){return["Done",Ns()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"clock",onClick:()=>{O([...A()],!1),F(new Set)},get children(){return["TBC",Os()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>F(new Set),get children(){return["Clear",es()]}}),null),a}}),(()=>{var a=js(),u=a.firstChild,l=u.nextSibling;return e.insert(u,e.createComponent(o.Show,{get when(){return ue()},fallback:"Indexing…",children:c=>d?`Showing ${c().items.length} of ${c().total} matches (${c().indexedSessions} sessions · ${c().indexedPrompts} user prompts · ${V().size} done)`:`${c().items.length}/${c().total} · ${c().indexedPrompts} prompts · ${V().size} done`})),e.insert(l,e.createComponent(o.Show,{get when(){return Re().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>ft(Re().map(c=>c.sessionId)),get children(){return[e.memo(()=>Re().every(c=>A().has(c.sessionId))?"None":"Select all"),ns()]}})}}),null),e.insert(l,e.createComponent(o.Show,{get when(){return me()},get children(){return e.createComponent(s.Loader,{size:"small"})}}),null),a})(),e.createComponent(o.Show,{get when(){return _t()},children:a=>(()=>{var u=eo();return u.firstChild,e.insert(u,a,null),u})()}),(()=>{var a=Hs(),u=a.firstChild,l=I;return typeof l=="function"?e.use(l,u):I=u,e.insert(u,e.createComponent(o.Show,{get when(){return!me()||Ie().length>0},get fallback(){return(()=>{var c=Rt();return e.insert(c,e.createComponent(s.Loader,{size:"normal"})),c})()},get children(){return e.createComponent(o.Show,{get when(){return Ie().length>0},get fallback(){return to()},get children(){return[e.createComponent(o.For,{get each(){return zt()},children:c=>{const y=()=>ge(c.key);return(()=>{var b=rs(),z=b.firstChild,q=z.firstChild,E=q.firstChild,p=E.firstChild,m=E.nextSibling,x=m.nextSibling;return q.$$click=()=>{ce(`node:${c.key}`),At(c.key)},q.addEventListener("mouseenter",()=>ce(`node:${c.key}`)),e.insert(q,e.createComponent(s.Icon,{get name(){return y()?"chevron-down":"chevron-right"},size:"small"}),E),e.insert(E,()=>c.yy,p),e.insert(m,()=>c.fullYear),e.insert(x,()=>c.count),e.insert(b,e.createComponent(o.Show,{get when(){return y()},get children(){var B=ln();return e.insert(B,e.createComponent(o.For,{get each(){return c.months},children:L=>{const X=()=>ge(L.key);return(()=>{var H=rs(),J=H.firstChild,w=J.firstChild,de=w.firstChild,Kt=de.firstChild,gt=de.nextSibling,Et=gt.nextSibling;return w.$$click=()=>{ce(`node:${L.key}`),At(L.key)},w.addEventListener("mouseenter",()=>ce(`node:${L.key}`)),e.insert(w,e.createComponent(s.Icon,{get name(){return X()?"chevron-down":"chevron-right"},size:"small"}),de),e.insert(de,()=>L.key,Kt),e.insert(gt,()=>L.monthName),e.insert(Et,()=>L.count),e.insert(H,e.createComponent(o.Show,{get when(){return X()},get children(){var be=ln();return e.insert(be,e.createComponent(o.For,{get each(){return L.days},children:ee=>{const ht=()=>ge(ee.key),rn=()=>ee.items.map(vt=>vt.sessionId);return(()=>{var vt=no(),vs=vt.firstChild,Lt=vs.firstChild,ot=Lt.nextSibling,an=ot.firstChild,Rn=an.nextSibling,bs=Rn.nextSibling;return Lt.addEventListener("change",()=>ft(rn())),ot.$$click=()=>{ce(`node:${ee.key}`),At(ee.key)},ot.addEventListener("mouseenter",()=>ce(`node:${ee.key}`)),e.insert(ot,e.createComponent(s.Icon,{get name(){return ht()?"chevron-down":"chevron-right"},size:"small"}),an),e.insert(an,()=>ee.key),e.insert(Rn,()=>ee.weekday),e.insert(bs,()=>ee.items.length),e.insert(vt,e.createComponent(o.Show,{get when(){return ht()},get children(){var he=ln();return e.insert(he,e.createComponent(o.For,{get each(){return ee.items},children:M=>{const ke=()=>zn(M.sessionId),bt=()=>ds(M.lastModel),kt=()=>Y(M.sessionId),ks=()=>{var ye;return(ye=ae())==null?void 0:ye.reasons.get(M.sessionId)},ys=()=>({server:P(),id:M.sessionId,title:M.title,directory:M.directory});return(()=>{var ye=uo(),Fn=ye.firstChild,Nn=Fn.firstChild,qt=Fn.nextSibling,On=qt.firstChild,rt=On.firstChild,yt=rt.firstChild,xs=rt.nextSibling,De=On.nextSibling,jn=De.firstChild,Ae=jn.nextSibling,ws=Ae.firstChild,Cs=qt.nextSibling,xt=Cs.firstChild,Gn=xt.firstChild;return ye.$$contextmenu=C=>Bn(C,ys()),ye.addEventListener("mouseenter",()=>{ce(`ses:${M.sessionId}`),le(M.sessionId)}),Nn.$$click=C=>{C.stopPropagation(),nt(M.sessionId,C.shiftKey)},qt.$$click=C=>{if(C.shiftKey||C.ctrlKey||C.metaKey){C.preventDefault(),nt(M.sessionId,C.shiftKey);return}tn(M)},e.insert(rt,e.createComponent(o.Show,{get when(){return ke()==="running"},get children(){var C=is();return C.firstChild,e.insert(C,e.createComponent(s.Icon,{name:"bolt",size:"small"}),null),C}}),yt),e.insert(rt,e.createComponent(o.Show,{get when(){return ke()==="attention"},get children(){var C=so();return C.firstChild,e.insert(C,e.createComponent(s.Icon,{name:"circle-exclamation",size:"small"}),null),C}}),yt),e.insert(rt,e.createComponent(o.Show,{get when(){return ke()==="focused"},get children(){var C=as();return C.firstChild,e.insert(C,e.createComponent(s.Icon,{name:"status-active",size:"small"}),null),C}}),yt),e.insert(rt,e.createComponent(o.Show,{get when(){return ke()==="open"},get children(){var C=oo();return C.firstChild,e.insert(C,e.createComponent(s.Icon,{name:"eye",size:"small"}),null),C}}),yt),e.insert(yt,()=>M.title),e.insert(xs,()=>Ft(M.timeUpdated)),e.insert(jn,()=>Nt(M.directory)),e.insert(De,e.createComponent(o.Show,{get when(){return ke()==="running"},get children(){return ro()}}),Ae),e.insert(De,e.createComponent(o.Show,{get when(){return ke()==="attention"},get children(){return io()}}),Ae),e.insert(De,e.createComponent(o.Show,{get when(){return ke()==="focused"},get children(){return ls()}}),Ae),e.insert(De,e.createComponent(o.Show,{get when(){return ke()==="open"},get children(){return ao()}}),Ae),e.insert(De,e.createComponent(o.Show,{get when(){return ks()},children:C=>(()=>{var it=mo();return it.firstChild,e.insert(it,C,null),it})()}),Ae),e.insert(De,e.createComponent(o.Show,{get when(){return bt()},get children(){var C=cs();return e.insert(C,bt),e.effect(()=>e.setAttribute(C,"title",M.lastModel)),C}}),Ae),e.insert(Ae,()=>M.promptCount,ws),e.insert(De,e.createComponent(o.Show,{get when(){return M.archived},get children(){return lo()}}),null),e.insert(De,e.createComponent(o.Show,{get when(){return M.outcome==="failed"},get children(){return co()}}),null),e.insert(qt,e.createComponent(o.Show,{get when(){return M.snippet},get children(){var C=po();return e.insert(C,()=>M.snippet),C}}),null),xt.$$click=C=>{C.stopPropagation(),O([M.sessionId],!kt())},e.insert(xt,e.createComponent(s.Icon,{get name(){return kt()?"circle-check":"clock"},size:"small"}),Gn),e.insert(Gn,()=>kt()?"Done":"TBC"),e.effect(C=>{var Xn,Jn;var it=`ses:${M.sessionId}`,Un=M.sessionId,Yn=fe()===`ses:${M.sessionId}`||!((Xn=fe())!=null&&Xn.startsWith("node:"))&&((Jn=tt())==null?void 0:Jn.sessionId)===M.sessionId?"true":"false",Wn=A().has(M.sessionId)?"true":"false",Hn=`oss-status-btn ${kt()?"oss-status-done":""}`,Vn=kt()?"Marked Done — click to set To be continued":"To be continued — click to mark Done";return it!==C.e&&e.setAttribute(ye,"data-nav-id",C.e=it),Un!==C.t&&e.setAttribute(ye,"data-session-id",C.t=Un),Yn!==C.a&&e.setAttribute(ye,"data-active",C.a=Yn),Wn!==C.o&&e.setAttribute(ye,"data-checked",C.o=Wn),Hn!==C.i&&e.className(xt,C.i=Hn),Vn!==C.n&&e.setAttribute(xt,"title",C.n=Vn),C},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),e.effect(()=>Nn.checked=A().has(M.sessionId)),ye})()}})),he}}),null),e.effect(he=>{var M=`Select all ${ee.items.length} sessions on ${ee.key}`,ke=`node:${ee.key}`,bt=fe()===`node:${ee.key}`?"true":"false";return M!==he.e&&e.setAttribute(Lt,"title",he.e=M),ke!==he.t&&e.setAttribute(ot,"data-nav-id",he.t=ke),bt!==he.a&&e.setAttribute(ot,"data-active",he.a=bt),he},{e:void 0,t:void 0,a:void 0}),e.effect(()=>Lt.checked=rn().length>0&&rn().every(he=>A().has(he))),vt})()}})),be}}),null),e.effect(be=>{var ee=`node:${L.key}`,ht=fe()===`node:${L.key}`?"true":"false";return ee!==be.e&&e.setAttribute(w,"data-nav-id",be.e=ee),ht!==be.t&&e.setAttribute(w,"data-active",be.t=ht),be},{e:void 0,t:void 0}),H})()}})),B}}),null),e.effect(B=>{var L=`node:${c.key}`,X=fe()===`node:${c.key}`?"true":"false";return L!==B.e&&e.setAttribute(q,"data-nav-id",B.e=L),X!==B.t&&e.setAttribute(q,"data-active",B.t=X),B},{e:void 0,t:void 0}),b})()}}),e.createComponent(o.Show,{get when(){var c;return(((c=ue())==null?void 0:c.total)??0)>Ie().length},get children(){var c=Us();return e.insert(c,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"arrow-down-to-line",onClick:()=>$e(y=>y+500),get children(){return["Load 500 more (",e.memo(()=>{var y;return(((y=ue())==null?void 0:y.total)??0)-Ie().length})," remaining)",Gs()]}})),c}})]}})}})),e.insert(a,e.createComponent(o.Show,{get when(){return d&&Yt()},get children(){var c=Ws(),y=c.firstChild;return e.insert(y,()=>{var b;return((b=tt())==null?void 0:b.title)??"Prompts"}),e.insert(c,e.createComponent(o.Show,{get when(){return!us()},get fallback(){return(()=>{var b=Rt();return e.insert(b,e.createComponent(s.Loader,{size:"small"})),b})()},get children(){var b=Ys();return e.insert(b,e.createComponent(o.Show,{get when(){return Cn().length>0},get fallback(){return fo()},get children(){return e.createComponent(o.For,{get each(){return Cn()},children:z=>(()=>{var q=go(),E=q.firstChild,p=E.nextSibling;return e.insert(E,()=>Ft(z.timeCreated)),e.insert(p,()=>z.text),q})()})}})),b}}),null),c}}),null),a})()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return f()==="openTabs"},get children(){return[(()=>{var a=Vs();return a.firstChild,e.insert(a,e.createComponent(o.Show,{get when(){return Z().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>ft(Z().map(u=>u.session.id)),get children(){return[e.memo(()=>Z().every(u=>A().has(u.session.id))?"Unselect all":"Select all"),ns()]}})}}),null),a})(),e.createComponent(o.Show,{get when(){return A().size>0},get children(){var a=ts(),u=a.firstChild,l=u.firstChild;return e.insert(l,()=>A().size),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"pin",onClick:sn,get children(){return["Bookmark group…",Zn()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"danger",icon:"close",onClick:()=>{const c=A();for(const y of Z())c.has(y.session.id)&&r.tabs.close(y.tabKey);F(new Set)},get children(){return["Close tabs",ss()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close-small",onClick:()=>F(new Set),get children(){return["Clear",es()]}}),null),a}}),(()=>{var a=os(),u=I;return typeof u=="function"?e.use(u,a):I=a,e.insert(a,e.createComponent(o.Show,{get when(){return Z().length>0},get fallback(){return ho()},get children(){return e.createComponent(o.For,{get each(){return Z()},children:l=>{const c=()=>zn(l.session.id),y=()=>Y(l.session.id);return(()=>{var b=vo(),z=b.firstChild,q=z.firstChild,E=z.nextSibling,p=E.firstChild,m=p.firstChild,x=m.firstChild,B=p.nextSibling,L=B.firstChild,X=E.nextSibling,H=X.firstChild,J=H.firstChild;return b.$$contextmenu=w=>Bn(w,l.session,l.tabKey),b.addEventListener("mouseenter",()=>{ce(`ses:${l.session.id}`),le(l.session.id)}),q.$$click=w=>{w.stopPropagation(),nt(l.session.id,w.shiftKey)},E.$$click=w=>{var de;if(w.shiftKey||w.ctrlKey||w.metaKey){w.preventDefault(),nt(l.session.id,w.shiftKey);return}r.tabs.focus(l.tabKey),(de=n.onRequestClose)==null||de.call(n)},e.insert(m,e.createComponent(o.Show,{get when(){return c()==="running"},get children(){var w=is();return w.firstChild,e.insert(w,e.createComponent(s.Icon,{name:"bolt",size:"small"}),null),w}}),x),e.insert(m,e.createComponent(o.Show,{get when(){return l.active},get children(){var w=as();return w.firstChild,e.insert(w,e.createComponent(s.Icon,{name:"status-active",size:"small"}),null),w}}),x),e.insert(x,()=>l.session.title),e.insert(L,()=>Nt(l.session.directory)),e.insert(B,e.createComponent(o.Show,{get when(){return l.active},get children(){return ls()}}),null),e.insert(B,e.createComponent(o.Show,{get when(){return l.lastModel},get children(){var w=cs();return e.insert(w,()=>ds(l.lastModel)),e.effect(()=>e.setAttribute(w,"title",l.lastModel)),w}}),null),H.$$click=w=>{w.stopPropagation(),O([l.session.id],!y())},e.insert(H,e.createComponent(s.Icon,{get name(){return y()?"circle-check":"clock"},size:"small"}),J),e.insert(J,()=>y()?"Done":"TBC"),e.effect(w=>{var de=`ses:${l.session.id}`,Kt=l.session.id,gt=ve()===l.session.id?"true":"false",Et=A().has(l.session.id)?"true":"false",be=`oss-status-btn ${y()?"oss-status-done":""}`;return de!==w.e&&e.setAttribute(b,"data-nav-id",w.e=de),Kt!==w.t&&e.setAttribute(b,"data-session-id",w.t=Kt),gt!==w.a&&e.setAttribute(b,"data-active",w.a=gt),Et!==w.o&&e.setAttribute(b,"data-checked",w.o=Et),be!==w.i&&e.className(H,w.i=be),w},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),e.effect(()=>q.checked=A().has(l.session.id)),b})()}})}})),a})()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return f()==="bookmarks"},get children(){return[(()=>{var a=Xs(),u=a.firstChild,l=u.nextSibling;return e.insert(u,e.createComponent(s.TextInput,{label:"Filter bookmarked tab groups",placeholder:d?"Filter bookmarks by words in title… (Ctrl+F)":"Filter bookmarks by title…",type:"search",get value(){return D()},onInput:R,get autofocus(){return d&&f()==="bookmarks"}})),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return $()?"contrast":"neutral"},icon:"magnifying-glass",onClick:()=>se(c=>!c),get children(){return $()?"Title + sessions":"Title only"}}),null),e.insert(l,e.createComponent(o.Show,{get when(){return D().trim().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>R(""),get children(){return["Clear",Ct()]}})}}),null),a})(),(()=>{var a=os(),u=I;return typeof u=="function"?e.use(u,a):I=a,e.insert(a,e.createComponent(o.Show,{get when(){return Pt().length>0},get fallback(){return(()=>{var l=Rt();return e.insert(l,(()=>{var c=e.memo(()=>Mt().length===0);return()=>c()?'No bookmarked tab groups yet. Click "Bookmark" above, or select rows and right-click.':`No bookmarked tab groups match "${D().trim()}".`})()),l})()},get children(){return e.createComponent(o.For,{get each(){return Pt()},children:l=>(()=>{var c=Co(),y=c.firstChild,b=y.firstChild,z=b.firstChild,q=z.nextSibling,E=q.nextSibling,p=b.nextSibling,m=y.nextSibling;return c.addEventListener("mouseenter",()=>{ce(`grp:${l.id}`),Je(l.id)}),z.$$click=()=>{r.stores.bookmarks.update(x=>{const B=x.groups.find(L=>L.id===l.id);B&&(B.color=Ko(B.color))})},e.insert(q,()=>l.name),e.insert(E,()=>l.sessions.length),e.insert(p,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:()=>{var x;G(l.sessions,!1),(x=n.onRequestClose)==null||x.call(n)},get children(){return["Open",at()]}}),null),e.insert(p,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"repeat",onClick:()=>{var x;G(l.sessions,!0),(x=n.onRequestClose)==null||x.call(n)},get children(){return["Replace",bo()]}}),null),e.insert(p,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"close",get disabled(){return pe(l.sessions)===0},onClick:()=>Ce(l),get children(){return["Close (",e.memo(()=>pe(l.sessions)),")",ss()]}}),null),e.insert(p,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"plus",onClick:()=>Te(l.id,ne()),get children(){return["Add open",ko()]}}),null),e.insert(p,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"pencil-line",onClick:()=>{Qe(l.id),Jt(l.name)},get children(){return["Rename",yo()]}}),null),e.insert(p,e.createComponent(s.Button,{size:"small",variant:"danger",icon:"trash",onClick:()=>{r.stores.bookmarks.update(x=>{x.groups=x.groups.filter(B=>B.id!==l.id)})},get children(){return["Delete",xo()]}}),null),e.insert(c,e.createComponent(o.Show,{get when(){return In()===l.id},get children(){var x=wo(),B=x.firstChild;return e.insert(B,e.createComponent(s.TextInput,{label:"New group name",get value(){return Xt()},onInput:Jt,onSubmit:L=>{const X=L.trim();X&&(r.stores.bookmarks.update(H=>{const J=H.groups.find(w=>w.id===l.id);J&&(J.name=X,J.updatedAt=Date.now())}),Qe(null))},autofocus:!0})),e.insert(x,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!Xt().trim()},onClick:()=>{const L=Xt().trim();L&&(r.stores.bookmarks.update(X=>{const H=X.groups.find(J=>J.id===l.id);H&&(H.name=L,H.updatedAt=Date.now())}),Qe(null))},get children(){return["Save",at()]}}),null),e.insert(x,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Qe(null),get children(){return["Cancel",Ct()]}}),null),x}}),m),e.insert(m,e.createComponent(o.For,{get each(){return l.sessions},children:x=>(()=>{var B=So(),L=B.firstChild,X=L.firstChild,H=X.nextSibling;return L.$$click=()=>{var J;G([x],!1),(J=n.onRequestClose)==null||J.call(n)},e.insert(X,()=>x.title),e.insert(H,()=>Nt(x.directory)),e.insert(B,e.createComponent(s.IconButton,{icon:"close-small",label:"Remove from group",size:"small",variant:"ghost",onClick:()=>{r.stores.bookmarks.update(J=>{const w=J.groups.find(de=>de.id===l.id);w&&(w.sessions=w.sessions.filter(de=>de.id!==x.id),w.updatedAt=Date.now())})}}),null),B})()})),e.effect(x=>{var w;var B=`grp:${l.id}`,L=l.id,X=((w=et())==null?void 0:w.id)===l.id?"true":"false",H=cn(l.color),J=cn(l.color);return B!==x.e&&e.setAttribute(c,"data-nav-id",x.e=B),L!==x.t&&e.setAttribute(c,"data-group-id",x.t=L),X!==x.a&&e.setAttribute(c,"data-active",x.a=X),H!==x.o&&e.setStyleProperty(z,"background",x.o=H),J!==x.i&&e.setStyleProperty(m,"border-left-color",x.i=J),x},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),c})()})}})),a})()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return d?lt():null},keyed:!0,children:a=>dn(a)}),null),t})()}const hn=n=>{var D,R,$;const s=r.sessions.current(),d=(n==null?void 0:n.id)??(s==null?void 0:s.id);if(!d){r.toast.show({variant:"default",title:"No active session to inspect"});return}const h=(D=r.servers.get(P()))==null?void 0:D.data,f=h==null?void 0:h.session.get(d),k=(n==null?void 0:n.title)??((R=f==null?void 0:f.title)==null?void 0:R.trim())??d,_=(n==null?void 0:n.directory)??(s==null?void 0:s.directory)??(($=f==null?void 0:f.location)==null?void 0:$.directory)??"",S=r.ui;r.dialogs.open(se=>{const[Q,He]=o.createSignal(!0),[T,U]=o.createSignal(null),[W,xe]=o.createSignal([]),[we,$e]=o.createSignal("");r.client.rpc(wt).prompts({sessionId:d}).then(K=>{xe(K.prompts)}).catch(K=>{U(K instanceof Error?K.message:String(K))}).finally(()=>He(!1));const ue=o.createMemo(()=>{const K=we().trim().toLowerCase(),ie=W();return K?ie.filter(_e=>_e.text.toLowerCase().includes(K)):ie}),Ve=()=>Y(d);let me;const pt=K=>{if(!me||!me.isConnected)return;const ie=me.closest('[data-slot="dialog-content"]');!ie||!(K.target instanceof Node)||ie.contains(K.target)||(K.stopImmediatePropagation(),queueMicrotask(()=>me==null?void 0:me.focus({preventScroll:!0})))},$t=K=>{!me||!me.isConnected||(K.preventDefault(),K.stopImmediatePropagation())};return document.addEventListener("focusin",pt,!0),document.addEventListener("interactOutside.focusOutside",$t,!0),o.onCleanup(()=>{document.removeEventListener("focusin",pt,!0),document.removeEventListener("interactOutside.focusOutside",$t,!0)}),e.createComponent(S.Dialog,{title:`Prompts: ${k}`,get description(){return _?`${Nt(_)} · ${d}`:d},size:"large",get footer(){return(()=>{var K=_o(),ie=K.firstChild;return e.insert(ie,e.createComponent(S.Button,{size:"small",get variant(){return Ve()?"contrast":"neutral"},get icon(){return Ve()?"circle-check":"clock"},onClick:()=>O([d],!Ve()),get children(){return Ve()?"Marked Done":"To be continued"}}),null),e.insert(ie,e.createComponent(S.Button,{size:"small",variant:"ghost",icon:"copy",get disabled(){return W().length===0},onClick:()=>{const _e=W().map((ae,Pe)=>`[#${Pe+1} ${Ft(ae.timeCreated)}]
${ae.text}`).join(`

---

`);r.system.copy(_e),r.toast.show({variant:"success",title:"Copied all prompts"})},get children(){return["Copy all (",e.memo(()=>W().length),")"]}}),null),e.insert(K,e.createComponent(S.Button,{variant:"neutral",icon:"close",get onClick(){return se.close},get children(){return["Close",Ct()]}}),null),K})()},get children(){var K=$o(),ie=K.firstChild,_e=ie.firstChild,ae=_e.nextSibling,Pe=ae.firstChild,_t=Pe.nextSibling;_t.nextSibling;var Ee=ie.nextSibling,ve=me;return typeof ve=="function"?e.use(ve,K):me=K,e.insert(_e,e.createComponent(S.TextInput,{label:"Filter prompts",placeholder:"Filter user prompts in this session…",type:"search",get value(){return we()},onInput:$e,autofocus:!0})),e.insert(ae,()=>ue().length,Pe),e.insert(ae,()=>W().length,_t),e.insert(K,e.createComponent(o.Show,{get when(){return T()},children:le=>(()=>{var fe=Io();return fe.firstChild,e.insert(fe,le,null),fe})()}),Ee),e.insert(Ee,e.createComponent(o.Show,{get when(){return!Q()},get fallback(){return(()=>{var le=Rt();return e.insert(le,e.createComponent(S.Loader,{size:"normal"})),le})()},get children(){return e.createComponent(o.Show,{get when(){return ue().length>0},get fallback(){return Do()},get children(){return e.createComponent(o.For,{get each(){return ue()},children:(le,fe)=>(()=>{var ce=zo(),Xe=ce.firstChild,Je=Xe.firstChild,A=Je.firstChild,F=A.nextSibling;F.nextSibling;var Ut=Xe.nextSibling;return e.insert(Je,()=>fe()+1,F),e.insert(Je,()=>Ft(le.timeCreated),null),e.insert(Xe,e.createComponent(S.IconButton,{icon:"copy",label:"Copy prompt",size:"small",variant:"ghost",onClick:()=>{r.system.copy(le.text),r.toast.show({variant:"success",title:"Copied prompt"})}}),null),e.insert(Ut,()=>le.text),ce})()})}})}})),K}})})},We=(n="sessions",s)=>{Ge&&(Ge.close(),Ge=void 0);const d=r.ui,h=r.dialogs.open(f=>{const[k,_]=o.createSignal(null);return o.onCleanup(()=>{Ge===h&&(Ge=void 0),Ue=void 0}),e.createComponent(d.Dialog,{title:"All sessions, prompts & tab groups",description:"Browse YY/MM/DD history, mark Done/TBC, find unfinished sessions with an LLM, or right-click multi-selected tabs to bookmark into Chrome-style groups.",size:"x-large",get footer(){return(()=>{var S=Po(),D=S.firstChild,R=D.nextSibling;return e.insert(R,e.createComponent(o.Show,{get when(){var $;return(($=k())==null?void 0:$.viewMode())==="sessions"},get children(){return e.createComponent(d.Button,{variant:"ghost",icon:"comment",onClick:()=>{var $;return($=k())==null?void 0:$.togglePrompts()},get children(){return[e.memo(()=>{var $;return($=k())!=null&&$.showPrompts()?"Hide prompts":"Inspect prompts"}),Mo()]}})}}),null),e.insert(R,e.createComponent(d.Button,{variant:"neutral",icon:"close",get onClick(){return f.close},get children(){return["Close",Ct()]}}),null),e.insert(R,e.createComponent(o.Show,{get when(){var $;return((($=k())==null?void 0:$.checkedCount())??0)>0},get fallback(){return e.createComponent(o.Show,{get when(){var $;return(($=k())==null?void 0:$.viewMode())==="sessions"},get children(){return e.createComponent(d.Button,{variant:"contrast",icon:"arrow-up-right",get disabled(){var $;return!(($=k())!=null&&$.selectedItem())},onClick:()=>{var $;return($=k())==null?void 0:$.openSelected()},get children(){return["Open session",at()]}})}})},get children(){return e.createComponent(d.Button,{variant:"contrast",icon:"arrow-up-right",onClick:()=>{var $;return($=k())==null?void 0:$.openChecked()},get children(){return["Open ",e.memo(()=>{var $;return($=k())==null?void 0:$.checkedCount()})," selected",at()]}})}}),null),S})()},get children(){return e.createComponent(gn,{variant:"dialog",initialView:n,initialBookmarkDraft:s,get onRequestClose(){return f.close},registerInlineTrigger:S=>{Ue=S},renderFooterActions:S=>_(()=>S)})}})});Ge=h},[Gt,vn]=o.createSignal(null),bn=()=>{var d;const n=document.querySelectorAll("main");for(const h of n){const f=h.parentElement;if(f&&f.classList.contains("flex-row")){f!==Gt()&&vn(f);return}}const s=(d=n[0])==null?void 0:d.parentElement;s&&s!==Gt()&&vn(s)},kn=new MutationObserver(()=>bn());kn.observe(document.body,{childList:!0,subtree:!0}),bn(),o.onCleanup(()=>kn.disconnect());const ps=n=>{n.preventDefault();const s=n.clientX,d=r.stores.explorer.value.width,h=k=>{const _=Math.min(640,Math.max(260,d+(k.clientX-s)));r.stores.explorer.update(S=>{S.width=_})},f=()=>{window.removeEventListener("mousemove",h,!0),window.removeEventListener("mouseup",f,!0)};window.addEventListener("mousemove",h,!0),window.addEventListener("mouseup",f,!0)},St=()=>{r.stores.explorer.update(n=>{n.open=!n.open})};r.add(re.Slot,{at:"window.bottom",render:()=>[e.createComponent(o.Show,{get when(){return e.memo(()=>!r.dialogs.active())()?lt():null},keyed:!0,children:n=>dn(n)}),e.createComponent(o.Show,{get when(){return Gt()},keyed:!0,children:n=>e.createComponent(e.Portal,{mount:n,ref:s=>{s.className="oss-portal-left"},get children(){return e.createComponent(o.Show,{get when(){return r.stores.explorer.value.open},get fallback(){return(()=>{var s=Bo();return s.$$click=St,e.insert(s,e.createComponent(r.ui.Icon,{name:"chevron-double-right",size:"small"})),s})()},get children(){var s=Ao(),d=s.firstChild,h=d.firstChild,f=h.firstChild,k=f.firstChild,_=f.nextSibling,S=d.nextSibling;return e.insert(f,e.createComponent(r.ui.Icon,{name:"calendar",size:"small"}),k),e.insert(_,e.createComponent(r.ui.IconButton,{icon:"outline-expand",label:"Open full dialog (Ctrl+Shift+K)",size:"small",variant:"ghost",onClick:()=>We("sessions")}),null),e.insert(_,e.createComponent(r.ui.IconButton,{icon:"chevron-left",label:"Collapse explorer (Ctrl+Shift+E)",size:"small",variant:"ghost",onClick:St}),null),e.insert(d,e.createComponent(gn,{variant:"pane",registerInlineTrigger:D=>{ct=D}}),null),S.$$mousedown=ps,e.effect(D=>e.setStyleProperty(s,"width",`${Math.min(640,Math.max(260,r.stores.explorer.value.width))}px`)),s}})}})})]}),r.add(re.Command,()=>({id:"inspect-current-session",title:"Inspect prompts of current session",description:"View and search all user prompts sent in the active session",keywords:"prompts inspect current session history",section:"session",bind:"alt+i",editable:!0,enabled:!!r.sessions.current(),run:()=>hn()})),r.add(re.Command,()=>({id:"toggle-explorer",title:"Toggle left session explorer",description:"Show or collapse the persistent left YY/MM/DD session explorer pane",keywords:"sidebar explorer left pane tree sessions",section:"navigation",bind:"mod+shift+e",featured:!0,run:St})),r.add(re.Command,()=>({id:"search",title:"Search all sessions & prompts",description:"Full-text search across all past sessions, user prompts, and bookmarked tab groups",keywords:"history past sessions prompts search fts unfinished",section:"navigation",bind:"mod+shift+k",slash:{name:"history"},featured:!0,run:()=>We("sessions")})),r.add(re.Command,()=>({id:"bookmark-open-tabs",title:"Bookmark open sessions as tab group",description:"Save all currently open session tabs into a named Chrome-style tab group",keywords:"bookmark tab group save open sessions",section:"navigation",run:()=>We("bookmarks",ne())})),r.add(re.Command,()=>({id:"open-bookmark-group",title:"Bookmarked tab groups (open or create)",description:"Open, create, rename, or manage saved Chrome-style tab groups",keywords:"bookmark tab group open create restore",section:"navigation",bind:"mod+shift+b",run:()=>{const n=r.stores.bookmarks.value.groups;We("bookmarks",n.length===0?ne():void 0)}})),r.add(re.TitlebarItem,()=>({id:"explorer",icon:"layout-left",label:r.stores.explorer.value.open?"Hide explorer":"Explorer",title:"Toggle left session explorer pane (Ctrl+Shift+E)",pressed:r.stores.explorer.value.open,run:St})),r.add(re.TitlebarItem,()=>({id:"search",icon:"magnifying-glass",label:Ke().size>0?`All sessions (${Ke().size} tabs)`:"All sessions",title:"Search all past sessions, prompts & bookmarked tab groups (Ctrl+Shift+K)",run:()=>We(Ke().size>0?"openTabs":"sessions")}))},main(r){if(process.platform==="darwin")return;const P=Ne.Menu.getApplicationMenu(),V=Ne.Menu.buildFromTemplate([{label:"View",submenu:[{role:"reload",accelerator:"Ctrl+R"},{role:"toggleDevTools",accelerator:"Ctrl+Shift+I"},{role:"togglefullscreen",accelerator:"F11"}]}]);Ne.Menu.setApplicationMenu(V);const Y=new Map,O=j=>{if(j.isDestroyed()||Y.has(j))return;j.setMenuBarVisibility(!1);const G=(ze,pe)=>{pe.control&&!pe.meta&&!pe.alt&&!pe.shift&&pe.key.toLowerCase()==="w"&&j.webContents.setIgnoreMenuShortcuts(!0)};j.webContents.on("before-input-event",G),Y.set(j,()=>{j.isDestroyed()||j.webContents.off("before-input-event",G)})};for(const j of Ne.BrowserWindow.getAllWindows())O(j);const te=(j,G)=>O(G);Ne.app.on("browser-window-created",te),r.log.write("info","opencode-san main: disabled Electron default Ctrl+W window-close accelerator"),r.onCleanup(()=>{Ne.app.off("browser-window-created",te);for(const j of Y.values())j();Y.clear(),Ne.Menu.setApplicationMenu(P)})}});e.delegateEvents(["contextmenu","click","keydown","mousedown"]);exports.default=Oo;
