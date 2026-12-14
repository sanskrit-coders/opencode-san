"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),E=require("effect"),r=require("solid-js"),ee=require("@opencode/plugin/gui"),us=require("@opencode/plugin/rpc"),St=us.Rpc.define({id:"opencode-san.session-search",methods:{search:{input:{type:"object",properties:{query:{type:"string"},directory:{type:"string"},includeArchived:{type:"boolean"},includeEphemeral:{type:"boolean"},onlySessionIds:{type:"array",items:{type:"string"}},excludeSessionIds:{type:"array",items:{type:"string"}},limit:{type:"integer"},offset:{type:"integer"}},required:["query"],additionalProperties:!1},output:{type:"object",properties:{total:{type:"integer"},indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},items:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},title:{type:"string"},directory:{type:"string"},timeCreated:{type:"integer"},timeUpdated:{type:"integer"},archived:{type:"boolean"},outcome:{type:"string"},lastModel:{type:"string"},matchSource:{type:"string"},snippet:{type:"string"},promptCount:{type:"integer"}},required:["sessionId","title","directory","timeCreated","timeUpdated","archived","outcome","lastModel","matchSource","snippet","promptCount"],additionalProperties:!1}}},required:["total","indexedSessions","indexedPrompts","items"],additionalProperties:!1}},prompts:{input:{type:"object",properties:{sessionId:{type:"string"}},required:["sessionId"],additionalProperties:!1},output:{type:"object",properties:{sessionId:{type:"string"},prompts:{type:"array",items:{type:"object",properties:{messageId:{type:"string"},timeCreated:{type:"integer"},text:{type:"string"}},required:["messageId","timeCreated","text"],additionalProperties:!1}}},required:["sessionId","prompts"],additionalProperties:!1}},refresh:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},syncedMs:{type:"integer"}},required:["indexedSessions","indexedPrompts","syncedMs"],additionalProperties:!1}},findUnfinished:{input:{type:"object",properties:{excludeSessionIds:{type:"array",items:{type:"string"}},directory:{type:"string"},includeArchived:{type:"boolean"},limit:{type:"integer"}},additionalProperties:!1},output:{type:"object",properties:{scanned:{type:"integer"},model:{type:"string"},matches:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},reason:{type:"string"}},required:["sessionId","reason"],additionalProperties:!1}}},required:["scanned","model","matches"],additionalProperties:!1}}},events:{}});var ms=e.template("<div class=oss-ctx-sep>"),gs=e.template("<div class=oss-ctx-label>Add to tab group"),fs=e.template("<button type=button class=oss-ctx-item><span>Open "),hs=e.template("<button type=button class=oss-ctx-item><span>Close <!> open tab(s)"),bs=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label> <!> selected</div><button type=button class=oss-ctx-item><span>Bookmark to new tab group…</span></button><div class=oss-ctx-sep></div><button type=button class=oss-ctx-item><span>"),vs=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px;overflow:hidden><span class=oss-dot></span><span style=overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span></span><span style=opacity:0.6;font-size:11px>"),ks=e.template("<span class=oss-kbd>Alt+1"),ys=e.template("<span class=oss-kbd>Alt+2"),xs=e.template("<span class=oss-kbd>Alt+3"),ws=e.template("<span class=oss-kbd>Alt+B"),Tn=e.template("<span class=oss-kbd>Alt+U"),Cs=e.template("<span class=oss-kbd>Alt+S"),Ss=e.template("<span class=oss-kbd>Alt+P"),$s=e.template("<span class=oss-kbd>Alt+H"),_s=e.template("<span class=oss-kbd>Alt+E"),Is=e.template("<span class=oss-kbd>Ctrl+R"),Ds=e.template("<div class=oss-toolbar><div class=oss-search-wrap></div><div class=oss-controls>"),He=e.template("<span class=oss-kbd>Enter"),Bn=e.template("<span class=oss-kbd>Alt+G"),zs=e.template("<span class=oss-kbd>Alt+M"),Ps=e.template("<span class=oss-kbd>Alt+T"),Kn=e.template("<span class=oss-kbd>Alt+0"),En=e.template("<div class=oss-bulk-bar><span><strong></strong> selected"),Ln=e.template("<span class=oss-kbd>Ctrl+A"),As=e.template("<div class=oss-meta-bar><span></span><div style=display:flex;align-items:center;gap:6px>"),Ms=e.template("<span class=oss-kbd>Alt+L"),Ts=e.template("<div class=oss-footer-row>"),Bs=e.template("<div class=oss-preview-list>"),Ks=e.template("<div class=oss-preview><div style=font-size:12px;font-weight:600>"),Es=e.template("<div class=oss-body><div class=oss-list tabindex=-1>"),Ls=e.template("<div class=oss-meta-bar><span>Select multiple &amp; <strong>right-click</strong> to bookmark into a group."),Rn=e.template("<span class=oss-kbd>Alt+C"),qn=e.template("<div class=oss-list tabindex=-1>"),Rs=e.template("<div tabindex=-1><div class=oss-nav-tabs><div class=oss-nav-pills>"),Ot=e.template("<span class=oss-kbd>Esc"),qs=e.template("<div class=oss-inline-box><span style=font-size:12px;font-weight:600>Save <!> session(s):</span><div class=oss-inline-input-wrap>"),Ns=e.template("<div class=oss-llm-bar><span>LLM: <strong></strong> unfinished (<!> scanned)"),Os=e.template("<div class=oss-empty>Failed: "),Nn=e.template("<div class=oss-empty>"),Fs=e.template("<div class=oss-empty>No sessions matched the current filter."),Ft=e.template("<div class=oss-tree-children>"),On=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label>/</span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),js=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><input type=checkbox class=oss-check><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label></span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),Fn=e.template('<span class=oss-active-icon title="Running right now"><span class="oss-dot oss-dot-running">'),Gs=e.template('<span class=oss-active-icon title="Needs approval or input"><span class="oss-dot oss-dot-attention">'),jn=e.template('<span class=oss-active-icon title="Current active tab"><span class="oss-dot oss-dot-open">'),Us=e.template('<span class=oss-active-icon title="Open in a tab"><span class="oss-dot oss-dot-open">'),Ys=e.template('<span class="oss-badge oss-badge-running">running'),Hs=e.template('<span class="oss-badge oss-badge-attention">needs input'),Gn=e.template('<span class="oss-badge oss-badge-open">current'),Xs=e.template('<span class="oss-badge oss-badge-open">open'),Un=e.template('<span class="oss-badge oss-badge-model">'),Ws=e.template("<span class=oss-badge>archived"),Vs=e.template("<span class=oss-badge>failed"),Js=e.template("<div class=oss-snippet>"),Qs=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div><span class=oss-row-date></span></div><div class=oss-row-sub><span class=oss-dir></span><span class=oss-badge>p</span></div></button><div class=oss-row-actions><button type=button><span>"),Zs=e.template('<span class="oss-badge oss-badge-llm">LLM: '),eo=e.template("<div class=oss-empty>No user prompts recorded."),to=e.template("<div class=oss-prompt-card><div class=oss-prompt-time></div><div>"),no=e.template("<div class=oss-empty>No session tabs currently open."),so=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div></div><div class=oss-row-sub><span class=oss-dir></span></div></button><div class=oss-row-actions><button type=button><span>"),oo=e.template('<div class=oss-empty>No bookmarked tab groups yet. Click "Bookmark" above, or select rows and right-click.'),ro=e.template("<span class=oss-kbd>Shift+Enter"),io=e.template("<span class=oss-kbd>Alt+="),ao=e.template("<span class=oss-kbd>F2"),lo=e.template("<span class=oss-kbd>Del"),co=e.template("<div class=oss-inline-box><div class=oss-inline-input-wrap>"),po=e.template('<div class=oss-group-card><div class=oss-group-hdr><div class=oss-group-title-row><button type=button class=oss-group-pill title="Cycle group color"></button><strong style=font-size:13px></strong><span class=oss-badge></span></div><div style=display:flex;gap:4px;flex-wrap:wrap></div></div><div class=oss-group-items>'),uo=e.template("<div class=oss-group-item><button type=button class=oss-group-item-btn><span style=font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span><span class=oss-dir style=font-size:10.5px;opacity:0.65>"),mo=e.template("<span class=oss-kbd>Alt+I"),go=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><span style=font-size:12px;opacity:0.68>↑/↓ navigate · ←/→ expand/collapse · Space check · Enter open · Ctrl+F find · Esc clear</span><div style=display:flex;gap:8px>"),fo=e.template('<aside class=oss-explorer-aside><div class=oss-explorer-inner><div class=oss-explorer-hdr><span class=oss-explorer-title><span>Session Explorer</span></span><div style=display:flex;align-items:center;gap:2px></div></div></div><div class=oss-explorer-resizer title="Drag to resize">'),ho=e.template('<button type=button class=oss-explorer-rail title="Expand left Session Explorer (Ctrl+Shift+E)">');const bo=`
[data-titlebar-tab-slot][data-oss-tab-selected="true"] {
  outline: 2px solid #3b82f6 !important;
  outline-offset: -2px !important;
  border-radius: 6px !important;
  background: color-mix(in oklch, #3b82f6 14%, transparent) !important;
}
.oss-explorer-aside {
  order: -1;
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
  order: -1;
  width: 24px;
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
`,Te=[{id:"blue",label:"Steel",hex:"#3b82f6"},{id:"green",label:"Sage",hex:"#22c55e"},{id:"orange",label:"Copper",hex:"#f97316"},{id:"purple",label:"Iris",hex:"#8b5cf6"},{id:"pink",label:"Rose",hex:"#ec4899"},{id:"amber",label:"Amber",hex:"#eab308"}];function jt(l){var K;return((K=Te.find(J=>J.id===l))==null?void 0:K.hex)??Te[0].hex}function vo(l){const K=Te.findIndex(J=>J.id===l);return Te[(K+1)%Te.length].id}const ko=E.Schema.Struct({server:E.Schema.String,id:E.Schema.String}),yo=E.Schema.Struct({server:E.Schema.String,id:E.Schema.String,title:E.Schema.String,directory:E.Schema.String}),xo=E.Schema.Struct({id:E.Schema.String,name:E.Schema.String,color:E.Schema.String,updatedAt:E.Schema.Number,sessions:E.Schema.Array(yo)}),wo=ee.Plugin.define({stores:{sessionTabs:ee.Store.global(E.Schema.Struct({open:E.Schema.Array(ko),activeId:E.Schema.String}),{open:[],activeId:""}),bookmarks:ee.Store.global(E.Schema.Struct({groups:E.Schema.Array(xo)}),{groups:[]}),doneSessions:ee.Store.global(E.Schema.Struct({ids:E.Schema.Array(E.Schema.String)}),{ids:[]}),explorer:ee.Store.global(E.Schema.Struct({open:E.Schema.Boolean,width:E.Schema.Number}),{open:!0,width:360})}});function Yn(l){return String(l).padStart(2,"0")}function Co(l){const K=new Map;for(const le of l){const G=new Date(le.timeUpdated||le.timeCreated),fe=String(G.getFullYear()),de=fe.slice(-2),Y=Yn(G.getMonth()+1),xe=Yn(G.getDate()),we=de,pe=`${de}/${Y}`,Be=`${de}/${Y}/${xe}`;let W=K.get(we);W||(W={yy:de,fullYear:fe,months:new Map,count:0},K.set(we,W)),W.count++;let ue=W.months.get(pe);if(!ue){const Se=G.toLocaleDateString(void 0,{month:"short"});ue={mm:Y,monthName:Se,days:new Map,count:0},W.months.set(pe,ue)}ue.count++;let Ce=ue.days.get(Be);if(!Ce){const Se=G.toLocaleDateString(void 0,{weekday:"short"});Ce={dd:xe,weekday:Se,items:[]},ue.days.set(Be,Ce)}Ce.items.push(le)}const J=[];for(const[le,G]of K){const fe=[];for(const[de,Y]of G.months){const xe=[];for(const[we,pe]of Y.days)xe.push({key:we,dd:pe.dd,weekday:pe.weekday,items:pe.items});fe.push({key:de,mm:Y.mm,monthName:Y.monthName,days:xe,count:Y.count})}J.push({key:le,yy:G.yy,fullYear:G.fullYear,months:fe,count:G.count})}return J}function Hn(l){if(!l)return"";const K=new Date(l),J=new Date;return K.getFullYear()===J.getFullYear()&&K.getMonth()===J.getMonth()&&K.getDate()===J.getDate()?K.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):K.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function Gt(l){return l.replace(/^\/home\/[^/]+/,"~")}function Xn(l){if(!l)return"";const K=l.indexOf("/");return K>=0?l.slice(K+1):l}const So=ee.Plugin.define({...wo,setup(l){l.add(ee.Style,bo);const K=()=>l.servers.list().find(n=>{var s;return(s=l.servers.get(n))==null?void 0:s.builtin})??"sidecar",J=r.createMemo(()=>new Set(l.stores.doneSessions.value.ids)),le=n=>J().has(n),G=(n,s)=>{n.length!==0&&l.stores.doneSessions.update(m=>{const f=new Set(m.ids);for(const h of n)s?f.add(h):f.delete(h);m.ids=[...f]})};let fe=!1,de="";r.createEffect(()=>{if(!l.layout.ready()||!l.stores.sessionTabs.ready()||l.servers.list().length===0)return;const s=l.tabs.list();if(!fe){fe=!0;const v=l.stores.sessionTabs.value;if(v.open.length>0){const I=new Set(s.map(D=>{var N;return(N=D.session)==null?void 0:N.id}).filter(D=>!!D)),$=K();for(const D of v.open){if(I.has(D.id))continue;const N=l.servers.get(D.server)?D.server:$;l.tabs.open({server:N,id:D.id},{focus:v.activeId===D.id})}return}}const m=[];let f="";for(const v of s)v.session&&(m.push({server:v.session.server.id,id:v.session.id}),v.active&&(f=v.session.id));const h=JSON.stringify({open:m,activeId:f});h!==de&&(de=h,l.stores.sessionTabs.set({open:m,activeId:f}))});const Y=(n,s=!1)=>{if(n.length===0)return;const m=K();if(s){const f=new Set(n.map(h=>h.id));for(const h of l.tabs.list())h.session&&!f.has(h.session.id)&&l.tabs.close(h.key)}n.forEach((f,h)=>{const v=f.server&&l.servers.get(f.server)?f.server:m;l.tabs.open({server:v,id:f.id},{focus:h===n.length-1})})},xe=r.createMemo(()=>{const n=new Set;for(const s of l.tabs.list())s.session&&n.add(s.session.id);return n}),we=n=>{const s=xe();let m=0;for(const f of n)s.has(f.id)&&m++;return m},pe=n=>{const s=new Set(n.sessions.map(f=>f.id));let m=0;for(const f of l.tabs.list())f.session&&s.has(f.session.id)&&(l.tabs.close(f.key),m++);l.toast.show({variant:m>0?"success":"default",title:m>0?`Closed ${m} tab(s) from "${n.name}"`:`No open tabs in "${n.name}"`})},Be=n=>{var f,h,v,I,$;if(!n.session)return;const s=((f=l.servers.get(n.session.server.id))==null?void 0:f.data)??((h=l.servers.get(K()))==null?void 0:h.data),m=s==null?void 0:s.session.get(n.session.id);return{server:n.session.server.id,id:n.session.id,title:((v=m==null?void 0:m.title)==null?void 0:v.trim())||n.session.id,directory:((I=n.session.location)==null?void 0:I.directory)||(($=m==null?void 0:m.location)==null?void 0:$.directory)||""}},W=()=>{const n=[],s=new Set;for(const m of l.tabs.list()){const f=Be(m);!f||s.has(f.id)||(s.add(f.id),n.push(f))}return n},ue=n=>{if(n.length===0)return"Tab group";const s=new Set(n.map(m=>m.directory).filter(Boolean));if(s.size===1){const f=[...s][0].split("/").filter(Boolean).pop();if(f)return f}return n[0].title.slice(0,40)||"Tab group"},Ce=(n,s)=>{const m=n.trim();if(!m||s.length===0)return!1;const f=Te[l.stores.bookmarks.value.groups.length%Te.length].id,h={id:`grp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:m,color:f,updatedAt:Date.now(),sessions:s.map(v=>({...v}))};return l.stores.bookmarks.update(v=>{v.groups.unshift(h)}),l.toast.show({variant:"success",title:`Saved tab group "${h.name}"`,description:`${s.length} session${s.length===1?"":"s"}`}),!0},Se=(n,s)=>{if(s.length===0)return;let m="",f=0;l.stores.bookmarks.update(h=>{const v=h.groups.find($=>$.id===n);if(!v)return;m=v.name;const I=new Set(v.sessions.map($=>$.id));for(const $ of s)I.has($.id)||(v.sessions.push({...$}),I.add($.id),f++);v.updatedAt=Date.now()}),m&&l.toast.show({variant:"success",title:`Updated "${m}"`,description:f>0?`Added ${f} session(s)`:"All selected sessions were already in this group"})},[Xe,$t]=r.createSignal(null);let at;const he=()=>$t(null);let $e,lt,_t;const Ut=n=>{const s=l.stores.bookmarks.value.groups,m=n.sessions.length,f=n.sessions.every(I=>le(I.id)),h=Math.min(n.x,Math.max(8,window.innerWidth-270)),v=Math.min(n.y,Math.max(8,window.innerHeight-320));return(()=>{var I=bs(),$=I.firstChild,D=$.firstChild,N=D.nextSibling;N.nextSibling;var w=$.nextSibling;w.firstChild;var Q=w.nextSibling,V=Q.nextSibling,dt=V.firstChild;I.$$contextmenu=L=>L.preventDefault();var Ve=at;return typeof Ve=="function"?e.use(Ve,I):at=I,e.setStyleProperty(I,"left",`${h}px`),e.setStyleProperty(I,"top",`${v}px`),e.insert($,m,D),e.insert($,m===1?"session":"sessions",N),w.$$click=()=>{const L=n.sessions,j=n.onDone;he(),$e&&lt?lt(L):l.stores.explorer.value.open&&_t?_t(L):Ee("bookmarks",L),j==null||j()},e.insert(w,e.createComponent(l.ui.Icon,{name:"plus",size:"small"}),null),e.insert(I,e.createComponent(r.Show,{get when(){return s.length>0},get children(){return[ms(),gs(),e.createComponent(r.For,{each:s,children:L=>(()=>{var j=vs(),me=j.firstChild,be=me.firstChild,Ie=be.nextSibling,Je=me.nextSibling;return j.$$click=()=>{var Le;Se(L.id,n.sessions),(Le=n.onDone)==null||Le.call(n),he()},e.insert(Ie,()=>L.name),e.insert(Je,()=>L.sessions.length),e.effect(Le=>e.setStyleProperty(be,"background",jt(L.color))),j})()})]}}),Q),e.insert(I,e.createComponent(r.Show,{get when(){return n.showOpenAction},get children(){var L=fs(),j=L.firstChild;return j.firstChild,L.$$click=()=>{var me;Y(n.sessions,!1),(me=n.onDone)==null||me.call(n),he()},e.insert(j,m>1?`${m} sessions`:"session",null),L}}),V),e.insert(I,e.createComponent(r.Show,{get when(){return e.memo(()=>!!(n.showCloseTabsAction&&n.tabKeys))()&&n.tabKeys.length>0},get children(){var L=hs(),j=L.firstChild,me=j.firstChild,be=me.nextSibling;return be.nextSibling,L.$$click=()=>{var Ie;for(const Je of n.tabKeys??[])l.tabs.close(Je);(Ie=n.onDone)==null||Ie.call(n),he()},e.insert(j,()=>n.tabKeys.length,be),L}}),V),V.$$click=()=>{G(n.sessions.map(L=>L.id),!f),he()},e.insert(dt,f?"Mark as To be continued":"Mark as Done"),I})()},[_e,Ke]=r.createSignal(new Set);let We;r.createEffect(()=>{const n=_e();document.querySelectorAll("[data-titlebar-tab-slot][data-tab-key]").forEach(m=>{const f=m.dataset.tabKey;f&&n.has(f)?m.setAttribute("data-oss-tab-selected","true"):m.removeAttribute("data-oss-tab-selected")})});const Yt=n=>{Xe()&&at&&!at.contains(n.target)&&he()},Ht=n=>{var h,v,I;if(n.button!==0)return;const s=n.target,m=(h=s==null?void 0:s.closest)==null?void 0:h.call(s,"[data-titlebar-tab-slot][data-tab-key]");if(!m){_e().size>0&&!((v=s==null?void 0:s.closest)!=null&&v.call(s,".oss-ctx-menu"))&&Ke(new Set);return}const f=m.dataset.tabKey;if(f)if(n.ctrlKey||n.metaKey)n.preventDefault(),n.stopPropagation(),Ke($=>{const D=new Set($);return D.has(f)?D.delete(f):D.add(f),D}),We=f;else if(n.shiftKey){n.preventDefault(),n.stopPropagation();const $=l.tabs.list().map(Q=>Q.key),D=We??((I=l.tabs.list().find(Q=>Q.active))==null?void 0:I.key)??f,N=$.indexOf(D),w=$.indexOf(f);if(N!==-1&&w!==-1){const[Q,V]=N<=w?[N,w]:[w,N];Ke(new Set($.slice(Q,V+1)))}else Ke(new Set([f]));We=f}else _e().size>0&&Ke(new Set),We=f},Xt=n=>{var N;const s=n.target,m=(N=s==null?void 0:s.closest)==null?void 0:N.call(s,"[data-titlebar-tab-slot][data-tab-key]");if(!m)return;const f=m.dataset.tabKey;if(!f)return;const h=_e(),v=h.size>0&&h.has(f)?[...h]:n.ctrlKey||n.metaKey||n.shiftKey?[f]:[];if(v.length===0)return;const I=new Map(l.tabs.list().map(w=>[w.key,w])),$=[],D=[];for(const w of v){const Q=I.get(w),V=Q?Be(Q):void 0;V&&($.push(V),D.push(w))}$.length!==0&&(n.preventDefault(),n.stopPropagation(),$t({x:n.clientX,y:n.clientY,sessions:$,tabKeys:D,showCloseTabsAction:!0,onDone:()=>Ke(new Set)}))},Wt=n=>{n.key==="Escape"&&Xe()&&he()};document.addEventListener("pointerdown",Yt,!0),document.addEventListener("click",Ht,!0),document.addEventListener("contextmenu",Xt,!0),document.addEventListener("keydown",Wt,!0),r.onCleanup(()=>{document.removeEventListener("pointerdown",Yt,!0),document.removeEventListener("click",Ht,!0),document.removeEventListener("contextmenu",Xt,!0),document.removeEventListener("keydown",Wt,!0)});function Vt(n){var vn,kn;const s=l.ui,m=n.variant==="dialog",f=()=>{var t;return(t=l.sessions.current())==null?void 0:t.directory},[h,v]=r.createSignal(n.initialView??"sessions"),[I,$]=r.createSignal(""),[D,N]=r.createSignal(!1),[w,Q]=r.createSignal(!1),[V,dt]=r.createSignal("tbc"),[Ve,L]=r.createSignal(500),[j,me]=r.createSignal(null),[be,Ie]=r.createSignal(!0),[Je,Le]=r.createSignal(!1),[Jn,en]=r.createSignal(!1),[De,It]=r.createSignal(null),[Qn,pt]=r.createSignal(null),[ve,ut]=r.createSignal(void 0),[Re,ce]=r.createSignal(void 0),[ze,tn]=r.createSignal(void 0),[T,O]=r.createSignal(new Set),[Zn,nn]=r.createSignal(void 0),[Dt,sn]=r.createSignal(!1),[es,on]=r.createSignal(!1),[rn,zt]=r.createSignal([]),[ts,qe]=r.createSignal({}),[Pt,an]=r.createSignal("auto"),[ln,Ne]=r.createSignal(n.initialBookmarkDraft&&n.initialBookmarkDraft.length>0?{sessions:n.initialBookmarkDraft,name:ue(n.initialBookmarkDraft)}:null),[cn,Oe]=r.createSignal(null),[At,Mt]=r.createSignal("");let ne,z,Pe=null,mt=0,gt=0;const ft=(t,i)=>{if(t.length===0){l.toast.show({variant:"default",title:"No sessions selected to bookmark"});return}Ne({sessions:t,name:ue(t),onSaved:i})};(vn=n.registerInlineTrigger)==null||vn.call(n,ft);const ns=r.createMemo(()=>{var a;const t=l.servers.get(K()),i=t==null?void 0:t.data,g=new Set,b=new Set;if(i){for(const d of i.session.active())g.add(i.session.root(d));for(const d of i.session.permission.sessions())b.add(i.session.root(d));for(const d of i.session.form.sessions())b.add(i.session.root(d))}const o=new Set;let u;for(const d of l.tabs.list()){const C=(a=d.session)==null?void 0:a.id;if(!C)continue;const k=i?i.session.root(C):C;o.add(k),d.active&&(u=k)}return{runningRoots:g,attentionRoots:b,openTabs:o,focusedSessionId:u}}),dn=t=>{const i=ns();return i.attentionRoots.has(t)?"attention":i.runningRoots.has(t)?"running":i.focusedSessionId===t?"focused":i.openTabs.has(t)?"open":"idle"},ke=r.createMemo(()=>{var t;return((t=j())==null?void 0:t.items)??[]}),ht=r.createMemo(()=>Co(ke())),H=r.createMemo(()=>l.stores.bookmarks.value.groups),U=r.createMemo(()=>{var b;const t=K(),i=(b=l.servers.get(t))==null?void 0:b.data,g=[];for(const o of l.tabs.list()){const u=Be(o);if(!u)continue;const a=i==null?void 0:i.session.get(u.id),d=a==null?void 0:a.model,C=d?`${d.providerID}/${d.id}`:"";g.push({tabKey:o.key,session:u,active:o.active,lastModel:C})}return g}),ss=r.createMemo(()=>{const t=new Set,i=ht();if(i.length===0)return t;const g=i[0];if(t.add(g.key),g.months.length>0){const b=g.months[0];t.add(b.key);for(const o of b.days.slice(0,2))t.add(o.key)}return t}),se=t=>{const i=ts()[t];if(i!==void 0)return i;if(I().trim().length>0||De()!==null)return!0;const g=Pt();return g==="expanded"?!0:g==="collapsed"?!1:ss().has(t)},bt=t=>{const i=!se(t);qe(g=>({...g,[t]:i}))},Ae=r.createMemo(()=>{const t=[];for(const i of ht())if(se(i.key)){for(const g of i.months)if(se(g.key))for(const b of g.days)se(b.key)&&t.push(...b.items)}return t}),Qe=r.createMemo(()=>{const t=ve(),i=Ae();return(t?i.find(g=>g.sessionId===t):void 0)??i[0]??ke()[0]}),Tt=r.createMemo(()=>{const t=T(),i=K();return h()==="openTabs"?U().filter(g=>t.has(g.session.id)).map(g=>g.session):ke().filter(g=>t.has(g.sessionId)).map(g=>({server:i,id:g.sessionId,title:g.title,directory:g.directory}))}),Fe=(t,i=!1)=>{const g=h()==="openTabs"?U().map(o=>o.session.id):Ae().map(o=>o.sessionId),b=Zn();if(i&&b&&b!==t){const o=g.indexOf(b),u=g.indexOf(t);if(o!==-1&&u!==-1){const[a,d]=o<=u?[o,u]:[u,o];O(C=>{const k=new Set(C);for(const P of g.slice(a,d+1))k.add(P);return k}),nn(t);return}}O(o=>{const u=new Set(o);return u.has(t)?u.delete(t):u.add(t),u}),nn(t)},Ze=t=>{t.length!==0&&O(i=>{const g=new Set(i);if(t.every(o=>g.has(o)))for(const o of t)g.delete(o);else for(const o of t)g.add(o);return g})},pn=async(t,i,g,b,o,u,a)=>{var C;const d=++mt;Ie(!0),pt(null);try{const k=f(),P=u?[...u.reasons.keys()]:b==="done"?o:void 0,B=!u&&b==="tbc"?o:void 0,F=await l.client.rpc(St).search({query:t,directory:i&&k?k:void 0,includeArchived:g,onlySessionIds:P,excludeSessionIds:B,limit:a,offset:0});if(d!==mt)return;me(F),(!ve()||!F.items.some(R=>R.sessionId===ve()))&&ut((C=F.items[0])==null?void 0:C.sessionId)}catch(k){if(d!==mt)return;pt(k instanceof Error?k.message:String(k))}finally{d===mt&&Ie(!1)}};let Bt;r.createEffect(()=>{const t=I(),i=D(),g=w(),b=V(),o=l.stores.doneSessions.value.ids,u=De(),a=Ve();l.tabs.list().length,clearTimeout(Bt),Bt=setTimeout(()=>{pn(t,i,g,b,o,u,a)},t?110:0)}),r.onCleanup(()=>clearTimeout(Bt)),r.createEffect(()=>{const t=Dt(),i=Qe();if(!t||!i||h()!=="sessions"){zt([]);return}const g=++gt;on(!0),l.client.rpc(St).prompts({sessionId:i.sessionId}).then(b=>{if(g!==gt)return;zt(b.prompts)}).catch(()=>{g===gt&&zt([])}).finally(()=>{g===gt&&on(!1)})});const Kt=t=>{var g;const i=t??Qe();i&&(Y([{id:i.sessionId}]),(g=n.onRequestClose)==null||g.call(n))},Et=()=>{var i;const t=Tt();t.length!==0&&(Y(t),m||O(new Set),(i=n.onRequestClose)==null||i.call(n))},Lt=()=>{const t=Tt();t.length!==0&&ft(t,()=>O(new Set))},un=async()=>{Le(!0);try{await l.client.rpc(St).refresh({}),await pn(I(),D(),w(),V(),l.stores.doneSessions.value.ids,De(),Ve())}finally{Le(!1)}},mn=async()=>{en(!0),pt(null);try{const t=f(),i=await l.client.rpc(St).findUnfinished({excludeSessionIds:l.stores.doneSessions.value.ids,directory:D()&&t?t:void 0,includeArchived:w(),limit:120}),g=new Map;for(const b of i.matches)g.set(b.sessionId,b.reason);It({scanned:i.scanned,model:i.model,reasons:g}),v("sessions")}catch(t){pt(t instanceof Error?t.message:String(t))}finally{en(!1)}},gn=(t,i,g)=>{t.preventDefault(),t.stopPropagation();const b=T();let o,u;b.size>0&&b.has(i.id)?(o=Tt(),h()==="openTabs"&&(u=U().filter(a=>b.has(a.session.id)).map(a=>a.tabKey))):(o=[i],g&&(u=[g])),$t({x:t.clientX,y:t.clientY,sessions:o,tabKeys:u,showOpenAction:h()==="sessions",showCloseTabsAction:h()==="openTabs",onDone:()=>O(new Set)})},fn=r.createMemo(()=>{const t=[];for(const i of ht()){const g=`node:${i.key}`,b=i.months.flatMap(u=>u.days.flatMap(a=>a.items.map(d=>d.sessionId))),o=i.months[0]?`node:${i.months[0].key}`:void 0;if(t.push({navId:g,kind:"node",nodeKey:i.key,parentNavId:void 0,firstChildNavId:o,sessionIds:b}),!!se(i.key))for(const u of i.months){const a=`node:${u.key}`,d=u.days.flatMap(k=>k.items.map(P=>P.sessionId)),C=u.days[0]?`node:${u.days[0].key}`:void 0;if(t.push({navId:a,kind:"node",nodeKey:u.key,parentNavId:g,firstChildNavId:C,sessionIds:d}),!!se(u.key))for(const k of u.days){const P=`node:${k.key}`,B=k.items.map(R=>R.sessionId),F=k.items[0]?`ses:${k.items[0].sessionId}`:void 0;if(t.push({navId:P,kind:"node",nodeKey:k.key,parentNavId:a,firstChildNavId:F,sessionIds:B}),!!se(k.key))for(const R of k.items)t.push({navId:`ses:${R.sessionId}`,kind:"session",sessionId:R.sessionId,parentNavId:P,sessionIds:[R.sessionId]})}}}return t}),vt=r.createMemo(()=>new Map(fn().map(t=>[t.navId,t]))),kt=r.createMemo(()=>h()==="sessions"?fn().map(t=>t.navId):h()==="openTabs"?U().map(t=>`ses:${t.session.id}`):h()==="bookmarks"?H().map(t=>`grp:${t.id}`):[]),Me=t=>{var i;ce(t),t.startsWith("ses:")?ut(t.slice(4)):t.startsWith("grp:")&&tn(t.slice(4)),(i=z==null?void 0:z.querySelector(`[data-nav-id="${t}"]`))==null||i.scrollIntoView({block:"nearest"})},je=()=>{const t=Re(),i=kt();if(t&&i.includes(t))return t;if(h()==="bookmarks"){const b=ze();return b&&i.includes(`grp:${b}`)?`grp:${b}`:void 0}const g=ve();return g&&i.includes(`ses:${g}`)?`ses:${g}`:void 0},os=t=>{if(!z)return;const i=z.getBoundingClientRect(),b=Array.from(z.querySelectorAll("[data-nav-id]")).filter(d=>{const C=d.getBoundingClientRect();return C.bottom>i.top+6&&C.top<i.bottom-6});if(b.length===0)return;const o=b.filter(d=>{const C=d.getBoundingClientRect();return C.top>=i.top-2&&C.bottom<=i.bottom+2}),u=o.length>0?o:b,a=t==="first"?u[0]:u[u.length-1];return(a==null?void 0:a.getAttribute("data-nav-id"))??void 0},hn=t=>{if(!t||!z)return!1;const i=z.querySelector(`[data-nav-id="${t}"]`);if(!i)return!1;const g=z.getBoundingClientRect(),b=i.getBoundingClientRect();return b.bottom>g.top+4&&b.top<g.bottom-4},bn=t=>{const i=kt();if(i.length===0)return;const g=document.activeElement;g&&(g.tagName==="INPUT"||g.tagName==="TEXTAREA")&&(z==null||z.focus({preventScroll:!0}));const b=je(),o=t>0&&Pe==="down"||t>0&&!hn(b)?"first":t<0&&Pe==="up"||t<0&&!hn(b)?"last":null;if(Pe=null,o){const d=os(o);if(d){Me(d);return}}const u=b?i.indexOf(b):-1,a=u===-1?t>0?0:i.length-1:(u+t+i.length)%i.length;Me(i[a])},Rt=t=>{var u,a,d,C,k,P,B,F,R,te,_,M;const i=t.target,g=(i==null?void 0:i.tagName)==="INPUT"&&i.type!=="checkbox"&&i.type!=="button",b=(i==null?void 0:i.tagName)==="TEXTAREA",o=g||b;if(t.key==="Escape"){if(Xe()){t.preventDefault(),t.stopPropagation(),he();return}if(ln()){t.preventDefault(),t.stopPropagation(),Ne(null);return}if(cn()){t.preventDefault(),t.stopPropagation(),Oe(null);return}if(I().trim().length>0){t.preventDefault(),t.stopPropagation(),$("");return}return}if(!((u=i==null?void 0:i.closest)!=null&&u.call(i,".oss-inline-box"))){if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="f"){t.preventDefault(),t.stopPropagation();const p=ne==null?void 0:ne.querySelector(".oss-search-wrap input");p==null||p.focus(),p==null||p.select();return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="r"){t.preventDefault(),t.stopPropagation(),un();return}if(t.altKey&&!t.ctrlKey&&!t.metaKey){const p=t.key.toLowerCase();if(p==="1"){t.preventDefault(),t.stopPropagation(),O(new Set),v("sessions");return}if(p==="2"){t.preventDefault(),t.stopPropagation(),O(new Set),v("openTabs");return}if(p==="3"){t.preventDefault(),t.stopPropagation(),O(new Set),v("bookmarks");return}if(p==="w"){t.preventDefault(),t.stopPropagation(),O(new Set),v(c=>c==="sessions"?"openTabs":c==="openTabs"?"bookmarks":"sessions");return}if(p==="b"){t.preventDefault(),t.stopPropagation(),ft(W());return}if(p==="u"){t.preventDefault(),t.stopPropagation(),De()?It(null):mn();return}if(p==="l"&&h()==="sessions"){(((a=j())==null?void 0:a.total)??0)>ke().length&&(t.preventDefault(),t.stopPropagation(),L(c=>c+500));return}if(p==="s"){t.preventDefault(),t.stopPropagation(),dt(c=>c==="tbc"?"all":c==="all"?"done":"tbc");return}if(p==="p"&&f()){t.preventDefault(),t.stopPropagation(),N(c=>!c);return}if(p==="h"){t.preventDefault(),t.stopPropagation(),Q(c=>!c);return}if(p==="e"){t.preventDefault(),t.stopPropagation(),qe({}),an(c=>c==="expanded"?"collapsed":"expanded");return}if(p==="i"&&h()==="sessions"&&m){t.preventDefault(),t.stopPropagation(),sn(c=>!c);return}if(p==="g"&&T().size>0){t.preventDefault(),t.stopPropagation(),Lt();return}if(p==="m"&&T().size>0){t.preventDefault(),t.stopPropagation(),G([...T()],!0),O(new Set);return}if(p==="t"&&T().size>0){t.preventDefault(),t.stopPropagation(),G([...T()],!1),O(new Set);return}if(p==="c"){if(h()==="bookmarks"){const c=ze()??((d=H()[0])==null?void 0:d.id),S=H().find(q=>q.id===c);S&&(t.preventDefault(),t.stopPropagation(),pe(S));return}if(h()==="openTabs"&&T().size>0){t.preventDefault(),t.stopPropagation();const c=T();for(const S of U())c.has(S.session.id)&&l.tabs.close(S.tabKey);O(new Set);return}}if((p==="="||p==="+")&&h()==="bookmarks"){const c=ze()??((C=H()[0])==null?void 0:C.id),S=H().find(q=>q.id===c);S&&(t.preventDefault(),t.stopPropagation(),Se(S.id,W()));return}if(p==="0"&&T().size>0){t.preventDefault(),t.stopPropagation(),O(new Set);return}}if(t.key==="F2"&&h()==="bookmarks"){const p=ze()??((k=H()[0])==null?void 0:k.id),c=H().find(S=>S.id===p);c&&(t.preventDefault(),t.stopPropagation(),Oe(c.id),Mt(c.name));return}if(t.key==="Delete"&&!o&&h()==="bookmarks"){const p=ze()??((P=H()[0])==null?void 0:P.id),c=H().find(S=>S.id===p);c&&(t.preventDefault(),t.stopPropagation(),l.stores.bookmarks.update(S=>{S.groups=S.groups.filter(q=>q.id!==c.id)}));return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="a"&&!o){const p=h()==="sessions"?Ae().map(c=>c.sessionId):h()==="openTabs"?U().map(c=>c.session.id):[];p.length>0&&(t.preventDefault(),t.stopPropagation(),Ze(p));return}if(t.key==="ArrowLeft"&&!o&&h()==="sessions"){const p=je(),c=p?vt().get(p):void 0;if(!c)return;t.preventDefault(),t.stopPropagation(),c.kind==="node"&&c.nodeKey&&se(c.nodeKey)?qe(S=>({...S,[c.nodeKey]:!1})):c.parentNavId&&Me(c.parentNavId);return}if(t.key==="ArrowRight"&&!o&&h()==="sessions"){const p=je(),c=p?vt().get(p):void 0;if(!c)return;t.preventDefault(),t.stopPropagation(),c.kind==="node"&&c.nodeKey&&(se(c.nodeKey)?c.firstChildNavId&&Me(c.firstChildNavId):qe(S=>({...S,[c.nodeKey]:!0})));return}if(t.key==="PageDown"){if(z){t.preventDefault(),t.stopPropagation();const p=Math.max(100,z.clientHeight-40);z.scrollTop=Math.min(z.scrollHeight-z.clientHeight,z.scrollTop+p),Pe="down";const c=document.activeElement;c&&(c.tagName==="INPUT"||c.tagName==="TEXTAREA")&&z.focus({preventScroll:!0})}return}if(t.key==="PageUp"){if(z){t.preventDefault(),t.stopPropagation();const p=Math.max(100,z.clientHeight-40);z.scrollTop=Math.max(0,z.scrollTop-p),Pe="up";const c=document.activeElement;c&&(c.tagName==="INPUT"||c.tagName==="TEXTAREA")&&z.focus({preventScroll:!0})}return}if(t.key==="ArrowDown"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="n"){t.preventDefault(),t.stopPropagation(),bn(1);return}if(t.key==="ArrowUp"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="p"){t.preventDefault(),t.stopPropagation(),bn(-1);return}if(t.key==="Home"&&!o){const p=kt();p.length>0&&(t.preventDefault(),t.stopPropagation(),Pe=null,Me(p[0]));return}if(t.key==="End"&&!o){const p=kt();p.length>0&&(t.preventDefault(),t.stopPropagation(),Pe=null,Me(p[p.length-1]));return}if(t.code==="Space"&&(!o||t.ctrlKey||t.metaKey)){if(h()==="sessions"){const p=je(),c=p?vt().get(p):void 0;if((c==null?void 0:c.kind)==="node"){t.preventDefault(),t.stopPropagation(),Ze(c.sessionIds);return}const S=(c==null?void 0:c.sessionId)??ve()??((B=Ae()[0])==null?void 0:B.sessionId);S&&(t.preventDefault(),t.stopPropagation(),Fe(S,t.shiftKey));return}if(h()==="openTabs"){const p=je(),c=p!=null&&p.startsWith("ses:")?p.slice(4):ve()??((F=U()[0])==null?void 0:F.session.id);c&&(t.preventDefault(),t.stopPropagation(),Fe(c,t.shiftKey))}return}if(t.key==="Enter"&&!t.isComposing){if(t.preventDefault(),t.stopPropagation(),h()==="bookmarks"){const p=ze()??((R=H()[0])==null?void 0:R.id),c=H().find(S=>S.id===p);c&&(Y(c.sessions,t.shiftKey),(te=n.onRequestClose)==null||te.call(n));return}if(h()==="sessions"){const p=je(),c=p?vt().get(p):void 0;if((c==null?void 0:c.kind)==="node"&&c.nodeKey&&T().size===0){bt(c.nodeKey);return}}if(T().size>0)Et();else if(h()==="openTabs"){const p=ve()??((_=U()[0])==null?void 0:_.session.id),c=U().find(S=>S.session.id===p);c&&(l.tabs.focus(c.tabKey),(M=n.onRequestClose)==null||M.call(n))}else Kt()}}};if(m){document.addEventListener("keydown",Rt,!0),r.onCleanup(()=>document.removeEventListener("keydown",Rt,!0));const t=()=>{if(!ne||!ne.isConnected)return!1;const b=ne.closest("[data-dialog-layer]");if(!b)return!1;const o=document.querySelectorAll("[data-dialog-layer]");return o.length>0&&o[o.length-1]===b},i=b=>{if(!t())return;const o=ne==null?void 0:ne.closest('[data-slot="dialog-content"]');if(!o)return;const u=b.target;u instanceof Node&&(o.contains(u)||u instanceof Element&&u.closest(".oss-ctx-menu"))||(b.stopImmediatePropagation(),queueMicrotask(()=>{if(!t())return;const a=(z&&z.isConnected?z:ne)??o.querySelector("input, button");a==null||a.focus({preventScroll:!0})}))},g=b=>{t()&&(b.preventDefault(),b.stopImmediatePropagation())};document.addEventListener("focusin",i,!0),document.addEventListener("interactOutside.focusOutside",g,!0),r.onCleanup(()=>{document.removeEventListener("focusin",i,!0),document.removeEventListener("interactOutside.focusOutside",g,!0)})}return(kn=n.renderFooterActions)==null||kn.call(n,{viewMode:h,checkedCount:()=>T().size,selectedItem:Qe,showPrompts:Dt,togglePrompts:()=>sn(t=>!t),openSelected:()=>Kt(),openChecked:Et}),(()=>{var t=Rs(),i=t.firstChild,g=i.firstChild;e.addEventListener(t,"keydown",m?void 0:Rt,!0);var b=ne;return typeof b=="function"?e.use(b,t):ne=t,e.className(t,m?"oss-root":"oss-pane-root"),e.insert(g,e.createComponent(s.Button,{size:"small",get variant(){return h()==="sessions"?"contrast":"ghost"},icon:"calendar",onClick:()=>{O(new Set),v("sessions")},get children(){return[m?"Sessions (YY/MM/DD)":"Sessions",ks()]}}),null),e.insert(g,e.createComponent(s.Button,{size:"small",get variant(){return h()==="openTabs"?"contrast":"ghost"},icon:"sessions-stack",onClick:()=>{O(new Set),v("openTabs")},get children(){return[e.memo(()=>m?`Open tabs (${U().length})`:`Open (${U().length})`),ys()]}}),null),e.insert(g,e.createComponent(s.Button,{size:"small",get variant(){return h()==="bookmarks"?"contrast":"ghost"},icon:"pin",onClick:()=>{O(new Set),v("bookmarks")},get children(){return[e.memo(()=>m?`Bookmarked tab groups (${H().length})`:`Groups (${H().length})`),xs()]}}),null),e.insert(i,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"plus",onClick:()=>ft(W()),get children(){return[e.memo(()=>m?`Bookmark all open (${W().length})`:`Bookmark (${W().length})`),ws()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return ln()},keyed:!0,children:o=>(()=>{var u=qs(),a=u.firstChild,d=a.firstChild,C=d.nextSibling;C.nextSibling;var k=a.nextSibling;return e.insert(a,()=>o.sessions.length,C),e.insert(k,e.createComponent(s.TextInput,{label:"Tab group name",placeholder:"Group name (e.g. vedAH-svara)",get value(){return o.name},onInput:P=>Ne(B=>B?{...B,name:P}:null),onSubmit:P=>{var B;Ce(P,o.sessions)&&((B=o.onSaved)==null||B.call(o),Ne(null))},autofocus:!0})),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!o.name.trim()},onClick:()=>{var P;Ce(o.name,o.sessions)&&((P=o.onSaved)==null||P.call(o),Ne(null))},get children(){return["Save",He()]}}),null),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Ne(null),get children(){return["Cancel",Ot()]}}),null),u})()}),null),e.insert(t,e.createComponent(r.Show,{get when(){return h()==="sessions"},get children(){return[(()=>{var o=Ds(),u=o.firstChild,a=u.nextSibling;return e.insert(u,e.createComponent(s.TextInput,{label:"Search sessions and prompts",placeholder:m?"Search titles, prompts, folder, or ses_... ID (Ctrl+F)":"Search titles & prompts… (Ctrl+F)",type:"search",get value(){return I()},onInput:d=>{qe({}),L(500),$(d)},autofocus:m})),e.insert(a,e.createComponent(s.Button,{size:"small",get variant(){return De()?"contrast":"neutral"},icon:"bolt",get busy(){return Jn()},onClick:()=>void mn(),get children(){return[m?"Find unfinished (LLM)":"Unfinished",Tn()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",get variant(){return V()==="tbc"?"contrast":"neutral"},icon:"checklist",onClick:()=>dt(d=>d==="tbc"?"all":d==="all"?"done":"tbc"),get children(){return[e.memo(()=>e.memo(()=>V()==="tbc")()?"TBC":V()==="done"?"Done":"All"),Cs()]}}),null),e.insert(a,e.createComponent(r.Show,{get when(){return f()},get children(){return e.createComponent(s.Button,{size:"small",get variant(){return D()?"contrast":"neutral"},icon:"folder",onClick:()=>N(d=>!d),get children(){return[e.memo(()=>D()?"Folder":"All dirs"),Ss()]}})}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",get variant(){return w()?"contrast":"neutral"},icon:"archive",onClick:()=>Q(d=>!d),get children(){return[e.memo(()=>w()?"Arch: on":"Arch: off"),$s()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"ghost",get icon(){return Pt()==="expanded"?"collapse":"expand"},onClick:()=>{qe({}),an(d=>d==="expanded"?"collapsed":"expanded")},get children(){return[e.memo(()=>Pt()==="expanded"?"Collapse":"Expand"),_s()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"refresh",get busy(){return Je()},onClick:()=>void un(),get children(){return[m?"Refresh":"",Is()]}}),null),o})(),e.createComponent(r.Show,{get when(){return De()},children:o=>(()=>{var u=Ns(),a=u.firstChild,d=a.firstChild,C=d.nextSibling,k=C.nextSibling,P=k.nextSibling;return P.nextSibling,e.insert(C,()=>o().reasons.size),e.insert(a,()=>o().scanned,P),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>It(null),get children(){return["Clear",Tn()]}}),null),u})()}),e.createComponent(r.Show,{get when(){return T().size>0},get children(){var o=En(),u=o.firstChild,a=u.firstChild;return e.insert(a,()=>T().size),e.insert(o,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:Et,get children(){return["Open ",e.memo(()=>T().size),He()]}}),null),e.insert(o,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"pin",onClick:Lt,get children(){return["Group",Bn()]}}),null),e.insert(o,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"circle-check",onClick:()=>{G([...T()],!0),O(new Set)},get children(){return["Done",zs()]}}),null),e.insert(o,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"clock",onClick:()=>{G([...T()],!1),O(new Set)},get children(){return["TBC",Ps()]}}),null),e.insert(o,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>O(new Set),get children(){return["Clear",Kn()]}}),null),o}}),(()=>{var o=As(),u=o.firstChild,a=u.nextSibling;return e.insert(u,e.createComponent(r.Show,{get when(){return j()},fallback:"Indexing…",children:d=>m?`Showing ${d().items.length} of ${d().total} matches (${d().indexedSessions} sessions · ${d().indexedPrompts} user prompts · ${J().size} done)`:`${d().items.length}/${d().total} · ${d().indexedPrompts} prompts · ${J().size} done`})),e.insert(a,e.createComponent(r.Show,{get when(){return Ae().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>Ze(Ae().map(d=>d.sessionId)),get children(){return[e.memo(()=>Ae().every(d=>T().has(d.sessionId))?"None":"Select all"),Ln()]}})}}),null),e.insert(a,e.createComponent(r.Show,{get when(){return be()},get children(){return e.createComponent(s.Loader,{size:"small"})}}),null),o})(),e.createComponent(r.Show,{get when(){return Qn()},children:o=>(()=>{var u=Os();return u.firstChild,e.insert(u,o,null),u})()}),(()=>{var o=Es(),u=o.firstChild,a=z;return typeof a=="function"?e.use(a,u):z=u,e.insert(u,e.createComponent(r.Show,{get when(){return!be()||ke().length>0},get fallback(){return(()=>{var d=Nn();return e.insert(d,e.createComponent(s.Loader,{size:"normal"})),d})()},get children(){return e.createComponent(r.Show,{get when(){return ke().length>0},get fallback(){return Fs()},get children(){return[e.createComponent(r.For,{get each(){return ht()},children:d=>{const C=()=>se(d.key);return(()=>{var k=On(),P=k.firstChild,B=P.firstChild,F=B.firstChild,R=F.firstChild,te=F.nextSibling,_=te.nextSibling;return B.$$click=()=>{ce(`node:${d.key}`),bt(d.key)},B.addEventListener("mouseenter",()=>ce(`node:${d.key}`)),e.insert(B,e.createComponent(s.Icon,{get name(){return C()?"chevron-down":"chevron-right"},size:"small"}),F),e.insert(F,()=>d.yy,R),e.insert(te,()=>d.fullYear),e.insert(_,()=>d.count),e.insert(k,e.createComponent(r.Show,{get when(){return C()},get children(){var M=Ft();return e.insert(M,e.createComponent(r.For,{get each(){return d.months},children:p=>{const c=()=>se(p.key);return(()=>{var S=On(),q=S.firstChild,y=q.firstChild,Z=y.firstChild,yt=Z.firstChild,et=Z.nextSibling,xt=et.nextSibling;return y.$$click=()=>{ce(`node:${p.key}`),bt(p.key)},y.addEventListener("mouseenter",()=>ce(`node:${p.key}`)),e.insert(y,e.createComponent(s.Icon,{get name(){return c()?"chevron-down":"chevron-right"},size:"small"}),Z),e.insert(Z,()=>p.key,yt),e.insert(et,()=>p.monthName),e.insert(xt,()=>p.count),e.insert(S,e.createComponent(r.Show,{get when(){return c()},get children(){var re=Ft();return e.insert(re,e.createComponent(r.For,{get each(){return p.days},children:X=>{const tt=()=>se(X.key),qt=()=>X.items.map(nt=>nt.sessionId);return(()=>{var nt=js(),rs=nt.firstChild,wt=rs.firstChild,Ge=wt.nextSibling,Nt=Ge.firstChild,yn=Nt.nextSibling,is=yn.nextSibling;return wt.addEventListener("change",()=>Ze(qt())),Ge.$$click=()=>{ce(`node:${X.key}`),bt(X.key)},Ge.addEventListener("mouseenter",()=>ce(`node:${X.key}`)),e.insert(Ge,e.createComponent(s.Icon,{get name(){return tt()?"chevron-down":"chevron-right"},size:"small"}),Nt),e.insert(Nt,()=>X.key),e.insert(yn,()=>X.weekday),e.insert(is,()=>X.items.length),e.insert(nt,e.createComponent(r.Show,{get when(){return tt()},get children(){var oe=Ft();return e.insert(oe,e.createComponent(r.For,{get each(){return X.items},children:A=>{const ie=()=>dn(A.sessionId),st=()=>Xn(A.lastModel),ot=()=>le(A.sessionId),as=()=>{var ae;return(ae=De())==null?void 0:ae.reasons.get(A.sessionId)},ls=()=>({server:K(),id:A.sessionId,title:A.title,directory:A.directory});return(()=>{var ae=Qs(),xn=ae.firstChild,wn=xn.firstChild,Ct=xn.nextSibling,Cn=Ct.firstChild,Ue=Cn.firstChild,rt=Ue.firstChild,cs=Ue.nextSibling,ge=Cn.nextSibling,Sn=ge.firstChild,ye=Sn.nextSibling,ds=ye.firstChild,ps=Ct.nextSibling,it=ps.firstChild,$n=it.firstChild;return ae.$$contextmenu=x=>gn(x,ls()),ae.addEventListener("mouseenter",()=>{ce(`ses:${A.sessionId}`),ut(A.sessionId)}),wn.$$click=x=>{x.stopPropagation(),Fe(A.sessionId,x.shiftKey)},Ct.$$click=x=>{if(x.shiftKey||x.ctrlKey||x.metaKey){x.preventDefault(),Fe(A.sessionId,x.shiftKey);return}Kt(A)},e.insert(Ue,e.createComponent(r.Show,{get when(){return ie()==="running"},get children(){var x=Fn();return x.firstChild,e.insert(x,e.createComponent(s.Icon,{name:"bolt",size:"small"}),null),x}}),rt),e.insert(Ue,e.createComponent(r.Show,{get when(){return ie()==="attention"},get children(){var x=Gs();return x.firstChild,e.insert(x,e.createComponent(s.Icon,{name:"circle-exclamation",size:"small"}),null),x}}),rt),e.insert(Ue,e.createComponent(r.Show,{get when(){return ie()==="focused"},get children(){var x=jn();return x.firstChild,e.insert(x,e.createComponent(s.Icon,{name:"status-active",size:"small"}),null),x}}),rt),e.insert(Ue,e.createComponent(r.Show,{get when(){return ie()==="open"},get children(){var x=Us();return x.firstChild,e.insert(x,e.createComponent(s.Icon,{name:"eye",size:"small"}),null),x}}),rt),e.insert(rt,()=>A.title),e.insert(cs,()=>Hn(A.timeUpdated)),e.insert(Sn,()=>Gt(A.directory)),e.insert(ge,e.createComponent(r.Show,{get when(){return ie()==="running"},get children(){return Ys()}}),ye),e.insert(ge,e.createComponent(r.Show,{get when(){return ie()==="attention"},get children(){return Hs()}}),ye),e.insert(ge,e.createComponent(r.Show,{get when(){return ie()==="focused"},get children(){return Gn()}}),ye),e.insert(ge,e.createComponent(r.Show,{get when(){return ie()==="open"},get children(){return Xs()}}),ye),e.insert(ge,e.createComponent(r.Show,{get when(){return as()},children:x=>(()=>{var Ye=Zs();return Ye.firstChild,e.insert(Ye,x,null),Ye})()}),ye),e.insert(ge,e.createComponent(r.Show,{get when(){return st()},get children(){var x=Un();return e.insert(x,st),e.effect(()=>e.setAttribute(x,"title",A.lastModel)),x}}),ye),e.insert(ye,()=>A.promptCount,ds),e.insert(ge,e.createComponent(r.Show,{get when(){return A.archived},get children(){return Ws()}}),null),e.insert(ge,e.createComponent(r.Show,{get when(){return A.outcome==="failed"},get children(){return Vs()}}),null),e.insert(Ct,e.createComponent(r.Show,{get when(){return A.snippet},get children(){var x=Js();return e.insert(x,()=>A.snippet),x}}),null),it.$$click=x=>{x.stopPropagation(),G([A.sessionId],!ot())},e.insert(it,e.createComponent(s.Icon,{get name(){return ot()?"circle-check":"clock"},size:"small"}),$n),e.insert($n,()=>ot()?"Done":"TBC"),e.effect(x=>{var An,Mn;var Ye=`ses:${A.sessionId}`,_n=A.sessionId,In=Re()===`ses:${A.sessionId}`||!((An=Re())!=null&&An.startsWith("node:"))&&((Mn=Qe())==null?void 0:Mn.sessionId)===A.sessionId?"true":"false",Dn=T().has(A.sessionId)?"true":"false",zn=`oss-status-btn ${ot()?"oss-status-done":""}`,Pn=ot()?"Marked Done — click to set To be continued":"To be continued — click to mark Done";return Ye!==x.e&&e.setAttribute(ae,"data-nav-id",x.e=Ye),_n!==x.t&&e.setAttribute(ae,"data-session-id",x.t=_n),In!==x.a&&e.setAttribute(ae,"data-active",x.a=In),Dn!==x.o&&e.setAttribute(ae,"data-checked",x.o=Dn),zn!==x.i&&e.className(it,x.i=zn),Pn!==x.n&&e.setAttribute(it,"title",x.n=Pn),x},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),e.effect(()=>wn.checked=T().has(A.sessionId)),ae})()}})),oe}}),null),e.effect(oe=>{var A=`Select all ${X.items.length} sessions on ${X.key}`,ie=`node:${X.key}`,st=Re()===`node:${X.key}`?"true":"false";return A!==oe.e&&e.setAttribute(wt,"title",oe.e=A),ie!==oe.t&&e.setAttribute(Ge,"data-nav-id",oe.t=ie),st!==oe.a&&e.setAttribute(Ge,"data-active",oe.a=st),oe},{e:void 0,t:void 0,a:void 0}),e.effect(()=>wt.checked=qt().length>0&&qt().every(oe=>T().has(oe))),nt})()}})),re}}),null),e.effect(re=>{var X=`node:${p.key}`,tt=Re()===`node:${p.key}`?"true":"false";return X!==re.e&&e.setAttribute(y,"data-nav-id",re.e=X),tt!==re.t&&e.setAttribute(y,"data-active",re.t=tt),re},{e:void 0,t:void 0}),S})()}})),M}}),null),e.effect(M=>{var p=`node:${d.key}`,c=Re()===`node:${d.key}`?"true":"false";return p!==M.e&&e.setAttribute(B,"data-nav-id",M.e=p),c!==M.t&&e.setAttribute(B,"data-active",M.t=c),M},{e:void 0,t:void 0}),k})()}}),e.createComponent(r.Show,{get when(){var d;return(((d=j())==null?void 0:d.total)??0)>ke().length},get children(){var d=Ts();return e.insert(d,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"arrow-down-to-line",onClick:()=>L(C=>C+500),get children(){return["Load 500 more (",e.memo(()=>{var C;return(((C=j())==null?void 0:C.total)??0)-ke().length})," remaining)",Ms()]}})),d}})]}})}})),e.insert(o,e.createComponent(r.Show,{get when(){return m&&Dt()},get children(){var d=Ks(),C=d.firstChild;return e.insert(C,()=>{var k;return((k=Qe())==null?void 0:k.title)??"Prompts"}),e.insert(d,e.createComponent(r.Show,{get when(){return!es()},get fallback(){return(()=>{var k=Nn();return e.insert(k,e.createComponent(s.Loader,{size:"small"})),k})()},get children(){var k=Bs();return e.insert(k,e.createComponent(r.Show,{get when(){return rn().length>0},get fallback(){return eo()},get children(){return e.createComponent(r.For,{get each(){return rn()},children:P=>(()=>{var B=to(),F=B.firstChild,R=F.nextSibling;return e.insert(F,()=>Hn(P.timeCreated)),e.insert(R,()=>P.text),B})()})}})),k}}),null),d}}),null),o})()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return h()==="openTabs"},get children(){return[(()=>{var o=Ls();return o.firstChild,e.insert(o,e.createComponent(r.Show,{get when(){return U().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>Ze(U().map(u=>u.session.id)),get children(){return[e.memo(()=>U().every(u=>T().has(u.session.id))?"Unselect all":"Select all"),Ln()]}})}}),null),o})(),e.createComponent(r.Show,{get when(){return T().size>0},get children(){var o=En(),u=o.firstChild,a=u.firstChild;return e.insert(a,()=>T().size),e.insert(o,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"pin",onClick:Lt,get children(){return["Bookmark group…",Bn()]}}),null),e.insert(o,e.createComponent(s.Button,{size:"small",variant:"danger",icon:"close",onClick:()=>{const d=T();for(const C of U())d.has(C.session.id)&&l.tabs.close(C.tabKey);O(new Set)},get children(){return["Close tabs",Rn()]}}),null),e.insert(o,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close-small",onClick:()=>O(new Set),get children(){return["Clear",Kn()]}}),null),o}}),(()=>{var o=qn(),u=z;return typeof u=="function"?e.use(u,o):z=o,e.insert(o,e.createComponent(r.Show,{get when(){return U().length>0},get fallback(){return no()},get children(){return e.createComponent(r.For,{get each(){return U()},children:a=>{const d=()=>dn(a.session.id),C=()=>le(a.session.id);return(()=>{var k=so(),P=k.firstChild,B=P.firstChild,F=P.nextSibling,R=F.firstChild,te=R.firstChild,_=te.firstChild,M=R.nextSibling,p=M.firstChild,c=F.nextSibling,S=c.firstChild,q=S.firstChild;return k.$$contextmenu=y=>gn(y,a.session,a.tabKey),k.addEventListener("mouseenter",()=>{ce(`ses:${a.session.id}`),ut(a.session.id)}),B.$$click=y=>{y.stopPropagation(),Fe(a.session.id,y.shiftKey)},F.$$click=y=>{var Z;if(y.shiftKey||y.ctrlKey||y.metaKey){y.preventDefault(),Fe(a.session.id,y.shiftKey);return}l.tabs.focus(a.tabKey),(Z=n.onRequestClose)==null||Z.call(n)},e.insert(te,e.createComponent(r.Show,{get when(){return d()==="running"},get children(){var y=Fn();return y.firstChild,e.insert(y,e.createComponent(s.Icon,{name:"bolt",size:"small"}),null),y}}),_),e.insert(te,e.createComponent(r.Show,{get when(){return a.active},get children(){var y=jn();return y.firstChild,e.insert(y,e.createComponent(s.Icon,{name:"status-active",size:"small"}),null),y}}),_),e.insert(_,()=>a.session.title),e.insert(p,()=>Gt(a.session.directory)),e.insert(M,e.createComponent(r.Show,{get when(){return a.active},get children(){return Gn()}}),null),e.insert(M,e.createComponent(r.Show,{get when(){return a.lastModel},get children(){var y=Un();return e.insert(y,()=>Xn(a.lastModel)),e.effect(()=>e.setAttribute(y,"title",a.lastModel)),y}}),null),S.$$click=y=>{y.stopPropagation(),G([a.session.id],!C())},e.insert(S,e.createComponent(s.Icon,{get name(){return C()?"circle-check":"clock"},size:"small"}),q),e.insert(q,()=>C()?"Done":"TBC"),e.effect(y=>{var Z=`ses:${a.session.id}`,yt=a.session.id,et=ve()===a.session.id?"true":"false",xt=T().has(a.session.id)?"true":"false",re=`oss-status-btn ${C()?"oss-status-done":""}`;return Z!==y.e&&e.setAttribute(k,"data-nav-id",y.e=Z),yt!==y.t&&e.setAttribute(k,"data-session-id",y.t=yt),et!==y.a&&e.setAttribute(k,"data-active",y.a=et),xt!==y.o&&e.setAttribute(k,"data-checked",y.o=xt),re!==y.i&&e.className(S,y.i=re),y},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),e.effect(()=>B.checked=T().has(a.session.id)),k})()}})}})),o})()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return h()==="bookmarks"},get children(){var o=qn(),u=z;return typeof u=="function"?e.use(u,o):z=o,e.insert(o,e.createComponent(r.Show,{get when(){return H().length>0},get fallback(){return oo()},get children(){return e.createComponent(r.For,{get each(){return H()},children:a=>(()=>{var d=po(),C=d.firstChild,k=C.firstChild,P=k.firstChild,B=P.nextSibling,F=B.nextSibling,R=k.nextSibling,te=C.nextSibling;return d.addEventListener("mouseenter",()=>{ce(`grp:${a.id}`),tn(a.id)}),P.$$click=()=>{l.stores.bookmarks.update(_=>{const M=_.groups.find(p=>p.id===a.id);M&&(M.color=vo(M.color))})},e.insert(B,()=>a.name),e.insert(F,()=>a.sessions.length),e.insert(R,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:()=>{var _;Y(a.sessions,!1),(_=n.onRequestClose)==null||_.call(n)},get children(){return["Open",He()]}}),null),e.insert(R,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"repeat",onClick:()=>{var _;Y(a.sessions,!0),(_=n.onRequestClose)==null||_.call(n)},get children(){return["Replace",ro()]}}),null),e.insert(R,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"close",get disabled(){return we(a.sessions)===0},onClick:()=>pe(a),get children(){return["Close (",e.memo(()=>we(a.sessions)),")",Rn()]}}),null),e.insert(R,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"plus",onClick:()=>Se(a.id,W()),get children(){return["Add open",io()]}}),null),e.insert(R,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"pencil-line",onClick:()=>{Oe(a.id),Mt(a.name)},get children(){return["Rename",ao()]}}),null),e.insert(R,e.createComponent(s.Button,{size:"small",variant:"danger",icon:"trash",onClick:()=>{l.stores.bookmarks.update(_=>{_.groups=_.groups.filter(M=>M.id!==a.id)})},get children(){return["Delete",lo()]}}),null),e.insert(d,e.createComponent(r.Show,{get when(){return cn()===a.id},get children(){var _=co(),M=_.firstChild;return e.insert(M,e.createComponent(s.TextInput,{label:"New group name",get value(){return At()},onInput:Mt,onSubmit:p=>{const c=p.trim();c&&(l.stores.bookmarks.update(S=>{const q=S.groups.find(y=>y.id===a.id);q&&(q.name=c,q.updatedAt=Date.now())}),Oe(null))},autofocus:!0})),e.insert(_,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!At().trim()},onClick:()=>{const p=At().trim();p&&(l.stores.bookmarks.update(c=>{const S=c.groups.find(q=>q.id===a.id);S&&(S.name=p,S.updatedAt=Date.now())}),Oe(null))},get children(){return["Save",He()]}}),null),e.insert(_,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Oe(null),get children(){return["Cancel",Ot()]}}),null),_}}),te),e.insert(te,e.createComponent(r.For,{get each(){return a.sessions},children:_=>(()=>{var M=uo(),p=M.firstChild,c=p.firstChild,S=c.nextSibling;return p.$$click=()=>{var q;Y([_],!1),(q=n.onRequestClose)==null||q.call(n)},e.insert(c,()=>_.title),e.insert(S,()=>Gt(_.directory)),e.insert(M,e.createComponent(s.IconButton,{icon:"close-small",label:"Remove from group",size:"small",variant:"ghost",onClick:()=>{l.stores.bookmarks.update(q=>{const y=q.groups.find(Z=>Z.id===a.id);y&&(y.sessions=y.sessions.filter(Z=>Z.id!==_.id),y.updatedAt=Date.now())})}}),null),M})()})),e.effect(_=>{var y;var M=`grp:${a.id}`,p=a.id,c=(ze()??((y=H()[0])==null?void 0:y.id))===a.id?"true":"false",S=jt(a.color),q=jt(a.color);return M!==_.e&&e.setAttribute(d,"data-nav-id",_.e=M),p!==_.t&&e.setAttribute(d,"data-group-id",_.t=p),c!==_.a&&e.setAttribute(d,"data-active",_.a=c),S!==_.o&&e.setStyleProperty(P,"background",_.o=S),q!==_.i&&e.setStyleProperty(te,"border-left-color",_.i=q),_},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),d})()})}})),o}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return m?Xe():null},keyed:!0,children:o=>Ut(o)}),null),t})()}const Ee=(n="sessions",s)=>{$e&&($e.close(),$e=void 0);const m=l.ui,f=l.dialogs.open(h=>{const[v,I]=r.createSignal(null);return r.onCleanup(()=>{$e===f&&($e=void 0),lt=void 0}),e.createComponent(m.Dialog,{title:"All sessions, prompts & tab groups",description:"Browse YY/MM/DD history, mark Done/TBC, find unfinished sessions with an LLM, or right-click multi-selected tabs to bookmark into Chrome-style groups.",size:"x-large",get footer(){return(()=>{var $=go(),D=$.firstChild,N=D.nextSibling;return e.insert(N,e.createComponent(r.Show,{get when(){var w;return((w=v())==null?void 0:w.viewMode())==="sessions"},get children(){return e.createComponent(m.Button,{variant:"ghost",icon:"comment",onClick:()=>{var w;return(w=v())==null?void 0:w.togglePrompts()},get children(){return[e.memo(()=>{var w;return(w=v())!=null&&w.showPrompts()?"Hide prompts":"Inspect prompts"}),mo()]}})}}),null),e.insert(N,e.createComponent(m.Button,{variant:"neutral",icon:"close",get onClick(){return h.close},get children(){return["Close",Ot()]}}),null),e.insert(N,e.createComponent(r.Show,{get when(){var w;return(((w=v())==null?void 0:w.checkedCount())??0)>0},get fallback(){return e.createComponent(r.Show,{get when(){var w;return((w=v())==null?void 0:w.viewMode())==="sessions"},get children(){return e.createComponent(m.Button,{variant:"contrast",icon:"arrow-up-right",get disabled(){var w;return!((w=v())!=null&&w.selectedItem())},onClick:()=>{var w;return(w=v())==null?void 0:w.openSelected()},get children(){return["Open session",He()]}})}})},get children(){return e.createComponent(m.Button,{variant:"contrast",icon:"arrow-up-right",onClick:()=>{var w;return(w=v())==null?void 0:w.openChecked()},get children(){return["Open ",e.memo(()=>{var w;return(w=v())==null?void 0:w.checkedCount()})," selected",He()]}})}}),null),$})()},get children(){return e.createComponent(Vt,{variant:"dialog",initialView:n,initialBookmarkDraft:s,get onRequestClose(){return h.close},registerInlineTrigger:$=>{lt=$},renderFooterActions:$=>I(()=>$)})}})});$e=f},[Jt,Wn]=r.createSignal(null),Qt=()=>{const n=document.querySelector("main"),s=n==null?void 0:n.parentElement;s&&s!==Jt()&&Wn(s)},Zt=new MutationObserver(()=>Qt());Zt.observe(document.body,{childList:!0,subtree:!0}),Qt(),r.onCleanup(()=>Zt.disconnect());const Vn=n=>{n.preventDefault();const s=n.clientX,m=l.stores.explorer.value.width,f=v=>{const I=Math.min(640,Math.max(260,m+(v.clientX-s)));l.stores.explorer.update($=>{$.width=I})},h=()=>{window.removeEventListener("mousemove",f,!0),window.removeEventListener("mouseup",h,!0)};window.addEventListener("mousemove",f,!0),window.addEventListener("mouseup",h,!0)},ct=()=>{l.stores.explorer.update(n=>{n.open=!n.open})};l.add(ee.Slot,{at:"window.bottom",render:()=>[e.createComponent(r.Show,{get when(){return e.memo(()=>!l.dialogs.active())()?Xe():null},keyed:!0,children:n=>Ut(n)}),e.createComponent(r.Show,{get when(){return Jt()},keyed:!0,children:n=>e.createComponent(e.Portal,{mount:n,get children(){return e.createComponent(r.Show,{get when(){return l.stores.explorer.value.open},get fallback(){return(()=>{var s=ho();return s.$$click=ct,e.insert(s,e.createComponent(l.ui.Icon,{name:"chevron-double-right",size:"small"})),s})()},get children(){var s=fo(),m=s.firstChild,f=m.firstChild,h=f.firstChild,v=h.firstChild,I=h.nextSibling,$=m.nextSibling;return e.insert(h,e.createComponent(l.ui.Icon,{name:"calendar",size:"small"}),v),e.insert(I,e.createComponent(l.ui.IconButton,{icon:"outline-expand",label:"Open full dialog (Ctrl+Shift+K)",size:"small",variant:"ghost",onClick:()=>Ee("sessions")}),null),e.insert(I,e.createComponent(l.ui.IconButton,{icon:"chevron-left",label:"Collapse explorer (Ctrl+Shift+E)",size:"small",variant:"ghost",onClick:ct}),null),e.insert(m,e.createComponent(Vt,{variant:"pane",registerInlineTrigger:D=>{_t=D}}),null),$.$$mousedown=Vn,e.effect(D=>e.setStyleProperty(s,"width",`${Math.min(640,Math.max(260,l.stores.explorer.value.width))}px`)),s}})}})})]}),l.add(ee.Command,()=>({id:"toggle-explorer",title:"Toggle left session explorer",description:"Show or collapse the persistent left YY/MM/DD session explorer pane",keywords:"sidebar explorer left pane tree sessions",section:"navigation",bind:"mod+shift+e",featured:!0,run:ct})),l.add(ee.Command,()=>({id:"search",title:"Search all sessions & prompts",description:"Full-text search across all past sessions, user prompts, and bookmarked tab groups",keywords:"history past sessions prompts search fts unfinished",section:"navigation",bind:"mod+shift+k",slash:{name:"history"},featured:!0,run:()=>Ee("sessions")})),l.add(ee.Command,()=>({id:"bookmark-open-tabs",title:"Bookmark open sessions as tab group",description:"Save all currently open session tabs into a named Chrome-style tab group",keywords:"bookmark tab group save open sessions",section:"navigation",run:()=>Ee("bookmarks",W())})),l.add(ee.Command,()=>({id:"open-bookmark-group",title:"Bookmarked tab groups (open or create)",description:"Open, create, rename, or manage saved Chrome-style tab groups",keywords:"bookmark tab group open create restore",section:"navigation",bind:"mod+shift+b",run:()=>{const n=l.stores.bookmarks.value.groups;Ee("bookmarks",n.length===0?W():void 0)}})),l.add(ee.TitlebarItem,()=>({id:"explorer",icon:"layout-left",label:l.stores.explorer.value.open?"Hide explorer":"Explorer",title:"Toggle left session explorer pane (Ctrl+Shift+E)",pressed:l.stores.explorer.value.open,run:ct})),l.add(ee.TitlebarItem,()=>({id:"search",icon:"magnifying-glass",label:_e().size>0?`All sessions (${_e().size} tabs)`:"All sessions",title:"Search all past sessions, prompts & bookmarked tab groups (Ctrl+Shift+K)",run:()=>Ee(_e().size>0?"openTabs":"sessions")}))}});e.delegateEvents(["contextmenu","click","keydown","mousedown"]);exports.default=So;
