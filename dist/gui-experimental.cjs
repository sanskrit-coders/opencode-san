"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),F=require("effect"),Fe=require("electron"),o=require("solid-js"),oe=require("@opencode/plugin/gui"),vs=require("@opencode/plugin/rpc"),St=vs.Rpc.define({id:"opencode-san.session-search",methods:{search:{input:{type:"object",properties:{query:{type:"string"},directory:{type:"string"},includeArchived:{type:"boolean"},includeEphemeral:{type:"boolean"},onlySessionIds:{type:"array",items:{type:"string"}},excludeSessionIds:{type:"array",items:{type:"string"}},limit:{type:"integer"},offset:{type:"integer"}},required:["query"],additionalProperties:!1},output:{type:"object",properties:{total:{type:"integer"},indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},items:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},title:{type:"string"},directory:{type:"string"},timeCreated:{type:"integer"},timeUpdated:{type:"integer"},archived:{type:"boolean"},outcome:{type:"string"},lastModel:{type:"string"},matchSource:{type:"string"},snippet:{type:"string"},promptCount:{type:"integer"}},required:["sessionId","title","directory","timeCreated","timeUpdated","archived","outcome","lastModel","matchSource","snippet","promptCount"],additionalProperties:!1}}},required:["total","indexedSessions","indexedPrompts","items"],additionalProperties:!1}},prompts:{input:{type:"object",properties:{sessionId:{type:"string"}},required:["sessionId"],additionalProperties:!1},output:{type:"object",properties:{sessionId:{type:"string"},prompts:{type:"array",items:{type:"object",properties:{messageId:{type:"string"},timeCreated:{type:"integer"},text:{type:"string"}},required:["messageId","timeCreated","text"],additionalProperties:!1}}},required:["sessionId","prompts"],additionalProperties:!1}},refresh:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},syncedMs:{type:"integer"}},required:["indexedSessions","indexedPrompts","syncedMs"],additionalProperties:!1}},findUnfinished:{input:{type:"object",properties:{excludeSessionIds:{type:"array",items:{type:"string"}},directory:{type:"string"},includeArchived:{type:"boolean"},limit:{type:"integer"}},additionalProperties:!1},output:{type:"object",properties:{scanned:{type:"integer"},model:{type:"string"},matches:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},reason:{type:"string"}},required:["sessionId","reason"],additionalProperties:!1}}},required:["scanned","model","matches"],additionalProperties:!1}}},events:{}});var bs=e.template("<div class=oss-ctx-sep>"),ks=e.template("<div class=oss-ctx-label>Add to tab group"),ys=e.template("<button type=button class=oss-ctx-item><span>Open "),xs=e.template("<button type=button class=oss-ctx-item><span>Close <!> open tab(s)"),ws=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label> <!> selected</div><button type=button class=oss-ctx-item><span>Bookmark to new tab group…</span></button><div class=oss-ctx-sep></div><button type=button class=oss-ctx-item><span>"),Cs=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px;overflow:hidden><span class=oss-dot></span><span style=overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span></span><span style=opacity:0.6;font-size:11px>"),Ss=e.template("<span class=oss-kbd>Alt+1"),$s=e.template("<span class=oss-kbd>Alt+2"),_s=e.template("<span class=oss-kbd>Alt+3"),Is=e.template("<span class=oss-kbd>Alt+B"),Gn=e.template("<span class=oss-kbd>Alt+U"),Ds=e.template("<span class=oss-kbd>Alt+S"),zs=e.template("<span class=oss-kbd>Alt+P"),Ms=e.template("<span class=oss-kbd>Alt+H"),Ps=e.template("<span class=oss-kbd>Alt+E"),As=e.template("<span class=oss-kbd>Ctrl+R"),Bs=e.template("<div class=oss-toolbar><div class=oss-search-wrap></div><div class=oss-controls>"),it=e.template("<span class=oss-kbd>Enter"),Un=e.template("<span class=oss-kbd>Alt+G"),Ts=e.template("<span class=oss-kbd>Alt+M"),Ks=e.template("<span class=oss-kbd>Alt+T"),Yn=e.template("<span class=oss-kbd>Alt+0"),Wn=e.template("<div class=oss-bulk-bar><span><strong></strong> selected"),Hn=e.template("<span class=oss-kbd>Ctrl+A"),Es=e.template("<div class=oss-meta-bar><span></span><div style=display:flex;align-items:center;gap:6px>"),Ls=e.template("<span class=oss-kbd>Alt+L"),Rs=e.template("<div class=oss-footer-row>"),qs=e.template("<div class=oss-preview-list>"),Ns=e.template("<div class=oss-preview><div style=font-size:12px;font-weight:600>"),Os=e.template("<div class=oss-body><div class=oss-list tabindex=-1>"),Fs=e.template("<div class=oss-meta-bar><span>Select multiple &amp; <strong>right-click</strong> to bookmark into a group."),Xn=e.template("<span class=oss-kbd>Alt+C"),Vn=e.template("<div class=oss-list tabindex=-1>"),js=e.template("<div tabindex=-1><div class=oss-nav-tabs><div class=oss-nav-pills>"),Et=e.template("<span class=oss-kbd>Esc"),Gs=e.template("<div class=oss-inline-box><span style=font-size:12px;font-weight:600>Save <!> session(s):</span><div class=oss-inline-input-wrap>"),Us=e.template("<div class=oss-llm-bar><span>LLM: <strong></strong> unfinished (<!> scanned)"),Ys=e.template("<div class=oss-empty>Failed: "),tn=e.template("<div class=oss-empty>"),Ws=e.template("<div class=oss-empty>No sessions matched the current filter."),nn=e.template("<div class=oss-tree-children>"),Jn=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label>/</span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),Hs=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><input type=checkbox class=oss-check><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label></span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),Qn=e.template('<span class=oss-active-icon title="Running right now"><span class="oss-dot oss-dot-running">'),Xs=e.template('<span class=oss-active-icon title="Needs approval or input"><span class="oss-dot oss-dot-attention">'),Zn=e.template('<span class=oss-active-icon title="Current active tab"><span class="oss-dot oss-dot-open">'),Vs=e.template('<span class=oss-active-icon title="Open in a tab"><span class="oss-dot oss-dot-open">'),Js=e.template('<span class="oss-badge oss-badge-running">running'),Qs=e.template('<span class="oss-badge oss-badge-attention">needs input'),es=e.template('<span class="oss-badge oss-badge-open">current'),Zs=e.template('<span class="oss-badge oss-badge-open">open'),ts=e.template('<span class="oss-badge oss-badge-model">'),eo=e.template("<span class=oss-badge>archived"),to=e.template("<span class=oss-badge>failed"),no=e.template("<div class=oss-snippet>"),so=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div><span class=oss-row-date></span></div><div class=oss-row-sub><span class=oss-dir></span><span class=oss-badge>p</span></div></button><div class=oss-row-actions><button type=button><span>"),oo=e.template('<span class="oss-badge oss-badge-llm">LLM: '),ro=e.template("<div class=oss-empty>No user prompts recorded."),io=e.template("<div class=oss-prompt-card><div class=oss-prompt-time></div><div>"),ao=e.template("<div class=oss-empty>No session tabs currently open."),lo=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div></div><div class=oss-row-sub><span class=oss-dir></span></div></button><div class=oss-row-actions><button type=button><span>"),co=e.template('<div class=oss-empty>No bookmarked tab groups yet. Click "Bookmark" above, or select rows and right-click.'),po=e.template("<span class=oss-kbd>Shift+Enter"),uo=e.template("<span class=oss-kbd>Alt+="),mo=e.template("<span class=oss-kbd>F2"),fo=e.template("<span class=oss-kbd>Del"),go=e.template("<div class=oss-inline-box><div class=oss-inline-input-wrap>"),ho=e.template('<div class=oss-group-card><div class=oss-group-hdr><div class=oss-group-title-row><button type=button class=oss-group-pill title="Cycle group color"></button><strong style=font-size:13px></strong><span class=oss-badge></span></div><div style=display:flex;gap:4px;flex-wrap:wrap></div></div><div class=oss-group-items>'),vo=e.template("<div class=oss-group-item><button type=button class=oss-group-item-btn><span style=font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span><span class=oss-dir style=font-size:10.5px;opacity:0.65>"),bo=e.template("<div class=oss-root tabindex=-1><div class=oss-toolbar><div class=oss-search-wrap></div><span style=font-size:12px;opacity:0.7> / <!> prompts</span></div><div class=oss-preview-list>"),ko=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><div style=display:flex;gap:6px>"),yo=e.template("<div class=oss-empty>Failed to load prompts: "),xo=e.template("<div class=oss-empty>No matching prompts in this session."),wo=e.template("<div class=oss-prompt-card><div class=oss-prompt-time style=display:flex;justify-content:space-between;align-items:center><span>#<!> · </span></div><div>"),Co=e.template("<span class=oss-kbd>Alt+I"),So=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><span style=font-size:12px;opacity:0.68>↑/↓ navigate · ←/→ expand/collapse · Space check · Enter open · Ctrl+F find · Esc clear</span><div style=display:flex;gap:8px>"),$o=e.template('<aside class=oss-explorer-aside><div class=oss-explorer-inner><div class=oss-explorer-hdr><span class=oss-explorer-title><span>Session Explorer</span></span><div style=display:flex;align-items:center;gap:2px></div></div></div><div class=oss-explorer-resizer title="Drag to resize">'),_o=e.template('<button type=button class=oss-explorer-rail title="Expand left Session Explorer (Ctrl+Shift+E)">');const Io=`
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
.oss-root {
  display: flex;
  flex-direction: column;
  gap: 8px;
  height: min(74vh, 700px);
  min-height: 400px;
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
`,je=[{id:"blue",label:"Steel",hex:"#3b82f6"},{id:"green",label:"Sage",hex:"#22c55e"},{id:"orange",label:"Copper",hex:"#f97316"},{id:"purple",label:"Iris",hex:"#8b5cf6"},{id:"pink",label:"Rose",hex:"#ec4899"},{id:"amber",label:"Amber",hex:"#eab308"}];function sn(r){var K;return((K=je.find(J=>J.id===r))==null?void 0:K.hex)??je[0].hex}function Do(r){const K=je.findIndex(J=>J.id===r);return je[(K+1)%je.length].id}const zo=F.Schema.Struct({server:F.Schema.String,id:F.Schema.String}),Mo=F.Schema.Struct({server:F.Schema.String,id:F.Schema.String,title:F.Schema.String,directory:F.Schema.String}),Po=F.Schema.Struct({id:F.Schema.String,name:F.Schema.String,color:F.Schema.String,updatedAt:F.Schema.Number,sessions:F.Schema.Array(Mo)}),Ao=oe.Plugin.define({stores:{sessionTabs:oe.Store.global(F.Schema.Struct({open:F.Schema.Array(zo),activeId:F.Schema.String}),{open:[],activeId:""}),bookmarks:oe.Store.global(F.Schema.Struct({groups:F.Schema.Array(Po)}),{groups:[]}),doneSessions:oe.Store.global(F.Schema.Struct({ids:F.Schema.Array(F.Schema.String)}),{ids:[]}),explorer:oe.Store.global(F.Schema.Struct({open:F.Schema.Boolean,width:F.Schema.Number}),{open:!0,width:360})}});function ns(r){return String(r).padStart(2,"0")}function Bo(r){const K=new Map;for(const Q of r){const U=new Date(Q.timeUpdated||Q.timeCreated),fe=String(U.getFullYear()),G=fe.slice(-2),Y=ns(U.getMonth()+1),Me=ns(U.getDate()),ae=G,Ce=`${G}/${Y}`,Ge=`${G}/${Y}/${Me}`;let ne=K.get(ae);ne||(ne={yy:G,fullYear:fe,months:new Map,count:0},K.set(ae,ne)),ne.count++;let Se=ne.months.get(Ce);if(!Se){const Ee=U.toLocaleDateString(void 0,{month:"short"});Se={mm:Y,monthName:Ee,days:new Map,count:0},ne.months.set(Ce,Se)}Se.count++;let Ke=Se.days.get(Ge);if(!Ke){const Ee=U.toLocaleDateString(void 0,{weekday:"short"});Ke={dd:Me,weekday:Ee,items:[]},Se.days.set(Ge,Ke)}Ke.items.push(Q)}const J=[];for(const[Q,U]of K){const fe=[];for(const[G,Y]of U.months){const Me=[];for(const[ae,Ce]of Y.days)Me.push({key:ae,dd:Ce.dd,weekday:Ce.weekday,items:Ce.items});fe.push({key:G,mm:Y.mm,monthName:Y.monthName,days:Me,count:Y.count})}J.push({key:Q,yy:U.yy,fullYear:U.fullYear,months:fe,count:U.count})}return J}function Lt(r){if(!r)return"";const K=new Date(r),J=new Date;return K.getFullYear()===J.getFullYear()&&K.getMonth()===J.getMonth()&&K.getDate()===J.getDate()?K.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):K.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function Rt(r){return r.replace(/^\/home\/[^/]+/,"~")}function ss(r){if(!r)return"";const K=r.indexOf("/");return K>=0?r.slice(K+1):r}const To=oe.Plugin.define({...Ao,setup(r){r.add(oe.Style,Io);const K=()=>r.servers.list().find(n=>{var s;return(s=r.servers.get(n))==null?void 0:s.builtin})??"sidecar",J=o.createMemo(()=>new Set(r.stores.doneSessions.value.ids)),Q=n=>J().has(n),U=(n,s)=>{n.length!==0&&r.stores.doneSessions.update(d=>{const g=new Set(d.ids);for(const f of n)s?g.add(f):g.delete(f);d.ids=[...g]})};let fe=!1,G="";o.createEffect(()=>{if(!r.layout.ready()||!r.stores.sessionTabs.ready()||r.servers.list().length===0)return;const s=r.tabs.list();if(!fe){fe=!0;const b=r.stores.sessionTabs.value;if(b.open.length>0){const I=new Set(s.map(D=>{var q;return(q=D.session)==null?void 0:q.id}).filter(D=>!!D)),C=K();for(const D of b.open){if(I.has(D.id))continue;const q=r.servers.get(D.server)?D.server:C;r.tabs.open({server:q,id:D.id},{focus:b.activeId===D.id})}return}}const d=[];let g="";for(const b of s)b.session&&(d.push({server:b.session.server.id,id:b.session.id}),b.active&&(g=b.session.id));const f=JSON.stringify({open:d,activeId:g});f!==G&&(G=f,r.stores.sessionTabs.set({open:d,activeId:g}))});const Y=(n,s=!1)=>{if(n.length===0)return;const d=K();if(s){const g=new Set(n.map(f=>f.id));for(const f of r.tabs.list())f.session&&!g.has(f.session.id)&&r.tabs.close(f.key)}n.forEach((g,f)=>{const b=g.server&&r.servers.get(g.server)?g.server:d;r.tabs.open({server:b,id:g.id},{focus:f===n.length-1})})},Me=o.createMemo(()=>{const n=new Set;for(const s of r.tabs.list())s.session&&n.add(s.session.id);return n}),ae=n=>{const s=Me();let d=0;for(const g of n)s.has(g.id)&&d++;return d},Ce=n=>{const s=new Set(n.sessions.map(g=>g.id));let d=0;for(const g of r.tabs.list())g.session&&s.has(g.session.id)&&(r.tabs.close(g.key),d++);r.toast.show({variant:d>0?"success":"default",title:d>0?`Closed ${d} tab(s) from "${n.name}"`:`No open tabs in "${n.name}"`})},Ge=n=>{var g,f,b,I,C;if(!n.session)return;const s=((g=r.servers.get(n.session.server.id))==null?void 0:g.data)??((f=r.servers.get(K()))==null?void 0:f.data),d=s==null?void 0:s.session.get(n.session.id);return{server:n.session.server.id,id:n.session.id,title:((b=d==null?void 0:d.title)==null?void 0:b.trim())||n.session.id,directory:((I=n.session.location)==null?void 0:I.directory)||((C=d==null?void 0:d.location)==null?void 0:C.directory)||""}},ne=()=>{const n=[],s=new Set;for(const d of r.tabs.list()){const g=Ge(d);!g||s.has(g.id)||(s.add(g.id),n.push(g))}return n},Se=n=>{if(n.length===0)return"Tab group";const s=new Set(n.map(d=>d.directory).filter(Boolean));if(s.size===1){const g=[...s][0].split("/").filter(Boolean).pop();if(g)return g}return n[0].title.slice(0,40)||"Tab group"},Ke=(n,s)=>{const d=n.trim();if(!d||s.length===0)return!1;const g=je[r.stores.bookmarks.value.groups.length%je.length].id,f={id:`grp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:d,color:g,updatedAt:Date.now(),sessions:s.map(b=>({...b}))};return r.stores.bookmarks.update(b=>{b.groups.unshift(f)}),r.toast.show({variant:"success",title:`Saved tab group "${f.name}"`,description:`${s.length} session${s.length===1?"":"s"}`}),!0},Ee=(n,s)=>{if(s.length===0)return;let d="",g=0;r.stores.bookmarks.update(f=>{const b=f.groups.find(C=>C.id===n);if(!b)return;d=b.name;const I=new Set(b.sessions.map(C=>C.id));for(const C of s)I.has(C.id)||(b.sessions.push({...C}),I.add(C.id),g++);b.updatedAt=Date.now()}),d&&r.toast.show({variant:"success",title:`Updated "${d}"`,description:g>0?`Added ${g} session(s)`:"All selected sessions were already in this group"})},[at,qt]=o.createSignal(null),Pe=()=>qt(null);let Ue,Ye,lt;const on=n=>{const s=r.stores.bookmarks.value.groups,d=n.sessions.length,g=n.sessions.every(I=>Q(I.id)),f=Math.min(n.x,Math.max(8,window.innerWidth-270)),b=Math.min(n.y,Math.max(8,window.innerHeight-320));return(()=>{var I=ws(),C=I.firstChild,D=C.firstChild,q=D.nextSibling;q.nextSibling;var x=C.nextSibling;x.firstChild;var Z=x.nextSibling,X=Z.nextSibling,Xe=X.firstChild;return I.$$contextmenu=N=>N.preventDefault(),e.setStyleProperty(I,"left",`${f}px`),e.setStyleProperty(I,"top",`${b}px`),e.insert(C,d,D),e.insert(C,d===1?"session":"sessions",q),x.$$click=()=>{const N=n.sessions,W=n.onDone;Pe(),n.source==="dialog"&&r.dialogs.active()&&Ye?Ye(N,W):(n.source==="pane"||r.stores.explorer.value.open)&&lt?lt(N,W):(He("bookmarks",N),W==null||W())},e.insert(x,e.createComponent(r.ui.Icon,{name:"plus",size:"small"}),null),e.insert(I,e.createComponent(o.Show,{get when(){return s.length>0},get children(){return[bs(),ks(),e.createComponent(o.For,{each:s,children:N=>(()=>{var W=Cs(),H=W.firstChild,$e=H.firstChild,ye=$e.nextSibling,Ae=H.nextSibling;return W.$$click=()=>{var _e;Ee(N.id,n.sessions),(_e=n.onDone)==null||_e.call(n),Pe()},e.insert(ye,()=>N.name),e.insert(Ae,()=>N.sessions.length),e.effect(_e=>e.setStyleProperty($e,"background",sn(N.color))),W})()})]}}),Z),e.insert(I,e.createComponent(o.Show,{get when(){return n.showOpenAction},get children(){var N=ys(),W=N.firstChild;return W.firstChild,N.$$click=()=>{var H;Y(n.sessions,!1),(H=n.onDone)==null||H.call(n),Pe()},e.insert(W,d>1?`${d} sessions`:"session",null),N}}),X),e.insert(I,e.createComponent(o.Show,{get when(){return e.memo(()=>!!(n.showCloseTabsAction&&n.tabKeys))()&&n.tabKeys.length>0},get children(){var N=xs(),W=N.firstChild,H=W.firstChild,$e=H.nextSibling;return $e.nextSibling,N.$$click=()=>{var ye;for(const Ae of n.tabKeys??[])r.tabs.close(Ae);(ye=n.onDone)==null||ye.call(n),Pe()},e.insert(W,()=>n.tabKeys.length,$e),N}}),X),X.$$click=()=>{U(n.sessions.map(N=>N.id),!g),Pe()},e.insert(Xe,g?"Mark as To be continued":"Mark as Done"),I})()},[Le,We]=o.createSignal(new Set);let ct;o.createEffect(()=>{const n=Le();document.querySelectorAll("[data-titlebar-tab-slot][data-tab-key]").forEach(d=>{const g=d.dataset.tabKey;g&&n.has(g)?d.setAttribute("data-oss-tab-selected","true"):d.removeAttribute("data-oss-tab-selected")})});const rn=n=>{var d;const s=n.target;at()&&!((d=s==null?void 0:s.closest)!=null&&d.call(s,".oss-ctx-menu"))&&Pe()},an=n=>{var f,b,I;if(n.button!==0)return;const s=n.target,d=(f=s==null?void 0:s.closest)==null?void 0:f.call(s,"[data-titlebar-tab-slot][data-tab-key]");if(!d){Le().size>0&&!((b=s==null?void 0:s.closest)!=null&&b.call(s,".oss-ctx-menu"))&&We(new Set);return}const g=d.dataset.tabKey;if(g)if(n.ctrlKey||n.metaKey)n.preventDefault(),n.stopPropagation(),We(C=>{const D=new Set(C);return D.has(g)?D.delete(g):D.add(g),D}),ct=g;else if(n.shiftKey){n.preventDefault(),n.stopPropagation();const C=r.tabs.list().map(Z=>Z.key),D=ct??((I=r.tabs.list().find(Z=>Z.active))==null?void 0:I.key)??g,q=C.indexOf(D),x=C.indexOf(g);if(q!==-1&&x!==-1){const[Z,X]=q<=x?[q,x]:[x,q];We(new Set(C.slice(Z,X+1)))}else We(new Set([g]));ct=g}else Le().size>0&&We(new Set),ct=g},ln=n=>{var q;const s=n.target,d=(q=s==null?void 0:s.closest)==null?void 0:q.call(s,"[data-titlebar-tab-slot][data-tab-key]");if(!d)return;const g=d.dataset.tabKey;if(!g)return;const f=Le(),b=f.size>0&&f.has(g)?[...f]:n.ctrlKey||n.metaKey||n.shiftKey?[g]:[];if(b.length===0)return;const I=new Map(r.tabs.list().map(x=>[x.key,x])),C=[],D=[];for(const x of b){const Z=I.get(x),X=Z?Ge(Z):void 0;X&&(C.push(X),D.push(x))}C.length!==0&&(n.preventDefault(),n.stopPropagation(),qt({x:n.clientX,y:n.clientY,source:"tabbar",sessions:C,tabKeys:D,showCloseTabsAction:!0,onDone:()=>We(new Set)}))},cn=n=>{n.key==="Escape"&&at()&&Pe()};document.addEventListener("pointerdown",rn,!0),document.addEventListener("click",an,!0),document.addEventListener("contextmenu",ln,!0),document.addEventListener("keydown",cn,!0),o.onCleanup(()=>{document.removeEventListener("pointerdown",rn,!0),document.removeEventListener("click",an,!0),document.removeEventListener("contextmenu",ln,!0),document.removeEventListener("keydown",cn,!0)});function dn(n){var zn,Mn;const s=r.ui,d=n.variant==="dialog",g=()=>{var t;return(t=r.sessions.current())==null?void 0:t.directory},[f,b]=o.createSignal(n.initialView??"sessions"),[I,C]=o.createSignal(""),[D,q]=o.createSignal(!1),[x,Z]=o.createSignal(!1),[X,Xe]=o.createSignal("tbc"),[N,W]=o.createSignal(500),[H,$e]=o.createSignal(null),[ye,Ae]=o.createSignal(!0),[_e,Re]=o.createSignal(!1),[de,dt]=o.createSignal(!1),[xe,B]=o.createSignal(null),[re,ge]=o.createSignal(null),[se,Ie]=o.createSignal(void 0),[De,le]=o.createSignal(void 0),[we,he]=o.createSignal(void 0),[z,O]=o.createSignal(new Set),[pt,Ve]=o.createSignal(void 0),[ut,mt]=o.createSignal(!1),[Ot,gn]=o.createSignal(!1),[hn,Ft]=o.createSignal([]),[rs,Je]=o.createSignal({}),[jt,vn]=o.createSignal("auto"),[bn,ft]=o.createSignal(n.initialBookmarkDraft&&n.initialBookmarkDraft.length>0?{sessions:n.initialBookmarkDraft}:null),[Gt,kn]=o.createSignal(n.initialBookmarkDraft&&n.initialBookmarkDraft.length>0?Se(n.initialBookmarkDraft):""),[yn,Qe]=o.createSignal(null),[Ut,Yt]=o.createSignal("");let pe,M,gt,qe=null,_t=0,It=0;const is=()=>{queueMicrotask(()=>{const t=gt==null?void 0:gt.querySelector("input");t==null||t.focus({preventScroll:!0}),t==null||t.select()})},Ze=(t,i)=>{if(t.length===0){r.toast.show({variant:"default",title:"No sessions selected to bookmark"});return}kn(Se(t)),ft({sessions:t,onSaved:i}),is()};(zn=n.registerInlineTrigger)==null||zn.call(n,Ze),o.onCleanup(()=>{d&&Ye===Ze?Ye=void 0:!d&&lt===Ze&&(lt=void 0)});const as=o.createMemo(()=>{var l;const t=r.servers.get(K()),i=t==null?void 0:t.data,h=new Set,v=new Set;if(i){for(const p of i.session.active())h.add(i.session.root(p));for(const p of i.session.permission.sessions())v.add(i.session.root(p));for(const p of i.session.form.sessions())v.add(i.session.root(p))}const a=new Set;let m;for(const p of r.tabs.list()){const S=(l=p.session)==null?void 0:l.id;if(!S)continue;const k=i?i.session.root(S):S;a.add(k),p.active&&(m=k)}return{runningRoots:h,attentionRoots:v,openTabs:a,focusedSessionId:m}}),xn=t=>{const i=as();return i.attentionRoots.has(t)?"attention":i.runningRoots.has(t)?"running":i.focusedSessionId===t?"focused":i.openTabs.has(t)?"open":"idle"},Be=o.createMemo(()=>{var t;return((t=H())==null?void 0:t.items)??[]}),Dt=o.createMemo(()=>Bo(Be())),ee=o.createMemo(()=>r.stores.bookmarks.value.groups),V=o.createMemo(()=>{var v;const t=K(),i=(v=r.servers.get(t))==null?void 0:v.data,h=[];for(const a of r.tabs.list()){const m=Ge(a);if(!m)continue;const l=i==null?void 0:i.session.get(m.id),p=l==null?void 0:l.model,S=p?`${p.providerID}/${p.id}`:"";h.push({tabKey:a.key,session:m,active:a.active,lastModel:S})}return h}),ls=o.createMemo(()=>{const t=new Set,i=Dt();if(i.length===0)return t;const h=i[0];if(t.add(h.key),h.months.length>0){const v=h.months[0];t.add(v.key);for(const a of v.days.slice(0,2))t.add(a.key)}return t}),ue=t=>{const i=rs()[t];if(i!==void 0)return i;if(I().trim().length>0||xe()!==null)return!0;const h=jt();return h==="expanded"?!0:h==="collapsed"?!1:ls().has(t)},zt=t=>{const i=!ue(t);Je(h=>({...h,[t]:i}))},Ne=o.createMemo(()=>{const t=[];for(const i of Dt())if(ue(i.key)){for(const h of i.months)if(ue(h.key))for(const v of h.days)ue(v.key)&&t.push(...v.items)}return t}),et=o.createMemo(()=>{const t=se(),i=Ne();return(t?i.find(h=>h.sessionId===t):void 0)??i[0]??Be()[0]}),Wt=o.createMemo(()=>{const t=z(),i=K();return f()==="openTabs"?V().filter(h=>t.has(h.session.id)).map(h=>h.session):Be().filter(h=>t.has(h.sessionId)).map(h=>({server:i,id:h.sessionId,title:h.title,directory:h.directory}))}),tt=(t,i=!1)=>{const h=f()==="openTabs"?V().map(a=>a.session.id):Ne().map(a=>a.sessionId),v=pt();if(i&&v&&v!==t){const a=h.indexOf(v),m=h.indexOf(t);if(a!==-1&&m!==-1){const[l,p]=a<=m?[a,m]:[m,a];O(S=>{const k=new Set(S);for(const T of h.slice(l,p+1))k.add(T);return k}),Ve(t);return}}O(a=>{const m=new Set(a);return m.has(t)?m.delete(t):m.add(t),m}),Ve(t)},ht=t=>{t.length!==0&&O(i=>{const h=new Set(i);if(t.every(a=>h.has(a)))for(const a of t)h.delete(a);else for(const a of t)h.add(a);return h})},wn=async(t,i,h,v,a,m,l)=>{var S;const p=++_t;Ae(!0),ge(null);try{const k=g(),T=m?[...m.reasons.keys()]:v==="done"?a:void 0,L=!m&&v==="tbc"?a:void 0,E=await r.client.rpc(St).search({query:t,directory:i&&k?k:void 0,includeArchived:h,onlySessionIds:T,excludeSessionIds:L,limit:l,offset:0});if(p!==_t)return;$e(E),(!se()||!E.items.some(R=>R.sessionId===se()))&&Ie((S=E.items[0])==null?void 0:S.sessionId)}catch(k){if(p!==_t)return;ge(k instanceof Error?k.message:String(k))}finally{p===_t&&Ae(!1)}};let Ht;o.createEffect(()=>{const t=I(),i=D(),h=x(),v=X(),a=r.stores.doneSessions.value.ids,m=xe(),l=N();r.tabs.list().length,clearTimeout(Ht),Ht=setTimeout(()=>{wn(t,i,h,v,a,m,l)},t?110:0)}),o.onCleanup(()=>clearTimeout(Ht)),o.createEffect(()=>{const t=ut(),i=et();if(!t||!i||f()!=="sessions"){Ft([]);return}const h=++It;gn(!0),r.client.rpc(St).prompts({sessionId:i.sessionId}).then(v=>{if(h!==It)return;Ft(v.prompts)}).catch(()=>{h===It&&Ft([])}).finally(()=>{h===It&&gn(!1)})});const Xt=t=>{var h;const i=t??et();i&&(Y([{id:i.sessionId}]),(h=n.onRequestClose)==null||h.call(n))},Vt=()=>{var i;const t=Wt();t.length!==0&&(Y(t),d||O(new Set),(i=n.onRequestClose)==null||i.call(n))},Jt=()=>{const t=Wt();t.length!==0&&Ze(t,()=>O(new Set))},Cn=async()=>{Re(!0);try{await r.client.rpc(St).refresh({}),await wn(I(),D(),x(),X(),r.stores.doneSessions.value.ids,xe(),N())}finally{Re(!1)}},Sn=async()=>{dt(!0),ge(null);try{const t=g(),i=await r.client.rpc(St).findUnfinished({excludeSessionIds:r.stores.doneSessions.value.ids,directory:D()&&t?t:void 0,includeArchived:x(),limit:120}),h=new Map;for(const v of i.matches)h.set(v.sessionId,v.reason);B({scanned:i.scanned,model:i.model,reasons:h}),b("sessions")}catch(t){ge(t instanceof Error?t.message:String(t))}finally{dt(!1)}},$n=(t,i,h)=>{t.preventDefault(),t.stopPropagation();const v=z();let a,m;v.size>0&&v.has(i.id)?(a=Wt(),f()==="openTabs"&&(m=V().filter(l=>v.has(l.session.id)).map(l=>l.tabKey))):(a=[i],h&&(m=[h])),qt({x:t.clientX,y:t.clientY,source:d?"dialog":"pane",sessions:a,tabKeys:m,showOpenAction:f()==="sessions",showCloseTabsAction:f()==="openTabs",onDone:()=>O(new Set)})},_n=o.createMemo(()=>{const t=[];for(const i of Dt()){const h=`node:${i.key}`,v=i.months.flatMap(m=>m.days.flatMap(l=>l.items.map(p=>p.sessionId))),a=i.months[0]?`node:${i.months[0].key}`:void 0;if(t.push({navId:h,kind:"node",nodeKey:i.key,parentNavId:void 0,firstChildNavId:a,sessionIds:v}),!!ue(i.key))for(const m of i.months){const l=`node:${m.key}`,p=m.days.flatMap(k=>k.items.map(T=>T.sessionId)),S=m.days[0]?`node:${m.days[0].key}`:void 0;if(t.push({navId:l,kind:"node",nodeKey:m.key,parentNavId:h,firstChildNavId:S,sessionIds:p}),!!ue(m.key))for(const k of m.days){const T=`node:${k.key}`,L=k.items.map(R=>R.sessionId),E=k.items[0]?`ses:${k.items[0].sessionId}`:void 0;if(t.push({navId:T,kind:"node",nodeKey:k.key,parentNavId:l,firstChildNavId:E,sessionIds:L}),!!ue(k.key))for(const R of k.items)t.push({navId:`ses:${R.sessionId}`,kind:"session",sessionId:R.sessionId,parentNavId:T,sessionIds:[R.sessionId]})}}}return t}),Mt=o.createMemo(()=>new Map(_n().map(t=>[t.navId,t]))),Pt=o.createMemo(()=>f()==="sessions"?_n().map(t=>t.navId):f()==="openTabs"?V().map(t=>`ses:${t.session.id}`):f()==="bookmarks"?ee().map(t=>`grp:${t.id}`):[]),Oe=t=>{var i;le(t),t.startsWith("ses:")?Ie(t.slice(4)):t.startsWith("grp:")&&he(t.slice(4)),(i=M==null?void 0:M.querySelector(`[data-nav-id="${t}"]`))==null||i.scrollIntoView({block:"nearest"})},nt=()=>{const t=De(),i=Pt();if(t&&i.includes(t))return t;if(f()==="bookmarks"){const v=we();return v&&i.includes(`grp:${v}`)?`grp:${v}`:void 0}const h=se();return h&&i.includes(`ses:${h}`)?`ses:${h}`:void 0},cs=t=>{if(!M)return;const i=M.getBoundingClientRect(),v=Array.from(M.querySelectorAll("[data-nav-id]")).filter(p=>{const S=p.getBoundingClientRect();return S.bottom>i.top+6&&S.top<i.bottom-6});if(v.length===0)return;const a=v.filter(p=>{const S=p.getBoundingClientRect();return S.top>=i.top-2&&S.bottom<=i.bottom+2}),m=a.length>0?a:v,l=t==="first"?m[0]:m[m.length-1];return(l==null?void 0:l.getAttribute("data-nav-id"))??void 0},In=t=>{if(!t||!M)return!1;const i=M.querySelector(`[data-nav-id="${t}"]`);if(!i)return!1;const h=M.getBoundingClientRect(),v=i.getBoundingClientRect();return v.bottom>h.top+4&&v.top<h.bottom-4},Dn=t=>{const i=Pt();if(i.length===0)return;const h=document.activeElement;h&&(h.tagName==="INPUT"||h.tagName==="TEXTAREA")&&(M==null||M.focus({preventScroll:!0}));const v=nt(),a=t>0&&qe==="down"||t>0&&!In(v)?"first":t<0&&qe==="up"||t<0&&!In(v)?"last":null;if(qe=null,a){const p=cs(a);if(p){Oe(p);return}}const m=v?i.indexOf(v):-1,l=m===-1?t>0?0:i.length-1:(m+t+i.length)%i.length;Oe(i[l])},Qt=t=>{var m,l,p,S,k,T,L,E,R,ce,_,A;const i=t.target,h=(i==null?void 0:i.tagName)==="INPUT"&&i.type!=="checkbox"&&i.type!=="button",v=(i==null?void 0:i.tagName)==="TEXTAREA",a=h||v;if(t.key==="Escape"){if(at()){t.preventDefault(),t.stopPropagation(),Pe();return}if(bn()){t.preventDefault(),t.stopPropagation(),ft(null);return}if(yn()){t.preventDefault(),t.stopPropagation(),Qe(null);return}if(I().trim().length>0){t.preventDefault(),t.stopPropagation(),C("");return}return}if(!((m=i==null?void 0:i.closest)!=null&&m.call(i,".oss-inline-box"))){if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="f"){t.preventDefault(),t.stopPropagation();const u=pe==null?void 0:pe.querySelector(".oss-search-wrap input");u==null||u.focus(),u==null||u.select();return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="r"){t.preventDefault(),t.stopPropagation(),Cn();return}if(t.altKey&&!t.ctrlKey&&!t.metaKey){const u=t.key.toLowerCase();if(u==="1"){t.preventDefault(),t.stopPropagation(),O(new Set),b("sessions");return}if(u==="2"){t.preventDefault(),t.stopPropagation(),O(new Set),b("openTabs");return}if(u==="3"){t.preventDefault(),t.stopPropagation(),O(new Set),b("bookmarks");return}if(u==="w"){t.preventDefault(),t.stopPropagation(),O(new Set),b(c=>c==="sessions"?"openTabs":c==="openTabs"?"bookmarks":"sessions");return}if(u==="b"){t.preventDefault(),t.stopPropagation(),Ze(ne());return}if(u==="u"){t.preventDefault(),t.stopPropagation(),xe()?B(null):Sn();return}if(u==="l"&&f()==="sessions"){(((l=H())==null?void 0:l.total)??0)>Be().length&&(t.preventDefault(),t.stopPropagation(),W(c=>c+500));return}if(u==="s"){t.preventDefault(),t.stopPropagation(),Xe(c=>c==="tbc"?"all":c==="all"?"done":"tbc");return}if(u==="p"&&g()){t.preventDefault(),t.stopPropagation(),q(c=>!c);return}if(u==="h"){t.preventDefault(),t.stopPropagation(),Z(c=>!c);return}if(u==="e"){t.preventDefault(),t.stopPropagation(),Je({}),vn(c=>c==="expanded"?"collapsed":"expanded");return}if(u==="i"&&f()==="sessions"){if(t.preventDefault(),t.stopPropagation(),d)mt(c=>!c);else{const c=et();c&&pn({id:c.sessionId,title:c.title,directory:c.directory})}return}if(u==="g"&&z().size>0){t.preventDefault(),t.stopPropagation(),Jt();return}if(u==="m"&&z().size>0){t.preventDefault(),t.stopPropagation(),U([...z()],!0),O(new Set);return}if(u==="t"&&z().size>0){t.preventDefault(),t.stopPropagation(),U([...z()],!1),O(new Set);return}if(u==="c"){if(f()==="bookmarks"){const c=we()??((p=ee()[0])==null?void 0:p.id),$=ee().find(j=>j.id===c);$&&(t.preventDefault(),t.stopPropagation(),Ce($));return}if(f()==="openTabs"&&z().size>0){t.preventDefault(),t.stopPropagation();const c=z();for(const $ of V())c.has($.session.id)&&r.tabs.close($.tabKey);O(new Set);return}}if((u==="="||u==="+")&&f()==="bookmarks"){const c=we()??((S=ee()[0])==null?void 0:S.id),$=ee().find(j=>j.id===c);$&&(t.preventDefault(),t.stopPropagation(),Ee($.id,ne()));return}if(u==="0"&&z().size>0){t.preventDefault(),t.stopPropagation(),O(new Set);return}}if(t.key==="F2"&&f()==="bookmarks"){const u=we()??((k=ee()[0])==null?void 0:k.id),c=ee().find($=>$.id===u);c&&(t.preventDefault(),t.stopPropagation(),Qe(c.id),Yt(c.name));return}if(t.key==="Delete"&&!a&&f()==="bookmarks"){const u=we()??((T=ee()[0])==null?void 0:T.id),c=ee().find($=>$.id===u);c&&(t.preventDefault(),t.stopPropagation(),r.stores.bookmarks.update($=>{$.groups=$.groups.filter(j=>j.id!==c.id)}));return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="a"&&!a){const u=f()==="sessions"?Ne().map(c=>c.sessionId):f()==="openTabs"?V().map(c=>c.session.id):[];u.length>0&&(t.preventDefault(),t.stopPropagation(),ht(u));return}if(t.key==="ArrowLeft"&&!a&&f()==="sessions"){const u=nt(),c=u?Mt().get(u):void 0;if(!c)return;t.preventDefault(),t.stopPropagation(),c.kind==="node"&&c.nodeKey&&ue(c.nodeKey)?Je($=>({...$,[c.nodeKey]:!1})):c.parentNavId&&Oe(c.parentNavId);return}if(t.key==="ArrowRight"&&!a&&f()==="sessions"){const u=nt(),c=u?Mt().get(u):void 0;if(!c)return;t.preventDefault(),t.stopPropagation(),c.kind==="node"&&c.nodeKey&&(ue(c.nodeKey)?c.firstChildNavId&&Oe(c.firstChildNavId):Je($=>({...$,[c.nodeKey]:!0})));return}if(t.key==="PageDown"){if(M){t.preventDefault(),t.stopPropagation();const u=Math.max(100,M.clientHeight-40);M.scrollTop=Math.min(M.scrollHeight-M.clientHeight,M.scrollTop+u),qe="down";const c=document.activeElement;c&&(c.tagName==="INPUT"||c.tagName==="TEXTAREA")&&M.focus({preventScroll:!0})}return}if(t.key==="PageUp"){if(M){t.preventDefault(),t.stopPropagation();const u=Math.max(100,M.clientHeight-40);M.scrollTop=Math.max(0,M.scrollTop-u),qe="up";const c=document.activeElement;c&&(c.tagName==="INPUT"||c.tagName==="TEXTAREA")&&M.focus({preventScroll:!0})}return}if(t.key==="ArrowDown"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="n"){t.preventDefault(),t.stopPropagation(),Dn(1);return}if(t.key==="ArrowUp"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="p"){t.preventDefault(),t.stopPropagation(),Dn(-1);return}if(t.key==="Home"&&!a){const u=Pt();u.length>0&&(t.preventDefault(),t.stopPropagation(),qe=null,Oe(u[0]));return}if(t.key==="End"&&!a){const u=Pt();u.length>0&&(t.preventDefault(),t.stopPropagation(),qe=null,Oe(u[u.length-1]));return}if(t.code==="Space"&&(!a||t.ctrlKey||t.metaKey)){if(f()==="sessions"){const u=nt(),c=u?Mt().get(u):void 0;if((c==null?void 0:c.kind)==="node"){t.preventDefault(),t.stopPropagation(),ht(c.sessionIds);return}const $=(c==null?void 0:c.sessionId)??se()??((L=Ne()[0])==null?void 0:L.sessionId);$&&(t.preventDefault(),t.stopPropagation(),tt($,t.shiftKey));return}if(f()==="openTabs"){const u=nt(),c=u!=null&&u.startsWith("ses:")?u.slice(4):se()??((E=V()[0])==null?void 0:E.session.id);c&&(t.preventDefault(),t.stopPropagation(),tt(c,t.shiftKey))}return}if(t.key==="Enter"&&!t.isComposing){if(t.preventDefault(),t.stopPropagation(),f()==="bookmarks"){const u=we()??((R=ee()[0])==null?void 0:R.id),c=ee().find($=>$.id===u);c&&(Y(c.sessions,t.shiftKey),(ce=n.onRequestClose)==null||ce.call(n));return}if(f()==="sessions"){const u=nt(),c=u?Mt().get(u):void 0;if((c==null?void 0:c.kind)==="node"&&c.nodeKey&&z().size===0){zt(c.nodeKey);return}}if(z().size>0)Vt();else if(f()==="openTabs"){const u=se()??((_=V()[0])==null?void 0:_.session.id),c=V().find($=>$.session.id===u);c&&(r.tabs.focus(c.tabKey),(A=n.onRequestClose)==null||A.call(n))}else Xt()}}};if(d){document.addEventListener("keydown",Qt,!0),o.onCleanup(()=>document.removeEventListener("keydown",Qt,!0));const t=()=>{if(!pe||!pe.isConnected)return!1;const v=pe.closest("[data-dialog-layer]");if(!v)return!1;const a=document.querySelectorAll("[data-dialog-layer]");return a.length>0&&a[a.length-1]===v},i=v=>{if(!t())return;const a=pe==null?void 0:pe.closest('[data-slot="dialog-content"]');if(!a)return;const m=v.target;m instanceof Node&&(a.contains(m)||m instanceof Element&&m.closest(".oss-ctx-menu"))||(v.stopImmediatePropagation(),queueMicrotask(()=>{if(!t())return;const l=(M&&M.isConnected?M:pe)??a.querySelector("input, button");l==null||l.focus({preventScroll:!0})}))},h=v=>{t()&&(v.preventDefault(),v.stopImmediatePropagation())};document.addEventListener("focusin",i,!0),document.addEventListener("interactOutside.focusOutside",h,!0),o.onCleanup(()=>{document.removeEventListener("focusin",i,!0),document.removeEventListener("interactOutside.focusOutside",h,!0)})}return(Mn=n.renderFooterActions)==null||Mn.call(n,{viewMode:f,checkedCount:()=>z().size,selectedItem:et,showPrompts:ut,togglePrompts:()=>mt(t=>!t),openSelected:()=>Xt(),openChecked:Vt}),(()=>{var t=js(),i=t.firstChild,h=i.firstChild;e.addEventListener(t,"keydown",d?void 0:Qt,!0);var v=pe;return typeof v=="function"?e.use(v,t):pe=t,e.className(t,d?"oss-root":"oss-pane-root"),e.insert(h,e.createComponent(s.Button,{size:"small",get variant(){return f()==="sessions"?"contrast":"ghost"},icon:"calendar",onClick:()=>{O(new Set),b("sessions")},get children(){return[d?"Sessions (YY/MM/DD)":"Sessions",Ss()]}}),null),e.insert(h,e.createComponent(s.Button,{size:"small",get variant(){return f()==="openTabs"?"contrast":"ghost"},icon:"sessions-stack",onClick:()=>{O(new Set),b("openTabs")},get children(){return[e.memo(()=>d?`Open tabs (${V().length})`:`Open (${V().length})`),$s()]}}),null),e.insert(h,e.createComponent(s.Button,{size:"small",get variant(){return f()==="bookmarks"?"contrast":"ghost"},icon:"pin",onClick:()=>{O(new Set),b("bookmarks")},get children(){return[e.memo(()=>d?`Bookmarked tab groups (${ee().length})`:`Groups (${ee().length})`),_s()]}}),null),e.insert(i,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"plus",onClick:()=>Ze(ne()),get children(){return[e.memo(()=>d?`Bookmark all open (${ne().length})`:`Bookmark (${ne().length})`),Is()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return bn()},children:a=>(()=>{var m=Gs(),l=m.firstChild,p=l.firstChild,S=p.nextSibling;S.nextSibling;var k=l.nextSibling,T=gt;return typeof T=="function"?e.use(T,m):gt=m,e.insert(l,()=>a().sessions.length,S),e.insert(k,e.createComponent(s.TextInput,{label:"Tab group name",placeholder:"Group name (e.g. vedAH-svara)",get value(){return Gt()},onInput:kn,onSubmit:L=>{var E,R;Ke(L,a().sessions)&&((R=(E=a()).onSaved)==null||R.call(E),ft(null))},autofocus:!0})),e.insert(m,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!Gt().trim()},onClick:()=>{var L,E;Ke(Gt(),a().sessions)&&((E=(L=a()).onSaved)==null||E.call(L),ft(null))},get children(){return["Save",it()]}}),null),e.insert(m,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>ft(null),get children(){return["Cancel",Et()]}}),null),m})()}),null),e.insert(t,e.createComponent(o.Show,{get when(){return f()==="sessions"},get children(){return[(()=>{var a=Bs(),m=a.firstChild,l=m.nextSibling;return e.insert(m,e.createComponent(s.TextInput,{label:"Search sessions and prompts",placeholder:d?"Search titles, prompts, folder, or ses_... ID (Ctrl+F)":"Search titles & prompts… (Ctrl+F)",type:"search",get value(){return I()},onInput:p=>{Je({}),W(500),C(p)},autofocus:d})),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return xe()?"contrast":"neutral"},icon:"bolt",get busy(){return de()},onClick:()=>void Sn(),get children(){return[d?"Find unfinished (LLM)":"Unfinished",Gn()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return X()==="tbc"?"contrast":"neutral"},icon:"checklist",onClick:()=>Xe(p=>p==="tbc"?"all":p==="all"?"done":"tbc"),get children(){return[e.memo(()=>e.memo(()=>X()==="tbc")()?"TBC":X()==="done"?"Done":"All"),Ds()]}}),null),e.insert(l,e.createComponent(o.Show,{get when(){return g()},get children(){return e.createComponent(s.Button,{size:"small",get variant(){return D()?"contrast":"neutral"},icon:"folder",onClick:()=>q(p=>!p),get children(){return[e.memo(()=>D()?"Folder":"All dirs"),zs()]}})}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return x()?"contrast":"neutral"},icon:"archive",onClick:()=>Z(p=>!p),get children(){return[e.memo(()=>x()?"Arch: on":"Arch: off"),Ms()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",variant:"ghost",get icon(){return jt()==="expanded"?"collapse":"expand"},onClick:()=>{Je({}),vn(p=>p==="expanded"?"collapsed":"expanded")},get children(){return[e.memo(()=>jt()==="expanded"?"Collapse":"Expand"),Ps()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"refresh",get busy(){return _e()},onClick:()=>void Cn(),get children(){return[d?"Refresh":"",As()]}}),null),a})(),e.createComponent(o.Show,{get when(){return xe()},children:a=>(()=>{var m=Us(),l=m.firstChild,p=l.firstChild,S=p.nextSibling,k=S.nextSibling,T=k.nextSibling;return T.nextSibling,e.insert(S,()=>a().reasons.size),e.insert(l,()=>a().scanned,T),e.insert(m,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>B(null),get children(){return["Clear",Gn()]}}),null),m})()}),e.createComponent(o.Show,{get when(){return z().size>0},get children(){var a=Wn(),m=a.firstChild,l=m.firstChild;return e.insert(l,()=>z().size),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:Vt,get children(){return["Open ",e.memo(()=>z().size),it()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"pin",onClick:Jt,get children(){return["Group",Un()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"circle-check",onClick:()=>{U([...z()],!0),O(new Set)},get children(){return["Done",Ts()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"clock",onClick:()=>{U([...z()],!1),O(new Set)},get children(){return["TBC",Ks()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>O(new Set),get children(){return["Clear",Yn()]}}),null),a}}),(()=>{var a=Es(),m=a.firstChild,l=m.nextSibling;return e.insert(m,e.createComponent(o.Show,{get when(){return H()},fallback:"Indexing…",children:p=>d?`Showing ${p().items.length} of ${p().total} matches (${p().indexedSessions} sessions · ${p().indexedPrompts} user prompts · ${J().size} done)`:`${p().items.length}/${p().total} · ${p().indexedPrompts} prompts · ${J().size} done`})),e.insert(l,e.createComponent(o.Show,{get when(){return Ne().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>ht(Ne().map(p=>p.sessionId)),get children(){return[e.memo(()=>Ne().every(p=>z().has(p.sessionId))?"None":"Select all"),Hn()]}})}}),null),e.insert(l,e.createComponent(o.Show,{get when(){return ye()},get children(){return e.createComponent(s.Loader,{size:"small"})}}),null),a})(),e.createComponent(o.Show,{get when(){return re()},children:a=>(()=>{var m=Ys();return m.firstChild,e.insert(m,a,null),m})()}),(()=>{var a=Os(),m=a.firstChild,l=M;return typeof l=="function"?e.use(l,m):M=m,e.insert(m,e.createComponent(o.Show,{get when(){return!ye()||Be().length>0},get fallback(){return(()=>{var p=tn();return e.insert(p,e.createComponent(s.Loader,{size:"normal"})),p})()},get children(){return e.createComponent(o.Show,{get when(){return Be().length>0},get fallback(){return Ws()},get children(){return[e.createComponent(o.For,{get each(){return Dt()},children:p=>{const S=()=>ue(p.key);return(()=>{var k=Jn(),T=k.firstChild,L=T.firstChild,E=L.firstChild,R=E.firstChild,ce=E.nextSibling,_=ce.nextSibling;return L.$$click=()=>{le(`node:${p.key}`),zt(p.key)},L.addEventListener("mouseenter",()=>le(`node:${p.key}`)),e.insert(L,e.createComponent(s.Icon,{get name(){return S()?"chevron-down":"chevron-right"},size:"small"}),E),e.insert(E,()=>p.yy,R),e.insert(ce,()=>p.fullYear),e.insert(_,()=>p.count),e.insert(k,e.createComponent(o.Show,{get when(){return S()},get children(){var A=nn();return e.insert(A,e.createComponent(o.For,{get each(){return p.months},children:u=>{const c=()=>ue(u.key);return(()=>{var $=Jn(),j=$.firstChild,y=j.firstChild,ie=y.firstChild,At=ie.firstChild,vt=ie.nextSibling,Bt=vt.nextSibling;return y.$$click=()=>{le(`node:${u.key}`),zt(u.key)},y.addEventListener("mouseenter",()=>le(`node:${u.key}`)),e.insert(y,e.createComponent(s.Icon,{get name(){return c()?"chevron-down":"chevron-right"},size:"small"}),ie),e.insert(ie,()=>u.key,At),e.insert(vt,()=>u.monthName),e.insert(Bt,()=>u.count),e.insert($,e.createComponent(o.Show,{get when(){return c()},get children(){var ve=nn();return e.insert(ve,e.createComponent(o.For,{get each(){return u.days},children:te=>{const bt=()=>ue(te.key),Zt=()=>te.items.map(kt=>kt.sessionId);return(()=>{var kt=Hs(),ds=kt.firstChild,Tt=ds.firstChild,st=Tt.nextSibling,en=st.firstChild,Pn=en.nextSibling,ps=Pn.nextSibling;return Tt.addEventListener("change",()=>ht(Zt())),st.$$click=()=>{le(`node:${te.key}`),zt(te.key)},st.addEventListener("mouseenter",()=>le(`node:${te.key}`)),e.insert(st,e.createComponent(s.Icon,{get name(){return bt()?"chevron-down":"chevron-right"},size:"small"}),en),e.insert(en,()=>te.key),e.insert(Pn,()=>te.weekday),e.insert(ps,()=>te.items.length),e.insert(kt,e.createComponent(o.Show,{get when(){return bt()},get children(){var me=nn();return e.insert(me,e.createComponent(o.For,{get each(){return te.items},children:P=>{const be=()=>xn(P.sessionId),yt=()=>ss(P.lastModel),xt=()=>Q(P.sessionId),us=()=>{var ke;return(ke=xe())==null?void 0:ke.reasons.get(P.sessionId)},ms=()=>({server:K(),id:P.sessionId,title:P.title,directory:P.directory});return(()=>{var ke=so(),An=ke.firstChild,Bn=An.firstChild,Kt=An.nextSibling,Tn=Kt.firstChild,ot=Tn.firstChild,wt=ot.firstChild,fs=ot.nextSibling,ze=Tn.nextSibling,Kn=ze.firstChild,Te=Kn.nextSibling,gs=Te.firstChild,hs=Kt.nextSibling,Ct=hs.firstChild,En=Ct.firstChild;return ke.$$contextmenu=w=>$n(w,ms()),ke.addEventListener("mouseenter",()=>{le(`ses:${P.sessionId}`),Ie(P.sessionId)}),Bn.$$click=w=>{w.stopPropagation(),tt(P.sessionId,w.shiftKey)},Kt.$$click=w=>{if(w.shiftKey||w.ctrlKey||w.metaKey){w.preventDefault(),tt(P.sessionId,w.shiftKey);return}Xt(P)},e.insert(ot,e.createComponent(o.Show,{get when(){return be()==="running"},get children(){var w=Qn();return w.firstChild,e.insert(w,e.createComponent(s.Icon,{name:"bolt",size:"small"}),null),w}}),wt),e.insert(ot,e.createComponent(o.Show,{get when(){return be()==="attention"},get children(){var w=Xs();return w.firstChild,e.insert(w,e.createComponent(s.Icon,{name:"circle-exclamation",size:"small"}),null),w}}),wt),e.insert(ot,e.createComponent(o.Show,{get when(){return be()==="focused"},get children(){var w=Zn();return w.firstChild,e.insert(w,e.createComponent(s.Icon,{name:"status-active",size:"small"}),null),w}}),wt),e.insert(ot,e.createComponent(o.Show,{get when(){return be()==="open"},get children(){var w=Vs();return w.firstChild,e.insert(w,e.createComponent(s.Icon,{name:"eye",size:"small"}),null),w}}),wt),e.insert(wt,()=>P.title),e.insert(fs,()=>Lt(P.timeUpdated)),e.insert(Kn,()=>Rt(P.directory)),e.insert(ze,e.createComponent(o.Show,{get when(){return be()==="running"},get children(){return Js()}}),Te),e.insert(ze,e.createComponent(o.Show,{get when(){return be()==="attention"},get children(){return Qs()}}),Te),e.insert(ze,e.createComponent(o.Show,{get when(){return be()==="focused"},get children(){return es()}}),Te),e.insert(ze,e.createComponent(o.Show,{get when(){return be()==="open"},get children(){return Zs()}}),Te),e.insert(ze,e.createComponent(o.Show,{get when(){return us()},children:w=>(()=>{var rt=oo();return rt.firstChild,e.insert(rt,w,null),rt})()}),Te),e.insert(ze,e.createComponent(o.Show,{get when(){return yt()},get children(){var w=ts();return e.insert(w,yt),e.effect(()=>e.setAttribute(w,"title",P.lastModel)),w}}),Te),e.insert(Te,()=>P.promptCount,gs),e.insert(ze,e.createComponent(o.Show,{get when(){return P.archived},get children(){return eo()}}),null),e.insert(ze,e.createComponent(o.Show,{get when(){return P.outcome==="failed"},get children(){return to()}}),null),e.insert(Kt,e.createComponent(o.Show,{get when(){return P.snippet},get children(){var w=no();return e.insert(w,()=>P.snippet),w}}),null),Ct.$$click=w=>{w.stopPropagation(),U([P.sessionId],!xt())},e.insert(Ct,e.createComponent(s.Icon,{get name(){return xt()?"circle-check":"clock"},size:"small"}),En),e.insert(En,()=>xt()?"Done":"TBC"),e.effect(w=>{var Fn,jn;var rt=`ses:${P.sessionId}`,Ln=P.sessionId,Rn=De()===`ses:${P.sessionId}`||!((Fn=De())!=null&&Fn.startsWith("node:"))&&((jn=et())==null?void 0:jn.sessionId)===P.sessionId?"true":"false",qn=z().has(P.sessionId)?"true":"false",Nn=`oss-status-btn ${xt()?"oss-status-done":""}`,On=xt()?"Marked Done — click to set To be continued":"To be continued — click to mark Done";return rt!==w.e&&e.setAttribute(ke,"data-nav-id",w.e=rt),Ln!==w.t&&e.setAttribute(ke,"data-session-id",w.t=Ln),Rn!==w.a&&e.setAttribute(ke,"data-active",w.a=Rn),qn!==w.o&&e.setAttribute(ke,"data-checked",w.o=qn),Nn!==w.i&&e.className(Ct,w.i=Nn),On!==w.n&&e.setAttribute(Ct,"title",w.n=On),w},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),e.effect(()=>Bn.checked=z().has(P.sessionId)),ke})()}})),me}}),null),e.effect(me=>{var P=`Select all ${te.items.length} sessions on ${te.key}`,be=`node:${te.key}`,yt=De()===`node:${te.key}`?"true":"false";return P!==me.e&&e.setAttribute(Tt,"title",me.e=P),be!==me.t&&e.setAttribute(st,"data-nav-id",me.t=be),yt!==me.a&&e.setAttribute(st,"data-active",me.a=yt),me},{e:void 0,t:void 0,a:void 0}),e.effect(()=>Tt.checked=Zt().length>0&&Zt().every(me=>z().has(me))),kt})()}})),ve}}),null),e.effect(ve=>{var te=`node:${u.key}`,bt=De()===`node:${u.key}`?"true":"false";return te!==ve.e&&e.setAttribute(y,"data-nav-id",ve.e=te),bt!==ve.t&&e.setAttribute(y,"data-active",ve.t=bt),ve},{e:void 0,t:void 0}),$})()}})),A}}),null),e.effect(A=>{var u=`node:${p.key}`,c=De()===`node:${p.key}`?"true":"false";return u!==A.e&&e.setAttribute(L,"data-nav-id",A.e=u),c!==A.t&&e.setAttribute(L,"data-active",A.t=c),A},{e:void 0,t:void 0}),k})()}}),e.createComponent(o.Show,{get when(){var p;return(((p=H())==null?void 0:p.total)??0)>Be().length},get children(){var p=Rs();return e.insert(p,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"arrow-down-to-line",onClick:()=>W(S=>S+500),get children(){return["Load 500 more (",e.memo(()=>{var S;return(((S=H())==null?void 0:S.total)??0)-Be().length})," remaining)",Ls()]}})),p}})]}})}})),e.insert(a,e.createComponent(o.Show,{get when(){return d&&ut()},get children(){var p=Ns(),S=p.firstChild;return e.insert(S,()=>{var k;return((k=et())==null?void 0:k.title)??"Prompts"}),e.insert(p,e.createComponent(o.Show,{get when(){return!Ot()},get fallback(){return(()=>{var k=tn();return e.insert(k,e.createComponent(s.Loader,{size:"small"})),k})()},get children(){var k=qs();return e.insert(k,e.createComponent(o.Show,{get when(){return hn().length>0},get fallback(){return ro()},get children(){return e.createComponent(o.For,{get each(){return hn()},children:T=>(()=>{var L=io(),E=L.firstChild,R=E.nextSibling;return e.insert(E,()=>Lt(T.timeCreated)),e.insert(R,()=>T.text),L})()})}})),k}}),null),p}}),null),a})()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return f()==="openTabs"},get children(){return[(()=>{var a=Fs();return a.firstChild,e.insert(a,e.createComponent(o.Show,{get when(){return V().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>ht(V().map(m=>m.session.id)),get children(){return[e.memo(()=>V().every(m=>z().has(m.session.id))?"Unselect all":"Select all"),Hn()]}})}}),null),a})(),e.createComponent(o.Show,{get when(){return z().size>0},get children(){var a=Wn(),m=a.firstChild,l=m.firstChild;return e.insert(l,()=>z().size),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"pin",onClick:Jt,get children(){return["Bookmark group…",Un()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"danger",icon:"close",onClick:()=>{const p=z();for(const S of V())p.has(S.session.id)&&r.tabs.close(S.tabKey);O(new Set)},get children(){return["Close tabs",Xn()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close-small",onClick:()=>O(new Set),get children(){return["Clear",Yn()]}}),null),a}}),(()=>{var a=Vn(),m=M;return typeof m=="function"?e.use(m,a):M=a,e.insert(a,e.createComponent(o.Show,{get when(){return V().length>0},get fallback(){return ao()},get children(){return e.createComponent(o.For,{get each(){return V()},children:l=>{const p=()=>xn(l.session.id),S=()=>Q(l.session.id);return(()=>{var k=lo(),T=k.firstChild,L=T.firstChild,E=T.nextSibling,R=E.firstChild,ce=R.firstChild,_=ce.firstChild,A=R.nextSibling,u=A.firstChild,c=E.nextSibling,$=c.firstChild,j=$.firstChild;return k.$$contextmenu=y=>$n(y,l.session,l.tabKey),k.addEventListener("mouseenter",()=>{le(`ses:${l.session.id}`),Ie(l.session.id)}),L.$$click=y=>{y.stopPropagation(),tt(l.session.id,y.shiftKey)},E.$$click=y=>{var ie;if(y.shiftKey||y.ctrlKey||y.metaKey){y.preventDefault(),tt(l.session.id,y.shiftKey);return}r.tabs.focus(l.tabKey),(ie=n.onRequestClose)==null||ie.call(n)},e.insert(ce,e.createComponent(o.Show,{get when(){return p()==="running"},get children(){var y=Qn();return y.firstChild,e.insert(y,e.createComponent(s.Icon,{name:"bolt",size:"small"}),null),y}}),_),e.insert(ce,e.createComponent(o.Show,{get when(){return l.active},get children(){var y=Zn();return y.firstChild,e.insert(y,e.createComponent(s.Icon,{name:"status-active",size:"small"}),null),y}}),_),e.insert(_,()=>l.session.title),e.insert(u,()=>Rt(l.session.directory)),e.insert(A,e.createComponent(o.Show,{get when(){return l.active},get children(){return es()}}),null),e.insert(A,e.createComponent(o.Show,{get when(){return l.lastModel},get children(){var y=ts();return e.insert(y,()=>ss(l.lastModel)),e.effect(()=>e.setAttribute(y,"title",l.lastModel)),y}}),null),$.$$click=y=>{y.stopPropagation(),U([l.session.id],!S())},e.insert($,e.createComponent(s.Icon,{get name(){return S()?"circle-check":"clock"},size:"small"}),j),e.insert(j,()=>S()?"Done":"TBC"),e.effect(y=>{var ie=`ses:${l.session.id}`,At=l.session.id,vt=se()===l.session.id?"true":"false",Bt=z().has(l.session.id)?"true":"false",ve=`oss-status-btn ${S()?"oss-status-done":""}`;return ie!==y.e&&e.setAttribute(k,"data-nav-id",y.e=ie),At!==y.t&&e.setAttribute(k,"data-session-id",y.t=At),vt!==y.a&&e.setAttribute(k,"data-active",y.a=vt),Bt!==y.o&&e.setAttribute(k,"data-checked",y.o=Bt),ve!==y.i&&e.className($,y.i=ve),y},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),e.effect(()=>L.checked=z().has(l.session.id)),k})()}})}})),a})()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return f()==="bookmarks"},get children(){var a=Vn(),m=M;return typeof m=="function"?e.use(m,a):M=a,e.insert(a,e.createComponent(o.Show,{get when(){return ee().length>0},get fallback(){return co()},get children(){return e.createComponent(o.For,{get each(){return ee()},children:l=>(()=>{var p=ho(),S=p.firstChild,k=S.firstChild,T=k.firstChild,L=T.nextSibling,E=L.nextSibling,R=k.nextSibling,ce=S.nextSibling;return p.addEventListener("mouseenter",()=>{le(`grp:${l.id}`),he(l.id)}),T.$$click=()=>{r.stores.bookmarks.update(_=>{const A=_.groups.find(u=>u.id===l.id);A&&(A.color=Do(A.color))})},e.insert(L,()=>l.name),e.insert(E,()=>l.sessions.length),e.insert(R,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:()=>{var _;Y(l.sessions,!1),(_=n.onRequestClose)==null||_.call(n)},get children(){return["Open",it()]}}),null),e.insert(R,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"repeat",onClick:()=>{var _;Y(l.sessions,!0),(_=n.onRequestClose)==null||_.call(n)},get children(){return["Replace",po()]}}),null),e.insert(R,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"close",get disabled(){return ae(l.sessions)===0},onClick:()=>Ce(l),get children(){return["Close (",e.memo(()=>ae(l.sessions)),")",Xn()]}}),null),e.insert(R,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"plus",onClick:()=>Ee(l.id,ne()),get children(){return["Add open",uo()]}}),null),e.insert(R,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"pencil-line",onClick:()=>{Qe(l.id),Yt(l.name)},get children(){return["Rename",mo()]}}),null),e.insert(R,e.createComponent(s.Button,{size:"small",variant:"danger",icon:"trash",onClick:()=>{r.stores.bookmarks.update(_=>{_.groups=_.groups.filter(A=>A.id!==l.id)})},get children(){return["Delete",fo()]}}),null),e.insert(p,e.createComponent(o.Show,{get when(){return yn()===l.id},get children(){var _=go(),A=_.firstChild;return e.insert(A,e.createComponent(s.TextInput,{label:"New group name",get value(){return Ut()},onInput:Yt,onSubmit:u=>{const c=u.trim();c&&(r.stores.bookmarks.update($=>{const j=$.groups.find(y=>y.id===l.id);j&&(j.name=c,j.updatedAt=Date.now())}),Qe(null))},autofocus:!0})),e.insert(_,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!Ut().trim()},onClick:()=>{const u=Ut().trim();u&&(r.stores.bookmarks.update(c=>{const $=c.groups.find(j=>j.id===l.id);$&&($.name=u,$.updatedAt=Date.now())}),Qe(null))},get children(){return["Save",it()]}}),null),e.insert(_,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Qe(null),get children(){return["Cancel",Et()]}}),null),_}}),ce),e.insert(ce,e.createComponent(o.For,{get each(){return l.sessions},children:_=>(()=>{var A=vo(),u=A.firstChild,c=u.firstChild,$=c.nextSibling;return u.$$click=()=>{var j;Y([_],!1),(j=n.onRequestClose)==null||j.call(n)},e.insert(c,()=>_.title),e.insert($,()=>Rt(_.directory)),e.insert(A,e.createComponent(s.IconButton,{icon:"close-small",label:"Remove from group",size:"small",variant:"ghost",onClick:()=>{r.stores.bookmarks.update(j=>{const y=j.groups.find(ie=>ie.id===l.id);y&&(y.sessions=y.sessions.filter(ie=>ie.id!==_.id),y.updatedAt=Date.now())})}}),null),A})()})),e.effect(_=>{var y;var A=`grp:${l.id}`,u=l.id,c=(we()??((y=ee()[0])==null?void 0:y.id))===l.id?"true":"false",$=sn(l.color),j=sn(l.color);return A!==_.e&&e.setAttribute(p,"data-nav-id",_.e=A),u!==_.t&&e.setAttribute(p,"data-group-id",_.t=u),c!==_.a&&e.setAttribute(p,"data-active",_.a=c),$!==_.o&&e.setStyleProperty(T,"background",_.o=$),j!==_.i&&e.setStyleProperty(ce,"border-left-color",_.i=j),_},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),p})()})}})),a}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return d?at():null},keyed:!0,children:a=>on(a)}),null),t})()}const pn=n=>{var D,q,x;const s=r.sessions.current(),d=(n==null?void 0:n.id)??(s==null?void 0:s.id);if(!d){r.toast.show({variant:"default",title:"No active session to inspect"});return}const g=(D=r.servers.get(K()))==null?void 0:D.data,f=g==null?void 0:g.session.get(d),b=(n==null?void 0:n.title)??((q=f==null?void 0:f.title)==null?void 0:q.trim())??d,I=(n==null?void 0:n.directory)??(s==null?void 0:s.directory)??((x=f==null?void 0:f.location)==null?void 0:x.directory)??"",C=r.ui;r.dialogs.open(Z=>{const[X,Xe]=o.createSignal(!0),[N,W]=o.createSignal(null),[H,$e]=o.createSignal([]),[ye,Ae]=o.createSignal("");r.client.rpc(St).prompts({sessionId:d}).then(B=>{$e(B.prompts)}).catch(B=>{W(B instanceof Error?B.message:String(B))}).finally(()=>Xe(!1));const _e=o.createMemo(()=>{const B=ye().trim().toLowerCase(),re=H();return B?re.filter(ge=>ge.text.toLowerCase().includes(B)):re}),Re=()=>Q(d);let de;const dt=B=>{if(!de||!de.isConnected)return;const re=de.closest('[data-slot="dialog-content"]');!re||!(B.target instanceof Node)||re.contains(B.target)||(B.stopImmediatePropagation(),queueMicrotask(()=>de==null?void 0:de.focus({preventScroll:!0})))},xe=B=>{!de||!de.isConnected||(B.preventDefault(),B.stopImmediatePropagation())};return document.addEventListener("focusin",dt,!0),document.addEventListener("interactOutside.focusOutside",xe,!0),o.onCleanup(()=>{document.removeEventListener("focusin",dt,!0),document.removeEventListener("interactOutside.focusOutside",xe,!0)}),e.createComponent(C.Dialog,{title:`Prompts: ${b}`,get description(){return I?`${Rt(I)} · ${d}`:d},size:"large",get footer(){return(()=>{var B=ko(),re=B.firstChild;return e.insert(re,e.createComponent(C.Button,{size:"small",get variant(){return Re()?"contrast":"neutral"},get icon(){return Re()?"circle-check":"clock"},onClick:()=>U([d],!Re()),get children(){return Re()?"Marked Done":"To be continued"}}),null),e.insert(re,e.createComponent(C.Button,{size:"small",variant:"ghost",icon:"copy",get disabled(){return H().length===0},onClick:()=>{const ge=H().map((se,Ie)=>`[#${Ie+1} ${Lt(se.timeCreated)}]
${se.text}`).join(`

---

`);r.system.copy(ge),r.toast.show({variant:"success",title:"Copied all prompts"})},get children(){return["Copy all (",e.memo(()=>H().length),")"]}}),null),e.insert(B,e.createComponent(C.Button,{variant:"neutral",icon:"close",get onClick(){return Z.close},get children(){return["Close",Et()]}}),null),B})()},get children(){var B=bo(),re=B.firstChild,ge=re.firstChild,se=ge.nextSibling,Ie=se.firstChild,De=Ie.nextSibling;De.nextSibling;var le=re.nextSibling,we=de;return typeof we=="function"?e.use(we,B):de=B,e.insert(ge,e.createComponent(C.TextInput,{label:"Filter prompts",placeholder:"Filter user prompts in this session…",type:"search",get value(){return ye()},onInput:Ae,autofocus:!0})),e.insert(se,()=>_e().length,Ie),e.insert(se,()=>H().length,De),e.insert(B,e.createComponent(o.Show,{get when(){return N()},children:he=>(()=>{var z=yo();return z.firstChild,e.insert(z,he,null),z})()}),le),e.insert(le,e.createComponent(o.Show,{get when(){return!X()},get fallback(){return(()=>{var he=tn();return e.insert(he,e.createComponent(C.Loader,{size:"normal"})),he})()},get children(){return e.createComponent(o.Show,{get when(){return _e().length>0},get fallback(){return xo()},get children(){return e.createComponent(o.For,{get each(){return _e()},children:(he,z)=>(()=>{var O=wo(),pt=O.firstChild,Ve=pt.firstChild,ut=Ve.firstChild,mt=ut.nextSibling;mt.nextSibling;var Ot=pt.nextSibling;return e.insert(Ve,()=>z()+1,mt),e.insert(Ve,()=>Lt(he.timeCreated),null),e.insert(pt,e.createComponent(C.IconButton,{icon:"copy",label:"Copy prompt",size:"small",variant:"ghost",onClick:()=>{r.system.copy(he.text),r.toast.show({variant:"success",title:"Copied prompt"})}}),null),e.insert(Ot,()=>he.text),O})()})}})}})),B}})})},He=(n="sessions",s)=>{Ue&&(Ue.close(),Ue=void 0);const d=r.ui,g=r.dialogs.open(f=>{const[b,I]=o.createSignal(null);return o.onCleanup(()=>{Ue===g&&(Ue=void 0),Ye=void 0}),e.createComponent(d.Dialog,{title:"All sessions, prompts & tab groups",description:"Browse YY/MM/DD history, mark Done/TBC, find unfinished sessions with an LLM, or right-click multi-selected tabs to bookmark into Chrome-style groups.",size:"x-large",get footer(){return(()=>{var C=So(),D=C.firstChild,q=D.nextSibling;return e.insert(q,e.createComponent(o.Show,{get when(){var x;return((x=b())==null?void 0:x.viewMode())==="sessions"},get children(){return e.createComponent(d.Button,{variant:"ghost",icon:"comment",onClick:()=>{var x;return(x=b())==null?void 0:x.togglePrompts()},get children(){return[e.memo(()=>{var x;return(x=b())!=null&&x.showPrompts()?"Hide prompts":"Inspect prompts"}),Co()]}})}}),null),e.insert(q,e.createComponent(d.Button,{variant:"neutral",icon:"close",get onClick(){return f.close},get children(){return["Close",Et()]}}),null),e.insert(q,e.createComponent(o.Show,{get when(){var x;return(((x=b())==null?void 0:x.checkedCount())??0)>0},get fallback(){return e.createComponent(o.Show,{get when(){var x;return((x=b())==null?void 0:x.viewMode())==="sessions"},get children(){return e.createComponent(d.Button,{variant:"contrast",icon:"arrow-up-right",get disabled(){var x;return!((x=b())!=null&&x.selectedItem())},onClick:()=>{var x;return(x=b())==null?void 0:x.openSelected()},get children(){return["Open session",it()]}})}})},get children(){return e.createComponent(d.Button,{variant:"contrast",icon:"arrow-up-right",onClick:()=>{var x;return(x=b())==null?void 0:x.openChecked()},get children(){return["Open ",e.memo(()=>{var x;return(x=b())==null?void 0:x.checkedCount()})," selected",it()]}})}}),null),C})()},get children(){return e.createComponent(dn,{variant:"dialog",initialView:n,initialBookmarkDraft:s,get onRequestClose(){return f.close},registerInlineTrigger:C=>{Ye=C},renderFooterActions:C=>I(()=>C)})}})});Ue=g},[Nt,un]=o.createSignal(null),mn=()=>{var d;const n=document.querySelectorAll("main");for(const g of n){const f=g.parentElement;if(f&&f.classList.contains("flex-row")){f!==Nt()&&un(f);return}}const s=(d=n[0])==null?void 0:d.parentElement;s&&s!==Nt()&&un(s)},fn=new MutationObserver(()=>mn());fn.observe(document.body,{childList:!0,subtree:!0}),mn(),o.onCleanup(()=>fn.disconnect());const os=n=>{n.preventDefault();const s=n.clientX,d=r.stores.explorer.value.width,g=b=>{const I=Math.min(640,Math.max(260,d+(b.clientX-s)));r.stores.explorer.update(C=>{C.width=I})},f=()=>{window.removeEventListener("mousemove",g,!0),window.removeEventListener("mouseup",f,!0)};window.addEventListener("mousemove",g,!0),window.addEventListener("mouseup",f,!0)},$t=()=>{r.stores.explorer.update(n=>{n.open=!n.open})};r.add(oe.Slot,{at:"window.bottom",render:()=>[e.createComponent(o.Show,{get when(){return e.memo(()=>!r.dialogs.active())()?at():null},keyed:!0,children:n=>on(n)}),e.createComponent(o.Show,{get when(){return Nt()},keyed:!0,children:n=>e.createComponent(e.Portal,{mount:n,ref:s=>{s.className="oss-portal-left"},get children(){return e.createComponent(o.Show,{get when(){return r.stores.explorer.value.open},get fallback(){return(()=>{var s=_o();return s.$$click=$t,e.insert(s,e.createComponent(r.ui.Icon,{name:"chevron-double-right",size:"small"})),s})()},get children(){var s=$o(),d=s.firstChild,g=d.firstChild,f=g.firstChild,b=f.firstChild,I=f.nextSibling,C=d.nextSibling;return e.insert(f,e.createComponent(r.ui.Icon,{name:"calendar",size:"small"}),b),e.insert(I,e.createComponent(r.ui.IconButton,{icon:"outline-expand",label:"Open full dialog (Ctrl+Shift+K)",size:"small",variant:"ghost",onClick:()=>He("sessions")}),null),e.insert(I,e.createComponent(r.ui.IconButton,{icon:"chevron-left",label:"Collapse explorer (Ctrl+Shift+E)",size:"small",variant:"ghost",onClick:$t}),null),e.insert(d,e.createComponent(dn,{variant:"pane",registerInlineTrigger:D=>{lt=D}}),null),C.$$mousedown=os,e.effect(D=>e.setStyleProperty(s,"width",`${Math.min(640,Math.max(260,r.stores.explorer.value.width))}px`)),s}})}})})]}),r.add(oe.Command,()=>({id:"inspect-current-session",title:"Inspect prompts of current session",description:"View and search all user prompts sent in the active session",keywords:"prompts inspect current session history",section:"session",bind:"alt+i",editable:!0,enabled:!!r.sessions.current(),run:()=>pn()})),r.add(oe.Command,()=>({id:"toggle-explorer",title:"Toggle left session explorer",description:"Show or collapse the persistent left YY/MM/DD session explorer pane",keywords:"sidebar explorer left pane tree sessions",section:"navigation",bind:"mod+shift+e",featured:!0,run:$t})),r.add(oe.Command,()=>({id:"search",title:"Search all sessions & prompts",description:"Full-text search across all past sessions, user prompts, and bookmarked tab groups",keywords:"history past sessions prompts search fts unfinished",section:"navigation",bind:"mod+shift+k",slash:{name:"history"},featured:!0,run:()=>He("sessions")})),r.add(oe.Command,()=>({id:"bookmark-open-tabs",title:"Bookmark open sessions as tab group",description:"Save all currently open session tabs into a named Chrome-style tab group",keywords:"bookmark tab group save open sessions",section:"navigation",run:()=>He("bookmarks",ne())})),r.add(oe.Command,()=>({id:"open-bookmark-group",title:"Bookmarked tab groups (open or create)",description:"Open, create, rename, or manage saved Chrome-style tab groups",keywords:"bookmark tab group open create restore",section:"navigation",bind:"mod+shift+b",run:()=>{const n=r.stores.bookmarks.value.groups;He("bookmarks",n.length===0?ne():void 0)}})),r.add(oe.TitlebarItem,()=>({id:"explorer",icon:"layout-left",label:r.stores.explorer.value.open?"Hide explorer":"Explorer",title:"Toggle left session explorer pane (Ctrl+Shift+E)",pressed:r.stores.explorer.value.open,run:$t})),r.add(oe.TitlebarItem,()=>({id:"search",icon:"magnifying-glass",label:Le().size>0?`All sessions (${Le().size} tabs)`:"All sessions",title:"Search all past sessions, prompts & bookmarked tab groups (Ctrl+Shift+K)",run:()=>He(Le().size>0?"openTabs":"sessions")}))},main(r){if(process.platform==="darwin")return;const K=Fe.Menu.getApplicationMenu(),J=Fe.Menu.buildFromTemplate([{label:"View",submenu:[{role:"reload",accelerator:"Ctrl+R"},{role:"toggleDevTools",accelerator:"Ctrl+Shift+I"},{role:"togglefullscreen",accelerator:"F11"}]}]);Fe.Menu.setApplicationMenu(J);const Q=new Map,U=G=>{if(G.isDestroyed()||Q.has(G))return;G.setMenuBarVisibility(!1);const Y=(Me,ae)=>{ae.control&&!ae.meta&&!ae.alt&&!ae.shift&&ae.key.toLowerCase()==="w"&&G.webContents.setIgnoreMenuShortcuts(!0)};G.webContents.on("before-input-event",Y),Q.set(G,()=>{G.isDestroyed()||G.webContents.off("before-input-event",Y)})};for(const G of Fe.BrowserWindow.getAllWindows())U(G);const fe=(G,Y)=>U(Y);Fe.app.on("browser-window-created",fe),r.log.write("info","opencode-san main: disabled Electron default Ctrl+W window-close accelerator"),r.onCleanup(()=>{Fe.app.off("browser-window-created",fe);for(const G of Q.values())G();Q.clear(),Fe.Menu.setApplicationMenu(K)})}});e.delegateEvents(["contextmenu","click","keydown","mousedown"]);exports.default=To;
