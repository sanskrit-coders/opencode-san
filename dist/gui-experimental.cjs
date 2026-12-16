"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),N=require("effect"),Re=require("electron"),o=require("solid-js"),re=require("@opencode/plugin/gui"),$s=require("@opencode/plugin/rpc"),Ct=$s.Rpc.define({id:"opencode-san.session-search",methods:{search:{input:{type:"object",properties:{query:{type:"string"},directory:{type:"string"},includeArchived:{type:"boolean"},includeEphemeral:{type:"boolean"},onlySessionIds:{type:"array",items:{type:"string"}},excludeSessionIds:{type:"array",items:{type:"string"}},limit:{type:"integer"},offset:{type:"integer"}},required:["query"],additionalProperties:!1},output:{type:"object",properties:{total:{type:"integer"},indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},items:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},title:{type:"string"},directory:{type:"string"},timeCreated:{type:"integer"},timeUpdated:{type:"integer"},archived:{type:"boolean"},outcome:{type:"string"},lastModel:{type:"string"},matchSource:{type:"string"},snippet:{type:"string"},promptCount:{type:"integer"}},required:["sessionId","title","directory","timeCreated","timeUpdated","archived","outcome","lastModel","matchSource","snippet","promptCount"],additionalProperties:!1}}},required:["total","indexedSessions","indexedPrompts","items"],additionalProperties:!1}},prompts:{input:{type:"object",properties:{sessionId:{type:"string"}},required:["sessionId"],additionalProperties:!1},output:{type:"object",properties:{sessionId:{type:"string"},prompts:{type:"array",items:{type:"object",properties:{messageId:{type:"string"},timeCreated:{type:"integer"},text:{type:"string"}},required:["messageId","timeCreated","text"],additionalProperties:!1}}},required:["sessionId","prompts"],additionalProperties:!1}},refresh:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},syncedMs:{type:"integer"}},required:["indexedSessions","indexedPrompts","syncedMs"],additionalProperties:!1}},findUnfinished:{input:{type:"object",properties:{excludeSessionIds:{type:"array",items:{type:"string"}},directory:{type:"string"},includeArchived:{type:"boolean"},limit:{type:"integer"}},additionalProperties:!1},output:{type:"object",properties:{scanned:{type:"integer"},model:{type:"string"},matches:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},reason:{type:"string"}},required:["sessionId","reason"],additionalProperties:!1}}},required:["scanned","model","matches"],additionalProperties:!1}}},events:{}});var _s=e.template("<div class=oss-ctx-sep>"),Is=e.template("<div class=oss-ctx-label>Add to tab group"),Ds=e.template("<button type=button class=oss-ctx-item><span>Open "),zs=e.template("<button type=button class=oss-ctx-item><span>Close <!> open tab(s)"),Ms=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label> <!> selected</div><button type=button class=oss-ctx-item><span>Bookmark to new tab group…</span></button><div class=oss-ctx-sep></div><button type=button class=oss-ctx-item><span>"),Ps=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px;overflow:hidden><span class=oss-dot></span><span style=overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span></span><span style=opacity:0.6;font-size:11px>"),As=e.template("<span class=oss-gchip><span class=oss-dot></span><span>"),Bs=e.template("<span class=oss-kbd>Alt+1"),Ts=e.template("<span class=oss-kbd>Alt+2"),Ks=e.template("<span class=oss-kbd>Alt+3"),Es=e.template("<span class=oss-kbd>Alt+B"),Zn=e.template("<span class=oss-kbd>Alt+U"),Ls=e.template("<span class=oss-kbd>Alt+S"),qs=e.template("<span class=oss-kbd>Alt+P"),Fs=e.template("<span class=oss-kbd>Alt+H"),Rs=e.template("<span class=oss-kbd>Alt+E"),Ns=e.template("<span class=oss-kbd>Ctrl+R"),Os=e.template("<div class=oss-toolbar><div class=oss-search-wrap></div><div class=oss-controls>"),at=e.template("<span class=oss-kbd>Enter"),es=e.template("<span class=oss-kbd>Alt+G"),js=e.template("<span class=oss-kbd>Alt+M"),Gs=e.template("<span class=oss-kbd>Alt+T"),ts=e.template("<span class=oss-kbd>Alt+0"),ns=e.template("<div class=oss-bulk-bar><span><strong></strong> selected"),ss=e.template("<span class=oss-kbd>Ctrl+A"),Us=e.template("<div class=oss-meta-bar><span></span><div style=display:flex;align-items:center;gap:6px>"),Ys=e.template("<span class=oss-kbd>Alt+L"),Ws=e.template("<div class=oss-footer-row>"),Hs=e.template("<div class=oss-preview-list>"),Vs=e.template("<div class=oss-preview><div style=font-size:12px;font-weight:600>"),Xs=e.template("<div class=oss-body><div class=oss-list tabindex=-1>"),Js=e.template("<div class=oss-meta-bar><span>Select multiple &amp; <strong>right-click</strong> to bookmark into a group."),os=e.template("<span class=oss-kbd>Alt+C"),rs=e.template("<div class=oss-list tabindex=-1>"),St=e.template("<span class=oss-kbd>Esc"),Qs=e.template('<div class=oss-toolbar><div class="oss-search-wrap oss-bookmark-search-wrap"></div><div class=oss-controls>'),Zs=e.template("<div tabindex=-1><div class=oss-nav-tabs><div class=oss-nav-pills>"),eo=e.template("<div class=oss-inline-box><span style=font-size:12px;font-weight:600>Save <!> session(s):</span><div class=oss-inline-input-wrap>"),to=e.template("<div class=oss-llm-bar><span>LLM: <strong></strong> unfinished (<!> scanned)"),no=e.template("<div class=oss-empty>Failed: "),Rt=e.template("<div class=oss-empty>"),so=e.template("<div class=oss-empty>No sessions matched the current filter."),dn=e.template("<div class=oss-tree-children>"),is=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label>/</span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),oo=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><input type=checkbox class=oss-check><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label></span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),as=e.template('<span class=oss-active-icon title="Running right now"><span class="oss-dot oss-dot-running">'),ro=e.template('<span class=oss-active-icon title="Needs approval or input"><span class="oss-dot oss-dot-attention">'),ls=e.template('<span class=oss-active-icon title="Current active tab"><span class="oss-dot oss-dot-open">'),io=e.template('<span class=oss-active-icon title="Open in a tab"><span class="oss-dot oss-dot-open">'),ao=e.template('<span class="oss-badge oss-badge-running">running'),lo=e.template('<span class="oss-badge oss-badge-attention">needs input'),cs=e.template('<span class="oss-badge oss-badge-model">'),co=e.template("<span class=oss-badge>archived"),po=e.template("<span class=oss-badge>failed"),uo=e.template("<div class=oss-snippet>"),mo=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div><span class=oss-row-date></span></div><div class=oss-row-sub><span class=oss-dir></span><span class=oss-badge>p</span></div></button><div class=oss-row-actions><button type=button><span>"),fo=e.template('<span class="oss-badge oss-badge-llm">LLM: '),go=e.template("<div class=oss-empty>No user prompts recorded."),ho=e.template("<div class=oss-prompt-card><div class=oss-prompt-time></div><div>"),vo=e.template("<div class=oss-empty>No session tabs currently open."),bo=e.template('<span class="oss-badge oss-badge-open">current'),ko=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div></div><div class=oss-row-sub><span class=oss-dir></span></div></button><div class=oss-row-actions><button type=button><span>"),yo=e.template("<span class=oss-kbd>Shift+Enter"),xo=e.template("<span class=oss-kbd>Alt+="),wo=e.template("<span class=oss-kbd>F2"),Co=e.template("<span class=oss-kbd>Del"),So=e.template("<div class=oss-inline-box><div class=oss-inline-input-wrap>"),$o=e.template('<div class=oss-group-card><div class=oss-group-hdr><div class=oss-group-title-row><button type=button class=oss-group-pill title="Cycle group color"></button><strong style=font-size:13px></strong><span class=oss-badge></span></div><div style=display:flex;gap:4px;flex-wrap:wrap></div></div><div class=oss-group-items>'),_o=e.template("<div class=oss-group-item><button type=button class=oss-group-item-btn><span style=font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span><span class=oss-dir style=font-size:10.5px;opacity:0.65>"),Io=e.template("<div class=oss-root tabindex=-1><div class=oss-toolbar><div class=oss-search-wrap></div><span style=font-size:12px;opacity:0.7> / <!> prompts</span></div><div class=oss-preview-list>"),Do=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><div style=display:flex;gap:6px>"),zo=e.template("<div class=oss-empty>Failed to load prompts: "),Mo=e.template("<div class=oss-empty>No matching prompts in this session."),Po=e.template("<div class=oss-prompt-card><div class=oss-prompt-time style=display:flex;justify-content:space-between;align-items:center><span>#<!> · </span></div><div>"),Ao=e.template("<span class=oss-kbd>Alt+I"),Bo=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><span style=font-size:12px;opacity:0.68>↑/↓ navigate · Ctrl+Tab tabs · Space check · Enter open · Ctrl+F find · Esc clear</span><div style=display:flex;gap:8px>"),To=e.template('<aside class=oss-explorer-aside><div class=oss-explorer-inner><div class=oss-explorer-hdr><span class=oss-explorer-title><span>Session Explorer</span></span><div style=display:flex;align-items:center;gap:2px></div></div></div><div class=oss-explorer-resizer title="Drag to resize">'),Ko=e.template('<button type=button class=oss-explorer-rail title="Expand left Session Explorer (Ctrl+Shift+E)">');const Eo=`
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
`,Ne=[{id:"blue",label:"Steel",hex:"#3b82f6"},{id:"green",label:"Sage",hex:"#22c55e"},{id:"orange",label:"Copper",hex:"#f97316"},{id:"purple",label:"Iris",hex:"#8b5cf6"},{id:"pink",label:"Rose",hex:"#ec4899"},{id:"amber",label:"Amber",hex:"#eab308"}];function $t(i){var A;return((A=Ne.find(V=>V.id===i))==null?void 0:A.hex)??Ne[0].hex}function Lo(i){const A=Ne.findIndex(V=>V.id===i);return Ne[(A+1)%Ne.length].id}const qo=N.Schema.Struct({server:N.Schema.String,id:N.Schema.String}),Fo=N.Schema.Struct({server:N.Schema.String,id:N.Schema.String,title:N.Schema.String,directory:N.Schema.String}),Ro=N.Schema.Struct({id:N.Schema.String,name:N.Schema.String,color:N.Schema.String,updatedAt:N.Schema.Number,sessions:N.Schema.Array(Fo)}),No=re.Plugin.define({stores:{sessionTabs:re.Store.global(N.Schema.Struct({open:N.Schema.Array(qo),activeId:N.Schema.String}),{open:[],activeId:""}),bookmarks:re.Store.global(N.Schema.Struct({groups:N.Schema.Array(Ro)}),{groups:[]}),doneSessions:re.Store.global(N.Schema.Struct({ids:N.Schema.Array(N.Schema.String)}),{ids:[]}),explorer:re.Store.global(N.Schema.Struct({open:N.Schema.Boolean,width:N.Schema.Number}),{open:!0,width:360})}});function jt(i){return String(i).padStart(2,"0")}function Oo(i){const A=new Map;for(const Y of i){const O=new Date(Y.timeUpdated||Y.timeCreated),te=String(O.getFullYear()),j=te.slice(-2),G=jt(O.getMonth()+1),ze=jt(O.getDate()),pe=j,Ce=`${j}/${G}`,Oe=`${j}/${G}/${ze}`;let ne=A.get(pe);ne||(ne={yy:j,fullYear:te,months:new Map,count:0},A.set(pe,ne)),ne.count++;let Se=ne.months.get(Ce);if(!Se){const Te=O.toLocaleDateString(void 0,{month:"short"});Se={mm:G,monthName:Te,days:new Map,count:0},ne.months.set(Ce,Se)}Se.count++;let Be=Se.days.get(Oe);if(!Be){const Te=O.toLocaleDateString(void 0,{weekday:"short"});Be={dd:ze,weekday:Te,items:[]},Se.days.set(Oe,Be)}Be.items.push(Y)}const V=[];for(const[Y,O]of A){const te=[];for(const[j,G]of O.months){const ze=[];for(const[pe,Ce]of G.days)ze.push({key:pe,dd:Ce.dd,weekday:Ce.weekday,items:Ce.items});te.push({key:j,mm:G.mm,monthName:G.monthName,days:ze,count:G.count})}V.push({key:Y,yy:O.yy,fullYear:O.fullYear,months:te,count:O.count})}return V}function Nt(i){if(!i)return"";const A=new Date(i),V=new Date;return A.getFullYear()===V.getFullYear()&&A.getMonth()===V.getMonth()&&A.getDate()===V.getDate()?A.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):A.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function Ot(i){return i.replace(/^\/home\/[^/]+/,"~")}function ds(i){if(!i)return"";const A=i.indexOf("/");return A>=0?i.slice(A+1):i}function jo(i,A,V){const Y=A.trim().toLowerCase().split(/\s+/).filter(Boolean);if(Y.length===0)return!0;const O=V?`${i.name} ${i.sessions.map(te=>te.title).join(" ")}`.toLowerCase():i.name.toLowerCase();return Y.every(te=>O.includes(te))}const Go=re.Plugin.define({...No,setup(i){i.add(re.Style,Eo);const A=()=>i.servers.list().find(n=>{var s;return(s=i.servers.get(n))==null?void 0:s.builtin})??"sidecar",V=o.createMemo(()=>new Set(i.stores.doneSessions.value.ids)),Y=n=>V().has(n),O=(n,s)=>{n.length!==0&&i.stores.doneSessions.update(p=>{const h=new Set(p.ids);for(const g of n)s?h.add(g):h.delete(g);p.ids=[...h]})};let te=!1,j="";o.createEffect(()=>{if(!i.layout.ready()||!i.stores.sessionTabs.ready()||i.servers.list().length===0)return;const s=i.tabs.list();if(!te){te=!0;const k=i.stores.sessionTabs.value;if(k.open.length>0){const _=new Set(s.map(D=>{var F;return(F=D.session)==null?void 0:F.id}).filter(D=>!!D)),S=A();for(const D of k.open){if(_.has(D.id))continue;const F=i.servers.get(D.server)?D.server:S;i.tabs.open({server:F,id:D.id},{focus:k.activeId===D.id})}return}}const p=[];let h="";for(const k of s)k.session&&(p.push({server:k.session.server.id,id:k.session.id}),k.active&&(h=k.session.id));const g=JSON.stringify({open:p,activeId:h});g!==j&&(j=g,i.stores.sessionTabs.set({open:p,activeId:h}))});const G=(n,s=!1)=>{if(n.length===0)return;const p=A();if(s){const h=new Set(n.map(g=>g.id));for(const g of i.tabs.list())g.session&&!h.has(g.session.id)&&i.tabs.close(g.key)}n.forEach((h,g)=>{const k=h.server&&i.servers.get(h.server)?h.server:p;i.tabs.open({server:k,id:h.id},{focus:g===n.length-1})})},ze=o.createMemo(()=>{const n=new Set;for(const s of i.tabs.list())s.session&&n.add(s.session.id);return n}),pe=n=>{const s=ze();let p=0;for(const h of n)s.has(h.id)&&p++;return p},Ce=n=>{const s=new Set(n.sessions.map(h=>h.id));let p=0;for(const h of i.tabs.list())h.session&&s.has(h.session.id)&&(i.tabs.close(h.key),p++);i.toast.show({variant:p>0?"success":"default",title:p>0?`Closed ${p} tab(s) from "${n.name}"`:`No open tabs in "${n.name}"`})},Oe=n=>{var h,g,k,_,S;if(!n.session)return;const s=((h=i.servers.get(n.session.server.id))==null?void 0:h.data)??((g=i.servers.get(A()))==null?void 0:g.data),p=s==null?void 0:s.session.get(n.session.id);return{server:n.session.server.id,id:n.session.id,title:((k=p==null?void 0:p.title)==null?void 0:k.trim())||n.session.id,directory:((_=n.session.location)==null?void 0:_.directory)||((S=p==null?void 0:p.location)==null?void 0:S.directory)||""}},ne=()=>{const n=[],s=new Set;for(const p of i.tabs.list()){const h=Oe(p);!h||s.has(h.id)||(s.add(h.id),n.push(h))}return n},Se=n=>{if(n.length===0)return"Tab group";const s=new Set(n.map(p=>p.directory).filter(Boolean));if(s.size===1){const h=[...s][0].split("/").filter(Boolean).pop();if(h)return h}return n[0].title.slice(0,40)||"Tab group"},Be=(n,s)=>{const p=n.trim();if(!p||s.length===0)return!1;const h=Ne[i.stores.bookmarks.value.groups.length%Ne.length].id,g={id:`grp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:p,color:h,updatedAt:Date.now(),sessions:s.map(k=>({...k}))};return i.stores.bookmarks.update(k=>{k.groups.unshift(g)}),i.toast.show({variant:"success",title:`Saved tab group "${g.name}"`,description:`${s.length} session${s.length===1?"":"s"}`}),!0},Te=(n,s)=>{if(s.length===0)return;let p="",h=0;i.stores.bookmarks.update(g=>{const k=g.groups.find(S=>S.id===n);if(!k)return;p=k.name;const _=new Set(k.sessions.map(S=>S.id));for(const S of s)_.has(S.id)||(k.sessions.push({...S}),_.add(S.id),h++);k.updatedAt=Date.now()}),p&&i.toast.show({variant:"success",title:`Updated "${p}"`,description:h>0?`Added ${h} session(s)`:"All selected sessions were already in this group"})},[lt,Gt]=o.createSignal(null),Me=()=>Gt(null);let je,Ge,ct;const pn=n=>{const s=i.stores.bookmarks.value.groups,p=n.sessions.length,h=n.sessions.every(_=>Y(_.id)),g=Math.min(n.x,Math.max(8,window.innerWidth-270)),k=Math.min(n.y,Math.max(8,window.innerHeight-320));return(()=>{var _=Ms(),S=_.firstChild,D=S.firstChild,F=D.nextSibling;F.nextSibling;var $=S.nextSibling;$.firstChild;var se=$.nextSibling,Q=se.nextSibling,We=Q.firstChild;return _.$$contextmenu=K=>K.preventDefault(),e.setStyleProperty(_,"left",`${g}px`),e.setStyleProperty(_,"top",`${k}px`),e.insert(S,p,D),e.insert(S,p===1?"session":"sessions",F),$.$$click=()=>{const K=n.sessions,U=n.onDone;Me(),n.source==="dialog"&&i.dialogs.active()&&Ge?Ge(K,U):(n.source==="pane"||i.stores.explorer.value.open)&&ct?ct(K,U):(Ye("bookmarks",K),U==null||U())},e.insert($,e.createComponent(i.ui.Icon,{name:"plus",size:"small"}),null),e.insert(_,e.createComponent(o.Show,{get when(){return s.length>0},get children(){return[_s(),Is(),e.createComponent(o.For,{each:s,children:K=>(()=>{var U=Ps(),W=U.firstChild,ye=W.firstChild,xe=ye.nextSibling,$e=W.nextSibling;return U.$$click=()=>{var ue;Te(K.id,n.sessions),(ue=n.onDone)==null||ue.call(n),Me()},e.insert(xe,()=>K.name),e.insert($e,()=>K.sessions.length),e.effect(ue=>e.setStyleProperty(ye,"background",$t(K.color))),U})()})]}}),se),e.insert(_,e.createComponent(o.Show,{get when(){return n.showOpenAction},get children(){var K=Ds(),U=K.firstChild;return U.firstChild,K.$$click=()=>{var W;G(n.sessions,!1),(W=n.onDone)==null||W.call(n),Me()},e.insert(U,p>1?`${p} sessions`:"session",null),K}}),Q),e.insert(_,e.createComponent(o.Show,{get when(){return e.memo(()=>!!(n.showCloseTabsAction&&n.tabKeys))()&&n.tabKeys.length>0},get children(){var K=zs(),U=K.firstChild,W=U.firstChild,ye=W.nextSibling;return ye.nextSibling,K.$$click=()=>{var xe;for(const $e of n.tabKeys??[])i.tabs.close($e);(xe=n.onDone)==null||xe.call(n),Me()},e.insert(U,()=>n.tabKeys.length,ye),K}}),Q),Q.$$click=()=>{O(n.sessions.map(K=>K.id),!h),Me()},e.insert(We,h?"Mark as To be continued":"Mark as Done"),_})()},[Ke,Ue]=o.createSignal(new Set);let dt;o.createEffect(()=>{const n=Ke();document.querySelectorAll("[data-titlebar-tab-slot][data-tab-key]").forEach(p=>{const h=p.dataset.tabKey;h&&n.has(h)?p.setAttribute("data-oss-tab-selected","true"):p.removeAttribute("data-oss-tab-selected")})});const un=n=>{var p;const s=n.target;lt()&&!((p=s==null?void 0:s.closest)!=null&&p.call(s,".oss-ctx-menu"))&&Me()},mn=n=>{var g,k,_;if(n.button!==0)return;const s=n.target,p=(g=s==null?void 0:s.closest)==null?void 0:g.call(s,"[data-titlebar-tab-slot][data-tab-key]");if(!p){Ke().size>0&&!((k=s==null?void 0:s.closest)!=null&&k.call(s,".oss-ctx-menu"))&&Ue(new Set);return}const h=p.dataset.tabKey;if(h)if(n.ctrlKey||n.metaKey)n.preventDefault(),n.stopPropagation(),Ue(S=>{const D=new Set(S);return D.has(h)?D.delete(h):D.add(h),D}),dt=h;else if(n.shiftKey){n.preventDefault(),n.stopPropagation();const S=i.tabs.list().map(se=>se.key),D=dt??((_=i.tabs.list().find(se=>se.active))==null?void 0:_.key)??h,F=S.indexOf(D),$=S.indexOf(h);if(F!==-1&&$!==-1){const[se,Q]=F<=$?[F,$]:[$,F];Ue(new Set(S.slice(se,Q+1)))}else Ue(new Set([h]));dt=h}else Ke().size>0&&Ue(new Set),dt=h},fn=n=>{var F;const s=n.target,p=(F=s==null?void 0:s.closest)==null?void 0:F.call(s,"[data-titlebar-tab-slot][data-tab-key]");if(!p)return;const h=p.dataset.tabKey;if(!h)return;const g=Ke(),k=g.size>0&&g.has(h)?[...g]:n.ctrlKey||n.metaKey||n.shiftKey?[h]:[];if(k.length===0)return;const _=new Map(i.tabs.list().map($=>[$.key,$])),S=[],D=[];for(const $ of k){const se=_.get($),Q=se?Oe(se):void 0;Q&&(S.push(Q),D.push($))}S.length!==0&&(n.preventDefault(),n.stopPropagation(),Gt({x:n.clientX,y:n.clientY,source:"tabbar",sessions:S,tabKeys:D,showCloseTabsAction:!0,onDone:()=>Ue(new Set)}))},gn=n=>{n.key==="Escape"&&lt()&&Me()};document.addEventListener("pointerdown",un,!0),document.addEventListener("click",mn,!0),document.addEventListener("contextmenu",fn,!0),document.addEventListener("keydown",gn,!0),o.onCleanup(()=>{document.removeEventListener("pointerdown",un,!0),document.removeEventListener("click",mn,!0),document.removeEventListener("contextmenu",fn,!0),document.removeEventListener("keydown",gn,!0)});function hn(n){var Fn,Rn;const s=i.ui,p=n.variant==="dialog",h=()=>{var t;return(t=i.sessions.current())==null?void 0:t.directory},[g,k]=o.createSignal(n.initialView??"sessions"),[_,S]=o.createSignal(""),[D,F]=o.createSignal(""),[$,se]=o.createSignal(!1),[Q,We]=o.createSignal(!1),[K,U]=o.createSignal(!1),[W,ye]=o.createSignal("tbc"),[xe,$e]=o.createSignal(500),[ue,He]=o.createSignal(null),[me,pt]=o.createSignal(!0),[It,E]=o.createSignal(!1),[ie,_e]=o.createSignal(!1),[ae,Pe]=o.createSignal(null),[Dt,we]=o.createSignal(null),[ve,le]=o.createSignal(void 0),[fe,ce]=o.createSignal(void 0),[Ve,Xe]=o.createSignal(void 0),[B,R]=o.createSignal(new Set),[Yt,xn]=o.createSignal(void 0),[Wt,wn]=o.createSignal(!1),[us,Cn]=o.createSignal(!1),[Sn,Ht]=o.createSignal([]),[ms,Ee]=o.createSignal({}),[Vt,$n]=o.createSignal("auto"),[_n,ut]=o.createSignal(n.initialBookmarkDraft&&n.initialBookmarkDraft.length>0?{sessions:n.initialBookmarkDraft}:null),[Xt,In]=o.createSignal(n.initialBookmarkDraft&&n.initialBookmarkDraft.length>0?Se(n.initialBookmarkDraft):""),[Dn,Je]=o.createSignal(null),[Jt,Qt]=o.createSignal("");let oe,I,mt,Le=null,zt=0,Mt=0;const fs=()=>{queueMicrotask(()=>{const t=mt==null?void 0:mt.querySelector("input");t==null||t.focus({preventScroll:!0}),t==null||t.select()})},Qe=(t,r)=>{if(t.length===0){i.toast.show({variant:"default",title:"No sessions selected to bookmark"});return}In(Se(t)),ut({sessions:t,onSaved:r}),fs()};(Fn=n.registerInlineTrigger)==null||Fn.call(n,Qe),o.onCleanup(()=>{p&&Ge===Qe?Ge=void 0:!p&&ct===Qe&&(ct=void 0)});const zn=o.createMemo(()=>{var l;const t=i.servers.get(A()),r=t==null?void 0:t.data,f=new Set,v=new Set;if(r){for(const c of r.session.active())f.add(r.session.root(c));for(const c of r.session.permission.sessions())v.add(r.session.root(c));for(const c of r.session.form.sessions())v.add(r.session.root(c))}const a=new Set;let d;for(const c of i.tabs.list()){const y=(l=c.session)==null?void 0:l.id;if(!y)continue;const b=r?r.session.root(y):y;a.add(b),c.active&&(d=b)}return{runningRoots:f,attentionRoots:v,openTabs:a,focusedSessionId:d}}),Mn=t=>{const r=zn();return r.attentionRoots.has(t)?"attention":r.runningRoots.has(t)?"running":r.focusedSessionId===t?"focused":r.openTabs.has(t)?"open":"idle"},Ie=o.createMemo(()=>{var t;return((t=ue())==null?void 0:t.items)??[]}),Pt=o.createMemo(()=>Oo(Ie())),ft=o.createMemo(()=>i.stores.bookmarks.value.groups),gs=o.createMemo(()=>{const t=new Map;for(const r of ft())for(const f of r.sessions){const v=t.get(f.id)??[];v.push({id:r.id,name:r.name,color:r.color}),t.set(f.id,v)}return t}),Pn=t=>e.createComponent(o.For,{get each(){return gs().get(t.sessionId)??[]},children:r=>(()=>{var f=As(),v=f.firstChild,a=v.nextSibling;return e.insert(a,()=>r.name),e.effect(d=>{var l=$t(r.color),c=`Tab group: ${r.name}`,y=$t(r.color);return l!==d.e&&e.setStyleProperty(f,"--oss-gcolor",d.e=l),c!==d.t&&e.setAttribute(f,"title",d.t=c),y!==d.a&&e.setStyleProperty(v,"background",d.a=y),d},{e:void 0,t:void 0,a:void 0}),f})()}),At=o.createMemo(()=>ft().filter(t=>jo(t,D(),$()))),Ze=()=>{const t=At(),r=Ve();return(r?t.find(f=>f.id===r):void 0)??t[0]};let Zt;o.createEffect(()=>{if(p)return;const t=zn().focusedSessionId;if(!t){Zt=void 0;return}if(Zt===t)return;const r=Ie().find(y=>y.sessionId===t);if(!r)return;Zt=t;const f=new Date(r.timeUpdated||r.timeCreated),v=String(f.getFullYear()).slice(-2),a=jt(f.getMonth()+1),d=jt(f.getDate()),l=[v,`${v}/${a}`,`${v}/${a}/${d}`];Ee(y=>{const b={...y};for(const M of l)b[M]=!0;return b}),le(t),ce(`ses:${t}`);const c=y=>{const b=I==null?void 0:I.querySelector(`[data-nav-id="ses:${t}"]`);b?b.scrollIntoView({block:"nearest"}):y<5&&requestAnimationFrame(()=>c(y+1))};requestAnimationFrame(()=>c(0))});const Z=o.createMemo(()=>{var v;const t=A(),r=(v=i.servers.get(t))==null?void 0:v.data,f=[];for(const a of i.tabs.list()){const d=Oe(a);if(!d)continue;const l=r==null?void 0:r.session.get(d.id),c=l==null?void 0:l.model,y=c?`${c.providerID}/${c.id}`:"";f.push({tabKey:a.key,session:d,active:a.active,lastModel:y})}return f}),hs=o.createMemo(()=>{const t=new Set,r=Pt();if(r.length===0)return t;const f=r[0];if(t.add(f.key),f.months.length>0){const v=f.months[0];t.add(v.key);for(const a of v.days.slice(0,2))t.add(a.key)}return t}),ge=t=>{const r=ms()[t];if(r!==void 0)return r;if(_().trim().length>0||ae()!==null)return!0;const f=Vt();return f==="expanded"?!0:f==="collapsed"?!1:hs().has(t)},Bt=t=>{const r=!ge(t);Ee(f=>({...f,[t]:r}))},qe=o.createMemo(()=>{const t=[];for(const r of Pt())if(ge(r.key)){for(const f of r.months)if(ge(f.key))for(const v of f.days)ge(v.key)&&t.push(...v.items)}return t}),et=o.createMemo(()=>{const t=ve(),r=qe();return(t?r.find(f=>f.sessionId===t):void 0)??r[0]??Ie()[0]}),en=o.createMemo(()=>{const t=B(),r=A();return g()==="openTabs"?Z().filter(f=>t.has(f.session.id)).map(f=>f.session):Ie().filter(f=>t.has(f.sessionId)).map(f=>({server:r,id:f.sessionId,title:f.title,directory:f.directory}))}),tt=(t,r=!1)=>{const f=g()==="openTabs"?Z().map(a=>a.session.id):qe().map(a=>a.sessionId),v=Yt();if(r&&v&&v!==t){const a=f.indexOf(v),d=f.indexOf(t);if(a!==-1&&d!==-1){const[l,c]=a<=d?[a,d]:[d,a];R(y=>{const b=new Set(y);for(const M of f.slice(l,c+1))b.add(M);return b}),xn(t);return}}R(a=>{const d=new Set(a);return d.has(t)?d.delete(t):d.add(t),d}),xn(t)},gt=t=>{t.length!==0&&R(r=>{const f=new Set(r);if(t.every(a=>f.has(a)))for(const a of t)f.delete(a);else for(const a of t)f.add(a);return f})},An=async(t,r,f,v,a,d,l)=>{var y;const c=++zt;pt(!0),we(null);try{const b=h(),M=d?[...d.reasons.keys()]:v==="done"?a:void 0,q=!d&&v==="tbc"?a:void 0,L=await i.client.rpc(Ct).search({query:t,directory:r&&b?b:void 0,includeArchived:f,onlySessionIds:M,excludeSessionIds:q,limit:l,offset:0});if(c!==zt)return;He(L),(!ve()||!L.items.some(u=>u.sessionId===ve()))&&le((y=L.items[0])==null?void 0:y.sessionId)}catch(b){if(c!==zt)return;we(b instanceof Error?b.message:String(b))}finally{c===zt&&pt(!1)}};let tn;o.createEffect(()=>{const t=_(),r=Q(),f=K(),v=W(),a=i.stores.doneSessions.value.ids,d=ae(),l=xe();i.tabs.list().length,clearTimeout(tn),tn=setTimeout(()=>{An(t,r,f,v,a,d,l)},t?110:0)}),o.onCleanup(()=>clearTimeout(tn)),o.createEffect(()=>{const t=Wt(),r=et();if(!t||!r||g()!=="sessions"){Ht([]);return}const f=++Mt;Cn(!0),i.client.rpc(Ct).prompts({sessionId:r.sessionId}).then(v=>{if(f!==Mt)return;Ht(v.prompts)}).catch(v=>{f===Mt&&(Ht([]),we(v instanceof Error?v.message:String(v)))}).finally(()=>{f===Mt&&Cn(!1)})});const nn=t=>{var f;const r=t??et();r&&(G([{id:r.sessionId}]),(f=n.onRequestClose)==null||f.call(n))},sn=()=>{var r;const t=en();t.length!==0&&(G(t),p||R(new Set),(r=n.onRequestClose)==null||r.call(n))},on=()=>{const t=en();t.length!==0&&Qe(t,()=>R(new Set))},Bn=async()=>{E(!0),we(null);try{await i.client.rpc(Ct).refresh({}),await An(_(),Q(),K(),W(),i.stores.doneSessions.value.ids,ae(),xe())}catch(t){we(t instanceof Error?t.message:String(t))}finally{E(!1)}},Tn=async()=>{_e(!0),we(null);try{const t=h(),r=await i.client.rpc(Ct).findUnfinished({excludeSessionIds:i.stores.doneSessions.value.ids,directory:Q()&&t?t:void 0,includeArchived:K(),limit:120}),f=new Map;for(const v of r.matches)f.set(v.sessionId,v.reason);Pe({scanned:r.scanned,model:r.model,reasons:f}),k("sessions")}catch(t){we(t instanceof Error?t.message:String(t))}finally{_e(!1)}},Kn=(t,r,f)=>{t.preventDefault(),t.stopPropagation();const v=B();let a,d;v.size>0&&v.has(r.id)?(a=en(),g()==="openTabs"&&(d=Z().filter(l=>v.has(l.session.id)).map(l=>l.tabKey))):(a=[r],f&&(d=[f])),Gt({x:t.clientX,y:t.clientY,source:p?"dialog":"pane",sessions:a,tabKeys:d,showOpenAction:g()==="sessions",showCloseTabsAction:g()==="openTabs",onDone:()=>R(new Set)})},En=o.createMemo(()=>{const t=[];for(const r of Pt()){const f=`node:${r.key}`,v=r.months.flatMap(d=>d.days.flatMap(l=>l.items.map(c=>c.sessionId))),a=r.months[0]?`node:${r.months[0].key}`:void 0;if(t.push({navId:f,kind:"node",nodeKey:r.key,parentNavId:void 0,firstChildNavId:a,sessionIds:v}),!!ge(r.key))for(const d of r.months){const l=`node:${d.key}`,c=d.days.flatMap(b=>b.items.map(M=>M.sessionId)),y=d.days[0]?`node:${d.days[0].key}`:void 0;if(t.push({navId:l,kind:"node",nodeKey:d.key,parentNavId:f,firstChildNavId:y,sessionIds:c}),!!ge(d.key))for(const b of d.days){const M=`node:${b.key}`,q=b.items.map(u=>u.sessionId),L=b.items[0]?`ses:${b.items[0].sessionId}`:void 0;if(t.push({navId:M,kind:"node",nodeKey:b.key,parentNavId:l,firstChildNavId:L,sessionIds:q}),!!ge(b.key))for(const u of b.items)t.push({navId:`ses:${u.sessionId}`,kind:"session",sessionId:u.sessionId,parentNavId:M,sessionIds:[u.sessionId]})}}}return t}),Tt=o.createMemo(()=>new Map(En().map(t=>[t.navId,t]))),Kt=o.createMemo(()=>g()==="sessions"?En().map(t=>t.navId):g()==="openTabs"?Z().map(t=>`ses:${t.session.id}`):g()==="bookmarks"?At().map(t=>`grp:${t.id}`):[]),Fe=t=>{var r;ce(t),t.startsWith("ses:")?le(t.slice(4)):t.startsWith("grp:")&&Xe(t.slice(4)),(r=I==null?void 0:I.querySelector(`[data-nav-id="${t}"]`))==null||r.scrollIntoView({block:"nearest"})},nt=()=>{const t=fe(),r=Kt();if(t&&r.includes(t))return t;if(g()==="bookmarks"){const v=Ve();return v&&r.includes(`grp:${v}`)?`grp:${v}`:void 0}const f=ve();return f&&r.includes(`ses:${f}`)?`ses:${f}`:void 0},vs=t=>{if(!I)return;const r=I.getBoundingClientRect(),v=Array.from(I.querySelectorAll("[data-nav-id]")).filter(c=>{const y=c.getBoundingClientRect();return y.bottom>r.top+6&&y.top<r.bottom-6});if(v.length===0)return;const a=v.filter(c=>{const y=c.getBoundingClientRect();return y.top>=r.top-2&&y.bottom<=r.bottom+2}),d=a.length>0?a:v,l=t==="first"?d[0]:d[d.length-1];return(l==null?void 0:l.getAttribute("data-nav-id"))??void 0},Ln=t=>{if(!t||!I)return!1;const r=I.querySelector(`[data-nav-id="${t}"]`);if(!r)return!1;const f=I.getBoundingClientRect(),v=r.getBoundingClientRect();return v.bottom>f.top+4&&v.top<f.bottom-4},qn=t=>{const r=Kt();if(r.length===0)return;const f=document.activeElement;f&&(f.tagName==="INPUT"||f.tagName==="TEXTAREA")&&(I==null||I.focus({preventScroll:!0}));const v=nt(),a=t>0&&Le==="down"||t>0&&!Ln(v)?"first":t<0&&Le==="up"||t<0&&!Ln(v)?"last":null;if(Le=null,a){const c=vs(a);if(c){Fe(c);return}}const d=v?r.indexOf(v):-1,l=d===-1?t>0?0:r.length-1:(d+t+r.length)%r.length;Fe(r[l])},rn=t=>{var d,l,c,y,b,M,q,L;const r=t.target,f=(r==null?void 0:r.tagName)==="INPUT"&&r.type!=="checkbox"&&r.type!=="button",v=(r==null?void 0:r.tagName)==="TEXTAREA",a=f||v;if(t.key==="Escape"){if(lt()){t.preventDefault(),t.stopPropagation(),Me();return}if(_n()){t.preventDefault(),t.stopPropagation(),ut(null);return}if(Dn()){t.preventDefault(),t.stopPropagation(),Je(null);return}if(g()==="bookmarks"&&D().trim().length>0){t.preventDefault(),t.stopPropagation(),F("");return}if(_().trim().length>0){t.preventDefault(),t.stopPropagation(),S("");return}return}if(!((d=r==null?void 0:r.closest)!=null&&d.call(r,".oss-inline-box"))){if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="f"){t.preventDefault(),t.stopPropagation();const u=oe==null?void 0:oe.querySelector(".oss-search-wrap input");u==null||u.focus(),u==null||u.select();return}if(t.ctrlKey&&!t.altKey&&!t.metaKey&&t.key==="Tab"){t.preventDefault(),t.stopPropagation(),(l=t.stopImmediatePropagation)==null||l.call(t);const u=["sessions","openTabs","bookmarks"],m=u.indexOf(g()),x=u[(m+(t.shiftKey?-1:1)+u.length)%u.length];R(new Set),k(x),queueMicrotask(()=>{if(!oe)return;const P=document.activeElement;(!P||!oe.contains(P))&&(I??oe).focus({preventScroll:!0})});return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="r"){t.preventDefault(),t.stopPropagation(),Bn();return}if(t.altKey&&!t.ctrlKey&&!t.metaKey){const u=t.key.toLowerCase();if(u==="1"){t.preventDefault(),t.stopPropagation(),R(new Set),k("sessions");return}if(u==="2"){t.preventDefault(),t.stopPropagation(),R(new Set),k("openTabs");return}if(u==="3"){t.preventDefault(),t.stopPropagation(),R(new Set),k("bookmarks");return}if(u==="w"){t.preventDefault(),t.stopPropagation(),R(new Set),k(m=>m==="sessions"?"openTabs":m==="openTabs"?"bookmarks":"sessions");return}if(u==="b"){t.preventDefault(),t.stopPropagation(),Qe(ne());return}if(u==="u"){t.preventDefault(),t.stopPropagation(),ae()?Pe(null):Tn();return}if(u==="l"&&g()==="sessions"){(((c=ue())==null?void 0:c.total)??0)>Ie().length&&(t.preventDefault(),t.stopPropagation(),$e(m=>m+500));return}if(u==="s"){t.preventDefault(),t.stopPropagation(),ye(m=>m==="tbc"?"all":m==="all"?"done":"tbc");return}if(u==="p"&&h()){t.preventDefault(),t.stopPropagation(),We(m=>!m);return}if(u==="h"){t.preventDefault(),t.stopPropagation(),U(m=>!m);return}if(u==="e"){t.preventDefault(),t.stopPropagation(),Ee({}),$n(m=>m==="expanded"?"collapsed":"expanded");return}if(u==="i"&&g()==="sessions"){if(t.preventDefault(),t.stopPropagation(),p)wn(m=>!m);else{const m=et();m&&vn({id:m.sessionId,title:m.title,directory:m.directory})}return}if(u==="g"&&B().size>0){t.preventDefault(),t.stopPropagation(),on();return}if(u==="m"&&B().size>0){t.preventDefault(),t.stopPropagation(),O([...B()],!0),R(new Set);return}if(u==="t"&&B().size>0){t.preventDefault(),t.stopPropagation(),O([...B()],!1),R(new Set);return}if(u==="c"){if(g()==="bookmarks"){const m=Ze();m&&(t.preventDefault(),t.stopPropagation(),Ce(m));return}if(g()==="openTabs"&&B().size>0){t.preventDefault(),t.stopPropagation();const m=B();for(const x of Z())m.has(x.session.id)&&i.tabs.close(x.tabKey);R(new Set);return}}if((u==="="||u==="+")&&g()==="bookmarks"){const m=Ze();m&&(t.preventDefault(),t.stopPropagation(),Te(m.id,ne()));return}if(u==="0"&&B().size>0){t.preventDefault(),t.stopPropagation(),R(new Set);return}}if(t.key==="F2"&&g()==="bookmarks"){const u=Ze();u&&(t.preventDefault(),t.stopPropagation(),Je(u.id),Qt(u.name));return}if(t.key==="Delete"&&!a&&g()==="bookmarks"){const u=Ze();u&&(t.preventDefault(),t.stopPropagation(),i.stores.bookmarks.update(m=>{m.groups=m.groups.filter(x=>x.id!==u.id)}));return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="a"&&!a){const u=g()==="sessions"?qe().map(m=>m.sessionId):g()==="openTabs"?Z().map(m=>m.session.id):[];u.length>0&&(t.preventDefault(),t.stopPropagation(),gt(u));return}if(t.key==="ArrowLeft"&&!a&&g()==="sessions"){const u=nt(),m=u?Tt().get(u):void 0;if(!m)return;t.preventDefault(),t.stopPropagation(),m.kind==="node"&&m.nodeKey&&ge(m.nodeKey)?Ee(x=>({...x,[m.nodeKey]:!1})):m.parentNavId&&Fe(m.parentNavId);return}if(t.key==="ArrowRight"&&!a&&g()==="sessions"){const u=nt(),m=u?Tt().get(u):void 0;if(!m)return;t.preventDefault(),t.stopPropagation(),m.kind==="node"&&m.nodeKey&&(ge(m.nodeKey)?m.firstChildNavId&&Fe(m.firstChildNavId):Ee(x=>({...x,[m.nodeKey]:!0})));return}if(t.key==="PageDown"){if(I){t.preventDefault(),t.stopPropagation();const u=Math.max(100,I.clientHeight-40);I.scrollTop=Math.min(I.scrollHeight-I.clientHeight,I.scrollTop+u),Le="down";const m=document.activeElement;m&&(m.tagName==="INPUT"||m.tagName==="TEXTAREA")&&I.focus({preventScroll:!0})}return}if(t.key==="PageUp"){if(I){t.preventDefault(),t.stopPropagation();const u=Math.max(100,I.clientHeight-40);I.scrollTop=Math.max(0,I.scrollTop-u),Le="up";const m=document.activeElement;m&&(m.tagName==="INPUT"||m.tagName==="TEXTAREA")&&I.focus({preventScroll:!0})}return}if(t.key==="ArrowDown"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="n"){t.preventDefault(),t.stopPropagation(),qn(1);return}if(t.key==="ArrowUp"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="p"){t.preventDefault(),t.stopPropagation(),qn(-1);return}if(t.key==="Home"&&!a){const u=Kt();u.length>0&&(t.preventDefault(),t.stopPropagation(),Le=null,Fe(u[0]));return}if(t.key==="End"&&!a){const u=Kt();u.length>0&&(t.preventDefault(),t.stopPropagation(),Le=null,Fe(u[u.length-1]));return}if(t.code==="Space"&&(!a||t.ctrlKey||t.metaKey)){if(g()==="sessions"){const u=nt(),m=u?Tt().get(u):void 0;if((m==null?void 0:m.kind)==="node"){t.preventDefault(),t.stopPropagation(),gt(m.sessionIds);return}const x=(m==null?void 0:m.sessionId)??ve()??((y=qe()[0])==null?void 0:y.sessionId);x&&(t.preventDefault(),t.stopPropagation(),tt(x,t.shiftKey));return}if(g()==="openTabs"){const u=nt(),m=u!=null&&u.startsWith("ses:")?u.slice(4):ve()??((b=Z()[0])==null?void 0:b.session.id);m&&(t.preventDefault(),t.stopPropagation(),tt(m,t.shiftKey))}return}if(t.key==="Enter"&&!t.isComposing){if(t.preventDefault(),t.stopPropagation(),g()==="bookmarks"){const u=Ze();u&&(G(u.sessions,t.shiftKey),(M=n.onRequestClose)==null||M.call(n));return}if(g()==="sessions"){const u=nt(),m=u?Tt().get(u):void 0;if((m==null?void 0:m.kind)==="node"&&m.nodeKey&&B().size===0){Bt(m.nodeKey);return}}if(B().size>0)sn();else if(g()==="openTabs"){const u=ve()??((q=Z()[0])==null?void 0:q.session.id),m=Z().find(x=>x.session.id===u);m&&(i.tabs.focus(m.tabKey),(L=n.onRequestClose)==null||L.call(n))}else nn()}}};if(p){document.addEventListener("keydown",rn,!0),o.onCleanup(()=>document.removeEventListener("keydown",rn,!0));const t=()=>{if(!oe||!oe.isConnected)return!1;const v=oe.closest("[data-dialog-layer]");if(!v)return!1;const a=document.querySelectorAll("[data-dialog-layer]");return a.length>0&&a[a.length-1]===v},r=v=>{if(!t())return;const a=oe==null?void 0:oe.closest('[data-slot="dialog-content"]');if(!a)return;const d=v.target;d instanceof Node&&(a.contains(d)||d instanceof Element&&d.closest(".oss-ctx-menu"))||(v.stopImmediatePropagation(),queueMicrotask(()=>{if(!t())return;const l=(I&&I.isConnected?I:oe)??a.querySelector("input, button");l==null||l.focus({preventScroll:!0})}))},f=v=>{t()&&(v.preventDefault(),v.stopImmediatePropagation())};document.addEventListener("focusin",r,!0),document.addEventListener("interactOutside.focusOutside",f,!0),o.onCleanup(()=>{document.removeEventListener("focusin",r,!0),document.removeEventListener("interactOutside.focusOutside",f,!0)})}return(Rn=n.renderFooterActions)==null||Rn.call(n,{viewMode:g,checkedCount:()=>B().size,selectedItem:et,showPrompts:Wt,togglePrompts:()=>wn(t=>!t),openSelected:()=>nn(),openChecked:sn}),(()=>{var t=Zs(),r=t.firstChild,f=r.firstChild;e.addEventListener(t,"keydown",p?void 0:rn,!0);var v=oe;return typeof v=="function"?e.use(v,t):oe=t,e.className(t,p?"oss-root":"oss-pane-root"),e.insert(f,e.createComponent(s.Button,{size:"small",get variant(){return g()==="sessions"?"contrast":"ghost"},icon:"calendar",onClick:()=>{R(new Set),k("sessions")},get children(){return[p?"Sessions (YY/MM/DD)":"Sessions",Bs()]}}),null),e.insert(f,e.createComponent(s.Button,{size:"small",get variant(){return g()==="openTabs"?"contrast":"ghost"},icon:"sessions-stack",onClick:()=>{R(new Set),k("openTabs")},get children(){return[e.memo(()=>p?`Open tabs (${Z().length})`:`Open (${Z().length})`),Ts()]}}),null),e.insert(f,e.createComponent(s.Button,{size:"small",get variant(){return g()==="bookmarks"?"contrast":"ghost"},icon:"pin",onClick:()=>{R(new Set),k("bookmarks")},get children(){return[e.memo(()=>p?`Bookmarked tab groups (${ft().length})`:`Groups (${ft().length})`),Ks()]}}),null),e.insert(r,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"plus",onClick:()=>Qe(ne()),get children(){return[e.memo(()=>p?`Bookmark all open (${ne().length})`:`Bookmark (${ne().length})`),Es()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return _n()},children:a=>(()=>{var d=eo(),l=d.firstChild,c=l.firstChild,y=c.nextSibling;y.nextSibling;var b=l.nextSibling,M=mt;return typeof M=="function"?e.use(M,d):mt=d,e.insert(l,()=>a().sessions.length,y),e.insert(b,e.createComponent(s.TextInput,{label:"Tab group name",placeholder:"Group name (e.g. vedAH-svara)",get value(){return Xt()},onInput:In,onSubmit:q=>{var L,u;Be(q,a().sessions)&&((u=(L=a()).onSaved)==null||u.call(L),ut(null))},autofocus:!0})),e.insert(d,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!Xt().trim()},onClick:()=>{var q,L;Be(Xt(),a().sessions)&&((L=(q=a()).onSaved)==null||L.call(q),ut(null))},get children(){return["Save",at()]}}),null),e.insert(d,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>ut(null),get children(){return["Cancel",St()]}}),null),d})()}),null),e.insert(t,e.createComponent(o.Show,{get when(){return g()==="sessions"},get children(){return[(()=>{var a=Os(),d=a.firstChild,l=d.nextSibling;return e.insert(d,e.createComponent(s.TextInput,{label:"Search sessions and prompts",placeholder:p?"Search titles, prompts, folder, or ses_... ID (Ctrl+F)":"Search titles & prompts… (Ctrl+F)",type:"search",get value(){return _()},onInput:c=>{Ee({}),$e(500),S(c)},autofocus:p})),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return ae()?"contrast":"neutral"},icon:"bolt",get busy(){return ie()},onClick:()=>void Tn(),get children(){return[p?"Find unfinished (LLM)":"Unfinished",Zn()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return W()==="tbc"?"contrast":"neutral"},icon:"checklist",onClick:()=>ye(c=>c==="tbc"?"all":c==="all"?"done":"tbc"),get children(){return[e.memo(()=>e.memo(()=>W()==="tbc")()?"TBC":W()==="done"?"Done":"All"),Ls()]}}),null),e.insert(l,e.createComponent(o.Show,{get when(){return h()},get children(){return e.createComponent(s.Button,{size:"small",get variant(){return Q()?"contrast":"neutral"},icon:"folder",onClick:()=>We(c=>!c),get children(){return[e.memo(()=>Q()?"Folder":"All dirs"),qs()]}})}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return K()?"contrast":"neutral"},icon:"archive",onClick:()=>U(c=>!c),get children(){return[e.memo(()=>K()?"Arch: on":"Arch: off"),Fs()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",variant:"ghost",get icon(){return Vt()==="expanded"?"collapse":"expand"},onClick:()=>{Ee({}),$n(c=>c==="expanded"?"collapsed":"expanded")},get children(){return[e.memo(()=>Vt()==="expanded"?"Collapse":"Expand"),Rs()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"refresh",get busy(){return It()},onClick:()=>void Bn(),get children(){return[p?"Refresh":"",Ns()]}}),null),a})(),e.createComponent(o.Show,{get when(){return ae()},children:a=>(()=>{var d=to(),l=d.firstChild,c=l.firstChild,y=c.nextSibling,b=y.nextSibling,M=b.nextSibling;return M.nextSibling,e.insert(y,()=>a().reasons.size),e.insert(l,()=>a().scanned,M),e.insert(d,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Pe(null),get children(){return["Clear",Zn()]}}),null),d})()}),e.createComponent(o.Show,{get when(){return B().size>0},get children(){var a=ns(),d=a.firstChild,l=d.firstChild;return e.insert(l,()=>B().size),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:sn,get children(){return["Open ",e.memo(()=>B().size),at()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"pin",onClick:on,get children(){return["Group",es()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"circle-check",onClick:()=>{O([...B()],!0),R(new Set)},get children(){return["Done",js()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"clock",onClick:()=>{O([...B()],!1),R(new Set)},get children(){return["TBC",Gs()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>R(new Set),get children(){return["Clear",ts()]}}),null),a}}),(()=>{var a=Us(),d=a.firstChild,l=d.nextSibling;return e.insert(d,e.createComponent(o.Show,{get when(){return ue()},fallback:"Indexing…",children:c=>p?`Showing ${c().items.length} of ${c().total} matches (${c().indexedSessions} sessions · ${c().indexedPrompts} user prompts · ${V().size} done)`:`${c().items.length}/${c().total} · ${c().indexedPrompts} prompts · ${V().size} done`})),e.insert(l,e.createComponent(o.Show,{get when(){return qe().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>gt(qe().map(c=>c.sessionId)),get children(){return[e.memo(()=>qe().every(c=>B().has(c.sessionId))?"None":"Select all"),ss()]}})}}),null),e.insert(l,e.createComponent(o.Show,{get when(){return me()},get children(){return e.createComponent(s.Loader,{size:"small"})}}),null),a})(),e.createComponent(o.Show,{get when(){return Dt()},children:a=>(()=>{var d=no();return d.firstChild,e.insert(d,a,null),d})()}),(()=>{var a=Xs(),d=a.firstChild,l=I;return typeof l=="function"?e.use(l,d):I=d,e.insert(d,e.createComponent(o.Show,{get when(){return!me()||Ie().length>0},get fallback(){return(()=>{var c=Rt();return e.insert(c,e.createComponent(s.Loader,{size:"normal"})),c})()},get children(){return e.createComponent(o.Show,{get when(){return Ie().length>0},get fallback(){return so()},get children(){return[e.createComponent(o.For,{get each(){return Pt()},children:c=>{const y=()=>ge(c.key);return(()=>{var b=is(),M=b.firstChild,q=M.firstChild,L=q.firstChild,u=L.firstChild,m=L.nextSibling,x=m.nextSibling;return q.$$click=()=>{ce(`node:${c.key}`),Bt(c.key)},q.addEventListener("mouseenter",()=>ce(`node:${c.key}`)),e.insert(q,e.createComponent(s.Icon,{get name(){return y()?"chevron-down":"chevron-right"},size:"small"}),L),e.insert(L,()=>c.yy,u),e.insert(m,()=>c.fullYear),e.insert(x,()=>c.count),e.insert(b,e.createComponent(o.Show,{get when(){return y()},get children(){var P=dn();return e.insert(P,e.createComponent(o.For,{get each(){return c.months},children:T=>{const X=()=>ge(T.key);return(()=>{var H=is(),J=H.firstChild,w=J.firstChild,de=w.firstChild,Et=de.firstChild,ht=de.nextSibling,Lt=ht.nextSibling;return w.$$click=()=>{ce(`node:${T.key}`),Bt(T.key)},w.addEventListener("mouseenter",()=>ce(`node:${T.key}`)),e.insert(w,e.createComponent(s.Icon,{get name(){return X()?"chevron-down":"chevron-right"},size:"small"}),de),e.insert(de,()=>T.key,Et),e.insert(ht,()=>T.monthName),e.insert(Lt,()=>T.count),e.insert(H,e.createComponent(o.Show,{get when(){return X()},get children(){var be=dn();return e.insert(be,e.createComponent(o.For,{get each(){return T.days},children:ee=>{const vt=()=>ge(ee.key),an=()=>ee.items.map(bt=>bt.sessionId);return(()=>{var bt=oo(),bs=bt.firstChild,qt=bs.firstChild,st=qt.nextSibling,ln=st.firstChild,Nn=ln.nextSibling,ks=Nn.nextSibling;return qt.addEventListener("change",()=>gt(an())),st.$$click=()=>{ce(`node:${ee.key}`),Bt(ee.key)},st.addEventListener("mouseenter",()=>ce(`node:${ee.key}`)),e.insert(st,e.createComponent(s.Icon,{get name(){return vt()?"chevron-down":"chevron-right"},size:"small"}),ln),e.insert(ln,()=>ee.key),e.insert(Nn,()=>ee.weekday),e.insert(ks,()=>ee.items.length),e.insert(bt,e.createComponent(o.Show,{get when(){return vt()},get children(){var he=dn();return e.insert(he,e.createComponent(o.For,{get each(){return ee.items},children:z=>{const De=()=>Mn(z.sessionId),kt=()=>ds(z.lastModel),yt=()=>Y(z.sessionId),ys=()=>{var ke;return(ke=ae())==null?void 0:ke.reasons.get(z.sessionId)},xs=()=>({server:A(),id:z.sessionId,title:z.title,directory:z.directory});return(()=>{var ke=mo(),On=ke.firstChild,jn=On.firstChild,Ft=On.nextSibling,Gn=Ft.firstChild,ot=Gn.firstChild,xt=ot.firstChild,ws=ot.nextSibling,Ae=Gn.nextSibling,cn=Ae.firstChild,rt=cn.nextSibling,Cs=rt.firstChild,Ss=Ft.nextSibling,wt=Ss.firstChild,Un=wt.firstChild;return ke.$$contextmenu=C=>Kn(C,xs()),ke.addEventListener("mouseenter",()=>{ce(`ses:${z.sessionId}`),le(z.sessionId)}),jn.$$click=C=>{C.stopPropagation(),tt(z.sessionId,C.shiftKey)},Ft.$$click=C=>{if(C.shiftKey||C.ctrlKey||C.metaKey){C.preventDefault(),tt(z.sessionId,C.shiftKey);return}nn(z)},e.insert(ot,e.createComponent(o.Show,{get when(){return De()==="running"},get children(){var C=as();return C.firstChild,e.insert(C,e.createComponent(s.Icon,{name:"bolt",size:"small"}),null),C}}),xt),e.insert(ot,e.createComponent(o.Show,{get when(){return De()==="attention"},get children(){var C=ro();return C.firstChild,e.insert(C,e.createComponent(s.Icon,{name:"circle-exclamation",size:"small"}),null),C}}),xt),e.insert(ot,e.createComponent(o.Show,{get when(){return De()==="focused"},get children(){var C=ls();return C.firstChild,e.insert(C,e.createComponent(s.Icon,{name:"status-active",size:"small"}),null),C}}),xt),e.insert(ot,e.createComponent(o.Show,{get when(){return De()==="open"},get children(){var C=io();return C.firstChild,e.insert(C,e.createComponent(s.Icon,{name:"eye",size:"small"}),null),C}}),xt),e.insert(xt,()=>z.title),e.insert(ws,()=>Nt(z.timeUpdated)),e.insert(Ae,e.createComponent(Pn,{get sessionId(){return z.sessionId}}),cn),e.insert(cn,()=>Ot(z.directory)),e.insert(Ae,e.createComponent(o.Show,{get when(){return De()==="running"},get children(){return ao()}}),rt),e.insert(Ae,e.createComponent(o.Show,{get when(){return De()==="attention"},get children(){return lo()}}),rt),e.insert(Ae,e.createComponent(o.Show,{get when(){return ys()},children:C=>(()=>{var it=fo();return it.firstChild,e.insert(it,C,null),it})()}),rt),e.insert(Ae,e.createComponent(o.Show,{get when(){return kt()},get children(){var C=cs();return e.insert(C,kt),e.effect(()=>e.setAttribute(C,"title",z.lastModel)),C}}),rt),e.insert(rt,()=>z.promptCount,Cs),e.insert(Ae,e.createComponent(o.Show,{get when(){return z.archived},get children(){return co()}}),null),e.insert(Ae,e.createComponent(o.Show,{get when(){return z.outcome==="failed"},get children(){return po()}}),null),e.insert(Ft,e.createComponent(o.Show,{get when(){return e.memo(()=>!!z.snippet)()&&_().trim().length>0},get children(){var C=uo();return e.insert(C,()=>z.snippet),C}}),null),wt.$$click=C=>{C.stopPropagation(),O([z.sessionId],!yt())},e.insert(wt,e.createComponent(s.Icon,{get name(){return yt()?"circle-check":"clock"},size:"small"}),Un),e.insert(Un,()=>yt()?"Done":"TBC"),e.effect(C=>{var Jn,Qn;var it=`ses:${z.sessionId}`,Yn=z.sessionId,Wn=fe()===`ses:${z.sessionId}`||!((Jn=fe())!=null&&Jn.startsWith("node:"))&&((Qn=et())==null?void 0:Qn.sessionId)===z.sessionId?"true":"false",Hn=B().has(z.sessionId)?"true":"false",Vn=`oss-status-btn ${yt()?"oss-status-done":""}`,Xn=yt()?"Marked Done — click to set To be continued":"To be continued — click to mark Done";return it!==C.e&&e.setAttribute(ke,"data-nav-id",C.e=it),Yn!==C.t&&e.setAttribute(ke,"data-session-id",C.t=Yn),Wn!==C.a&&e.setAttribute(ke,"data-active",C.a=Wn),Hn!==C.o&&e.setAttribute(ke,"data-checked",C.o=Hn),Vn!==C.i&&e.className(wt,C.i=Vn),Xn!==C.n&&e.setAttribute(wt,"title",C.n=Xn),C},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),e.effect(()=>jn.checked=B().has(z.sessionId)),ke})()}})),he}}),null),e.effect(he=>{var z=`Select all ${ee.items.length} sessions on ${ee.key}`,De=`node:${ee.key}`,kt=fe()===`node:${ee.key}`?"true":"false";return z!==he.e&&e.setAttribute(qt,"title",he.e=z),De!==he.t&&e.setAttribute(st,"data-nav-id",he.t=De),kt!==he.a&&e.setAttribute(st,"data-active",he.a=kt),he},{e:void 0,t:void 0,a:void 0}),e.effect(()=>qt.checked=an().length>0&&an().every(he=>B().has(he))),bt})()}})),be}}),null),e.effect(be=>{var ee=`node:${T.key}`,vt=fe()===`node:${T.key}`?"true":"false";return ee!==be.e&&e.setAttribute(w,"data-nav-id",be.e=ee),vt!==be.t&&e.setAttribute(w,"data-active",be.t=vt),be},{e:void 0,t:void 0}),H})()}})),P}}),null),e.effect(P=>{var T=`node:${c.key}`,X=fe()===`node:${c.key}`?"true":"false";return T!==P.e&&e.setAttribute(q,"data-nav-id",P.e=T),X!==P.t&&e.setAttribute(q,"data-active",P.t=X),P},{e:void 0,t:void 0}),b})()}}),e.createComponent(o.Show,{get when(){var c;return(((c=ue())==null?void 0:c.total)??0)>Ie().length},get children(){var c=Ws();return e.insert(c,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"arrow-down-to-line",onClick:()=>$e(y=>y+500),get children(){return["Load 500 more (",e.memo(()=>{var y;return(((y=ue())==null?void 0:y.total)??0)-Ie().length})," remaining)",Ys()]}})),c}})]}})}})),e.insert(a,e.createComponent(o.Show,{get when(){return p&&Wt()},get children(){var c=Vs(),y=c.firstChild;return e.insert(y,()=>{var b;return((b=et())==null?void 0:b.title)??"Prompts"}),e.insert(c,e.createComponent(o.Show,{get when(){return!us()},get fallback(){return(()=>{var b=Rt();return e.insert(b,e.createComponent(s.Loader,{size:"small"})),b})()},get children(){var b=Hs();return e.insert(b,e.createComponent(o.Show,{get when(){return Sn().length>0},get fallback(){return go()},get children(){return e.createComponent(o.For,{get each(){return Sn()},children:M=>(()=>{var q=ho(),L=q.firstChild,u=L.nextSibling;return e.insert(L,()=>Nt(M.timeCreated)),e.insert(u,()=>M.text),q})()})}})),b}}),null),c}}),null),a})()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return g()==="openTabs"},get children(){return[(()=>{var a=Js();return a.firstChild,e.insert(a,e.createComponent(o.Show,{get when(){return Z().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>gt(Z().map(d=>d.session.id)),get children(){return[e.memo(()=>Z().every(d=>B().has(d.session.id))?"Unselect all":"Select all"),ss()]}})}}),null),a})(),e.createComponent(o.Show,{get when(){return B().size>0},get children(){var a=ns(),d=a.firstChild,l=d.firstChild;return e.insert(l,()=>B().size),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"pin",onClick:on,get children(){return["Bookmark group…",es()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"danger",icon:"close",onClick:()=>{const c=B();for(const y of Z())c.has(y.session.id)&&i.tabs.close(y.tabKey);R(new Set)},get children(){return["Close tabs",os()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close-small",onClick:()=>R(new Set),get children(){return["Clear",ts()]}}),null),a}}),(()=>{var a=rs(),d=I;return typeof d=="function"?e.use(d,a):I=a,e.insert(a,e.createComponent(o.Show,{get when(){return Z().length>0},get fallback(){return vo()},get children(){return e.createComponent(o.For,{get each(){return Z()},children:l=>{const c=()=>Mn(l.session.id),y=()=>Y(l.session.id);return(()=>{var b=ko(),M=b.firstChild,q=M.firstChild,L=M.nextSibling,u=L.firstChild,m=u.firstChild,x=m.firstChild,P=u.nextSibling,T=P.firstChild,X=L.nextSibling,H=X.firstChild,J=H.firstChild;return b.$$contextmenu=w=>Kn(w,l.session,l.tabKey),b.addEventListener("mouseenter",()=>{ce(`ses:${l.session.id}`),le(l.session.id)}),q.$$click=w=>{w.stopPropagation(),tt(l.session.id,w.shiftKey)},L.$$click=w=>{var de;if(w.shiftKey||w.ctrlKey||w.metaKey){w.preventDefault(),tt(l.session.id,w.shiftKey);return}i.tabs.focus(l.tabKey),(de=n.onRequestClose)==null||de.call(n)},e.insert(m,e.createComponent(o.Show,{get when(){return c()==="running"},get children(){var w=as();return w.firstChild,e.insert(w,e.createComponent(s.Icon,{name:"bolt",size:"small"}),null),w}}),x),e.insert(m,e.createComponent(o.Show,{get when(){return l.active},get children(){var w=ls();return w.firstChild,e.insert(w,e.createComponent(s.Icon,{name:"status-active",size:"small"}),null),w}}),x),e.insert(x,()=>l.session.title),e.insert(P,e.createComponent(Pn,{get sessionId(){return l.session.id}}),T),e.insert(T,()=>Ot(l.session.directory)),e.insert(P,e.createComponent(o.Show,{get when(){return l.active},get children(){return bo()}}),null),e.insert(P,e.createComponent(o.Show,{get when(){return l.lastModel},get children(){var w=cs();return e.insert(w,()=>ds(l.lastModel)),e.effect(()=>e.setAttribute(w,"title",l.lastModel)),w}}),null),H.$$click=w=>{w.stopPropagation(),O([l.session.id],!y())},e.insert(H,e.createComponent(s.Icon,{get name(){return y()?"circle-check":"clock"},size:"small"}),J),e.insert(J,()=>y()?"Done":"TBC"),e.effect(w=>{var de=`ses:${l.session.id}`,Et=l.session.id,ht=ve()===l.session.id?"true":"false",Lt=B().has(l.session.id)?"true":"false",be=`oss-status-btn ${y()?"oss-status-done":""}`;return de!==w.e&&e.setAttribute(b,"data-nav-id",w.e=de),Et!==w.t&&e.setAttribute(b,"data-session-id",w.t=Et),ht!==w.a&&e.setAttribute(b,"data-active",w.a=ht),Lt!==w.o&&e.setAttribute(b,"data-checked",w.o=Lt),be!==w.i&&e.className(H,w.i=be),w},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),e.effect(()=>q.checked=B().has(l.session.id)),b})()}})}})),a})()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return g()==="bookmarks"},get children(){return[(()=>{var a=Qs(),d=a.firstChild,l=d.nextSibling;return e.insert(d,e.createComponent(s.TextInput,{label:"Filter bookmarked tab groups",placeholder:p?"Filter bookmarks by words in title… (Ctrl+F)":"Filter bookmarks by title…",type:"search",get value(){return D()},onInput:F,get autofocus(){return p&&g()==="bookmarks"}})),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return $()?"contrast":"neutral"},icon:"magnifying-glass",onClick:()=>se(c=>!c),get children(){return $()?"Title + sessions":"Title only"}}),null),e.insert(l,e.createComponent(o.Show,{get when(){return D().trim().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>F(""),get children(){return["Clear",St()]}})}}),null),a})(),(()=>{var a=rs(),d=I;return typeof d=="function"?e.use(d,a):I=a,e.insert(a,e.createComponent(o.Show,{get when(){return At().length>0},get fallback(){return(()=>{var l=Rt();return e.insert(l,(()=>{var c=e.memo(()=>ft().length===0);return()=>c()?'No bookmarked tab groups yet. Click "Bookmark" above, or select rows and right-click.':`No bookmarked tab groups match "${D().trim()}".`})()),l})()},get children(){return e.createComponent(o.For,{get each(){return At()},children:l=>(()=>{var c=$o(),y=c.firstChild,b=y.firstChild,M=b.firstChild,q=M.nextSibling,L=q.nextSibling,u=b.nextSibling,m=y.nextSibling;return c.addEventListener("mouseenter",()=>{ce(`grp:${l.id}`),Xe(l.id)}),M.$$click=()=>{i.stores.bookmarks.update(x=>{const P=x.groups.find(T=>T.id===l.id);P&&(P.color=Lo(P.color))})},e.insert(q,()=>l.name),e.insert(L,()=>l.sessions.length),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:()=>{var x;G(l.sessions,!1),(x=n.onRequestClose)==null||x.call(n)},get children(){return["Open",at()]}}),null),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"repeat",onClick:()=>{var x;G(l.sessions,!0),(x=n.onRequestClose)==null||x.call(n)},get children(){return["Replace",yo()]}}),null),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"close",get disabled(){return pe(l.sessions)===0},onClick:()=>Ce(l),get children(){return["Close (",e.memo(()=>pe(l.sessions)),")",os()]}}),null),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"plus",onClick:()=>Te(l.id,ne()),get children(){return["Add open",xo()]}}),null),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"pencil-line",onClick:()=>{Je(l.id),Qt(l.name)},get children(){return["Rename",wo()]}}),null),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"danger",icon:"trash",onClick:()=>{i.stores.bookmarks.update(x=>{x.groups=x.groups.filter(P=>P.id!==l.id)})},get children(){return["Delete",Co()]}}),null),e.insert(c,e.createComponent(o.Show,{get when(){return Dn()===l.id},get children(){var x=So(),P=x.firstChild;return e.insert(P,e.createComponent(s.TextInput,{label:"New group name",get value(){return Jt()},onInput:Qt,onSubmit:T=>{const X=T.trim();X&&(i.stores.bookmarks.update(H=>{const J=H.groups.find(w=>w.id===l.id);J&&(J.name=X,J.updatedAt=Date.now())}),Je(null))},autofocus:!0})),e.insert(x,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!Jt().trim()},onClick:()=>{const T=Jt().trim();T&&(i.stores.bookmarks.update(X=>{const H=X.groups.find(J=>J.id===l.id);H&&(H.name=T,H.updatedAt=Date.now())}),Je(null))},get children(){return["Save",at()]}}),null),e.insert(x,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Je(null),get children(){return["Cancel",St()]}}),null),x}}),m),e.insert(m,e.createComponent(o.For,{get each(){return l.sessions},children:x=>(()=>{var P=_o(),T=P.firstChild,X=T.firstChild,H=X.nextSibling;return T.$$click=()=>{var J;G([x],!1),(J=n.onRequestClose)==null||J.call(n)},e.insert(X,()=>x.title),e.insert(H,()=>Ot(x.directory)),e.insert(P,e.createComponent(s.IconButton,{icon:"close-small",label:"Remove from group",size:"small",variant:"ghost",onClick:()=>{i.stores.bookmarks.update(J=>{const w=J.groups.find(de=>de.id===l.id);w&&(w.sessions=w.sessions.filter(de=>de.id!==x.id),w.updatedAt=Date.now())})}}),null),P})()})),e.effect(x=>{var w;var P=`grp:${l.id}`,T=l.id,X=((w=Ze())==null?void 0:w.id)===l.id?"true":"false",H=$t(l.color),J=$t(l.color);return P!==x.e&&e.setAttribute(c,"data-nav-id",x.e=P),T!==x.t&&e.setAttribute(c,"data-group-id",x.t=T),X!==x.a&&e.setAttribute(c,"data-active",x.a=X),H!==x.o&&e.setStyleProperty(M,"background",x.o=H),J!==x.i&&e.setStyleProperty(m,"border-left-color",x.i=J),x},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),c})()})}})),a})()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return p?lt():null},keyed:!0,children:a=>pn(a)}),null),t})()}const vn=n=>{var D,F,$;const s=i.sessions.current(),p=(n==null?void 0:n.id)??(s==null?void 0:s.id);if(!p){i.toast.show({variant:"default",title:"No active session to inspect"});return}const h=(D=i.servers.get(A()))==null?void 0:D.data,g=h==null?void 0:h.session.get(p),k=(n==null?void 0:n.title)??((F=g==null?void 0:g.title)==null?void 0:F.trim())??p,_=(n==null?void 0:n.directory)??(s==null?void 0:s.directory)??(($=g==null?void 0:g.location)==null?void 0:$.directory)??"",S=i.ui;i.dialogs.open(se=>{const[Q,We]=o.createSignal(!0),[K,U]=o.createSignal(null),[W,ye]=o.createSignal([]),[xe,$e]=o.createSignal("");i.client.rpc(Ct).prompts({sessionId:p}).then(E=>{ye(E.prompts)}).catch(E=>{U(E instanceof Error?E.message:String(E))}).finally(()=>We(!1));const ue=o.createMemo(()=>{const E=xe().trim().toLowerCase(),ie=W();return E?ie.filter(_e=>_e.text.toLowerCase().includes(E)):ie}),He=()=>Y(p);let me;const pt=E=>{if(!me||!me.isConnected)return;const ie=me.closest('[data-slot="dialog-content"]');!ie||!(E.target instanceof Node)||ie.contains(E.target)||(E.stopImmediatePropagation(),queueMicrotask(()=>me==null?void 0:me.focus({preventScroll:!0})))},It=E=>{!me||!me.isConnected||(E.preventDefault(),E.stopImmediatePropagation())};return document.addEventListener("focusin",pt,!0),document.addEventListener("interactOutside.focusOutside",It,!0),o.onCleanup(()=>{document.removeEventListener("focusin",pt,!0),document.removeEventListener("interactOutside.focusOutside",It,!0)}),e.createComponent(S.Dialog,{title:`Prompts: ${k}`,get description(){return _?`${Ot(_)} · ${p}`:p},size:"large",get footer(){return(()=>{var E=Do(),ie=E.firstChild;return e.insert(ie,e.createComponent(S.Button,{size:"small",get variant(){return He()?"contrast":"neutral"},get icon(){return He()?"circle-check":"clock"},onClick:()=>O([p],!He()),get children(){return He()?"Marked Done":"To be continued"}}),null),e.insert(ie,e.createComponent(S.Button,{size:"small",variant:"ghost",icon:"copy",get disabled(){return W().length===0},onClick:()=>{const _e=W().map((ae,Pe)=>`[#${Pe+1} ${Nt(ae.timeCreated)}]
${ae.text}`).join(`

---

`);i.system.copy(_e),i.toast.show({variant:"success",title:"Copied all prompts"})},get children(){return["Copy all (",e.memo(()=>W().length),")"]}}),null),e.insert(E,e.createComponent(S.Button,{variant:"neutral",icon:"close",get onClick(){return se.close},get children(){return["Close",St()]}}),null),E})()},get children(){var E=Io(),ie=E.firstChild,_e=ie.firstChild,ae=_e.nextSibling,Pe=ae.firstChild,Dt=Pe.nextSibling;Dt.nextSibling;var we=ie.nextSibling,ve=me;return typeof ve=="function"?e.use(ve,E):me=E,e.insert(_e,e.createComponent(S.TextInput,{label:"Filter prompts",placeholder:"Filter user prompts in this session…",type:"search",get value(){return xe()},onInput:$e,autofocus:!0})),e.insert(ae,()=>ue().length,Pe),e.insert(ae,()=>W().length,Dt),e.insert(E,e.createComponent(o.Show,{get when(){return K()},children:le=>(()=>{var fe=zo();return fe.firstChild,e.insert(fe,le,null),fe})()}),we),e.insert(we,e.createComponent(o.Show,{get when(){return!Q()},get fallback(){return(()=>{var le=Rt();return e.insert(le,e.createComponent(S.Loader,{size:"normal"})),le})()},get children(){return e.createComponent(o.Show,{get when(){return ue().length>0},get fallback(){return Mo()},get children(){return e.createComponent(o.For,{get each(){return ue()},children:(le,fe)=>(()=>{var ce=Po(),Ve=ce.firstChild,Xe=Ve.firstChild,B=Xe.firstChild,R=B.nextSibling;R.nextSibling;var Yt=Ve.nextSibling;return e.insert(Xe,()=>fe()+1,R),e.insert(Xe,()=>Nt(le.timeCreated),null),e.insert(Ve,e.createComponent(S.IconButton,{icon:"copy",label:"Copy prompt",size:"small",variant:"ghost",onClick:()=>{i.system.copy(le.text),i.toast.show({variant:"success",title:"Copied prompt"})}}),null),e.insert(Yt,()=>le.text),ce})()})}})}})),E}})})},Ye=(n="sessions",s)=>{je&&(je.close(),je=void 0);const p=i.ui,h=i.dialogs.open(g=>{const[k,_]=o.createSignal(null);return o.onCleanup(()=>{je===h&&(je=void 0),Ge=void 0}),e.createComponent(p.Dialog,{title:"All sessions, prompts & tab groups",description:"Browse YY/MM/DD history, mark Done/TBC, find unfinished sessions with an LLM, or right-click multi-selected tabs to bookmark into Chrome-style groups.",size:"x-large",get footer(){return(()=>{var S=Bo(),D=S.firstChild,F=D.nextSibling;return e.insert(F,e.createComponent(o.Show,{get when(){var $;return(($=k())==null?void 0:$.viewMode())==="sessions"},get children(){return e.createComponent(p.Button,{variant:"ghost",icon:"comment",onClick:()=>{var $;return($=k())==null?void 0:$.togglePrompts()},get children(){return[e.memo(()=>{var $;return($=k())!=null&&$.showPrompts()?"Hide prompts":"Inspect prompts"}),Ao()]}})}}),null),e.insert(F,e.createComponent(p.Button,{variant:"neutral",icon:"close",get onClick(){return g.close},get children(){return["Close",St()]}}),null),e.insert(F,e.createComponent(o.Show,{get when(){var $;return((($=k())==null?void 0:$.checkedCount())??0)>0},get fallback(){return e.createComponent(o.Show,{get when(){var $;return(($=k())==null?void 0:$.viewMode())==="sessions"},get children(){return e.createComponent(p.Button,{variant:"contrast",icon:"arrow-up-right",get disabled(){var $;return!(($=k())!=null&&$.selectedItem())},onClick:()=>{var $;return($=k())==null?void 0:$.openSelected()},get children(){return["Open session",at()]}})}})},get children(){return e.createComponent(p.Button,{variant:"contrast",icon:"arrow-up-right",onClick:()=>{var $;return($=k())==null?void 0:$.openChecked()},get children(){return["Open ",e.memo(()=>{var $;return($=k())==null?void 0:$.checkedCount()})," selected",at()]}})}}),null),S})()},get children(){return e.createComponent(hn,{variant:"dialog",initialView:n,initialBookmarkDraft:s,get onRequestClose(){return g.close},registerInlineTrigger:S=>{Ge=S},renderFooterActions:S=>_(()=>S)})}})});je=h},[Ut,bn]=o.createSignal(null),kn=()=>{var p;const n=document.querySelectorAll("main");for(const h of n){const g=h.parentElement;if(g&&g.classList.contains("flex-row")){g!==Ut()&&bn(g);return}}const s=(p=n[0])==null?void 0:p.parentElement;s&&s!==Ut()&&bn(s)},yn=new MutationObserver(()=>kn());yn.observe(document.body,{childList:!0,subtree:!0}),kn(),o.onCleanup(()=>yn.disconnect());const ps=n=>{n.preventDefault();const s=n.clientX,p=i.stores.explorer.value.width,h=k=>{const _=Math.min(640,Math.max(260,p+(k.clientX-s)));i.stores.explorer.update(S=>{S.width=_})},g=()=>{window.removeEventListener("mousemove",h,!0),window.removeEventListener("mouseup",g,!0)};window.addEventListener("mousemove",h,!0),window.addEventListener("mouseup",g,!0)},_t=()=>{i.stores.explorer.update(n=>{n.open=!n.open})};i.add(re.Slot,{at:"window.bottom",render:()=>[e.createComponent(o.Show,{get when(){return e.memo(()=>!i.dialogs.active())()?lt():null},keyed:!0,children:n=>pn(n)}),e.createComponent(o.Show,{get when(){return Ut()},keyed:!0,children:n=>e.createComponent(e.Portal,{mount:n,ref:s=>{s.className="oss-portal-left"},get children(){return e.createComponent(o.Show,{get when(){return i.stores.explorer.value.open},get fallback(){return(()=>{var s=Ko();return s.$$click=_t,e.insert(s,e.createComponent(i.ui.Icon,{name:"chevron-double-right",size:"small"})),s})()},get children(){var s=To(),p=s.firstChild,h=p.firstChild,g=h.firstChild,k=g.firstChild,_=g.nextSibling,S=p.nextSibling;return e.insert(g,e.createComponent(i.ui.Icon,{name:"calendar",size:"small"}),k),e.insert(_,e.createComponent(i.ui.IconButton,{icon:"outline-expand",label:"Open full dialog (Ctrl+Shift+K)",size:"small",variant:"ghost",onClick:()=>Ye("sessions")}),null),e.insert(_,e.createComponent(i.ui.IconButton,{icon:"chevron-left",label:"Collapse explorer (Ctrl+Shift+E)",size:"small",variant:"ghost",onClick:_t}),null),e.insert(p,e.createComponent(hn,{variant:"pane",registerInlineTrigger:D=>{ct=D}}),null),S.$$mousedown=ps,e.effect(D=>e.setStyleProperty(s,"width",`${Math.min(640,Math.max(260,i.stores.explorer.value.width))}px`)),s}})}})})]}),i.add(re.Command,()=>({id:"inspect-current-session",title:"Inspect prompts of current session",description:"View and search all user prompts sent in the active session",keywords:"prompts inspect current session history",section:"session",bind:"alt+i",editable:!0,enabled:!!i.sessions.current(),run:()=>vn()})),i.add(re.Command,()=>({id:"toggle-explorer",title:"Toggle left session explorer",description:"Show or collapse the persistent left YY/MM/DD session explorer pane",keywords:"sidebar explorer left pane tree sessions",section:"navigation",bind:"mod+shift+e",featured:!0,run:_t})),i.add(re.Command,()=>({id:"search",title:"Search all sessions & prompts",description:"Full-text search across all past sessions, user prompts, and bookmarked tab groups",keywords:"history past sessions prompts search fts unfinished",section:"navigation",bind:"mod+shift+k",slash:{name:"history"},featured:!0,run:()=>Ye("sessions")})),i.add(re.Command,()=>({id:"bookmark-open-tabs",title:"Bookmark open sessions as tab group",description:"Save all currently open session tabs into a named Chrome-style tab group",keywords:"bookmark tab group save open sessions",section:"navigation",run:()=>Ye("bookmarks",ne())})),i.add(re.Command,()=>({id:"open-bookmark-group",title:"Bookmarked tab groups (open or create)",description:"Open, create, rename, or manage saved Chrome-style tab groups",keywords:"bookmark tab group open create restore",section:"navigation",bind:"mod+shift+b",run:()=>{const n=i.stores.bookmarks.value.groups;Ye("bookmarks",n.length===0?ne():void 0)}})),i.add(re.TitlebarItem,()=>({id:"explorer",icon:"layout-left",label:i.stores.explorer.value.open?"Hide explorer":"Explorer",title:"Toggle left session explorer pane (Ctrl+Shift+E)",pressed:i.stores.explorer.value.open,run:_t})),i.add(re.TitlebarItem,()=>({id:"search",icon:"magnifying-glass",label:Ke().size>0?`All sessions (${Ke().size} tabs)`:"All sessions",title:"Search all past sessions, prompts & bookmarked tab groups (Ctrl+Shift+K)",run:()=>Ye(Ke().size>0?"openTabs":"sessions")}))},main(i){if(process.platform==="darwin")return;const A=Re.Menu.getApplicationMenu(),V=Re.Menu.buildFromTemplate([{label:"View",submenu:[{role:"reload",accelerator:"Ctrl+R"},{role:"toggleDevTools",accelerator:"Ctrl+Shift+I"},{role:"togglefullscreen",accelerator:"F11"}]}]);Re.Menu.setApplicationMenu(V);const Y=new Map,O=j=>{if(j.isDestroyed()||Y.has(j))return;j.setMenuBarVisibility(!1);const G=(ze,pe)=>{pe.control&&!pe.meta&&!pe.alt&&!pe.shift&&pe.key.toLowerCase()==="w"&&j.webContents.setIgnoreMenuShortcuts(!0)};j.webContents.on("before-input-event",G),Y.set(j,()=>{j.isDestroyed()||j.webContents.off("before-input-event",G)})};for(const j of Re.BrowserWindow.getAllWindows())O(j);const te=(j,G)=>O(G);Re.app.on("browser-window-created",te),i.log.write("info","opencode-san main: disabled Electron default Ctrl+W window-close accelerator"),i.onCleanup(()=>{Re.app.off("browser-window-created",te);for(const j of Y.values())j();Y.clear(),Re.Menu.setApplicationMenu(A)})}});e.delegateEvents(["contextmenu","click","keydown","mousedown"]);exports.default=Go;
