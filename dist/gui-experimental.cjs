"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),F=require("effect"),o=require("solid-js"),te=require("@opencode/plugin/gui"),hs=require("@opencode/plugin/rpc"),Ct=hs.Rpc.define({id:"opencode-san.session-search",methods:{search:{input:{type:"object",properties:{query:{type:"string"},directory:{type:"string"},includeArchived:{type:"boolean"},includeEphemeral:{type:"boolean"},onlySessionIds:{type:"array",items:{type:"string"}},excludeSessionIds:{type:"array",items:{type:"string"}},limit:{type:"integer"},offset:{type:"integer"}},required:["query"],additionalProperties:!1},output:{type:"object",properties:{total:{type:"integer"},indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},items:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},title:{type:"string"},directory:{type:"string"},timeCreated:{type:"integer"},timeUpdated:{type:"integer"},archived:{type:"boolean"},outcome:{type:"string"},lastModel:{type:"string"},matchSource:{type:"string"},snippet:{type:"string"},promptCount:{type:"integer"}},required:["sessionId","title","directory","timeCreated","timeUpdated","archived","outcome","lastModel","matchSource","snippet","promptCount"],additionalProperties:!1}}},required:["total","indexedSessions","indexedPrompts","items"],additionalProperties:!1}},prompts:{input:{type:"object",properties:{sessionId:{type:"string"}},required:["sessionId"],additionalProperties:!1},output:{type:"object",properties:{sessionId:{type:"string"},prompts:{type:"array",items:{type:"object",properties:{messageId:{type:"string"},timeCreated:{type:"integer"},text:{type:"string"}},required:["messageId","timeCreated","text"],additionalProperties:!1}}},required:["sessionId","prompts"],additionalProperties:!1}},refresh:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},syncedMs:{type:"integer"}},required:["indexedSessions","indexedPrompts","syncedMs"],additionalProperties:!1}},findUnfinished:{input:{type:"object",properties:{excludeSessionIds:{type:"array",items:{type:"string"}},directory:{type:"string"},includeArchived:{type:"boolean"},limit:{type:"integer"}},additionalProperties:!1},output:{type:"object",properties:{scanned:{type:"integer"},model:{type:"string"},matches:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},reason:{type:"string"}},required:["sessionId","reason"],additionalProperties:!1}}},required:["scanned","model","matches"],additionalProperties:!1}}},events:{}});var vs=e.template("<div class=oss-ctx-sep>"),bs=e.template("<div class=oss-ctx-label>Add to tab group"),ks=e.template("<button type=button class=oss-ctx-item><span>Open "),ys=e.template("<button type=button class=oss-ctx-item><span>Close <!> open tab(s)"),xs=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label> <!> selected</div><button type=button class=oss-ctx-item><span>Bookmark to new tab group…</span></button><div class=oss-ctx-sep></div><button type=button class=oss-ctx-item><span>"),ws=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px;overflow:hidden><span class=oss-dot></span><span style=overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span></span><span style=opacity:0.6;font-size:11px>"),Cs=e.template("<span class=oss-kbd>Alt+1"),Ss=e.template("<span class=oss-kbd>Alt+2"),$s=e.template("<span class=oss-kbd>Alt+3"),_s=e.template("<span class=oss-kbd>Alt+B"),jn=e.template("<span class=oss-kbd>Alt+U"),Is=e.template("<span class=oss-kbd>Alt+S"),Ds=e.template("<span class=oss-kbd>Alt+P"),zs=e.template("<span class=oss-kbd>Alt+H"),Ps=e.template("<span class=oss-kbd>Alt+E"),As=e.template("<span class=oss-kbd>Ctrl+R"),Bs=e.template("<div class=oss-toolbar><div class=oss-search-wrap></div><div class=oss-controls>"),rt=e.template("<span class=oss-kbd>Enter"),Gn=e.template("<span class=oss-kbd>Alt+G"),Ms=e.template("<span class=oss-kbd>Alt+M"),Ts=e.template("<span class=oss-kbd>Alt+T"),Un=e.template("<span class=oss-kbd>Alt+0"),Yn=e.template("<div class=oss-bulk-bar><span><strong></strong> selected"),Hn=e.template("<span class=oss-kbd>Ctrl+A"),Ks=e.template("<div class=oss-meta-bar><span></span><div style=display:flex;align-items:center;gap:6px>"),Es=e.template("<span class=oss-kbd>Alt+L"),Ls=e.template("<div class=oss-footer-row>"),Rs=e.template("<div class=oss-preview-list>"),qs=e.template("<div class=oss-preview><div style=font-size:12px;font-weight:600>"),Ns=e.template("<div class=oss-body><div class=oss-list tabindex=-1>"),Os=e.template("<div class=oss-meta-bar><span>Select multiple &amp; <strong>right-click</strong> to bookmark into a group."),Xn=e.template("<span class=oss-kbd>Alt+C"),Wn=e.template("<div class=oss-list tabindex=-1>"),Fs=e.template("<div tabindex=-1><div class=oss-nav-tabs><div class=oss-nav-pills>"),Kt=e.template("<span class=oss-kbd>Esc"),js=e.template("<div class=oss-inline-box><span style=font-size:12px;font-weight:600>Save <!> session(s):</span><div class=oss-inline-input-wrap>"),Gs=e.template("<div class=oss-llm-bar><span>LLM: <strong></strong> unfinished (<!> scanned)"),Us=e.template("<div class=oss-empty>Failed: "),en=e.template("<div class=oss-empty>"),Ys=e.template("<div class=oss-empty>No sessions matched the current filter."),tn=e.template("<div class=oss-tree-children>"),Vn=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label>/</span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),Hs=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><input type=checkbox class=oss-check><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label></span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),Jn=e.template('<span class=oss-active-icon title="Running right now"><span class="oss-dot oss-dot-running">'),Xs=e.template('<span class=oss-active-icon title="Needs approval or input"><span class="oss-dot oss-dot-attention">'),Qn=e.template('<span class=oss-active-icon title="Current active tab"><span class="oss-dot oss-dot-open">'),Ws=e.template('<span class=oss-active-icon title="Open in a tab"><span class="oss-dot oss-dot-open">'),Vs=e.template('<span class="oss-badge oss-badge-running">running'),Js=e.template('<span class="oss-badge oss-badge-attention">needs input'),Zn=e.template('<span class="oss-badge oss-badge-open">current'),Qs=e.template('<span class="oss-badge oss-badge-open">open'),es=e.template('<span class="oss-badge oss-badge-model">'),Zs=e.template("<span class=oss-badge>archived"),eo=e.template("<span class=oss-badge>failed"),to=e.template("<div class=oss-snippet>"),no=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div><span class=oss-row-date></span></div><div class=oss-row-sub><span class=oss-dir></span><span class=oss-badge>p</span></div></button><div class=oss-row-actions><button type=button><span>"),so=e.template('<span class="oss-badge oss-badge-llm">LLM: '),oo=e.template("<div class=oss-empty>No user prompts recorded."),ro=e.template("<div class=oss-prompt-card><div class=oss-prompt-time></div><div>"),io=e.template("<div class=oss-empty>No session tabs currently open."),ao=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div></div><div class=oss-row-sub><span class=oss-dir></span></div></button><div class=oss-row-actions><button type=button><span>"),lo=e.template('<div class=oss-empty>No bookmarked tab groups yet. Click "Bookmark" above, or select rows and right-click.'),co=e.template("<span class=oss-kbd>Shift+Enter"),po=e.template("<span class=oss-kbd>Alt+="),uo=e.template("<span class=oss-kbd>F2"),mo=e.template("<span class=oss-kbd>Del"),fo=e.template("<div class=oss-inline-box><div class=oss-inline-input-wrap>"),go=e.template('<div class=oss-group-card><div class=oss-group-hdr><div class=oss-group-title-row><button type=button class=oss-group-pill title="Cycle group color"></button><strong style=font-size:13px></strong><span class=oss-badge></span></div><div style=display:flex;gap:4px;flex-wrap:wrap></div></div><div class=oss-group-items>'),ho=e.template("<div class=oss-group-item><button type=button class=oss-group-item-btn><span style=font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span><span class=oss-dir style=font-size:10.5px;opacity:0.65>"),vo=e.template("<div class=oss-root tabindex=-1><div class=oss-toolbar><div class=oss-search-wrap></div><span style=font-size:12px;opacity:0.7> / <!> prompts</span></div><div class=oss-preview-list>"),bo=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><div style=display:flex;gap:6px>"),ko=e.template("<div class=oss-empty>Failed to load prompts: "),yo=e.template("<div class=oss-empty>No matching prompts in this session."),xo=e.template("<div class=oss-prompt-card><div class=oss-prompt-time style=display:flex;justify-content:space-between;align-items:center><span>#<!> · </span></div><div>"),wo=e.template("<span class=oss-kbd>Alt+I"),Co=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><span style=font-size:12px;opacity:0.68>↑/↓ navigate · ←/→ expand/collapse · Space check · Enter open · Ctrl+F find · Esc clear</span><div style=display:flex;gap:8px>"),So=e.template('<aside class=oss-explorer-aside><div class=oss-explorer-inner><div class=oss-explorer-hdr><span class=oss-explorer-title><span>Session Explorer</span></span><div style=display:flex;align-items:center;gap:2px></div></div></div><div class=oss-explorer-resizer title="Drag to resize">'),$o=e.template('<button type=button class=oss-explorer-rail title="Expand left Session Explorer (Ctrl+Shift+E)">');const _o=`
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
`,Fe=[{id:"blue",label:"Steel",hex:"#3b82f6"},{id:"green",label:"Sage",hex:"#22c55e"},{id:"orange",label:"Copper",hex:"#f97316"},{id:"purple",label:"Iris",hex:"#8b5cf6"},{id:"pink",label:"Rose",hex:"#ec4899"},{id:"amber",label:"Amber",hex:"#eab308"}];function nn(r){var R;return((R=Fe.find(ne=>ne.id===r))==null?void 0:R.hex)??Fe[0].hex}function Io(r){const R=Fe.findIndex(ne=>ne.id===r);return Fe[(R+1)%Fe.length].id}const Do=F.Schema.Struct({server:F.Schema.String,id:F.Schema.String}),zo=F.Schema.Struct({server:F.Schema.String,id:F.Schema.String,title:F.Schema.String,directory:F.Schema.String}),Po=F.Schema.Struct({id:F.Schema.String,name:F.Schema.String,color:F.Schema.String,updatedAt:F.Schema.Number,sessions:F.Schema.Array(zo)}),Ao=te.Plugin.define({stores:{sessionTabs:te.Store.global(F.Schema.Struct({open:F.Schema.Array(Do),activeId:F.Schema.String}),{open:[],activeId:""}),bookmarks:te.Store.global(F.Schema.Struct({groups:F.Schema.Array(Po)}),{groups:[]}),doneSessions:te.Store.global(F.Schema.Struct({ids:F.Schema.Array(F.Schema.String)}),{ids:[]}),explorer:te.Store.global(F.Schema.Struct({open:F.Schema.Boolean,width:F.Schema.Number}),{open:!0,width:360})}});function ts(r){return String(r).padStart(2,"0")}function Bo(r){const R=new Map;for(const pe of r){const U=new Date(pe.timeUpdated||pe.timeCreated),De=String(U.getFullYear()),ye=De.slice(-2),W=ts(U.getMonth()+1),Me=ts(U.getDate()),Te=ye,xe=`${ye}/${W}`,je=`${ye}/${W}/${Me}`;let Z=R.get(Te);Z||(Z={yy:ye,fullYear:De,months:new Map,count:0},R.set(Te,Z)),Z.count++;let we=Z.months.get(xe);if(!we){const Ee=U.toLocaleDateString(void 0,{month:"short"});we={mm:W,monthName:Ee,days:new Map,count:0},Z.months.set(xe,we)}we.count++;let Ke=we.days.get(je);if(!Ke){const Ee=U.toLocaleDateString(void 0,{weekday:"short"});Ke={dd:Me,weekday:Ee,items:[]},we.days.set(je,Ke)}Ke.items.push(pe)}const ne=[];for(const[pe,U]of R){const De=[];for(const[ye,W]of U.months){const Me=[];for(const[Te,xe]of W.days)Me.push({key:Te,dd:xe.dd,weekday:xe.weekday,items:xe.items});De.push({key:ye,mm:W.mm,monthName:W.monthName,days:Me,count:W.count})}ne.push({key:pe,yy:U.yy,fullYear:U.fullYear,months:De,count:U.count})}return ne}function Et(r){if(!r)return"";const R=new Date(r),ne=new Date;return R.getFullYear()===ne.getFullYear()&&R.getMonth()===ne.getMonth()&&R.getDate()===ne.getDate()?R.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):R.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function Lt(r){return r.replace(/^\/home\/[^/]+/,"~")}function ns(r){if(!r)return"";const R=r.indexOf("/");return R>=0?r.slice(R+1):r}const Mo=te.Plugin.define({...Ao,setup(r){r.add(te.Style,_o);const R=()=>r.servers.list().find(n=>{var s;return(s=r.servers.get(n))==null?void 0:s.builtin})??"sidecar",ne=o.createMemo(()=>new Set(r.stores.doneSessions.value.ids)),pe=n=>ne().has(n),U=(n,s)=>{n.length!==0&&r.stores.doneSessions.update(d=>{const g=new Set(d.ids);for(const f of n)s?g.add(f):g.delete(f);d.ids=[...g]})};let De=!1,ye="";o.createEffect(()=>{if(!r.layout.ready()||!r.stores.sessionTabs.ready()||r.servers.list().length===0)return;const s=r.tabs.list();if(!De){De=!0;const b=r.stores.sessionTabs.value;if(b.open.length>0){const I=new Set(s.map(D=>{var q;return(q=D.session)==null?void 0:q.id}).filter(D=>!!D)),C=R();for(const D of b.open){if(I.has(D.id))continue;const q=r.servers.get(D.server)?D.server:C;r.tabs.open({server:q,id:D.id},{focus:b.activeId===D.id})}return}}const d=[];let g="";for(const b of s)b.session&&(d.push({server:b.session.server.id,id:b.session.id}),b.active&&(g=b.session.id));const f=JSON.stringify({open:d,activeId:g});f!==ye&&(ye=f,r.stores.sessionTabs.set({open:d,activeId:g}))});const W=(n,s=!1)=>{if(n.length===0)return;const d=R();if(s){const g=new Set(n.map(f=>f.id));for(const f of r.tabs.list())f.session&&!g.has(f.session.id)&&r.tabs.close(f.key)}n.forEach((g,f)=>{const b=g.server&&r.servers.get(g.server)?g.server:d;r.tabs.open({server:b,id:g.id},{focus:f===n.length-1})})},Me=o.createMemo(()=>{const n=new Set;for(const s of r.tabs.list())s.session&&n.add(s.session.id);return n}),Te=n=>{const s=Me();let d=0;for(const g of n)s.has(g.id)&&d++;return d},xe=n=>{const s=new Set(n.sessions.map(g=>g.id));let d=0;for(const g of r.tabs.list())g.session&&s.has(g.session.id)&&(r.tabs.close(g.key),d++);r.toast.show({variant:d>0?"success":"default",title:d>0?`Closed ${d} tab(s) from "${n.name}"`:`No open tabs in "${n.name}"`})},je=n=>{var g,f,b,I,C;if(!n.session)return;const s=((g=r.servers.get(n.session.server.id))==null?void 0:g.data)??((f=r.servers.get(R()))==null?void 0:f.data),d=s==null?void 0:s.session.get(n.session.id);return{server:n.session.server.id,id:n.session.id,title:((b=d==null?void 0:d.title)==null?void 0:b.trim())||n.session.id,directory:((I=n.session.location)==null?void 0:I.directory)||((C=d==null?void 0:d.location)==null?void 0:C.directory)||""}},Z=()=>{const n=[],s=new Set;for(const d of r.tabs.list()){const g=je(d);!g||s.has(g.id)||(s.add(g.id),n.push(g))}return n},we=n=>{if(n.length===0)return"Tab group";const s=new Set(n.map(d=>d.directory).filter(Boolean));if(s.size===1){const g=[...s][0].split("/").filter(Boolean).pop();if(g)return g}return n[0].title.slice(0,40)||"Tab group"},Ke=(n,s)=>{const d=n.trim();if(!d||s.length===0)return!1;const g=Fe[r.stores.bookmarks.value.groups.length%Fe.length].id,f={id:`grp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:d,color:g,updatedAt:Date.now(),sessions:s.map(b=>({...b}))};return r.stores.bookmarks.update(b=>{b.groups.unshift(f)}),r.toast.show({variant:"success",title:`Saved tab group "${f.name}"`,description:`${s.length} session${s.length===1?"":"s"}`}),!0},Ee=(n,s)=>{if(s.length===0)return;let d="",g=0;r.stores.bookmarks.update(f=>{const b=f.groups.find(C=>C.id===n);if(!b)return;d=b.name;const I=new Set(b.sessions.map(C=>C.id));for(const C of s)I.has(C.id)||(b.sessions.push({...C}),I.add(C.id),g++);b.updatedAt=Date.now()}),d&&r.toast.show({variant:"success",title:`Updated "${d}"`,description:g>0?`Added ${g} session(s)`:"All selected sessions were already in this group"})},[it,Rt]=o.createSignal(null),ze=()=>Rt(null);let Ge,Ue,at;const sn=n=>{const s=r.stores.bookmarks.value.groups,d=n.sessions.length,g=n.sessions.every(I=>pe(I.id)),f=Math.min(n.x,Math.max(8,window.innerWidth-270)),b=Math.min(n.y,Math.max(8,window.innerHeight-320));return(()=>{var I=xs(),C=I.firstChild,D=C.firstChild,q=D.nextSibling;q.nextSibling;var x=C.nextSibling;x.firstChild;var V=x.nextSibling,H=V.nextSibling,Xe=H.firstChild;return I.$$contextmenu=N=>N.preventDefault(),e.setStyleProperty(I,"left",`${f}px`),e.setStyleProperty(I,"top",`${b}px`),e.insert(C,d,D),e.insert(C,d===1?"session":"sessions",q),x.$$click=()=>{const N=n.sessions,G=n.onDone;ze(),n.source==="dialog"&&r.dialogs.active()&&Ue?Ue(N,G):(n.source==="pane"||r.stores.explorer.value.open)&&at?at(N,G):(He("bookmarks",N),G==null||G())},e.insert(x,e.createComponent(r.ui.Icon,{name:"plus",size:"small"}),null),e.insert(I,e.createComponent(o.Show,{get when(){return s.length>0},get children(){return[vs(),bs(),e.createComponent(o.For,{each:s,children:N=>(()=>{var G=ws(),Y=G.firstChild,Ce=Y.firstChild,ve=Ce.nextSibling,Pe=Y.nextSibling;return G.$$click=()=>{var Se;Ee(N.id,n.sessions),(Se=n.onDone)==null||Se.call(n),ze()},e.insert(ve,()=>N.name),e.insert(Pe,()=>N.sessions.length),e.effect(Se=>e.setStyleProperty(Ce,"background",nn(N.color))),G})()})]}}),V),e.insert(I,e.createComponent(o.Show,{get when(){return n.showOpenAction},get children(){var N=ks(),G=N.firstChild;return G.firstChild,N.$$click=()=>{var Y;W(n.sessions,!1),(Y=n.onDone)==null||Y.call(n),ze()},e.insert(G,d>1?`${d} sessions`:"session",null),N}}),H),e.insert(I,e.createComponent(o.Show,{get when(){return e.memo(()=>!!(n.showCloseTabsAction&&n.tabKeys))()&&n.tabKeys.length>0},get children(){var N=ys(),G=N.firstChild,Y=G.firstChild,Ce=Y.nextSibling;return Ce.nextSibling,N.$$click=()=>{var ve;for(const Pe of n.tabKeys??[])r.tabs.close(Pe);(ve=n.onDone)==null||ve.call(n),ze()},e.insert(G,()=>n.tabKeys.length,Ce),N}}),H),H.$$click=()=>{U(n.sessions.map(N=>N.id),!g),ze()},e.insert(Xe,g?"Mark as To be continued":"Mark as Done"),I})()},[Le,Ye]=o.createSignal(new Set);let lt;o.createEffect(()=>{const n=Le();document.querySelectorAll("[data-titlebar-tab-slot][data-tab-key]").forEach(d=>{const g=d.dataset.tabKey;g&&n.has(g)?d.setAttribute("data-oss-tab-selected","true"):d.removeAttribute("data-oss-tab-selected")})});const on=n=>{var d;const s=n.target;it()&&!((d=s==null?void 0:s.closest)!=null&&d.call(s,".oss-ctx-menu"))&&ze()},rn=n=>{var f,b,I;if(n.button!==0)return;const s=n.target,d=(f=s==null?void 0:s.closest)==null?void 0:f.call(s,"[data-titlebar-tab-slot][data-tab-key]");if(!d){Le().size>0&&!((b=s==null?void 0:s.closest)!=null&&b.call(s,".oss-ctx-menu"))&&Ye(new Set);return}const g=d.dataset.tabKey;if(g)if(n.ctrlKey||n.metaKey)n.preventDefault(),n.stopPropagation(),Ye(C=>{const D=new Set(C);return D.has(g)?D.delete(g):D.add(g),D}),lt=g;else if(n.shiftKey){n.preventDefault(),n.stopPropagation();const C=r.tabs.list().map(V=>V.key),D=lt??((I=r.tabs.list().find(V=>V.active))==null?void 0:I.key)??g,q=C.indexOf(D),x=C.indexOf(g);if(q!==-1&&x!==-1){const[V,H]=q<=x?[q,x]:[x,q];Ye(new Set(C.slice(V,H+1)))}else Ye(new Set([g]));lt=g}else Le().size>0&&Ye(new Set),lt=g},an=n=>{var q;const s=n.target,d=(q=s==null?void 0:s.closest)==null?void 0:q.call(s,"[data-titlebar-tab-slot][data-tab-key]");if(!d)return;const g=d.dataset.tabKey;if(!g)return;const f=Le(),b=f.size>0&&f.has(g)?[...f]:n.ctrlKey||n.metaKey||n.shiftKey?[g]:[];if(b.length===0)return;const I=new Map(r.tabs.list().map(x=>[x.key,x])),C=[],D=[];for(const x of b){const V=I.get(x),H=V?je(V):void 0;H&&(C.push(H),D.push(x))}C.length!==0&&(n.preventDefault(),n.stopPropagation(),Rt({x:n.clientX,y:n.clientY,source:"tabbar",sessions:C,tabKeys:D,showCloseTabsAction:!0,onDone:()=>Ye(new Set)}))},ln=n=>{n.key==="Escape"&&it()&&ze()};document.addEventListener("pointerdown",on,!0),document.addEventListener("click",rn,!0),document.addEventListener("contextmenu",an,!0),document.addEventListener("keydown",ln,!0),o.onCleanup(()=>{document.removeEventListener("pointerdown",on,!0),document.removeEventListener("click",rn,!0),document.removeEventListener("contextmenu",an,!0),document.removeEventListener("keydown",ln,!0)});function cn(n){var Dn,zn;const s=r.ui,d=n.variant==="dialog",g=()=>{var t;return(t=r.sessions.current())==null?void 0:t.directory},[f,b]=o.createSignal(n.initialView??"sessions"),[I,C]=o.createSignal(""),[D,q]=o.createSignal(!1),[x,V]=o.createSignal(!1),[H,Xe]=o.createSignal("tbc"),[N,G]=o.createSignal(500),[Y,Ce]=o.createSignal(null),[ve,Pe]=o.createSignal(!0),[Se,Re]=o.createSignal(!1),[ae,ct]=o.createSignal(!1),[be,M]=o.createSignal(null),[se,ue]=o.createSignal(null),[ee,$e]=o.createSignal(void 0),[_e,re]=o.createSignal(void 0),[ke,me]=o.createSignal(void 0),[z,O]=o.createSignal(new Set),[dt,We]=o.createSignal(void 0),[pt,ut]=o.createSignal(!1),[Nt,fn]=o.createSignal(!1),[gn,Ot]=o.createSignal([]),[os,Ve]=o.createSignal({}),[Ft,hn]=o.createSignal("auto"),[vn,mt]=o.createSignal(n.initialBookmarkDraft&&n.initialBookmarkDraft.length>0?{sessions:n.initialBookmarkDraft}:null),[jt,bn]=o.createSignal(n.initialBookmarkDraft&&n.initialBookmarkDraft.length>0?we(n.initialBookmarkDraft):""),[kn,Je]=o.createSignal(null),[Gt,Ut]=o.createSignal("");let le,P,ft,qe=null,$t=0,_t=0;const rs=()=>{queueMicrotask(()=>{const t=ft==null?void 0:ft.querySelector("input");t==null||t.focus({preventScroll:!0}),t==null||t.select()})},Qe=(t,i)=>{if(t.length===0){r.toast.show({variant:"default",title:"No sessions selected to bookmark"});return}bn(we(t)),mt({sessions:t,onSaved:i}),rs()};(Dn=n.registerInlineTrigger)==null||Dn.call(n,Qe),o.onCleanup(()=>{d&&Ue===Qe?Ue=void 0:!d&&at===Qe&&(at=void 0)});const is=o.createMemo(()=>{var l;const t=r.servers.get(R()),i=t==null?void 0:t.data,h=new Set,v=new Set;if(i){for(const p of i.session.active())h.add(i.session.root(p));for(const p of i.session.permission.sessions())v.add(i.session.root(p));for(const p of i.session.form.sessions())v.add(i.session.root(p))}const a=new Set;let m;for(const p of r.tabs.list()){const S=(l=p.session)==null?void 0:l.id;if(!S)continue;const k=i?i.session.root(S):S;a.add(k),p.active&&(m=k)}return{runningRoots:h,attentionRoots:v,openTabs:a,focusedSessionId:m}}),yn=t=>{const i=is();return i.attentionRoots.has(t)?"attention":i.runningRoots.has(t)?"running":i.focusedSessionId===t?"focused":i.openTabs.has(t)?"open":"idle"},Ae=o.createMemo(()=>{var t;return((t=Y())==null?void 0:t.items)??[]}),It=o.createMemo(()=>Bo(Ae())),J=o.createMemo(()=>r.stores.bookmarks.value.groups),X=o.createMemo(()=>{var v;const t=R(),i=(v=r.servers.get(t))==null?void 0:v.data,h=[];for(const a of r.tabs.list()){const m=je(a);if(!m)continue;const l=i==null?void 0:i.session.get(m.id),p=l==null?void 0:l.model,S=p?`${p.providerID}/${p.id}`:"";h.push({tabKey:a.key,session:m,active:a.active,lastModel:S})}return h}),as=o.createMemo(()=>{const t=new Set,i=It();if(i.length===0)return t;const h=i[0];if(t.add(h.key),h.months.length>0){const v=h.months[0];t.add(v.key);for(const a of v.days.slice(0,2))t.add(a.key)}return t}),ce=t=>{const i=os()[t];if(i!==void 0)return i;if(I().trim().length>0||be()!==null)return!0;const h=Ft();return h==="expanded"?!0:h==="collapsed"?!1:as().has(t)},Dt=t=>{const i=!ce(t);Ve(h=>({...h,[t]:i}))},Ne=o.createMemo(()=>{const t=[];for(const i of It())if(ce(i.key)){for(const h of i.months)if(ce(h.key))for(const v of h.days)ce(v.key)&&t.push(...v.items)}return t}),Ze=o.createMemo(()=>{const t=ee(),i=Ne();return(t?i.find(h=>h.sessionId===t):void 0)??i[0]??Ae()[0]}),Yt=o.createMemo(()=>{const t=z(),i=R();return f()==="openTabs"?X().filter(h=>t.has(h.session.id)).map(h=>h.session):Ae().filter(h=>t.has(h.sessionId)).map(h=>({server:i,id:h.sessionId,title:h.title,directory:h.directory}))}),et=(t,i=!1)=>{const h=f()==="openTabs"?X().map(a=>a.session.id):Ne().map(a=>a.sessionId),v=dt();if(i&&v&&v!==t){const a=h.indexOf(v),m=h.indexOf(t);if(a!==-1&&m!==-1){const[l,p]=a<=m?[a,m]:[m,a];O(S=>{const k=new Set(S);for(const T of h.slice(l,p+1))k.add(T);return k}),We(t);return}}O(a=>{const m=new Set(a);return m.has(t)?m.delete(t):m.add(t),m}),We(t)},gt=t=>{t.length!==0&&O(i=>{const h=new Set(i);if(t.every(a=>h.has(a)))for(const a of t)h.delete(a);else for(const a of t)h.add(a);return h})},xn=async(t,i,h,v,a,m,l)=>{var S;const p=++$t;Pe(!0),ue(null);try{const k=g(),T=m?[...m.reasons.keys()]:v==="done"?a:void 0,E=!m&&v==="tbc"?a:void 0,K=await r.client.rpc(Ct).search({query:t,directory:i&&k?k:void 0,includeArchived:h,onlySessionIds:T,excludeSessionIds:E,limit:l,offset:0});if(p!==$t)return;Ce(K),(!ee()||!K.items.some(L=>L.sessionId===ee()))&&$e((S=K.items[0])==null?void 0:S.sessionId)}catch(k){if(p!==$t)return;ue(k instanceof Error?k.message:String(k))}finally{p===$t&&Pe(!1)}};let Ht;o.createEffect(()=>{const t=I(),i=D(),h=x(),v=H(),a=r.stores.doneSessions.value.ids,m=be(),l=N();r.tabs.list().length,clearTimeout(Ht),Ht=setTimeout(()=>{xn(t,i,h,v,a,m,l)},t?110:0)}),o.onCleanup(()=>clearTimeout(Ht)),o.createEffect(()=>{const t=pt(),i=Ze();if(!t||!i||f()!=="sessions"){Ot([]);return}const h=++_t;fn(!0),r.client.rpc(Ct).prompts({sessionId:i.sessionId}).then(v=>{if(h!==_t)return;Ot(v.prompts)}).catch(()=>{h===_t&&Ot([])}).finally(()=>{h===_t&&fn(!1)})});const Xt=t=>{var h;const i=t??Ze();i&&(W([{id:i.sessionId}]),(h=n.onRequestClose)==null||h.call(n))},Wt=()=>{var i;const t=Yt();t.length!==0&&(W(t),d||O(new Set),(i=n.onRequestClose)==null||i.call(n))},Vt=()=>{const t=Yt();t.length!==0&&Qe(t,()=>O(new Set))},wn=async()=>{Re(!0);try{await r.client.rpc(Ct).refresh({}),await xn(I(),D(),x(),H(),r.stores.doneSessions.value.ids,be(),N())}finally{Re(!1)}},Cn=async()=>{ct(!0),ue(null);try{const t=g(),i=await r.client.rpc(Ct).findUnfinished({excludeSessionIds:r.stores.doneSessions.value.ids,directory:D()&&t?t:void 0,includeArchived:x(),limit:120}),h=new Map;for(const v of i.matches)h.set(v.sessionId,v.reason);M({scanned:i.scanned,model:i.model,reasons:h}),b("sessions")}catch(t){ue(t instanceof Error?t.message:String(t))}finally{ct(!1)}},Sn=(t,i,h)=>{t.preventDefault(),t.stopPropagation();const v=z();let a,m;v.size>0&&v.has(i.id)?(a=Yt(),f()==="openTabs"&&(m=X().filter(l=>v.has(l.session.id)).map(l=>l.tabKey))):(a=[i],h&&(m=[h])),Rt({x:t.clientX,y:t.clientY,source:d?"dialog":"pane",sessions:a,tabKeys:m,showOpenAction:f()==="sessions",showCloseTabsAction:f()==="openTabs",onDone:()=>O(new Set)})},$n=o.createMemo(()=>{const t=[];for(const i of It()){const h=`node:${i.key}`,v=i.months.flatMap(m=>m.days.flatMap(l=>l.items.map(p=>p.sessionId))),a=i.months[0]?`node:${i.months[0].key}`:void 0;if(t.push({navId:h,kind:"node",nodeKey:i.key,parentNavId:void 0,firstChildNavId:a,sessionIds:v}),!!ce(i.key))for(const m of i.months){const l=`node:${m.key}`,p=m.days.flatMap(k=>k.items.map(T=>T.sessionId)),S=m.days[0]?`node:${m.days[0].key}`:void 0;if(t.push({navId:l,kind:"node",nodeKey:m.key,parentNavId:h,firstChildNavId:S,sessionIds:p}),!!ce(m.key))for(const k of m.days){const T=`node:${k.key}`,E=k.items.map(L=>L.sessionId),K=k.items[0]?`ses:${k.items[0].sessionId}`:void 0;if(t.push({navId:T,kind:"node",nodeKey:k.key,parentNavId:l,firstChildNavId:K,sessionIds:E}),!!ce(k.key))for(const L of k.items)t.push({navId:`ses:${L.sessionId}`,kind:"session",sessionId:L.sessionId,parentNavId:T,sessionIds:[L.sessionId]})}}}return t}),zt=o.createMemo(()=>new Map($n().map(t=>[t.navId,t]))),Pt=o.createMemo(()=>f()==="sessions"?$n().map(t=>t.navId):f()==="openTabs"?X().map(t=>`ses:${t.session.id}`):f()==="bookmarks"?J().map(t=>`grp:${t.id}`):[]),Oe=t=>{var i;re(t),t.startsWith("ses:")?$e(t.slice(4)):t.startsWith("grp:")&&me(t.slice(4)),(i=P==null?void 0:P.querySelector(`[data-nav-id="${t}"]`))==null||i.scrollIntoView({block:"nearest"})},tt=()=>{const t=_e(),i=Pt();if(t&&i.includes(t))return t;if(f()==="bookmarks"){const v=ke();return v&&i.includes(`grp:${v}`)?`grp:${v}`:void 0}const h=ee();return h&&i.includes(`ses:${h}`)?`ses:${h}`:void 0},ls=t=>{if(!P)return;const i=P.getBoundingClientRect(),v=Array.from(P.querySelectorAll("[data-nav-id]")).filter(p=>{const S=p.getBoundingClientRect();return S.bottom>i.top+6&&S.top<i.bottom-6});if(v.length===0)return;const a=v.filter(p=>{const S=p.getBoundingClientRect();return S.top>=i.top-2&&S.bottom<=i.bottom+2}),m=a.length>0?a:v,l=t==="first"?m[0]:m[m.length-1];return(l==null?void 0:l.getAttribute("data-nav-id"))??void 0},_n=t=>{if(!t||!P)return!1;const i=P.querySelector(`[data-nav-id="${t}"]`);if(!i)return!1;const h=P.getBoundingClientRect(),v=i.getBoundingClientRect();return v.bottom>h.top+4&&v.top<h.bottom-4},In=t=>{const i=Pt();if(i.length===0)return;const h=document.activeElement;h&&(h.tagName==="INPUT"||h.tagName==="TEXTAREA")&&(P==null||P.focus({preventScroll:!0}));const v=tt(),a=t>0&&qe==="down"||t>0&&!_n(v)?"first":t<0&&qe==="up"||t<0&&!_n(v)?"last":null;if(qe=null,a){const p=ls(a);if(p){Oe(p);return}}const m=v?i.indexOf(v):-1,l=m===-1?t>0?0:i.length-1:(m+t+i.length)%i.length;Oe(i[l])},Jt=t=>{var m,l,p,S,k,T,E,K,L,ie,_,B;const i=t.target,h=(i==null?void 0:i.tagName)==="INPUT"&&i.type!=="checkbox"&&i.type!=="button",v=(i==null?void 0:i.tagName)==="TEXTAREA",a=h||v;if(t.key==="Escape"){if(it()){t.preventDefault(),t.stopPropagation(),ze();return}if(vn()){t.preventDefault(),t.stopPropagation(),mt(null);return}if(kn()){t.preventDefault(),t.stopPropagation(),Je(null);return}if(I().trim().length>0){t.preventDefault(),t.stopPropagation(),C("");return}return}if(!((m=i==null?void 0:i.closest)!=null&&m.call(i,".oss-inline-box"))){if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="f"){t.preventDefault(),t.stopPropagation();const u=le==null?void 0:le.querySelector(".oss-search-wrap input");u==null||u.focus(),u==null||u.select();return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="r"){t.preventDefault(),t.stopPropagation(),wn();return}if(t.altKey&&!t.ctrlKey&&!t.metaKey){const u=t.key.toLowerCase();if(u==="1"){t.preventDefault(),t.stopPropagation(),O(new Set),b("sessions");return}if(u==="2"){t.preventDefault(),t.stopPropagation(),O(new Set),b("openTabs");return}if(u==="3"){t.preventDefault(),t.stopPropagation(),O(new Set),b("bookmarks");return}if(u==="w"){t.preventDefault(),t.stopPropagation(),O(new Set),b(c=>c==="sessions"?"openTabs":c==="openTabs"?"bookmarks":"sessions");return}if(u==="b"){t.preventDefault(),t.stopPropagation(),Qe(Z());return}if(u==="u"){t.preventDefault(),t.stopPropagation(),be()?M(null):Cn();return}if(u==="l"&&f()==="sessions"){(((l=Y())==null?void 0:l.total)??0)>Ae().length&&(t.preventDefault(),t.stopPropagation(),G(c=>c+500));return}if(u==="s"){t.preventDefault(),t.stopPropagation(),Xe(c=>c==="tbc"?"all":c==="all"?"done":"tbc");return}if(u==="p"&&g()){t.preventDefault(),t.stopPropagation(),q(c=>!c);return}if(u==="h"){t.preventDefault(),t.stopPropagation(),V(c=>!c);return}if(u==="e"){t.preventDefault(),t.stopPropagation(),Ve({}),hn(c=>c==="expanded"?"collapsed":"expanded");return}if(u==="i"&&f()==="sessions"){if(t.preventDefault(),t.stopPropagation(),d)ut(c=>!c);else{const c=Ze();c&&dn({id:c.sessionId,title:c.title,directory:c.directory})}return}if(u==="g"&&z().size>0){t.preventDefault(),t.stopPropagation(),Vt();return}if(u==="m"&&z().size>0){t.preventDefault(),t.stopPropagation(),U([...z()],!0),O(new Set);return}if(u==="t"&&z().size>0){t.preventDefault(),t.stopPropagation(),U([...z()],!1),O(new Set);return}if(u==="c"){if(f()==="bookmarks"){const c=ke()??((p=J()[0])==null?void 0:p.id),$=J().find(j=>j.id===c);$&&(t.preventDefault(),t.stopPropagation(),xe($));return}if(f()==="openTabs"&&z().size>0){t.preventDefault(),t.stopPropagation();const c=z();for(const $ of X())c.has($.session.id)&&r.tabs.close($.tabKey);O(new Set);return}}if((u==="="||u==="+")&&f()==="bookmarks"){const c=ke()??((S=J()[0])==null?void 0:S.id),$=J().find(j=>j.id===c);$&&(t.preventDefault(),t.stopPropagation(),Ee($.id,Z()));return}if(u==="0"&&z().size>0){t.preventDefault(),t.stopPropagation(),O(new Set);return}}if(t.key==="F2"&&f()==="bookmarks"){const u=ke()??((k=J()[0])==null?void 0:k.id),c=J().find($=>$.id===u);c&&(t.preventDefault(),t.stopPropagation(),Je(c.id),Ut(c.name));return}if(t.key==="Delete"&&!a&&f()==="bookmarks"){const u=ke()??((T=J()[0])==null?void 0:T.id),c=J().find($=>$.id===u);c&&(t.preventDefault(),t.stopPropagation(),r.stores.bookmarks.update($=>{$.groups=$.groups.filter(j=>j.id!==c.id)}));return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="a"&&!a){const u=f()==="sessions"?Ne().map(c=>c.sessionId):f()==="openTabs"?X().map(c=>c.session.id):[];u.length>0&&(t.preventDefault(),t.stopPropagation(),gt(u));return}if(t.key==="ArrowLeft"&&!a&&f()==="sessions"){const u=tt(),c=u?zt().get(u):void 0;if(!c)return;t.preventDefault(),t.stopPropagation(),c.kind==="node"&&c.nodeKey&&ce(c.nodeKey)?Ve($=>({...$,[c.nodeKey]:!1})):c.parentNavId&&Oe(c.parentNavId);return}if(t.key==="ArrowRight"&&!a&&f()==="sessions"){const u=tt(),c=u?zt().get(u):void 0;if(!c)return;t.preventDefault(),t.stopPropagation(),c.kind==="node"&&c.nodeKey&&(ce(c.nodeKey)?c.firstChildNavId&&Oe(c.firstChildNavId):Ve($=>({...$,[c.nodeKey]:!0})));return}if(t.key==="PageDown"){if(P){t.preventDefault(),t.stopPropagation();const u=Math.max(100,P.clientHeight-40);P.scrollTop=Math.min(P.scrollHeight-P.clientHeight,P.scrollTop+u),qe="down";const c=document.activeElement;c&&(c.tagName==="INPUT"||c.tagName==="TEXTAREA")&&P.focus({preventScroll:!0})}return}if(t.key==="PageUp"){if(P){t.preventDefault(),t.stopPropagation();const u=Math.max(100,P.clientHeight-40);P.scrollTop=Math.max(0,P.scrollTop-u),qe="up";const c=document.activeElement;c&&(c.tagName==="INPUT"||c.tagName==="TEXTAREA")&&P.focus({preventScroll:!0})}return}if(t.key==="ArrowDown"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="n"){t.preventDefault(),t.stopPropagation(),In(1);return}if(t.key==="ArrowUp"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="p"){t.preventDefault(),t.stopPropagation(),In(-1);return}if(t.key==="Home"&&!a){const u=Pt();u.length>0&&(t.preventDefault(),t.stopPropagation(),qe=null,Oe(u[0]));return}if(t.key==="End"&&!a){const u=Pt();u.length>0&&(t.preventDefault(),t.stopPropagation(),qe=null,Oe(u[u.length-1]));return}if(t.code==="Space"&&(!a||t.ctrlKey||t.metaKey)){if(f()==="sessions"){const u=tt(),c=u?zt().get(u):void 0;if((c==null?void 0:c.kind)==="node"){t.preventDefault(),t.stopPropagation(),gt(c.sessionIds);return}const $=(c==null?void 0:c.sessionId)??ee()??((E=Ne()[0])==null?void 0:E.sessionId);$&&(t.preventDefault(),t.stopPropagation(),et($,t.shiftKey));return}if(f()==="openTabs"){const u=tt(),c=u!=null&&u.startsWith("ses:")?u.slice(4):ee()??((K=X()[0])==null?void 0:K.session.id);c&&(t.preventDefault(),t.stopPropagation(),et(c,t.shiftKey))}return}if(t.key==="Enter"&&!t.isComposing){if(t.preventDefault(),t.stopPropagation(),f()==="bookmarks"){const u=ke()??((L=J()[0])==null?void 0:L.id),c=J().find($=>$.id===u);c&&(W(c.sessions,t.shiftKey),(ie=n.onRequestClose)==null||ie.call(n));return}if(f()==="sessions"){const u=tt(),c=u?zt().get(u):void 0;if((c==null?void 0:c.kind)==="node"&&c.nodeKey&&z().size===0){Dt(c.nodeKey);return}}if(z().size>0)Wt();else if(f()==="openTabs"){const u=ee()??((_=X()[0])==null?void 0:_.session.id),c=X().find($=>$.session.id===u);c&&(r.tabs.focus(c.tabKey),(B=n.onRequestClose)==null||B.call(n))}else Xt()}}};if(d){document.addEventListener("keydown",Jt,!0),o.onCleanup(()=>document.removeEventListener("keydown",Jt,!0));const t=()=>{if(!le||!le.isConnected)return!1;const v=le.closest("[data-dialog-layer]");if(!v)return!1;const a=document.querySelectorAll("[data-dialog-layer]");return a.length>0&&a[a.length-1]===v},i=v=>{if(!t())return;const a=le==null?void 0:le.closest('[data-slot="dialog-content"]');if(!a)return;const m=v.target;m instanceof Node&&(a.contains(m)||m instanceof Element&&m.closest(".oss-ctx-menu"))||(v.stopImmediatePropagation(),queueMicrotask(()=>{if(!t())return;const l=(P&&P.isConnected?P:le)??a.querySelector("input, button");l==null||l.focus({preventScroll:!0})}))},h=v=>{t()&&(v.preventDefault(),v.stopImmediatePropagation())};document.addEventListener("focusin",i,!0),document.addEventListener("interactOutside.focusOutside",h,!0),o.onCleanup(()=>{document.removeEventListener("focusin",i,!0),document.removeEventListener("interactOutside.focusOutside",h,!0)})}return(zn=n.renderFooterActions)==null||zn.call(n,{viewMode:f,checkedCount:()=>z().size,selectedItem:Ze,showPrompts:pt,togglePrompts:()=>ut(t=>!t),openSelected:()=>Xt(),openChecked:Wt}),(()=>{var t=Fs(),i=t.firstChild,h=i.firstChild;e.addEventListener(t,"keydown",d?void 0:Jt,!0);var v=le;return typeof v=="function"?e.use(v,t):le=t,e.className(t,d?"oss-root":"oss-pane-root"),e.insert(h,e.createComponent(s.Button,{size:"small",get variant(){return f()==="sessions"?"contrast":"ghost"},icon:"calendar",onClick:()=>{O(new Set),b("sessions")},get children(){return[d?"Sessions (YY/MM/DD)":"Sessions",Cs()]}}),null),e.insert(h,e.createComponent(s.Button,{size:"small",get variant(){return f()==="openTabs"?"contrast":"ghost"},icon:"sessions-stack",onClick:()=>{O(new Set),b("openTabs")},get children(){return[e.memo(()=>d?`Open tabs (${X().length})`:`Open (${X().length})`),Ss()]}}),null),e.insert(h,e.createComponent(s.Button,{size:"small",get variant(){return f()==="bookmarks"?"contrast":"ghost"},icon:"pin",onClick:()=>{O(new Set),b("bookmarks")},get children(){return[e.memo(()=>d?`Bookmarked tab groups (${J().length})`:`Groups (${J().length})`),$s()]}}),null),e.insert(i,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"plus",onClick:()=>Qe(Z()),get children(){return[e.memo(()=>d?`Bookmark all open (${Z().length})`:`Bookmark (${Z().length})`),_s()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return vn()},children:a=>(()=>{var m=js(),l=m.firstChild,p=l.firstChild,S=p.nextSibling;S.nextSibling;var k=l.nextSibling,T=ft;return typeof T=="function"?e.use(T,m):ft=m,e.insert(l,()=>a().sessions.length,S),e.insert(k,e.createComponent(s.TextInput,{label:"Tab group name",placeholder:"Group name (e.g. vedAH-svara)",get value(){return jt()},onInput:bn,onSubmit:E=>{var K,L;Ke(E,a().sessions)&&((L=(K=a()).onSaved)==null||L.call(K),mt(null))},autofocus:!0})),e.insert(m,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!jt().trim()},onClick:()=>{var E,K;Ke(jt(),a().sessions)&&((K=(E=a()).onSaved)==null||K.call(E),mt(null))},get children(){return["Save",rt()]}}),null),e.insert(m,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>mt(null),get children(){return["Cancel",Kt()]}}),null),m})()}),null),e.insert(t,e.createComponent(o.Show,{get when(){return f()==="sessions"},get children(){return[(()=>{var a=Bs(),m=a.firstChild,l=m.nextSibling;return e.insert(m,e.createComponent(s.TextInput,{label:"Search sessions and prompts",placeholder:d?"Search titles, prompts, folder, or ses_... ID (Ctrl+F)":"Search titles & prompts… (Ctrl+F)",type:"search",get value(){return I()},onInput:p=>{Ve({}),G(500),C(p)},autofocus:d})),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return be()?"contrast":"neutral"},icon:"bolt",get busy(){return ae()},onClick:()=>void Cn(),get children(){return[d?"Find unfinished (LLM)":"Unfinished",jn()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return H()==="tbc"?"contrast":"neutral"},icon:"checklist",onClick:()=>Xe(p=>p==="tbc"?"all":p==="all"?"done":"tbc"),get children(){return[e.memo(()=>e.memo(()=>H()==="tbc")()?"TBC":H()==="done"?"Done":"All"),Is()]}}),null),e.insert(l,e.createComponent(o.Show,{get when(){return g()},get children(){return e.createComponent(s.Button,{size:"small",get variant(){return D()?"contrast":"neutral"},icon:"folder",onClick:()=>q(p=>!p),get children(){return[e.memo(()=>D()?"Folder":"All dirs"),Ds()]}})}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",get variant(){return x()?"contrast":"neutral"},icon:"archive",onClick:()=>V(p=>!p),get children(){return[e.memo(()=>x()?"Arch: on":"Arch: off"),zs()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",variant:"ghost",get icon(){return Ft()==="expanded"?"collapse":"expand"},onClick:()=>{Ve({}),hn(p=>p==="expanded"?"collapsed":"expanded")},get children(){return[e.memo(()=>Ft()==="expanded"?"Collapse":"Expand"),Ps()]}}),null),e.insert(l,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"refresh",get busy(){return Se()},onClick:()=>void wn(),get children(){return[d?"Refresh":"",As()]}}),null),a})(),e.createComponent(o.Show,{get when(){return be()},children:a=>(()=>{var m=Gs(),l=m.firstChild,p=l.firstChild,S=p.nextSibling,k=S.nextSibling,T=k.nextSibling;return T.nextSibling,e.insert(S,()=>a().reasons.size),e.insert(l,()=>a().scanned,T),e.insert(m,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>M(null),get children(){return["Clear",jn()]}}),null),m})()}),e.createComponent(o.Show,{get when(){return z().size>0},get children(){var a=Yn(),m=a.firstChild,l=m.firstChild;return e.insert(l,()=>z().size),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:Wt,get children(){return["Open ",e.memo(()=>z().size),rt()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"pin",onClick:Vt,get children(){return["Group",Gn()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"circle-check",onClick:()=>{U([...z()],!0),O(new Set)},get children(){return["Done",Ms()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"clock",onClick:()=>{U([...z()],!1),O(new Set)},get children(){return["TBC",Ts()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>O(new Set),get children(){return["Clear",Un()]}}),null),a}}),(()=>{var a=Ks(),m=a.firstChild,l=m.nextSibling;return e.insert(m,e.createComponent(o.Show,{get when(){return Y()},fallback:"Indexing…",children:p=>d?`Showing ${p().items.length} of ${p().total} matches (${p().indexedSessions} sessions · ${p().indexedPrompts} user prompts · ${ne().size} done)`:`${p().items.length}/${p().total} · ${p().indexedPrompts} prompts · ${ne().size} done`})),e.insert(l,e.createComponent(o.Show,{get when(){return Ne().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>gt(Ne().map(p=>p.sessionId)),get children(){return[e.memo(()=>Ne().every(p=>z().has(p.sessionId))?"None":"Select all"),Hn()]}})}}),null),e.insert(l,e.createComponent(o.Show,{get when(){return ve()},get children(){return e.createComponent(s.Loader,{size:"small"})}}),null),a})(),e.createComponent(o.Show,{get when(){return se()},children:a=>(()=>{var m=Us();return m.firstChild,e.insert(m,a,null),m})()}),(()=>{var a=Ns(),m=a.firstChild,l=P;return typeof l=="function"?e.use(l,m):P=m,e.insert(m,e.createComponent(o.Show,{get when(){return!ve()||Ae().length>0},get fallback(){return(()=>{var p=en();return e.insert(p,e.createComponent(s.Loader,{size:"normal"})),p})()},get children(){return e.createComponent(o.Show,{get when(){return Ae().length>0},get fallback(){return Ys()},get children(){return[e.createComponent(o.For,{get each(){return It()},children:p=>{const S=()=>ce(p.key);return(()=>{var k=Vn(),T=k.firstChild,E=T.firstChild,K=E.firstChild,L=K.firstChild,ie=K.nextSibling,_=ie.nextSibling;return E.$$click=()=>{re(`node:${p.key}`),Dt(p.key)},E.addEventListener("mouseenter",()=>re(`node:${p.key}`)),e.insert(E,e.createComponent(s.Icon,{get name(){return S()?"chevron-down":"chevron-right"},size:"small"}),K),e.insert(K,()=>p.yy,L),e.insert(ie,()=>p.fullYear),e.insert(_,()=>p.count),e.insert(k,e.createComponent(o.Show,{get when(){return S()},get children(){var B=tn();return e.insert(B,e.createComponent(o.For,{get each(){return p.months},children:u=>{const c=()=>ce(u.key);return(()=>{var $=Vn(),j=$.firstChild,y=j.firstChild,oe=y.firstChild,At=oe.firstChild,ht=oe.nextSibling,Bt=ht.nextSibling;return y.$$click=()=>{re(`node:${u.key}`),Dt(u.key)},y.addEventListener("mouseenter",()=>re(`node:${u.key}`)),e.insert(y,e.createComponent(s.Icon,{get name(){return c()?"chevron-down":"chevron-right"},size:"small"}),oe),e.insert(oe,()=>u.key,At),e.insert(ht,()=>u.monthName),e.insert(Bt,()=>u.count),e.insert($,e.createComponent(o.Show,{get when(){return c()},get children(){var fe=tn();return e.insert(fe,e.createComponent(o.For,{get each(){return u.days},children:Q=>{const vt=()=>ce(Q.key),Qt=()=>Q.items.map(bt=>bt.sessionId);return(()=>{var bt=Hs(),cs=bt.firstChild,Mt=cs.firstChild,nt=Mt.nextSibling,Zt=nt.firstChild,Pn=Zt.nextSibling,ds=Pn.nextSibling;return Mt.addEventListener("change",()=>gt(Qt())),nt.$$click=()=>{re(`node:${Q.key}`),Dt(Q.key)},nt.addEventListener("mouseenter",()=>re(`node:${Q.key}`)),e.insert(nt,e.createComponent(s.Icon,{get name(){return vt()?"chevron-down":"chevron-right"},size:"small"}),Zt),e.insert(Zt,()=>Q.key),e.insert(Pn,()=>Q.weekday),e.insert(ds,()=>Q.items.length),e.insert(bt,e.createComponent(o.Show,{get when(){return vt()},get children(){var de=tn();return e.insert(de,e.createComponent(o.For,{get each(){return Q.items},children:A=>{const ge=()=>yn(A.sessionId),kt=()=>ns(A.lastModel),yt=()=>pe(A.sessionId),ps=()=>{var he;return(he=be())==null?void 0:he.reasons.get(A.sessionId)},us=()=>({server:R(),id:A.sessionId,title:A.title,directory:A.directory});return(()=>{var he=no(),An=he.firstChild,Bn=An.firstChild,Tt=An.nextSibling,Mn=Tt.firstChild,st=Mn.firstChild,xt=st.firstChild,ms=st.nextSibling,Ie=Mn.nextSibling,Tn=Ie.firstChild,Be=Tn.nextSibling,fs=Be.firstChild,gs=Tt.nextSibling,wt=gs.firstChild,Kn=wt.firstChild;return he.$$contextmenu=w=>Sn(w,us()),he.addEventListener("mouseenter",()=>{re(`ses:${A.sessionId}`),$e(A.sessionId)}),Bn.$$click=w=>{w.stopPropagation(),et(A.sessionId,w.shiftKey)},Tt.$$click=w=>{if(w.shiftKey||w.ctrlKey||w.metaKey){w.preventDefault(),et(A.sessionId,w.shiftKey);return}Xt(A)},e.insert(st,e.createComponent(o.Show,{get when(){return ge()==="running"},get children(){var w=Jn();return w.firstChild,e.insert(w,e.createComponent(s.Icon,{name:"bolt",size:"small"}),null),w}}),xt),e.insert(st,e.createComponent(o.Show,{get when(){return ge()==="attention"},get children(){var w=Xs();return w.firstChild,e.insert(w,e.createComponent(s.Icon,{name:"circle-exclamation",size:"small"}),null),w}}),xt),e.insert(st,e.createComponent(o.Show,{get when(){return ge()==="focused"},get children(){var w=Qn();return w.firstChild,e.insert(w,e.createComponent(s.Icon,{name:"status-active",size:"small"}),null),w}}),xt),e.insert(st,e.createComponent(o.Show,{get when(){return ge()==="open"},get children(){var w=Ws();return w.firstChild,e.insert(w,e.createComponent(s.Icon,{name:"eye",size:"small"}),null),w}}),xt),e.insert(xt,()=>A.title),e.insert(ms,()=>Et(A.timeUpdated)),e.insert(Tn,()=>Lt(A.directory)),e.insert(Ie,e.createComponent(o.Show,{get when(){return ge()==="running"},get children(){return Vs()}}),Be),e.insert(Ie,e.createComponent(o.Show,{get when(){return ge()==="attention"},get children(){return Js()}}),Be),e.insert(Ie,e.createComponent(o.Show,{get when(){return ge()==="focused"},get children(){return Zn()}}),Be),e.insert(Ie,e.createComponent(o.Show,{get when(){return ge()==="open"},get children(){return Qs()}}),Be),e.insert(Ie,e.createComponent(o.Show,{get when(){return ps()},children:w=>(()=>{var ot=so();return ot.firstChild,e.insert(ot,w,null),ot})()}),Be),e.insert(Ie,e.createComponent(o.Show,{get when(){return kt()},get children(){var w=es();return e.insert(w,kt),e.effect(()=>e.setAttribute(w,"title",A.lastModel)),w}}),Be),e.insert(Be,()=>A.promptCount,fs),e.insert(Ie,e.createComponent(o.Show,{get when(){return A.archived},get children(){return Zs()}}),null),e.insert(Ie,e.createComponent(o.Show,{get when(){return A.outcome==="failed"},get children(){return eo()}}),null),e.insert(Tt,e.createComponent(o.Show,{get when(){return A.snippet},get children(){var w=to();return e.insert(w,()=>A.snippet),w}}),null),wt.$$click=w=>{w.stopPropagation(),U([A.sessionId],!yt())},e.insert(wt,e.createComponent(s.Icon,{get name(){return yt()?"circle-check":"clock"},size:"small"}),Kn),e.insert(Kn,()=>yt()?"Done":"TBC"),e.effect(w=>{var On,Fn;var ot=`ses:${A.sessionId}`,En=A.sessionId,Ln=_e()===`ses:${A.sessionId}`||!((On=_e())!=null&&On.startsWith("node:"))&&((Fn=Ze())==null?void 0:Fn.sessionId)===A.sessionId?"true":"false",Rn=z().has(A.sessionId)?"true":"false",qn=`oss-status-btn ${yt()?"oss-status-done":""}`,Nn=yt()?"Marked Done — click to set To be continued":"To be continued — click to mark Done";return ot!==w.e&&e.setAttribute(he,"data-nav-id",w.e=ot),En!==w.t&&e.setAttribute(he,"data-session-id",w.t=En),Ln!==w.a&&e.setAttribute(he,"data-active",w.a=Ln),Rn!==w.o&&e.setAttribute(he,"data-checked",w.o=Rn),qn!==w.i&&e.className(wt,w.i=qn),Nn!==w.n&&e.setAttribute(wt,"title",w.n=Nn),w},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),e.effect(()=>Bn.checked=z().has(A.sessionId)),he})()}})),de}}),null),e.effect(de=>{var A=`Select all ${Q.items.length} sessions on ${Q.key}`,ge=`node:${Q.key}`,kt=_e()===`node:${Q.key}`?"true":"false";return A!==de.e&&e.setAttribute(Mt,"title",de.e=A),ge!==de.t&&e.setAttribute(nt,"data-nav-id",de.t=ge),kt!==de.a&&e.setAttribute(nt,"data-active",de.a=kt),de},{e:void 0,t:void 0,a:void 0}),e.effect(()=>Mt.checked=Qt().length>0&&Qt().every(de=>z().has(de))),bt})()}})),fe}}),null),e.effect(fe=>{var Q=`node:${u.key}`,vt=_e()===`node:${u.key}`?"true":"false";return Q!==fe.e&&e.setAttribute(y,"data-nav-id",fe.e=Q),vt!==fe.t&&e.setAttribute(y,"data-active",fe.t=vt),fe},{e:void 0,t:void 0}),$})()}})),B}}),null),e.effect(B=>{var u=`node:${p.key}`,c=_e()===`node:${p.key}`?"true":"false";return u!==B.e&&e.setAttribute(E,"data-nav-id",B.e=u),c!==B.t&&e.setAttribute(E,"data-active",B.t=c),B},{e:void 0,t:void 0}),k})()}}),e.createComponent(o.Show,{get when(){var p;return(((p=Y())==null?void 0:p.total)??0)>Ae().length},get children(){var p=Ls();return e.insert(p,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"arrow-down-to-line",onClick:()=>G(S=>S+500),get children(){return["Load 500 more (",e.memo(()=>{var S;return(((S=Y())==null?void 0:S.total)??0)-Ae().length})," remaining)",Es()]}})),p}})]}})}})),e.insert(a,e.createComponent(o.Show,{get when(){return d&&pt()},get children(){var p=qs(),S=p.firstChild;return e.insert(S,()=>{var k;return((k=Ze())==null?void 0:k.title)??"Prompts"}),e.insert(p,e.createComponent(o.Show,{get when(){return!Nt()},get fallback(){return(()=>{var k=en();return e.insert(k,e.createComponent(s.Loader,{size:"small"})),k})()},get children(){var k=Rs();return e.insert(k,e.createComponent(o.Show,{get when(){return gn().length>0},get fallback(){return oo()},get children(){return e.createComponent(o.For,{get each(){return gn()},children:T=>(()=>{var E=ro(),K=E.firstChild,L=K.nextSibling;return e.insert(K,()=>Et(T.timeCreated)),e.insert(L,()=>T.text),E})()})}})),k}}),null),p}}),null),a})()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return f()==="openTabs"},get children(){return[(()=>{var a=Os();return a.firstChild,e.insert(a,e.createComponent(o.Show,{get when(){return X().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>gt(X().map(m=>m.session.id)),get children(){return[e.memo(()=>X().every(m=>z().has(m.session.id))?"Unselect all":"Select all"),Hn()]}})}}),null),a})(),e.createComponent(o.Show,{get when(){return z().size>0},get children(){var a=Yn(),m=a.firstChild,l=m.firstChild;return e.insert(l,()=>z().size),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"pin",onClick:Vt,get children(){return["Bookmark group…",Gn()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"danger",icon:"close",onClick:()=>{const p=z();for(const S of X())p.has(S.session.id)&&r.tabs.close(S.tabKey);O(new Set)},get children(){return["Close tabs",Xn()]}}),null),e.insert(a,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close-small",onClick:()=>O(new Set),get children(){return["Clear",Un()]}}),null),a}}),(()=>{var a=Wn(),m=P;return typeof m=="function"?e.use(m,a):P=a,e.insert(a,e.createComponent(o.Show,{get when(){return X().length>0},get fallback(){return io()},get children(){return e.createComponent(o.For,{get each(){return X()},children:l=>{const p=()=>yn(l.session.id),S=()=>pe(l.session.id);return(()=>{var k=ao(),T=k.firstChild,E=T.firstChild,K=T.nextSibling,L=K.firstChild,ie=L.firstChild,_=ie.firstChild,B=L.nextSibling,u=B.firstChild,c=K.nextSibling,$=c.firstChild,j=$.firstChild;return k.$$contextmenu=y=>Sn(y,l.session,l.tabKey),k.addEventListener("mouseenter",()=>{re(`ses:${l.session.id}`),$e(l.session.id)}),E.$$click=y=>{y.stopPropagation(),et(l.session.id,y.shiftKey)},K.$$click=y=>{var oe;if(y.shiftKey||y.ctrlKey||y.metaKey){y.preventDefault(),et(l.session.id,y.shiftKey);return}r.tabs.focus(l.tabKey),(oe=n.onRequestClose)==null||oe.call(n)},e.insert(ie,e.createComponent(o.Show,{get when(){return p()==="running"},get children(){var y=Jn();return y.firstChild,e.insert(y,e.createComponent(s.Icon,{name:"bolt",size:"small"}),null),y}}),_),e.insert(ie,e.createComponent(o.Show,{get when(){return l.active},get children(){var y=Qn();return y.firstChild,e.insert(y,e.createComponent(s.Icon,{name:"status-active",size:"small"}),null),y}}),_),e.insert(_,()=>l.session.title),e.insert(u,()=>Lt(l.session.directory)),e.insert(B,e.createComponent(o.Show,{get when(){return l.active},get children(){return Zn()}}),null),e.insert(B,e.createComponent(o.Show,{get when(){return l.lastModel},get children(){var y=es();return e.insert(y,()=>ns(l.lastModel)),e.effect(()=>e.setAttribute(y,"title",l.lastModel)),y}}),null),$.$$click=y=>{y.stopPropagation(),U([l.session.id],!S())},e.insert($,e.createComponent(s.Icon,{get name(){return S()?"circle-check":"clock"},size:"small"}),j),e.insert(j,()=>S()?"Done":"TBC"),e.effect(y=>{var oe=`ses:${l.session.id}`,At=l.session.id,ht=ee()===l.session.id?"true":"false",Bt=z().has(l.session.id)?"true":"false",fe=`oss-status-btn ${S()?"oss-status-done":""}`;return oe!==y.e&&e.setAttribute(k,"data-nav-id",y.e=oe),At!==y.t&&e.setAttribute(k,"data-session-id",y.t=At),ht!==y.a&&e.setAttribute(k,"data-active",y.a=ht),Bt!==y.o&&e.setAttribute(k,"data-checked",y.o=Bt),fe!==y.i&&e.className($,y.i=fe),y},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),e.effect(()=>E.checked=z().has(l.session.id)),k})()}})}})),a})()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return f()==="bookmarks"},get children(){var a=Wn(),m=P;return typeof m=="function"?e.use(m,a):P=a,e.insert(a,e.createComponent(o.Show,{get when(){return J().length>0},get fallback(){return lo()},get children(){return e.createComponent(o.For,{get each(){return J()},children:l=>(()=>{var p=go(),S=p.firstChild,k=S.firstChild,T=k.firstChild,E=T.nextSibling,K=E.nextSibling,L=k.nextSibling,ie=S.nextSibling;return p.addEventListener("mouseenter",()=>{re(`grp:${l.id}`),me(l.id)}),T.$$click=()=>{r.stores.bookmarks.update(_=>{const B=_.groups.find(u=>u.id===l.id);B&&(B.color=Io(B.color))})},e.insert(E,()=>l.name),e.insert(K,()=>l.sessions.length),e.insert(L,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:()=>{var _;W(l.sessions,!1),(_=n.onRequestClose)==null||_.call(n)},get children(){return["Open",rt()]}}),null),e.insert(L,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"repeat",onClick:()=>{var _;W(l.sessions,!0),(_=n.onRequestClose)==null||_.call(n)},get children(){return["Replace",co()]}}),null),e.insert(L,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"close",get disabled(){return Te(l.sessions)===0},onClick:()=>xe(l),get children(){return["Close (",e.memo(()=>Te(l.sessions)),")",Xn()]}}),null),e.insert(L,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"plus",onClick:()=>Ee(l.id,Z()),get children(){return["Add open",po()]}}),null),e.insert(L,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"pencil-line",onClick:()=>{Je(l.id),Ut(l.name)},get children(){return["Rename",uo()]}}),null),e.insert(L,e.createComponent(s.Button,{size:"small",variant:"danger",icon:"trash",onClick:()=>{r.stores.bookmarks.update(_=>{_.groups=_.groups.filter(B=>B.id!==l.id)})},get children(){return["Delete",mo()]}}),null),e.insert(p,e.createComponent(o.Show,{get when(){return kn()===l.id},get children(){var _=fo(),B=_.firstChild;return e.insert(B,e.createComponent(s.TextInput,{label:"New group name",get value(){return Gt()},onInput:Ut,onSubmit:u=>{const c=u.trim();c&&(r.stores.bookmarks.update($=>{const j=$.groups.find(y=>y.id===l.id);j&&(j.name=c,j.updatedAt=Date.now())}),Je(null))},autofocus:!0})),e.insert(_,e.createComponent(s.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!Gt().trim()},onClick:()=>{const u=Gt().trim();u&&(r.stores.bookmarks.update(c=>{const $=c.groups.find(j=>j.id===l.id);$&&($.name=u,$.updatedAt=Date.now())}),Je(null))},get children(){return["Save",rt()]}}),null),e.insert(_,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Je(null),get children(){return["Cancel",Kt()]}}),null),_}}),ie),e.insert(ie,e.createComponent(o.For,{get each(){return l.sessions},children:_=>(()=>{var B=ho(),u=B.firstChild,c=u.firstChild,$=c.nextSibling;return u.$$click=()=>{var j;W([_],!1),(j=n.onRequestClose)==null||j.call(n)},e.insert(c,()=>_.title),e.insert($,()=>Lt(_.directory)),e.insert(B,e.createComponent(s.IconButton,{icon:"close-small",label:"Remove from group",size:"small",variant:"ghost",onClick:()=>{r.stores.bookmarks.update(j=>{const y=j.groups.find(oe=>oe.id===l.id);y&&(y.sessions=y.sessions.filter(oe=>oe.id!==_.id),y.updatedAt=Date.now())})}}),null),B})()})),e.effect(_=>{var y;var B=`grp:${l.id}`,u=l.id,c=(ke()??((y=J()[0])==null?void 0:y.id))===l.id?"true":"false",$=nn(l.color),j=nn(l.color);return B!==_.e&&e.setAttribute(p,"data-nav-id",_.e=B),u!==_.t&&e.setAttribute(p,"data-group-id",_.t=u),c!==_.a&&e.setAttribute(p,"data-active",_.a=c),$!==_.o&&e.setStyleProperty(T,"background",_.o=$),j!==_.i&&e.setStyleProperty(ie,"border-left-color",_.i=j),_},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),p})()})}})),a}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return d?it():null},keyed:!0,children:a=>sn(a)}),null),t})()}const dn=n=>{var D,q,x;const s=r.sessions.current(),d=(n==null?void 0:n.id)??(s==null?void 0:s.id);if(!d){r.toast.show({variant:"default",title:"No active session to inspect"});return}const g=(D=r.servers.get(R()))==null?void 0:D.data,f=g==null?void 0:g.session.get(d),b=(n==null?void 0:n.title)??((q=f==null?void 0:f.title)==null?void 0:q.trim())??d,I=(n==null?void 0:n.directory)??(s==null?void 0:s.directory)??((x=f==null?void 0:f.location)==null?void 0:x.directory)??"",C=r.ui;r.dialogs.open(V=>{const[H,Xe]=o.createSignal(!0),[N,G]=o.createSignal(null),[Y,Ce]=o.createSignal([]),[ve,Pe]=o.createSignal("");r.client.rpc(Ct).prompts({sessionId:d}).then(M=>{Ce(M.prompts)}).catch(M=>{G(M instanceof Error?M.message:String(M))}).finally(()=>Xe(!1));const Se=o.createMemo(()=>{const M=ve().trim().toLowerCase(),se=Y();return M?se.filter(ue=>ue.text.toLowerCase().includes(M)):se}),Re=()=>pe(d);let ae;const ct=M=>{if(!ae||!ae.isConnected)return;const se=ae.closest('[data-slot="dialog-content"]');!se||!(M.target instanceof Node)||se.contains(M.target)||(M.stopImmediatePropagation(),queueMicrotask(()=>ae==null?void 0:ae.focus({preventScroll:!0})))},be=M=>{!ae||!ae.isConnected||(M.preventDefault(),M.stopImmediatePropagation())};return document.addEventListener("focusin",ct,!0),document.addEventListener("interactOutside.focusOutside",be,!0),o.onCleanup(()=>{document.removeEventListener("focusin",ct,!0),document.removeEventListener("interactOutside.focusOutside",be,!0)}),e.createComponent(C.Dialog,{title:`Prompts: ${b}`,get description(){return I?`${Lt(I)} · ${d}`:d},size:"large",get footer(){return(()=>{var M=bo(),se=M.firstChild;return e.insert(se,e.createComponent(C.Button,{size:"small",get variant(){return Re()?"contrast":"neutral"},get icon(){return Re()?"circle-check":"clock"},onClick:()=>U([d],!Re()),get children(){return Re()?"Marked Done":"To be continued"}}),null),e.insert(se,e.createComponent(C.Button,{size:"small",variant:"ghost",icon:"copy",get disabled(){return Y().length===0},onClick:()=>{const ue=Y().map((ee,$e)=>`[#${$e+1} ${Et(ee.timeCreated)}]
${ee.text}`).join(`

---

`);r.system.copy(ue),r.toast.show({variant:"success",title:"Copied all prompts"})},get children(){return["Copy all (",e.memo(()=>Y().length),")"]}}),null),e.insert(M,e.createComponent(C.Button,{variant:"neutral",icon:"close",get onClick(){return V.close},get children(){return["Close",Kt()]}}),null),M})()},get children(){var M=vo(),se=M.firstChild,ue=se.firstChild,ee=ue.nextSibling,$e=ee.firstChild,_e=$e.nextSibling;_e.nextSibling;var re=se.nextSibling,ke=ae;return typeof ke=="function"?e.use(ke,M):ae=M,e.insert(ue,e.createComponent(C.TextInput,{label:"Filter prompts",placeholder:"Filter user prompts in this session…",type:"search",get value(){return ve()},onInput:Pe,autofocus:!0})),e.insert(ee,()=>Se().length,$e),e.insert(ee,()=>Y().length,_e),e.insert(M,e.createComponent(o.Show,{get when(){return N()},children:me=>(()=>{var z=ko();return z.firstChild,e.insert(z,me,null),z})()}),re),e.insert(re,e.createComponent(o.Show,{get when(){return!H()},get fallback(){return(()=>{var me=en();return e.insert(me,e.createComponent(C.Loader,{size:"normal"})),me})()},get children(){return e.createComponent(o.Show,{get when(){return Se().length>0},get fallback(){return yo()},get children(){return e.createComponent(o.For,{get each(){return Se()},children:(me,z)=>(()=>{var O=xo(),dt=O.firstChild,We=dt.firstChild,pt=We.firstChild,ut=pt.nextSibling;ut.nextSibling;var Nt=dt.nextSibling;return e.insert(We,()=>z()+1,ut),e.insert(We,()=>Et(me.timeCreated),null),e.insert(dt,e.createComponent(C.IconButton,{icon:"copy",label:"Copy prompt",size:"small",variant:"ghost",onClick:()=>{r.system.copy(me.text),r.toast.show({variant:"success",title:"Copied prompt"})}}),null),e.insert(Nt,()=>me.text),O})()})}})}})),M}})})},He=(n="sessions",s)=>{Ge&&(Ge.close(),Ge=void 0);const d=r.ui,g=r.dialogs.open(f=>{const[b,I]=o.createSignal(null);return o.onCleanup(()=>{Ge===g&&(Ge=void 0),Ue=void 0}),e.createComponent(d.Dialog,{title:"All sessions, prompts & tab groups",description:"Browse YY/MM/DD history, mark Done/TBC, find unfinished sessions with an LLM, or right-click multi-selected tabs to bookmark into Chrome-style groups.",size:"x-large",get footer(){return(()=>{var C=Co(),D=C.firstChild,q=D.nextSibling;return e.insert(q,e.createComponent(o.Show,{get when(){var x;return((x=b())==null?void 0:x.viewMode())==="sessions"},get children(){return e.createComponent(d.Button,{variant:"ghost",icon:"comment",onClick:()=>{var x;return(x=b())==null?void 0:x.togglePrompts()},get children(){return[e.memo(()=>{var x;return(x=b())!=null&&x.showPrompts()?"Hide prompts":"Inspect prompts"}),wo()]}})}}),null),e.insert(q,e.createComponent(d.Button,{variant:"neutral",icon:"close",get onClick(){return f.close},get children(){return["Close",Kt()]}}),null),e.insert(q,e.createComponent(o.Show,{get when(){var x;return(((x=b())==null?void 0:x.checkedCount())??0)>0},get fallback(){return e.createComponent(o.Show,{get when(){var x;return((x=b())==null?void 0:x.viewMode())==="sessions"},get children(){return e.createComponent(d.Button,{variant:"contrast",icon:"arrow-up-right",get disabled(){var x;return!((x=b())!=null&&x.selectedItem())},onClick:()=>{var x;return(x=b())==null?void 0:x.openSelected()},get children(){return["Open session",rt()]}})}})},get children(){return e.createComponent(d.Button,{variant:"contrast",icon:"arrow-up-right",onClick:()=>{var x;return(x=b())==null?void 0:x.openChecked()},get children(){return["Open ",e.memo(()=>{var x;return(x=b())==null?void 0:x.checkedCount()})," selected",rt()]}})}}),null),C})()},get children(){return e.createComponent(cn,{variant:"dialog",initialView:n,initialBookmarkDraft:s,get onRequestClose(){return f.close},registerInlineTrigger:C=>{Ue=C},renderFooterActions:C=>I(()=>C)})}})});Ge=g},[qt,pn]=o.createSignal(null),un=()=>{var d;const n=document.querySelectorAll("main");for(const g of n){const f=g.parentElement;if(f&&f.classList.contains("flex-row")){f!==qt()&&pn(f);return}}const s=(d=n[0])==null?void 0:d.parentElement;s&&s!==qt()&&pn(s)},mn=new MutationObserver(()=>un());mn.observe(document.body,{childList:!0,subtree:!0}),un(),o.onCleanup(()=>mn.disconnect());const ss=n=>{n.preventDefault();const s=n.clientX,d=r.stores.explorer.value.width,g=b=>{const I=Math.min(640,Math.max(260,d+(b.clientX-s)));r.stores.explorer.update(C=>{C.width=I})},f=()=>{window.removeEventListener("mousemove",g,!0),window.removeEventListener("mouseup",f,!0)};window.addEventListener("mousemove",g,!0),window.addEventListener("mouseup",f,!0)},St=()=>{r.stores.explorer.update(n=>{n.open=!n.open})};r.add(te.Slot,{at:"window.bottom",render:()=>[e.createComponent(o.Show,{get when(){return e.memo(()=>!r.dialogs.active())()?it():null},keyed:!0,children:n=>sn(n)}),e.createComponent(o.Show,{get when(){return qt()},keyed:!0,children:n=>e.createComponent(e.Portal,{mount:n,ref:s=>{s.className="oss-portal-left"},get children(){return e.createComponent(o.Show,{get when(){return r.stores.explorer.value.open},get fallback(){return(()=>{var s=$o();return s.$$click=St,e.insert(s,e.createComponent(r.ui.Icon,{name:"chevron-double-right",size:"small"})),s})()},get children(){var s=So(),d=s.firstChild,g=d.firstChild,f=g.firstChild,b=f.firstChild,I=f.nextSibling,C=d.nextSibling;return e.insert(f,e.createComponent(r.ui.Icon,{name:"calendar",size:"small"}),b),e.insert(I,e.createComponent(r.ui.IconButton,{icon:"outline-expand",label:"Open full dialog (Ctrl+Shift+K)",size:"small",variant:"ghost",onClick:()=>He("sessions")}),null),e.insert(I,e.createComponent(r.ui.IconButton,{icon:"chevron-left",label:"Collapse explorer (Ctrl+Shift+E)",size:"small",variant:"ghost",onClick:St}),null),e.insert(d,e.createComponent(cn,{variant:"pane",registerInlineTrigger:D=>{at=D}}),null),C.$$mousedown=ss,e.effect(D=>e.setStyleProperty(s,"width",`${Math.min(640,Math.max(260,r.stores.explorer.value.width))}px`)),s}})}})})]}),r.add(te.Command,()=>({id:"inspect-current-session",title:"Inspect prompts of current session",description:"View and search all user prompts sent in the active session",keywords:"prompts inspect current session history",section:"session",bind:"alt+i",editable:!0,enabled:!!r.sessions.current(),run:()=>dn()})),r.add(te.Command,()=>({id:"toggle-explorer",title:"Toggle left session explorer",description:"Show or collapse the persistent left YY/MM/DD session explorer pane",keywords:"sidebar explorer left pane tree sessions",section:"navigation",bind:"mod+shift+e",featured:!0,run:St})),r.add(te.Command,()=>({id:"search",title:"Search all sessions & prompts",description:"Full-text search across all past sessions, user prompts, and bookmarked tab groups",keywords:"history past sessions prompts search fts unfinished",section:"navigation",bind:"mod+shift+k",slash:{name:"history"},featured:!0,run:()=>He("sessions")})),r.add(te.Command,()=>({id:"bookmark-open-tabs",title:"Bookmark open sessions as tab group",description:"Save all currently open session tabs into a named Chrome-style tab group",keywords:"bookmark tab group save open sessions",section:"navigation",run:()=>He("bookmarks",Z())})),r.add(te.Command,()=>({id:"open-bookmark-group",title:"Bookmarked tab groups (open or create)",description:"Open, create, rename, or manage saved Chrome-style tab groups",keywords:"bookmark tab group open create restore",section:"navigation",bind:"mod+shift+b",run:()=>{const n=r.stores.bookmarks.value.groups;He("bookmarks",n.length===0?Z():void 0)}})),r.add(te.TitlebarItem,()=>({id:"explorer",icon:"layout-left",label:r.stores.explorer.value.open?"Hide explorer":"Explorer",title:"Toggle left session explorer pane (Ctrl+Shift+E)",pressed:r.stores.explorer.value.open,run:St})),r.add(te.TitlebarItem,()=>({id:"search",icon:"magnifying-glass",label:Le().size>0?`All sessions (${Le().size} tabs)`:"All sessions",title:"Search all past sessions, prompts & bookmarked tab groups (Ctrl+Shift+K)",run:()=>He(Le().size>0?"openTabs":"sessions")}))}});e.delegateEvents(["contextmenu","click","keydown","mousedown"]);exports.default=Mo;
