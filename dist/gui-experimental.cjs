"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),L=require("effect"),r=require("solid-js"),le=require("@opencode/plugin/gui"),as=require("@opencode/plugin/rpc"),Ct=as.Rpc.define({id:"opencode-san.session-search",methods:{search:{input:{type:"object",properties:{query:{type:"string"},directory:{type:"string"},includeArchived:{type:"boolean"},includeEphemeral:{type:"boolean"},onlySessionIds:{type:"array",items:{type:"string"}},excludeSessionIds:{type:"array",items:{type:"string"}},limit:{type:"integer"},offset:{type:"integer"}},required:["query"],additionalProperties:!1},output:{type:"object",properties:{total:{type:"integer"},indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},items:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},title:{type:"string"},directory:{type:"string"},timeCreated:{type:"integer"},timeUpdated:{type:"integer"},archived:{type:"boolean"},outcome:{type:"string"},lastModel:{type:"string"},matchSource:{type:"string"},snippet:{type:"string"},promptCount:{type:"integer"}},required:["sessionId","title","directory","timeCreated","timeUpdated","archived","outcome","lastModel","matchSource","snippet","promptCount"],additionalProperties:!1}}},required:["total","indexedSessions","indexedPrompts","items"],additionalProperties:!1}},prompts:{input:{type:"object",properties:{sessionId:{type:"string"}},required:["sessionId"],additionalProperties:!1},output:{type:"object",properties:{sessionId:{type:"string"},prompts:{type:"array",items:{type:"object",properties:{messageId:{type:"string"},timeCreated:{type:"integer"},text:{type:"string"}},required:["messageId","timeCreated","text"],additionalProperties:!1}}},required:["sessionId","prompts"],additionalProperties:!1}},refresh:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},syncedMs:{type:"integer"}},required:["indexedSessions","indexedPrompts","syncedMs"],additionalProperties:!1}},findUnfinished:{input:{type:"object",properties:{excludeSessionIds:{type:"array",items:{type:"string"}},directory:{type:"string"},includeArchived:{type:"boolean"},limit:{type:"integer"}},additionalProperties:!1},output:{type:"object",properties:{scanned:{type:"integer"},model:{type:"string"},matches:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},reason:{type:"string"}},required:["sessionId","reason"],additionalProperties:!1}}},required:["scanned","model","matches"],additionalProperties:!1}}},events:{}});var ls=e.template("<div class=oss-ctx-sep>"),cs=e.template("<div class=oss-ctx-label>Add to tab group"),ds=e.template("<button type=button class=oss-ctx-item><span>Open "),ps=e.template("<button type=button class=oss-ctx-item><span>Close <!> open tab(s)"),us=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label> <!> selected</div><button type=button class=oss-ctx-item><span>Bookmark to new tab group…</span></button><div class=oss-ctx-sep></div><button type=button class=oss-ctx-item><span>"),ms=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px;overflow:hidden><span class=oss-dot></span><span style=overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span></span><span style=opacity:0.6;font-size:11px>"),fs=e.template("<span class=oss-kbd>Alt+1"),gs=e.template("<span class=oss-kbd>Alt+2"),hs=e.template("<span class=oss-kbd>Alt+3"),bs=e.template("<span class=oss-kbd>Alt+B"),Pn=e.template("<span class=oss-kbd>Alt+U"),vs=e.template("<span class=oss-kbd>Alt+S"),ys=e.template("<span class=oss-kbd>Alt+P"),ks=e.template("<span class=oss-kbd>Alt+H"),xs=e.template("<span class=oss-kbd>Alt+E"),ws=e.template("<span class=oss-kbd>Ctrl+R"),Cs=e.template("<div class=oss-toolbar><div class=oss-search-wrap></div><div class=oss-controls>"),We=e.template("<span class=oss-kbd>Enter"),Kn=e.template("<span class=oss-kbd>Alt+G"),Ss=e.template("<span class=oss-kbd>Alt+M"),$s=e.template("<span class=oss-kbd>Alt+T"),Tn=e.template("<span class=oss-kbd>Alt+0"),_s=e.template("<div class=oss-bulk-bar><span><strong></strong> selected (right-click any row for tab groups)"),Mn=e.template("<span class=oss-kbd>Ctrl+A"),Is=e.template("<div class=oss-meta-bar><span></span><div style=display:flex;align-items:center;gap:8px>"),Ds=e.template("<span class=oss-kbd>Alt+L"),zs=e.template("<div class=oss-footer-row>"),As=e.template("<div class=oss-preview-list>"),Ps=e.template("<div class=oss-preview><div style=font-size:12px;font-weight:600>"),Ks=e.template("<div class=oss-body><div class=oss-list tabindex=-1>"),Ts=e.template("<div class=oss-meta-bar><span>Select multiple open tabs (checkbox, Shift+click, or Ctrl+click) and <strong>right-click</strong> to bookmark to a tab group."),Bn=e.template("<span class=oss-kbd>Alt+C"),Ms=e.template("<div class=oss-bulk-bar><span><strong></strong> tab(s) selected"),Ln=e.template("<div class=oss-list tabindex=-1>"),Bs=e.template("<div class=oss-root tabindex=-1><div class=oss-nav-tabs><div class=oss-nav-pills>"),Ls=e.template("<span class=oss-kbd>Alt+I"),Nt=e.template("<span class=oss-kbd>Esc"),Es=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><span style=font-size:12px;opacity:0.68>↑/↓ navigate · ←/→ expand/collapse · Space check · Enter open · Ctrl+F find · Esc clear</span><div style=display:flex;gap:8px>"),Os=e.template("<div class=oss-inline-box><span style=font-size:12.5px;font-weight:600>Save <!> session(s) as group:</span><div class=oss-inline-input-wrap>"),Ns=e.template("<div class=oss-llm-bar><span>LLM filter active: <strong></strong> unfinished out of <!> checked (<!>)"),Rs=e.template("<div class=oss-empty>Failed: "),En=e.template("<div class=oss-empty>"),qs=e.template("<div class=oss-empty>No sessions matched the current filter."),Rt=e.template("<div class=oss-tree-children>"),On=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label>/</span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),Fs=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><input type=checkbox class=oss-check><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label></span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),Nn=e.template('<span class=oss-active-icon title="Running right now"><span class="oss-dot oss-dot-running">'),js=e.template('<span class=oss-active-icon title="Needs approval or input"><span class="oss-dot oss-dot-attention">'),Rn=e.template('<span class=oss-active-icon title="Current active tab"><span class="oss-dot oss-dot-open">'),Gs=e.template('<span class=oss-active-icon title="Open in a tab"><span class="oss-dot oss-dot-open">'),Us=e.template('<span class="oss-badge oss-badge-running">running'),Ys=e.template('<span class="oss-badge oss-badge-attention">needs input'),qn=e.template('<span class="oss-badge oss-badge-open">current tab'),Hs=e.template('<span class="oss-badge oss-badge-open">open tab'),Fn=e.template('<span class="oss-badge oss-badge-model">'),Xs=e.template("<span class=oss-badge>matched: "),Ws=e.template("<span class=oss-badge>archived"),Vs=e.template("<span class=oss-badge>failed"),Js=e.template("<div class=oss-snippet>"),Qs=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div><span class=oss-row-date></span></div><div class=oss-row-sub><span class=oss-dir></span><span class=oss-badge> prompts</span></div></button><div class=oss-row-actions><button type=button><span>"),Zs=e.template('<span class="oss-badge oss-badge-llm">LLM: '),eo=e.template("<div class=oss-empty>No user prompts recorded."),to=e.template("<div class=oss-prompt-card><div class=oss-prompt-time></div><div>"),no=e.template("<div class=oss-empty>No session tabs currently open."),so=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div></div><div class=oss-row-sub><span class=oss-dir></span></div></button><div class=oss-row-actions><button type=button><span>"),oo=e.template('<div class=oss-empty>No bookmarked tab groups yet. Click "Bookmark all open" above, select multiple tabs on the tab bar (Ctrl/Shift+Click) and right-click, or select rows in Sessions / Open tabs.'),ro=e.template("<span class=oss-kbd>Shift+Enter"),io=e.template("<span class=oss-kbd>Alt+="),ao=e.template("<span class=oss-kbd>F2"),lo=e.template("<span class=oss-kbd>Del"),co=e.template("<div class=oss-inline-box><div class=oss-inline-input-wrap>"),po=e.template('<div class=oss-group-card><div class=oss-group-hdr><div class=oss-group-title-row><button type=button class=oss-group-pill title="Cycle group color"></button><strong style=font-size:13.5px></strong><span class=oss-badge> sessions</span><span style=font-size:11px;opacity:0.6></span></div><div style=display:flex;gap:6px;flex-wrap:wrap></div></div><div class=oss-group-items>'),uo=e.template("<div class=oss-group-item><button type=button class=oss-group-item-btn><span style=font-size:12.5px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span><span class=oss-dir style=font-size:11px;opacity:0.65>");const mo=`
[data-titlebar-tab-slot][data-oss-tab-selected="true"] {
  outline: 2px solid #3b82f6 !important;
  outline-offset: -2px !important;
  border-radius: 6px !important;
  background: color-mix(in oklch, #3b82f6 14%, transparent) !important;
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
  gap: 10px;
  height: min(74vh, 700px);
  min-height: 400px;
  outline: none;
}
.oss-nav-tabs {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  border-bottom: 1px solid color-mix(in oklch, currentColor 12%, transparent);
  padding-bottom: 8px;
  flex-wrap: wrap;
}
.oss-nav-pills {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.oss-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.oss-search-wrap {
  flex: 1 1 240px;
  min-width: 180px;
}
.oss-controls {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.oss-meta-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  opacity: 0.74;
  flex-wrap: wrap;
}
.oss-bulk-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid color-mix(in oklch, #3b82f6 35%, transparent);
  background: color-mix(in oklch, #3b82f6 10%, transparent);
  font-size: 12.5px;
  flex-wrap: wrap;
}
.oss-llm-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid color-mix(in oklch, #f59e0b 38%, transparent);
  background: color-mix(in oklch, #f59e0b 10%, transparent);
  font-size: 12.5px;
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
  gap: 4px;
  padding-right: 4px;
  outline: none;
}
.oss-inline-box {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid color-mix(in oklch, #22c55e 40%, transparent);
  background: color-mix(in oklch, #22c55e 8%, transparent);
  flex-wrap: wrap;
}
.oss-inline-input-wrap {
  flex: 1 1 220px;
  min-width: 180px;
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
  gap: 6px;
  padding: 4px 6px;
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
  padding-top: 8px;
  padding-left: 4px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
}
.oss-check {
  width: 15px;
  height: 15px;
  cursor: pointer;
  accent-color: #3b82f6;
}
.oss-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 4px 6px;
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
  padding-top: 4px;
  flex-shrink: 0;
}
.oss-status-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 11px;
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
  gap: 10px;
}
.oss-row-title-wrap {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  flex: 1 1 auto;
}
.oss-active-icon {
  display: inline-flex;
  align-items: center;
  gap: 4px;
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
  font-size: 10.5px;
  opacity: 0.9;
}
.oss-badge-llm {
  color: #d97706;
  border-color: color-mix(in oklch, #f59e0b 42%, transparent);
  background: color-mix(in oklch, #f59e0b 12%, transparent);
}
.oss-row-title {
  font-size: 13.5px;
  font-weight: 550;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1 1 auto;
}
.oss-row-date {
  font-size: 11.5px;
  opacity: 0.65;
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;
}
.oss-row-sub {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  font-size: 11.5px;
  opacity: 0.76;
}
.oss-dir {
  font-family: monospace;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 320px;
}
.oss-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 10.5px;
  border: 1px solid color-mix(in oklch, currentColor 18%, transparent);
  background: color-mix(in oklch, currentColor 6%, transparent);
}
.oss-snippet {
  font-size: 12px;
  line-height: 1.4;
  opacity: 0.85;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: break-word;
}
.oss-empty {
  padding: 36px 16px;
  text-align: center;
  opacity: 0.68;
  font-size: 13px;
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
  gap: 3px;
  padding-left: 14px;
  margin-left: 7px;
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
  gap: 6px;
  padding: 5px 8px;
  border-radius: 6px;
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  text-align: left;
  flex: 1 1 auto;
  font-size: 12.5px;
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
  font-size: 12.5px;
}
.oss-tree-hdr-sub {
  font-size: 11.5px;
  font-weight: 400;
  opacity: 0.65;
}
.oss-tree-count {
  margin-left: auto;
  font-size: 11px;
  font-weight: 500;
  opacity: 0.65;
  font-variant-numeric: tabular-nums;
}
.oss-group-card {
  border: 1px solid color-mix(in oklch, currentColor 14%, transparent);
  border-radius: 10px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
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
  gap: 8px;
  flex-wrap: wrap;
}
.oss-group-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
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
  gap: 4px;
  padding-left: 16px;
  border-left: 2px solid color-mix(in oklch, currentColor 14%, transparent);
}
.oss-group-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 4px 6px;
  border-radius: 6px;
}
.oss-group-item:hover {
  background: color-mix(in oklch, currentColor 5%, transparent);
}
.oss-group-item-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1 1 auto;
  min-width: 0;
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  text-align: left;
  padding: 0;
}
`,Le=[{id:"blue",label:"Steel",hex:"#3b82f6"},{id:"green",label:"Sage",hex:"#22c55e"},{id:"orange",label:"Copper",hex:"#f97316"},{id:"purple",label:"Iris",hex:"#8b5cf6"},{id:"pink",label:"Rose",hex:"#ec4899"},{id:"amber",label:"Amber",hex:"#eab308"}];function qt(d){var T;return((T=Le.find(Z=>Z.id===d))==null?void 0:T.hex)??Le[0].hex}function fo(d){const T=Le.findIndex(Z=>Z.id===d);return Le[(T+1)%Le.length].id}const go=L.Schema.Struct({server:L.Schema.String,id:L.Schema.String}),ho=L.Schema.Struct({server:L.Schema.String,id:L.Schema.String,title:L.Schema.String,directory:L.Schema.String}),bo=L.Schema.Struct({id:L.Schema.String,name:L.Schema.String,color:L.Schema.String,updatedAt:L.Schema.Number,sessions:L.Schema.Array(ho)}),vo=le.Plugin.define({stores:{sessionTabs:le.Store.global(L.Schema.Struct({open:L.Schema.Array(go),activeId:L.Schema.String}),{open:[],activeId:""}),bookmarks:le.Store.global(L.Schema.Struct({groups:L.Schema.Array(bo)}),{groups:[]}),doneSessions:le.Store.global(L.Schema.Struct({ids:L.Schema.Array(L.Schema.String)}),{ids:[]})}});function jn(d){return String(d).padStart(2,"0")}function yo(d){const T=new Map;for(const ce of d){const R=new Date(ce.timeUpdated||ce.timeCreated),ye=String(R.getFullYear()),fe=ye.slice(-2),U=jn(R.getMonth()+1),Se=jn(R.getDate()),$e=fe,ge=`${fe}/${U}`,Ee=`${fe}/${U}/${Se}`;let J=T.get($e);J||(J={yy:fe,fullYear:ye,months:new Map,count:0},T.set($e,J)),J.count++;let he=J.months.get(ge);if(!he){const Ie=R.toLocaleDateString(void 0,{month:"short"});he={mm:U,monthName:Ie,days:new Map,count:0},J.months.set(ge,he)}he.count++;let _e=he.days.get(Ee);if(!_e){const Ie=R.toLocaleDateString(void 0,{weekday:"short"});_e={dd:Se,weekday:Ie,items:[]},he.days.set(Ee,_e)}_e.items.push(ce)}const Z=[];for(const[ce,R]of T){const ye=[];for(const[fe,U]of R.months){const Se=[];for(const[$e,ge]of U.days)Se.push({key:$e,dd:ge.dd,weekday:ge.weekday,items:ge.items});ye.push({key:fe,mm:U.mm,monthName:U.monthName,days:Se,count:U.count})}Z.push({key:ce,yy:R.yy,fullYear:R.fullYear,months:ye,count:R.count})}return Z}function Ft(d){if(!d)return"";const T=new Date(d),Z=new Date;return T.getFullYear()===Z.getFullYear()&&T.getMonth()===Z.getMonth()&&T.getDate()===Z.getDate()?T.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):T.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function jt(d){return d.replace(/^\/home\/[^/]+/,"~")}function Gn(d){if(!d)return"";const T=d.indexOf("/");return T>=0?d.slice(T+1):d}const ko=le.Plugin.define({...vo,setup(d){d.add(le.Style,mo);const T=()=>d.servers.list().find(l=>{var h;return(h=d.servers.get(l))==null?void 0:h.builtin})??"sidecar",Z=r.createMemo(()=>new Set(d.stores.doneSessions.value.ids)),ce=l=>Z().has(l),R=(l,h)=>{l.length!==0&&d.stores.doneSessions.update(b=>{const n=new Set(b.ids);for(const $ of l)h?n.add($):n.delete($);b.ids=[...n]})};let ye=!1,fe="";r.createEffect(()=>{if(!d.layout.ready()||!d.stores.sessionTabs.ready()||d.servers.list().length===0)return;const h=d.tabs.list();if(!ye){ye=!0;const C=d.stores.sessionTabs.value;if(C.open.length>0){const S=new Set(h.map(A=>{var E;return(E=A.session)==null?void 0:E.id}).filter(A=>!!A)),g=T();for(const A of C.open){if(S.has(A.id))continue;const E=d.servers.get(A.server)?A.server:g;d.tabs.open({server:E,id:A.id},{focus:C.activeId===A.id})}return}}const b=[];let n="";for(const C of h)C.session&&(b.push({server:C.session.server.id,id:C.session.id}),C.active&&(n=C.session.id));const $=JSON.stringify({open:b,activeId:n});$!==fe&&(fe=$,d.stores.sessionTabs.set({open:b,activeId:n}))});const U=(l,h=!1)=>{if(l.length===0)return;const b=T();if(h){const n=new Set(l.map($=>$.id));for(const $ of d.tabs.list())$.session&&!n.has($.session.id)&&d.tabs.close($.key)}l.forEach((n,$)=>{const C=n.server&&d.servers.get(n.server)?n.server:b;d.tabs.open({server:C,id:n.id},{focus:$===l.length-1})})},Se=r.createMemo(()=>{const l=new Set;for(const h of d.tabs.list())h.session&&l.add(h.session.id);return l}),$e=l=>{const h=Se();let b=0;for(const n of l)h.has(n.id)&&b++;return b},ge=l=>{const h=new Set(l.sessions.map(n=>n.id));let b=0;for(const n of d.tabs.list())n.session&&h.has(n.session.id)&&(d.tabs.close(n.key),b++);d.toast.show({variant:b>0?"success":"default",title:b>0?`Closed ${b} tab(s) from "${l.name}"`:`No open tabs in "${l.name}"`})},Ee=l=>{var n,$,C,S,g;if(!l.session)return;const h=((n=d.servers.get(l.session.server.id))==null?void 0:n.data)??(($=d.servers.get(T()))==null?void 0:$.data),b=h==null?void 0:h.session.get(l.session.id);return{server:l.session.server.id,id:l.session.id,title:((C=b==null?void 0:b.title)==null?void 0:C.trim())||l.session.id,directory:((S=l.session.location)==null?void 0:S.directory)||((g=b==null?void 0:b.location)==null?void 0:g.directory)||""}},J=()=>{const l=[],h=new Set;for(const b of d.tabs.list()){const n=Ee(b);!n||h.has(n.id)||(h.add(n.id),l.push(n))}return l},he=l=>{if(l.length===0)return"Tab group";const h=new Set(l.map(b=>b.directory).filter(Boolean));if(h.size===1){const n=[...h][0].split("/").filter(Boolean).pop();if(n)return n}return l[0].title.slice(0,40)||"Tab group"},_e=(l,h)=>{const b=l.trim();if(!b||h.length===0)return!1;const n=Le[d.stores.bookmarks.value.groups.length%Le.length].id,$={id:`grp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:b,color:n,updatedAt:Date.now(),sessions:h.map(C=>({...C}))};return d.stores.bookmarks.update(C=>{C.groups.unshift($)}),d.toast.show({variant:"success",title:`Saved tab group "${$.name}"`,description:`${h.length} session${h.length===1?"":"s"}`}),!0},Ie=(l,h)=>{if(h.length===0)return;let b="",n=0;d.stores.bookmarks.update($=>{const C=$.groups.find(g=>g.id===l);if(!C)return;b=C.name;const S=new Set(C.sessions.map(g=>g.id));for(const g of h)S.has(g.id)||(C.sessions.push({...g}),S.add(g.id),n++);C.updatedAt=Date.now()}),b&&d.toast.show({variant:"success",title:`Updated "${b}"`,description:n>0?`Added ${n} session(s)`:"All selected sessions were already in this group"})},[Ve,St]=r.createSignal(null);let ct;const ke=()=>St(null),Gt=l=>{const h=d.stores.bookmarks.value.groups,b=l.sessions.length,n=l.sessions.every(S=>ce(S.id)),$=Math.min(l.x,Math.max(8,window.innerWidth-270)),C=Math.min(l.y,Math.max(8,window.innerHeight-320));return(()=>{var S=us(),g=S.firstChild,A=g.firstChild,E=A.nextSibling;E.nextSibling;var q=g.nextSibling;q.firstChild;var j=q.nextSibling,ee=j.nextSibling,Ae=ee.firstChild;S.$$contextmenu=M=>M.preventDefault();var Ze=ct;return typeof Ze=="function"?e.use(Ze,S):ct=S,e.setStyleProperty(S,"left",`${$}px`),e.setStyleProperty(S,"top",`${C}px`),e.insert(g,b,A),e.insert(g,b===1?"session":"sessions",E),q.$$click=()=>{const M=l.sessions,Y=l.onDone;ke(),ze&&dt?dt(M):Qe("bookmarks",M),Y==null||Y()},e.insert(q,e.createComponent(d.ui.Icon,{name:"plus",size:"small"}),null),e.insert(S,e.createComponent(r.Show,{get when(){return h.length>0},get children(){return[ls(),cs(),e.createComponent(r.For,{each:h,children:M=>(()=>{var Y=ms(),de=Y.firstChild,be=de.firstChild,pe=be.nextSibling,et=de.nextSibling;return Y.$$click=()=>{var Ne;Ie(M.id,l.sessions),(Ne=l.onDone)==null||Ne.call(l),ke()},e.insert(pe,()=>M.name),e.insert(et,()=>M.sessions.length),e.effect(Ne=>e.setStyleProperty(be,"background",qt(M.color))),Y})()})]}}),j),e.insert(S,e.createComponent(r.Show,{get when(){return l.showOpenAction},get children(){var M=ds(),Y=M.firstChild;return Y.firstChild,M.$$click=()=>{var de;U(l.sessions,!1),(de=l.onDone)==null||de.call(l),ke()},e.insert(Y,b>1?`${b} sessions`:"session",null),M}}),ee),e.insert(S,e.createComponent(r.Show,{get when(){return e.memo(()=>!!(l.showCloseTabsAction&&l.tabKeys))()&&l.tabKeys.length>0},get children(){var M=ps(),Y=M.firstChild,de=Y.firstChild,be=de.nextSibling;return be.nextSibling,M.$$click=()=>{var pe;for(const et of l.tabKeys??[])d.tabs.close(et);(pe=l.onDone)==null||pe.call(l),ke()},e.insert(Y,()=>l.tabKeys.length,be),M}}),ee),ee.$$click=()=>{R(l.sessions.map(M=>M.id),!n),ke()},e.insert(Ae,n?"Mark as To be continued":"Mark as Done"),S})()},[De,Oe]=r.createSignal(new Set);let Je;r.createEffect(()=>{const l=De();document.querySelectorAll("[data-titlebar-tab-slot][data-tab-key]").forEach(b=>{const n=b.dataset.tabKey;n&&l.has(n)?b.setAttribute("data-oss-tab-selected","true"):b.removeAttribute("data-oss-tab-selected")})});const Ut=l=>{Ve()&&ct&&!ct.contains(l.target)&&ke()},Yt=l=>{var $,C,S;if(l.button!==0)return;const h=l.target,b=($=h==null?void 0:h.closest)==null?void 0:$.call(h,"[data-titlebar-tab-slot][data-tab-key]");if(!b){De().size>0&&!((C=h==null?void 0:h.closest)!=null&&C.call(h,".oss-ctx-menu"))&&Oe(new Set);return}const n=b.dataset.tabKey;if(n)if(l.ctrlKey||l.metaKey)l.preventDefault(),l.stopPropagation(),Oe(g=>{const A=new Set(g);return A.has(n)?A.delete(n):A.add(n),A}),Je=n;else if(l.shiftKey){l.preventDefault(),l.stopPropagation();const g=d.tabs.list().map(j=>j.key),A=Je??((S=d.tabs.list().find(j=>j.active))==null?void 0:S.key)??n,E=g.indexOf(A),q=g.indexOf(n);if(E!==-1&&q!==-1){const[j,ee]=E<=q?[E,q]:[q,E];Oe(new Set(g.slice(j,ee+1)))}else Oe(new Set([n]));Je=n}else De().size>0&&Oe(new Set),Je=n},Ht=l=>{var E;const h=l.target,b=(E=h==null?void 0:h.closest)==null?void 0:E.call(h,"[data-titlebar-tab-slot][data-tab-key]");if(!b)return;const n=b.dataset.tabKey;if(!n)return;const $=De(),C=$.size>0&&$.has(n)?[...$]:l.ctrlKey||l.metaKey||l.shiftKey?[n]:[];if(C.length===0)return;const S=new Map(d.tabs.list().map(q=>[q.key,q])),g=[],A=[];for(const q of C){const j=S.get(q),ee=j?Ee(j):void 0;ee&&(g.push(ee),A.push(q))}g.length!==0&&(l.preventDefault(),l.stopPropagation(),St({x:l.clientX,y:l.clientY,sessions:g,tabKeys:A,showCloseTabsAction:!0,onDone:()=>Oe(new Set)}))},Xt=l=>{l.key==="Escape"&&Ve()&&ke()};document.addEventListener("pointerdown",Ut,!0),document.addEventListener("click",Yt,!0),document.addEventListener("contextmenu",Ht,!0),document.addEventListener("keydown",Xt,!0),r.onCleanup(()=>{document.removeEventListener("pointerdown",Ut,!0),document.removeEventListener("click",Yt,!0),document.removeEventListener("contextmenu",Ht,!0),document.removeEventListener("keydown",Xt,!0)});let ze,dt;const Qe=(l="sessions",h)=>{var C;ze&&(ze.close(),ze=void 0);const b=(C=d.sessions.current())==null?void 0:C.directory,n=d.ui,$=d.dialogs.open(S=>{const[g,A]=r.createSignal(l),[E,q]=r.createSignal(""),[j,ee]=r.createSignal(!1),[Ae,Ze]=r.createSignal(!1),[M,Y]=r.createSignal("tbc"),[de,be]=r.createSignal(500),[pe,et]=r.createSignal(null),[Ne,Wt]=r.createSignal(!0),[Un,Vt]=r.createSignal(!1),[Yn,Jt]=r.createSignal(!1),[Pe,$t]=r.createSignal(null),[Hn,pt]=r.createSignal(null),[xe,ut]=r.createSignal(void 0),[Re,ue]=r.createSignal(void 0),[Ke,Qt]=r.createSignal(void 0),[P,O]=r.createSignal(new Set),[Xn,Zt]=r.createSignal(void 0),[_t,en]=r.createSignal(!1),[Wn,tn]=r.createSignal(!1),[nn,It]=r.createSignal([]),[Vn,qe]=r.createSignal({}),[Dt,sn]=r.createSignal("auto"),[on,Fe]=r.createSignal(h&&h.length>0?{sessions:h,name:he(h)}:null),[rn,je]=r.createSignal(null),[zt,At]=r.createSignal("");let te,Te=null;const mt=(t,s)=>{if(t.length===0){d.toast.show({variant:"default",title:"No sessions selected to bookmark"});return}Fe({sessions:t,name:he(t),onSaved:s})};dt=t=>{mt(t)},r.onCleanup(()=>{ze===$&&(ze=void 0),dt=void 0});const Jn=r.createMemo(()=>{var i;const t=d.servers.get(T()),s=t==null?void 0:t.data,u=new Set,v=new Set;if(s){for(const c of s.session.active())u.add(s.session.root(c));for(const c of s.session.permission.sessions())v.add(s.session.root(c));for(const c of s.session.form.sessions())v.add(s.session.root(c))}const o=new Set;let p;for(const c of d.tabs.list()){const w=(i=c.session)==null?void 0:i.id;if(!w)continue;const x=s?s.session.root(w):w;o.add(x),c.active&&(p=x)}return{runningRoots:u,attentionRoots:v,openTabs:o,focusedSessionId:p}}),an=t=>{const s=Jn();return s.attentionRoots.has(t)?"attention":s.runningRoots.has(t)?"running":s.focusedSessionId===t?"focused":s.openTabs.has(t)?"open":"idle"};let _,ft=0,gt=0;const we=r.createMemo(()=>{var t;return((t=pe())==null?void 0:t.items)??[]}),ht=r.createMemo(()=>yo(we())),W=r.createMemo(()=>d.stores.bookmarks.value.groups),H=r.createMemo(()=>{var v;const t=T(),s=(v=d.servers.get(t))==null?void 0:v.data,u=[];for(const o of d.tabs.list()){const p=Ee(o);if(!p)continue;const i=s==null?void 0:s.session.get(p.id),c=i==null?void 0:i.model,w=c?`${c.providerID}/${c.id}`:"";u.push({tabKey:o.key,session:p,active:o.active,lastModel:w})}return u}),Qn=r.createMemo(()=>{const t=new Set,s=ht();if(s.length===0)return t;const u=s[0];if(t.add(u.key),u.months.length>0){const v=u.months[0];t.add(v.key);for(const o of v.days.slice(0,2))t.add(o.key)}return t}),ne=t=>{const s=Vn()[t];if(s!==void 0)return s;if(E().trim().length>0||Pe()!==null)return!0;const u=Dt();return u==="expanded"?!0:u==="collapsed"?!1:Qn().has(t)},bt=t=>{const s=!ne(t);qe(u=>({...u,[t]:s}))},Me=r.createMemo(()=>{const t=[];for(const s of ht())if(ne(s.key)){for(const u of s.months)if(ne(u.key))for(const v of u.days)ne(v.key)&&t.push(...v.items)}return t}),tt=r.createMemo(()=>{const t=xe(),s=Me();return(t?s.find(u=>u.sessionId===t):void 0)??s[0]??we()[0]}),Pt=r.createMemo(()=>{const t=P(),s=T();return g()==="openTabs"?H().filter(u=>t.has(u.session.id)).map(u=>u.session):we().filter(u=>t.has(u.sessionId)).map(u=>({server:s,id:u.sessionId,title:u.title,directory:u.directory}))}),Ge=(t,s=!1)=>{const u=g()==="openTabs"?H().map(o=>o.session.id):Me().map(o=>o.sessionId),v=Xn();if(s&&v&&v!==t){const o=u.indexOf(v),p=u.indexOf(t);if(o!==-1&&p!==-1){const[i,c]=o<=p?[o,p]:[p,o];O(w=>{const x=new Set(w);for(const I of u.slice(i,c+1))x.add(I);return x}),Zt(t);return}}O(o=>{const p=new Set(o);return p.has(t)?p.delete(t):p.add(t),p}),Zt(t)},nt=t=>{t.length!==0&&O(s=>{const u=new Set(s);if(t.every(o=>u.has(o)))for(const o of t)u.delete(o);else for(const o of t)u.add(o);return u})},ln=async(t,s,u,v,o,p,i)=>{var w;const c=++ft;Wt(!0),pt(null);try{const x=p?[...p.reasons.keys()]:v==="done"?o:void 0,I=!p&&v==="tbc"?o:void 0,z=await d.client.rpc(Ct).search({query:t,directory:s&&b?b:void 0,includeArchived:u,onlySessionIds:x,excludeSessionIds:I,limit:i,offset:0});if(c!==ft)return;et(z),(!xe()||!z.items.some(B=>B.sessionId===xe()))&&ut((w=z.items[0])==null?void 0:w.sessionId)}catch(x){if(c!==ft)return;pt(x instanceof Error?x.message:String(x))}finally{c===ft&&Wt(!1)}};let Kt;r.createEffect(()=>{const t=E(),s=j(),u=Ae(),v=M(),o=d.stores.doneSessions.value.ids,p=Pe(),i=de();clearTimeout(Kt),Kt=setTimeout(()=>{ln(t,s,u,v,o,p,i)},t?110:0)}),r.onCleanup(()=>clearTimeout(Kt)),r.createEffect(()=>{const t=_t(),s=tt();if(!t||!s||g()!=="sessions"){It([]);return}const u=++gt;tn(!0),d.client.rpc(Ct).prompts({sessionId:s.sessionId}).then(v=>{if(u!==gt)return;It(v.prompts)}).catch(()=>{u===gt&&It([])}).finally(()=>{u===gt&&tn(!1)})});const Tt=t=>{const s=t??tt();s&&(U([{id:s.sessionId}]),S.close())},Mt=()=>{const t=Pt();t.length!==0&&(U(t),S.close())},Bt=()=>{const t=Pt();t.length!==0&&mt(t,()=>O(new Set))},cn=async()=>{Vt(!0);try{await d.client.rpc(Ct).refresh({}),await ln(E(),j(),Ae(),M(),d.stores.doneSessions.value.ids,Pe(),de())}finally{Vt(!1)}},dn=async()=>{Jt(!0),pt(null);try{const t=await d.client.rpc(Ct).findUnfinished({excludeSessionIds:d.stores.doneSessions.value.ids,directory:j()&&b?b:void 0,includeArchived:Ae(),limit:120}),s=new Map;for(const u of t.matches)s.set(u.sessionId,u.reason);$t({scanned:t.scanned,model:t.model,reasons:s}),A("sessions")}catch(t){pt(t instanceof Error?t.message:String(t))}finally{Jt(!1)}},pn=(t,s,u)=>{t.preventDefault(),t.stopPropagation();const v=P();let o,p;v.size>0&&v.has(s.id)?(o=Pt(),g()==="openTabs"&&(p=H().filter(i=>v.has(i.session.id)).map(i=>i.tabKey))):(o=[s],u&&(p=[u])),St({x:t.clientX,y:t.clientY,sessions:o,tabKeys:p,showOpenAction:g()==="sessions",showCloseTabsAction:g()==="openTabs",onDone:()=>O(new Set)})},un=r.createMemo(()=>{const t=[];for(const s of ht()){const u=`node:${s.key}`,v=s.months.flatMap(p=>p.days.flatMap(i=>i.items.map(c=>c.sessionId))),o=s.months[0]?`node:${s.months[0].key}`:void 0;if(t.push({navId:u,kind:"node",nodeKey:s.key,parentNavId:void 0,firstChildNavId:o,sessionIds:v}),!!ne(s.key))for(const p of s.months){const i=`node:${p.key}`,c=p.days.flatMap(x=>x.items.map(I=>I.sessionId)),w=p.days[0]?`node:${p.days[0].key}`:void 0;if(t.push({navId:i,kind:"node",nodeKey:p.key,parentNavId:u,firstChildNavId:w,sessionIds:c}),!!ne(p.key))for(const x of p.days){const I=`node:${x.key}`,z=x.items.map(G=>G.sessionId),B=x.items[0]?`ses:${x.items[0].sessionId}`:void 0;if(t.push({navId:I,kind:"node",nodeKey:x.key,parentNavId:i,firstChildNavId:B,sessionIds:z}),!!ne(x.key))for(const G of x.items)t.push({navId:`ses:${G.sessionId}`,kind:"session",sessionId:G.sessionId,parentNavId:I,sessionIds:[G.sessionId]})}}}return t}),vt=r.createMemo(()=>new Map(un().map(t=>[t.navId,t]))),yt=r.createMemo(()=>g()==="sessions"?un().map(t=>t.navId):g()==="openTabs"?H().map(t=>`ses:${t.session.id}`):g()==="bookmarks"?W().map(t=>`grp:${t.id}`):[]),Be=t=>{var s;ue(t),t.startsWith("ses:")?ut(t.slice(4)):t.startsWith("grp:")&&Qt(t.slice(4)),(s=_==null?void 0:_.querySelector(`[data-nav-id="${t}"]`))==null||s.scrollIntoView({block:"nearest"})},Ue=()=>{const t=Re(),s=yt();if(t&&s.includes(t))return t;if(g()==="bookmarks"){const v=Ke();return v&&s.includes(`grp:${v}`)?`grp:${v}`:void 0}const u=xe();return u&&s.includes(`ses:${u}`)?`ses:${u}`:void 0},Zn=t=>{if(!_)return;const s=_.getBoundingClientRect(),v=Array.from(_.querySelectorAll("[data-nav-id]")).filter(c=>{const w=c.getBoundingClientRect();return w.bottom>s.top+6&&w.top<s.bottom-6});if(v.length===0)return;const o=v.filter(c=>{const w=c.getBoundingClientRect();return w.top>=s.top-2&&w.bottom<=s.bottom+2}),p=o.length>0?o:v,i=t==="first"?p[0]:p[p.length-1];return(i==null?void 0:i.getAttribute("data-nav-id"))??void 0},mn=t=>{if(!t||!_)return!1;const s=_.querySelector(`[data-nav-id="${t}"]`);if(!s)return!1;const u=_.getBoundingClientRect(),v=s.getBoundingClientRect();return v.bottom>u.top+4&&v.top<u.bottom-4},fn=t=>{const s=yt();if(s.length===0)return;const u=document.activeElement;u&&(u.tagName==="INPUT"||u.tagName==="TEXTAREA")&&(_==null||_.focus({preventScroll:!0}));const v=Ue(),o=t>0&&Te==="down"||t>0&&!mn(v)?"first":t<0&&Te==="up"||t<0&&!mn(v)?"last":null;if(Te=null,o){const c=Zn(o);if(c){Be(c);return}}const p=v?s.indexOf(v):-1,i=p===-1?t>0?0:s.length-1:(p+t+s.length)%s.length;Be(s[i])},gn=t=>{var p,i,c,w,x,I,z,B,G,oe;const s=t.target,u=(s==null?void 0:s.tagName)==="INPUT"&&s.type!=="checkbox"&&s.type!=="button",v=(s==null?void 0:s.tagName)==="TEXTAREA",o=u||v;if(t.key==="Escape"){if(Ve()){t.preventDefault(),t.stopPropagation(),ke();return}if(on()){t.preventDefault(),t.stopPropagation(),Fe(null);return}if(rn()){t.preventDefault(),t.stopPropagation(),je(null);return}if(E().trim().length>0){t.preventDefault(),t.stopPropagation(),q("");return}return}if(!((p=s==null?void 0:s.closest)!=null&&p.call(s,".oss-inline-box"))){if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="f"){t.preventDefault(),t.stopPropagation();const m=te==null?void 0:te.querySelector(".oss-search-wrap input");m==null||m.focus(),m==null||m.select();return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="r"){t.preventDefault(),t.stopPropagation(),cn();return}if(t.altKey&&!t.ctrlKey&&!t.metaKey){const m=t.key.toLowerCase();if(m==="1"){t.preventDefault(),t.stopPropagation(),O(new Set),A("sessions");return}if(m==="2"){t.preventDefault(),t.stopPropagation(),O(new Set),A("openTabs");return}if(m==="3"){t.preventDefault(),t.stopPropagation(),O(new Set),A("bookmarks");return}if(m==="w"){t.preventDefault(),t.stopPropagation(),O(new Set),A(a=>a==="sessions"?"openTabs":a==="openTabs"?"bookmarks":"sessions");return}if(m==="b"){t.preventDefault(),t.stopPropagation(),mt(J());return}if(m==="u"){t.preventDefault(),t.stopPropagation(),Pe()?$t(null):dn();return}if(m==="l"&&g()==="sessions"){(((i=pe())==null?void 0:i.total)??0)>we().length&&(t.preventDefault(),t.stopPropagation(),be(a=>a+500));return}if(m==="s"){t.preventDefault(),t.stopPropagation(),Y(a=>a==="tbc"?"all":a==="all"?"done":"tbc");return}if(m==="p"&&b){t.preventDefault(),t.stopPropagation(),ee(a=>!a);return}if(m==="h"){t.preventDefault(),t.stopPropagation(),Ze(a=>!a);return}if(m==="e"){t.preventDefault(),t.stopPropagation(),qe({}),sn(a=>a==="expanded"?"collapsed":"expanded");return}if(m==="i"&&g()==="sessions"){t.preventDefault(),t.stopPropagation(),en(a=>!a);return}if(m==="g"&&P().size>0){t.preventDefault(),t.stopPropagation(),Bt();return}if(m==="m"&&P().size>0){t.preventDefault(),t.stopPropagation(),R([...P()],!0),O(new Set);return}if(m==="t"&&P().size>0){t.preventDefault(),t.stopPropagation(),R([...P()],!1),O(new Set);return}if(m==="c"){if(g()==="bookmarks"){const a=Ke()??((c=W()[0])==null?void 0:c.id),f=W().find(K=>K.id===a);f&&(t.preventDefault(),t.stopPropagation(),ge(f));return}if(g()==="openTabs"&&P().size>0){t.preventDefault(),t.stopPropagation();const a=P();for(const f of H())a.has(f.session.id)&&d.tabs.close(f.tabKey);O(new Set);return}}if((m==="="||m==="+")&&g()==="bookmarks"){const a=Ke()??((w=W()[0])==null?void 0:w.id),f=W().find(K=>K.id===a);f&&(t.preventDefault(),t.stopPropagation(),Ie(f.id,J()));return}if(m==="0"&&P().size>0){t.preventDefault(),t.stopPropagation(),O(new Set);return}}if(t.key==="F2"&&g()==="bookmarks"){const m=Ke()??((x=W()[0])==null?void 0:x.id),a=W().find(f=>f.id===m);a&&(t.preventDefault(),t.stopPropagation(),je(a.id),At(a.name));return}if(t.key==="Delete"&&!o&&g()==="bookmarks"){const m=Ke()??((I=W()[0])==null?void 0:I.id),a=W().find(f=>f.id===m);a&&(t.preventDefault(),t.stopPropagation(),d.stores.bookmarks.update(f=>{f.groups=f.groups.filter(K=>K.id!==a.id)}));return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="a"&&!o){const m=g()==="sessions"?Me().map(a=>a.sessionId):g()==="openTabs"?H().map(a=>a.session.id):[];m.length>0&&(t.preventDefault(),t.stopPropagation(),nt(m));return}if(t.key==="ArrowLeft"&&!o&&g()==="sessions"){const m=Ue(),a=m?vt().get(m):void 0;if(!a)return;t.preventDefault(),t.stopPropagation(),a.kind==="node"&&a.nodeKey&&ne(a.nodeKey)?qe(f=>({...f,[a.nodeKey]:!1})):a.parentNavId&&Be(a.parentNavId);return}if(t.key==="ArrowRight"&&!o&&g()==="sessions"){const m=Ue(),a=m?vt().get(m):void 0;if(!a)return;t.preventDefault(),t.stopPropagation(),a.kind==="node"&&a.nodeKey&&(ne(a.nodeKey)?a.firstChildNavId&&Be(a.firstChildNavId):qe(f=>({...f,[a.nodeKey]:!0})));return}if(t.key==="PageDown"){if(_){t.preventDefault(),t.stopPropagation();const m=Math.max(100,_.clientHeight-40);_.scrollTop=Math.min(_.scrollHeight-_.clientHeight,_.scrollTop+m),Te="down";const a=document.activeElement;a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA")&&_.focus({preventScroll:!0})}return}if(t.key==="PageUp"){if(_){t.preventDefault(),t.stopPropagation();const m=Math.max(100,_.clientHeight-40);_.scrollTop=Math.max(0,_.scrollTop-m),Te="up";const a=document.activeElement;a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA")&&_.focus({preventScroll:!0})}return}if(t.key==="ArrowDown"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="n"){t.preventDefault(),t.stopPropagation(),fn(1);return}if(t.key==="ArrowUp"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="p"){t.preventDefault(),t.stopPropagation(),fn(-1);return}if(t.key==="Home"&&!o){const m=yt();m.length>0&&(t.preventDefault(),t.stopPropagation(),Te=null,Be(m[0]));return}if(t.key==="End"&&!o){const m=yt();m.length>0&&(t.preventDefault(),t.stopPropagation(),Te=null,Be(m[m.length-1]));return}if(t.code==="Space"&&(!o||t.ctrlKey||t.metaKey)){if(g()==="sessions"){const m=Ue(),a=m?vt().get(m):void 0;if((a==null?void 0:a.kind)==="node"){t.preventDefault(),t.stopPropagation(),nt(a.sessionIds);return}const f=(a==null?void 0:a.sessionId)??xe()??((z=Me()[0])==null?void 0:z.sessionId);f&&(t.preventDefault(),t.stopPropagation(),Ge(f,t.shiftKey));return}if(g()==="openTabs"){const m=Ue(),a=m!=null&&m.startsWith("ses:")?m.slice(4):xe()??((B=H()[0])==null?void 0:B.session.id);a&&(t.preventDefault(),t.stopPropagation(),Ge(a,t.shiftKey))}return}if(t.key==="Enter"&&!t.isComposing){if(t.preventDefault(),t.stopPropagation(),g()==="bookmarks"){const m=Ke()??((G=W()[0])==null?void 0:G.id),a=W().find(f=>f.id===m);a&&(U(a.sessions,t.shiftKey),S.close());return}if(g()==="sessions"){const m=Ue(),a=m?vt().get(m):void 0;if((a==null?void 0:a.kind)==="node"&&a.nodeKey&&P().size===0){bt(a.nodeKey);return}}if(P().size>0)Mt();else if(g()==="openTabs"){const m=xe()??((oe=H()[0])==null?void 0:oe.session.id),a=H().find(f=>f.session.id===m);a&&(d.tabs.focus(a.tabKey),S.close())}else Tt()}}};document.addEventListener("keydown",gn,!0),r.onCleanup(()=>document.removeEventListener("keydown",gn,!0));const Lt=()=>{if(!te||!te.isConnected)return!1;const t=te.closest("[data-dialog-layer]");if(!t)return!1;const s=document.querySelectorAll("[data-dialog-layer]");return s.length>0&&s[s.length-1]===t},hn=t=>{if(!Lt())return;const s=te==null?void 0:te.closest('[data-slot="dialog-content"]');if(!s)return;const u=t.target;u instanceof Node&&(s.contains(u)||u instanceof Element&&u.closest(".oss-ctx-menu"))||(t.stopImmediatePropagation(),queueMicrotask(()=>{if(!Lt())return;const v=(_&&_.isConnected?_:te)??s.querySelector("input, button");v==null||v.focus({preventScroll:!0})}))},bn=t=>{Lt()&&(t.preventDefault(),t.stopImmediatePropagation())};return document.addEventListener("focusin",hn,!0),document.addEventListener("interactOutside.focusOutside",bn,!0),r.onCleanup(()=>{document.removeEventListener("focusin",hn,!0),document.removeEventListener("interactOutside.focusOutside",bn,!0)}),e.createComponent(n.Dialog,{title:"All sessions, prompts & tab groups",description:"Browse YY/MM/DD history, mark Done/TBC, find unfinished sessions with an LLM, or right-click multi-selected tabs to bookmark into Chrome-style groups.",size:"x-large",get footer(){return(()=>{var t=Es(),s=t.firstChild,u=s.nextSibling;return e.insert(u,e.createComponent(r.Show,{get when(){return g()==="sessions"},get children(){return e.createComponent(n.Button,{variant:"ghost",icon:"comment",onClick:()=>en(v=>!v),get children(){return[e.memo(()=>_t()?"Hide prompts":"Inspect prompts"),Ls()]}})}}),null),e.insert(u,e.createComponent(n.Button,{variant:"neutral",icon:"close",get onClick(){return S.close},get children(){return["Close",Nt()]}}),null),e.insert(u,e.createComponent(r.Show,{get when(){return P().size>0},get fallback(){return e.createComponent(r.Show,{get when(){return g()==="sessions"},get children(){return e.createComponent(n.Button,{variant:"contrast",icon:"arrow-up-right",get disabled(){return!tt()},onClick:()=>Tt(),get children(){return["Open session",We()]}})}})},get children(){return e.createComponent(n.Button,{variant:"contrast",icon:"arrow-up-right",onClick:Mt,get children(){return["Open ",e.memo(()=>P().size)," selected",We()]}})}}),null),t})()},get children(){var t=Bs(),s=t.firstChild,u=s.firstChild,v=te;return typeof v=="function"?e.use(v,t):te=t,e.insert(u,e.createComponent(n.Button,{size:"small",get variant(){return g()==="sessions"?"contrast":"ghost"},icon:"calendar",onClick:()=>{O(new Set),A("sessions")},get children(){return["Sessions (YY/MM/DD)",fs()]}}),null),e.insert(u,e.createComponent(n.Button,{size:"small",get variant(){return g()==="openTabs"?"contrast":"ghost"},icon:"sessions-stack",onClick:()=>{O(new Set),A("openTabs")},get children(){return["Open tabs (",e.memo(()=>H().length),")",gs()]}}),null),e.insert(u,e.createComponent(n.Button,{size:"small",get variant(){return g()==="bookmarks"?"contrast":"ghost"},icon:"pin",onClick:()=>{O(new Set),A("bookmarks")},get children(){return["Bookmarked tab groups (",e.memo(()=>W().length),")",hs()]}}),null),e.insert(s,e.createComponent(n.Button,{size:"small",variant:"neutral",icon:"plus",onClick:()=>mt(J()),get children(){return["Bookmark all open (",e.memo(()=>J().length),")",bs()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return on()},keyed:!0,children:o=>(()=>{var p=Os(),i=p.firstChild,c=i.firstChild,w=c.nextSibling;w.nextSibling;var x=i.nextSibling;return e.insert(i,()=>o.sessions.length,w),e.insert(x,e.createComponent(n.TextInput,{label:"Tab group name",placeholder:"Group name (e.g. vedAH-svara)",get value(){return o.name},onInput:I=>Fe(z=>z?{...z,name:I}:null),onSubmit:I=>{var z;_e(I,o.sessions)&&((z=o.onSaved)==null||z.call(o),Fe(null))},autofocus:!0})),e.insert(p,e.createComponent(n.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!o.name.trim()},onClick:()=>{var I;_e(o.name,o.sessions)&&((I=o.onSaved)==null||I.call(o),Fe(null))},get children(){return["Save group",We()]}}),null),e.insert(p,e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Fe(null),get children(){return["Cancel",Nt()]}}),null),p})()}),null),e.insert(t,e.createComponent(r.Show,{get when(){return g()==="sessions"},get children(){return[(()=>{var o=Cs(),p=o.firstChild,i=p.nextSibling;return e.insert(p,e.createComponent(n.TextInput,{label:"Search sessions and prompts",placeholder:"Search titles, prompts, folder, or ses_... ID (Ctrl+F)",type:"search",get value(){return E()},onInput:c=>{qe({}),be(500),q(c)},autofocus:!0})),e.insert(i,e.createComponent(n.Button,{size:"small",get variant(){return Pe()?"contrast":"neutral"},icon:"bolt",get busy(){return Yn()},onClick:()=>void dn(),get children(){return["Find unfinished (LLM)",Pn()]}}),null),e.insert(i,e.createComponent(n.Button,{size:"small",get variant(){return M()==="tbc"?"contrast":"neutral"},icon:"checklist",onClick:()=>Y(c=>c==="tbc"?"all":c==="all"?"done":"tbc"),get children(){return[e.memo(()=>e.memo(()=>M()==="tbc")()?"Status: TBC only":M()==="done"?"Status: Done only":"Status: All"),vs()]}}),null),e.insert(i,e.createComponent(r.Show,{when:b,get children(){return e.createComponent(n.Button,{size:"small",get variant(){return j()?"contrast":"neutral"},icon:"folder",onClick:()=>ee(c=>!c),get children(){return[e.memo(()=>j()?"Current folder":"All projects"),ys()]}})}}),null),e.insert(i,e.createComponent(n.Button,{size:"small",get variant(){return Ae()?"contrast":"neutral"},icon:"archive",onClick:()=>Ze(c=>!c),get children(){return[e.memo(()=>Ae()?"Archived: shown":"Archived: hidden"),ks()]}}),null),e.insert(i,e.createComponent(n.Button,{size:"small",variant:"ghost",get icon(){return Dt()==="expanded"?"collapse":"expand"},onClick:()=>{qe({}),sn(c=>c==="expanded"?"collapsed":"expanded")},get children(){return[e.memo(()=>Dt()==="expanded"?"Collapse all":"Expand all"),xs()]}}),null),e.insert(i,e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"refresh",get busy(){return Un()},onClick:()=>void cn(),get children(){return["Refresh",ws()]}}),null),o})(),e.createComponent(r.Show,{get when(){return Pe()},children:o=>(()=>{var p=Ns(),i=p.firstChild,c=i.firstChild,w=c.nextSibling,x=w.nextSibling,I=x.nextSibling,z=I.nextSibling,B=z.nextSibling;return B.nextSibling,e.insert(w,()=>o().reasons.size),e.insert(i,()=>o().scanned,I),e.insert(i,()=>o().model,B),e.insert(p,e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>$t(null),get children(){return["Clear LLM filter",Pn()]}}),null),p})()}),e.createComponent(r.Show,{get when(){return P().size>0},get children(){var o=_s(),p=o.firstChild,i=p.firstChild;return e.insert(i,()=>P().size),e.insert(o,e.createComponent(n.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:Mt,get children(){return["Open ",e.memo(()=>P().size)," selected",We()]}}),null),e.insert(o,e.createComponent(n.Button,{size:"small",variant:"neutral",icon:"pin",onClick:Bt,get children(){return["Bookmark as group",Kn()]}}),null),e.insert(o,e.createComponent(n.Button,{size:"small",variant:"neutral",icon:"circle-check",onClick:()=>{R([...P()],!0),O(new Set)},get children(){return["Mark Done",Ss()]}}),null),e.insert(o,e.createComponent(n.Button,{size:"small",variant:"neutral",icon:"clock",onClick:()=>{R([...P()],!1),O(new Set)},get children(){return["Mark TBC",$s()]}}),null),e.insert(o,e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>O(new Set),get children(){return["Clear",Tn()]}}),null),o}}),(()=>{var o=Is(),p=o.firstChild,i=p.nextSibling;return e.insert(p,e.createComponent(r.Show,{get when(){return pe()},fallback:"Indexing sessions…",children:c=>`Showing ${c().items.length} of ${c().total} matches (${c().indexedSessions} sessions · ${c().indexedPrompts} user prompts · ${Z().size} marked done)`})),e.insert(i,e.createComponent(r.Show,{get when(){return Me().length>0},get children(){return e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>nt(Me().map(c=>c.sessionId)),get children(){return[e.memo(()=>Me().every(c=>P().has(c.sessionId))?"Unselect visible":"Select visible"),Mn()]}})}}),null),e.insert(i,e.createComponent(r.Show,{get when(){return Ne()},get children(){return e.createComponent(n.Loader,{size:"small"})}}),null),o})(),e.createComponent(r.Show,{get when(){return Hn()},children:o=>(()=>{var p=Rs();return p.firstChild,e.insert(p,o,null),p})()}),(()=>{var o=Ks(),p=o.firstChild,i=_;return typeof i=="function"?e.use(i,p):_=p,e.insert(p,e.createComponent(r.Show,{get when(){return!Ne()||we().length>0},get fallback(){return(()=>{var c=En();return e.insert(c,e.createComponent(n.Loader,{size:"normal"})),c})()},get children(){return e.createComponent(r.Show,{get when(){return we().length>0},get fallback(){return qs()},get children(){return[e.createComponent(r.For,{get each(){return ht()},children:c=>{const w=()=>ne(c.key);return(()=>{var x=On(),I=x.firstChild,z=I.firstChild,B=z.firstChild,G=B.firstChild,oe=B.nextSibling,m=oe.nextSibling;return z.$$click=()=>{ue(`node:${c.key}`),bt(c.key)},z.addEventListener("mouseenter",()=>ue(`node:${c.key}`)),e.insert(z,e.createComponent(n.Icon,{get name(){return w()?"chevron-down":"chevron-right"},size:"small"}),B),e.insert(B,()=>c.yy,G),e.insert(oe,()=>c.fullYear),e.insert(m,()=>c.count),e.insert(x,e.createComponent(r.Show,{get when(){return w()},get children(){var a=Rt();return e.insert(a,e.createComponent(r.For,{get each(){return c.months},children:f=>{const K=()=>ne(f.key);return(()=>{var N=On(),V=N.firstChild,k=V.firstChild,F=k.firstChild,Q=F.firstChild,ve=F.nextSibling,kt=ve.nextSibling;return k.$$click=()=>{ue(`node:${f.key}`),bt(f.key)},k.addEventListener("mouseenter",()=>ue(`node:${f.key}`)),e.insert(k,e.createComponent(n.Icon,{get name(){return K()?"chevron-down":"chevron-right"},size:"small"}),F),e.insert(F,()=>f.key,Q),e.insert(ve,()=>f.monthName),e.insert(kt,()=>f.count),e.insert(N,e.createComponent(r.Show,{get when(){return K()},get children(){var re=Rt();return e.insert(re,e.createComponent(r.For,{get each(){return f.days},children:X=>{const st=()=>ne(X.key),Et=()=>X.items.map(ot=>ot.sessionId);return(()=>{var ot=Fs(),es=ot.firstChild,xt=es.firstChild,Ye=xt.nextSibling,Ot=Ye.firstChild,vn=Ot.nextSibling,ts=vn.nextSibling;return xt.addEventListener("change",()=>nt(Et())),Ye.$$click=()=>{ue(`node:${X.key}`),bt(X.key)},Ye.addEventListener("mouseenter",()=>ue(`node:${X.key}`)),e.insert(Ye,e.createComponent(n.Icon,{get name(){return st()?"chevron-down":"chevron-right"},size:"small"}),Ot),e.insert(Ot,()=>X.key),e.insert(vn,()=>X.weekday),e.insert(ts,()=>X.items.length),e.insert(ot,e.createComponent(r.Show,{get when(){return st()},get children(){var se=Rt();return e.insert(se,e.createComponent(r.For,{get each(){return X.items},children:D=>{const ie=()=>an(D.sessionId),rt=()=>Gn(D.lastModel),it=()=>ce(D.sessionId),ns=()=>{var ae;return(ae=Pe())==null?void 0:ae.reasons.get(D.sessionId)},ss=()=>({server:T(),id:D.sessionId,title:D.title,directory:D.directory});return(()=>{var ae=Qs(),yn=ae.firstChild,kn=yn.firstChild,wt=yn.nextSibling,xn=wt.firstChild,He=xn.firstChild,at=He.firstChild,os=He.nextSibling,me=xn.nextSibling,wn=me.firstChild,Ce=wn.nextSibling,rs=Ce.firstChild,is=wt.nextSibling,lt=is.firstChild,Cn=lt.firstChild;return ae.$$contextmenu=y=>pn(y,ss()),ae.addEventListener("mouseenter",()=>{ue(`ses:${D.sessionId}`),ut(D.sessionId)}),kn.$$click=y=>{y.stopPropagation(),Ge(D.sessionId,y.shiftKey)},wt.$$click=y=>{if(y.shiftKey||y.ctrlKey||y.metaKey){y.preventDefault(),Ge(D.sessionId,y.shiftKey);return}Tt(D)},e.insert(He,e.createComponent(r.Show,{get when(){return ie()==="running"},get children(){var y=Nn();return y.firstChild,e.insert(y,e.createComponent(n.Icon,{name:"bolt",size:"small"}),null),y}}),at),e.insert(He,e.createComponent(r.Show,{get when(){return ie()==="attention"},get children(){var y=js();return y.firstChild,e.insert(y,e.createComponent(n.Icon,{name:"circle-exclamation",size:"small"}),null),y}}),at),e.insert(He,e.createComponent(r.Show,{get when(){return ie()==="focused"},get children(){var y=Rn();return y.firstChild,e.insert(y,e.createComponent(n.Icon,{name:"status-active",size:"small"}),null),y}}),at),e.insert(He,e.createComponent(r.Show,{get when(){return ie()==="open"},get children(){var y=Gs();return y.firstChild,e.insert(y,e.createComponent(n.Icon,{name:"eye",size:"small"}),null),y}}),at),e.insert(at,()=>D.title),e.insert(os,()=>Ft(D.timeUpdated)),e.insert(wn,()=>jt(D.directory)),e.insert(me,e.createComponent(r.Show,{get when(){return ie()==="running"},get children(){return Us()}}),Ce),e.insert(me,e.createComponent(r.Show,{get when(){return ie()==="attention"},get children(){return Ys()}}),Ce),e.insert(me,e.createComponent(r.Show,{get when(){return ie()==="focused"},get children(){return qn()}}),Ce),e.insert(me,e.createComponent(r.Show,{get when(){return ie()==="open"},get children(){return Hs()}}),Ce),e.insert(me,e.createComponent(r.Show,{get when(){return ns()},children:y=>(()=>{var Xe=Zs();return Xe.firstChild,e.insert(Xe,y,null),Xe})()}),Ce),e.insert(me,e.createComponent(r.Show,{get when(){return rt()},get children(){var y=Fn();return e.insert(y,rt),e.effect(()=>e.setAttribute(y,"title",D.lastModel)),y}}),Ce),e.insert(Ce,()=>D.promptCount,rs),e.insert(me,e.createComponent(r.Show,{get when(){return D.matchSource!=="browse"},get children(){var y=Xs();return y.firstChild,e.insert(y,()=>D.matchSource,null),y}}),null),e.insert(me,e.createComponent(r.Show,{get when(){return D.archived},get children(){return Ws()}}),null),e.insert(me,e.createComponent(r.Show,{get when(){return D.outcome==="failed"},get children(){return Vs()}}),null),e.insert(wt,e.createComponent(r.Show,{get when(){return D.snippet},get children(){var y=Js();return e.insert(y,()=>D.snippet),y}}),null),lt.$$click=y=>{y.stopPropagation(),R([D.sessionId],!it())},e.insert(lt,e.createComponent(n.Icon,{get name(){return it()?"circle-check":"clock"},size:"small"}),Cn),e.insert(Cn,()=>it()?"Done":"TBC"),e.effect(y=>{var zn,An;var Xe=`ses:${D.sessionId}`,Sn=D.sessionId,$n=Re()===`ses:${D.sessionId}`||!((zn=Re())!=null&&zn.startsWith("node:"))&&((An=tt())==null?void 0:An.sessionId)===D.sessionId?"true":"false",_n=P().has(D.sessionId)?"true":"false",In=`oss-status-btn ${it()?"oss-status-done":""}`,Dn=it()?"Marked Done — click to set To be continued":"To be continued — click to mark Done";return Xe!==y.e&&e.setAttribute(ae,"data-nav-id",y.e=Xe),Sn!==y.t&&e.setAttribute(ae,"data-session-id",y.t=Sn),$n!==y.a&&e.setAttribute(ae,"data-active",y.a=$n),_n!==y.o&&e.setAttribute(ae,"data-checked",y.o=_n),In!==y.i&&e.className(lt,y.i=In),Dn!==y.n&&e.setAttribute(lt,"title",y.n=Dn),y},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),e.effect(()=>kn.checked=P().has(D.sessionId)),ae})()}})),se}}),null),e.effect(se=>{var D=`Select all ${X.items.length} sessions on ${X.key}`,ie=`node:${X.key}`,rt=Re()===`node:${X.key}`?"true":"false";return D!==se.e&&e.setAttribute(xt,"title",se.e=D),ie!==se.t&&e.setAttribute(Ye,"data-nav-id",se.t=ie),rt!==se.a&&e.setAttribute(Ye,"data-active",se.a=rt),se},{e:void 0,t:void 0,a:void 0}),e.effect(()=>xt.checked=Et().length>0&&Et().every(se=>P().has(se))),ot})()}})),re}}),null),e.effect(re=>{var X=`node:${f.key}`,st=Re()===`node:${f.key}`?"true":"false";return X!==re.e&&e.setAttribute(k,"data-nav-id",re.e=X),st!==re.t&&e.setAttribute(k,"data-active",re.t=st),re},{e:void 0,t:void 0}),N})()}})),a}}),null),e.effect(a=>{var f=`node:${c.key}`,K=Re()===`node:${c.key}`?"true":"false";return f!==a.e&&e.setAttribute(z,"data-nav-id",a.e=f),K!==a.t&&e.setAttribute(z,"data-active",a.t=K),a},{e:void 0,t:void 0}),x})()}}),e.createComponent(r.Show,{get when(){var c;return(((c=pe())==null?void 0:c.total)??0)>we().length},get children(){var c=zs();return e.insert(c,e.createComponent(n.Button,{size:"small",variant:"neutral",icon:"arrow-down-to-line",onClick:()=>be(w=>w+500),get children(){return["Load 500 more (",e.memo(()=>{var w;return(((w=pe())==null?void 0:w.total)??0)-we().length})," remaining)",Ds()]}})),c}})]}})}})),e.insert(o,e.createComponent(r.Show,{get when(){return _t()},get children(){var c=Ps(),w=c.firstChild;return e.insert(w,()=>{var x;return((x=tt())==null?void 0:x.title)??"Prompts"}),e.insert(c,e.createComponent(r.Show,{get when(){return!Wn()},get fallback(){return(()=>{var x=En();return e.insert(x,e.createComponent(n.Loader,{size:"small"})),x})()},get children(){var x=As();return e.insert(x,e.createComponent(r.Show,{get when(){return nn().length>0},get fallback(){return eo()},get children(){return e.createComponent(r.For,{get each(){return nn()},children:I=>(()=>{var z=to(),B=z.firstChild,G=B.nextSibling;return e.insert(B,()=>Ft(I.timeCreated)),e.insert(G,()=>I.text),z})()})}})),x}}),null),c}}),null),o})()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return g()==="openTabs"},get children(){return[(()=>{var o=Ts();return o.firstChild,e.insert(o,e.createComponent(r.Show,{get when(){return H().length>0},get children(){return e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>nt(H().map(p=>p.session.id)),get children(){return[e.memo(()=>H().every(p=>P().has(p.session.id))?"Unselect all":"Select all"),Mn()]}})}}),null),o})(),e.createComponent(r.Show,{get when(){return P().size>0},get children(){var o=Ms(),p=o.firstChild,i=p.firstChild;return e.insert(i,()=>P().size),e.insert(o,e.createComponent(n.Button,{size:"small",variant:"contrast",icon:"pin",onClick:Bt,get children(){return["Bookmark to new group…",Kn()]}}),null),e.insert(o,e.createComponent(n.Button,{size:"small",variant:"danger",icon:"close",onClick:()=>{const c=P();for(const w of H())c.has(w.session.id)&&d.tabs.close(w.tabKey);O(new Set)},get children(){return["Close selected tabs",Bn()]}}),null),e.insert(o,e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"close-small",onClick:()=>O(new Set),get children(){return["Clear",Tn()]}}),null),o}}),(()=>{var o=Ln(),p=_;return typeof p=="function"?e.use(p,o):_=o,e.insert(o,e.createComponent(r.Show,{get when(){return H().length>0},get fallback(){return no()},get children(){return e.createComponent(r.For,{get each(){return H()},children:i=>{const c=()=>an(i.session.id),w=()=>ce(i.session.id);return(()=>{var x=so(),I=x.firstChild,z=I.firstChild,B=I.nextSibling,G=B.firstChild,oe=G.firstChild,m=oe.firstChild,a=G.nextSibling,f=a.firstChild,K=B.nextSibling,N=K.firstChild,V=N.firstChild;return x.$$contextmenu=k=>pn(k,i.session,i.tabKey),x.addEventListener("mouseenter",()=>{ue(`ses:${i.session.id}`),ut(i.session.id)}),z.$$click=k=>{k.stopPropagation(),Ge(i.session.id,k.shiftKey)},B.$$click=k=>{if(k.shiftKey||k.ctrlKey||k.metaKey){k.preventDefault(),Ge(i.session.id,k.shiftKey);return}d.tabs.focus(i.tabKey),S.close()},e.insert(oe,e.createComponent(r.Show,{get when(){return c()==="running"},get children(){var k=Nn();return k.firstChild,e.insert(k,e.createComponent(n.Icon,{name:"bolt",size:"small"}),null),k}}),m),e.insert(oe,e.createComponent(r.Show,{get when(){return i.active},get children(){var k=Rn();return k.firstChild,e.insert(k,e.createComponent(n.Icon,{name:"status-active",size:"small"}),null),k}}),m),e.insert(m,()=>i.session.title),e.insert(f,()=>jt(i.session.directory)),e.insert(a,e.createComponent(r.Show,{get when(){return i.active},get children(){return qn()}}),null),e.insert(a,e.createComponent(r.Show,{get when(){return i.lastModel},get children(){var k=Fn();return e.insert(k,()=>Gn(i.lastModel)),e.effect(()=>e.setAttribute(k,"title",i.lastModel)),k}}),null),N.$$click=k=>{k.stopPropagation(),R([i.session.id],!w())},e.insert(N,e.createComponent(n.Icon,{get name(){return w()?"circle-check":"clock"},size:"small"}),V),e.insert(V,()=>w()?"Done":"TBC"),e.effect(k=>{var F=`ses:${i.session.id}`,Q=i.session.id,ve=xe()===i.session.id?"true":"false",kt=P().has(i.session.id)?"true":"false",re=`oss-status-btn ${w()?"oss-status-done":""}`;return F!==k.e&&e.setAttribute(x,"data-nav-id",k.e=F),Q!==k.t&&e.setAttribute(x,"data-session-id",k.t=Q),ve!==k.a&&e.setAttribute(x,"data-active",k.a=ve),kt!==k.o&&e.setAttribute(x,"data-checked",k.o=kt),re!==k.i&&e.className(N,k.i=re),k},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),e.effect(()=>z.checked=P().has(i.session.id)),x})()}})}})),o})()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return g()==="bookmarks"},get children(){var o=Ln(),p=_;return typeof p=="function"?e.use(p,o):_=o,e.insert(o,e.createComponent(r.Show,{get when(){return W().length>0},get fallback(){return oo()},get children(){return e.createComponent(r.For,{get each(){return W()},children:i=>(()=>{var c=po(),w=c.firstChild,x=w.firstChild,I=x.firstChild,z=I.nextSibling,B=z.nextSibling,G=B.firstChild,oe=B.nextSibling,m=x.nextSibling,a=w.nextSibling;return c.addEventListener("mouseenter",()=>{ue(`grp:${i.id}`),Qt(i.id)}),I.$$click=()=>{d.stores.bookmarks.update(f=>{const K=f.groups.find(N=>N.id===i.id);K&&(K.color=fo(K.color))})},e.insert(z,()=>i.name),e.insert(B,()=>i.sessions.length,G),e.insert(oe,()=>Ft(i.updatedAt)),e.insert(m,e.createComponent(n.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:()=>{U(i.sessions,!1),S.close()},get children(){return["Open all",We()]}}),null),e.insert(m,e.createComponent(n.Button,{size:"small",variant:"neutral",icon:"repeat",onClick:()=>{U(i.sessions,!0),S.close()},get children(){return["Replace open tabs",ro()]}}),null),e.insert(m,e.createComponent(n.Button,{size:"small",variant:"neutral",icon:"close",get disabled(){return $e(i.sessions)===0},onClick:()=>ge(i),get children(){return["Close group (",e.memo(()=>$e(i.sessions)),")",Bn()]}}),null),e.insert(m,e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"plus",onClick:()=>Ie(i.id,J()),get children(){return["Add open tabs",io()]}}),null),e.insert(m,e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"pencil-line",onClick:()=>{je(i.id),At(i.name)},get children(){return["Rename",ao()]}}),null),e.insert(m,e.createComponent(n.Button,{size:"small",variant:"danger",icon:"trash",onClick:()=>{d.stores.bookmarks.update(f=>{f.groups=f.groups.filter(K=>K.id!==i.id)})},get children(){return["Delete",lo()]}}),null),e.insert(c,e.createComponent(r.Show,{get when(){return rn()===i.id},get children(){var f=co(),K=f.firstChild;return e.insert(K,e.createComponent(n.TextInput,{label:"New group name",get value(){return zt()},onInput:At,onSubmit:N=>{const V=N.trim();V&&(d.stores.bookmarks.update(k=>{const F=k.groups.find(Q=>Q.id===i.id);F&&(F.name=V,F.updatedAt=Date.now())}),je(null))},autofocus:!0})),e.insert(f,e.createComponent(n.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!zt().trim()},onClick:()=>{const N=zt().trim();N&&(d.stores.bookmarks.update(V=>{const k=V.groups.find(F=>F.id===i.id);k&&(k.name=N,k.updatedAt=Date.now())}),je(null))},get children(){return["Save",We()]}}),null),e.insert(f,e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>je(null),get children(){return["Cancel",Nt()]}}),null),f}}),a),e.insert(a,e.createComponent(r.For,{get each(){return i.sessions},children:f=>(()=>{var K=uo(),N=K.firstChild,V=N.firstChild,k=V.nextSibling;return N.$$click=()=>{U([f],!1),S.close()},e.insert(V,()=>f.title),e.insert(k,()=>jt(f.directory)),e.insert(K,e.createComponent(n.IconButton,{icon:"close-small",label:"Remove from group",size:"small",variant:"ghost",onClick:()=>{d.stores.bookmarks.update(F=>{const Q=F.groups.find(ve=>ve.id===i.id);Q&&(Q.sessions=Q.sessions.filter(ve=>ve.id!==f.id),Q.updatedAt=Date.now())})}}),null),K})()})),e.effect(f=>{var Q;var K=`grp:${i.id}`,N=i.id,V=(Ke()??((Q=W()[0])==null?void 0:Q.id))===i.id?"true":"false",k=qt(i.color),F=qt(i.color);return K!==f.e&&e.setAttribute(c,"data-nav-id",f.e=K),N!==f.t&&e.setAttribute(c,"data-group-id",f.t=N),V!==f.a&&e.setAttribute(c,"data-active",f.a=V),k!==f.o&&e.setStyleProperty(I,"background",f.o=k),F!==f.i&&e.setStyleProperty(a,"border-left-color",f.i=F),f},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),c})()})}})),o}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return Ve()},keyed:!0,children:o=>Gt(o)}),null),t}})});ze=$};d.add(le.Slot,{at:"window.bottom",render:()=>e.createComponent(r.Show,{get when(){return e.memo(()=>!d.dialogs.active())()?Ve():null},keyed:!0,children:l=>Gt(l)})}),d.add(le.Command,()=>({id:"search",title:"Search all sessions & prompts",description:"Full-text search across all past sessions, user prompts, and bookmarked tab groups",keywords:"history past sessions prompts search fts unfinished",section:"navigation",bind:"mod+shift+k",slash:{name:"history"},featured:!0,run:()=>Qe("sessions")})),d.add(le.Command,()=>({id:"bookmark-open-tabs",title:"Bookmark open sessions as tab group",description:"Save all currently open session tabs into a named Chrome-style tab group",keywords:"bookmark tab group save open sessions",section:"navigation",run:()=>Qe("bookmarks",J())})),d.add(le.Command,()=>({id:"open-bookmark-group",title:"Bookmarked tab groups (open or create)",description:"Open, create, rename, or manage saved Chrome-style tab groups",keywords:"bookmark tab group open create restore",section:"navigation",bind:"mod+shift+b",run:()=>{const l=d.stores.bookmarks.value.groups;Qe("bookmarks",l.length===0?J():void 0)}})),d.add(le.TitlebarItem,()=>({id:"search",icon:"magnifying-glass",label:De().size>0?`All sessions (${De().size} tabs)`:"All sessions",title:"Search all past sessions, prompts & bookmarked tab groups",run:()=>Qe(De().size>0?"openTabs":"sessions")}))}});e.delegateEvents(["contextmenu","click"]);exports.default=ko;
