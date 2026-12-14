"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),L=require("effect"),o=require("solid-js"),te=require("@opencode/plugin/gui"),Jn=require("@opencode/plugin/rpc"),ut=Jn.Rpc.define({id:"opencode-san.session-search",methods:{search:{input:{type:"object",properties:{query:{type:"string"},directory:{type:"string"},includeArchived:{type:"boolean"},includeEphemeral:{type:"boolean"},onlySessionIds:{type:"array",items:{type:"string"}},excludeSessionIds:{type:"array",items:{type:"string"}},limit:{type:"integer"},offset:{type:"integer"}},required:["query"],additionalProperties:!1},output:{type:"object",properties:{total:{type:"integer"},indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},items:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},title:{type:"string"},directory:{type:"string"},timeCreated:{type:"integer"},timeUpdated:{type:"integer"},archived:{type:"boolean"},outcome:{type:"string"},lastModel:{type:"string"},matchSource:{type:"string"},snippet:{type:"string"},promptCount:{type:"integer"}},required:["sessionId","title","directory","timeCreated","timeUpdated","archived","outcome","lastModel","matchSource","snippet","promptCount"],additionalProperties:!1}}},required:["total","indexedSessions","indexedPrompts","items"],additionalProperties:!1}},prompts:{input:{type:"object",properties:{sessionId:{type:"string"}},required:["sessionId"],additionalProperties:!1},output:{type:"object",properties:{sessionId:{type:"string"},prompts:{type:"array",items:{type:"object",properties:{messageId:{type:"string"},timeCreated:{type:"integer"},text:{type:"string"}},required:["messageId","timeCreated","text"],additionalProperties:!1}}},required:["sessionId","prompts"],additionalProperties:!1}},refresh:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},syncedMs:{type:"integer"}},required:["indexedSessions","indexedPrompts","syncedMs"],additionalProperties:!1}},findUnfinished:{input:{type:"object",properties:{excludeSessionIds:{type:"array",items:{type:"string"}},directory:{type:"string"},includeArchived:{type:"boolean"},limit:{type:"integer"}},additionalProperties:!1},output:{type:"object",properties:{scanned:{type:"integer"},model:{type:"string"},matches:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},reason:{type:"string"}},required:["sessionId","reason"],additionalProperties:!1}}},required:["scanned","model","matches"],additionalProperties:!1}}},events:{}});var Qn=e.template("<div class=oss-ctx-sep>"),Wn=e.template("<div class=oss-ctx-label>Add to tab group"),Zn=e.template("<button type=button class=oss-ctx-item><span>Open "),es=e.template("<button type=button class=oss-ctx-item><span>Close <!> open tab(s)"),ts=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label> <!> selected</div><button type=button class=oss-ctx-item><span>Bookmark to new tab group…</span></button><div class=oss-ctx-sep></div><button type=button class=oss-ctx-item><span>"),ns=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px;overflow:hidden><span class=oss-dot></span><span style=overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span></span><span style=opacity:0.6;font-size:11px>"),ss=e.template("<span class=oss-kbd>Alt+1"),os=e.template("<span class=oss-kbd>Alt+2"),rs=e.template("<span class=oss-kbd>Alt+3"),is=e.template("<span class=oss-kbd>Alt+B"),yn=e.template("<span class=oss-kbd>Alt+U"),as=e.template("<span class=oss-kbd>Alt+S"),ls=e.template("<span class=oss-kbd>Alt+P"),cs=e.template("<span class=oss-kbd>Alt+H"),ps=e.template("<span class=oss-kbd>Alt+E"),ds=e.template("<span class=oss-kbd>Ctrl+R"),us=e.template("<div class=oss-toolbar><div class=oss-search-wrap></div><div class=oss-controls>"),Oe=e.template("<span class=oss-kbd>Enter"),xn=e.template("<span class=oss-kbd>Alt+G"),ms=e.template("<span class=oss-kbd>Alt+M"),gs=e.template("<span class=oss-kbd>Alt+T"),wn=e.template("<span class=oss-kbd>Alt+0"),hs=e.template("<div class=oss-bulk-bar><span><strong></strong> selected (right-click any row for tab groups)"),Cn=e.template("<span class=oss-kbd>Ctrl+A"),fs=e.template("<div class=oss-meta-bar><span></span><div style=display:flex;align-items:center;gap:8px>"),bs=e.template("<span class=oss-kbd>Alt+L"),vs=e.template("<div class=oss-footer-row>"),ks=e.template("<div class=oss-preview-list>"),ys=e.template("<div class=oss-preview><div style=font-size:12px;font-weight:600>"),xs=e.template("<div class=oss-body><div class=oss-list tabindex=-1>"),ws=e.template("<div class=oss-meta-bar><span>Select multiple open tabs (checkbox, Shift+click, or Ctrl+click) and <strong>right-click</strong> to bookmark to a tab group."),Sn=e.template("<span class=oss-kbd>Alt+C"),Cs=e.template("<div class=oss-bulk-bar><span><strong></strong> tab(s) selected"),$n=e.template("<div class=oss-list tabindex=-1>"),Ss=e.template("<div class=oss-root><div class=oss-nav-tabs><div class=oss-nav-pills>"),$s=e.template("<span class=oss-kbd>Alt+I"),Pt=e.template("<span class=oss-kbd>Esc"),_s=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><span style=font-size:12px;opacity:0.68>↑/↓ navigate · Space toggle checkbox · Enter open · Ctrl+F find · Esc clear</span><div style=display:flex;gap:8px>"),Is=e.template("<div class=oss-inline-box><span style=font-size:12.5px;font-weight:600>Save <!> session(s) as group:</span><div class=oss-inline-input-wrap>"),Ds=e.template("<div class=oss-llm-bar><span>LLM filter active: <strong></strong> unfinished out of <!> checked (<!>)"),zs=e.template("<div class=oss-empty>Failed: "),_n=e.template("<div class=oss-empty>"),As=e.template("<div class=oss-empty>No sessions matched the current filter."),Tt=e.template("<div class=oss-tree-children>"),In=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label>/</span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),Ps=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><input type=checkbox class=oss-check><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label></span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),Dn=e.template('<span class=oss-active-icon title="Running right now"><span class="oss-dot oss-dot-running">'),Ts=e.template('<span class=oss-active-icon title="Needs approval or input"><span class="oss-dot oss-dot-attention">'),zn=e.template('<span class=oss-active-icon title="Current active tab"><span class="oss-dot oss-dot-open">'),Bs=e.template('<span class=oss-active-icon title="Open in a tab"><span class="oss-dot oss-dot-open">'),Ks=e.template('<span class="oss-badge oss-badge-running">running'),Ms=e.template('<span class="oss-badge oss-badge-attention">needs input'),An=e.template('<span class="oss-badge oss-badge-open">current tab'),Ls=e.template('<span class="oss-badge oss-badge-open">open tab'),Pn=e.template('<span class="oss-badge oss-badge-model">'),Es=e.template("<span class=oss-badge>matched: "),Rs=e.template("<span class=oss-badge>archived"),qs=e.template("<span class=oss-badge>failed"),Os=e.template("<div class=oss-snippet>"),Fs=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div><span class=oss-row-date></span></div><div class=oss-row-sub><span class=oss-dir></span><span class=oss-badge> prompts</span></div></button><div class=oss-row-actions><button type=button><span>"),js=e.template('<span class="oss-badge oss-badge-llm">LLM: '),Ns=e.template("<div class=oss-empty>No user prompts recorded."),Gs=e.template("<div class=oss-prompt-card><div class=oss-prompt-time></div><div>"),Us=e.template("<div class=oss-empty>No session tabs currently open."),Ys=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div></div><div class=oss-row-sub><span class=oss-dir></span></div></button><div class=oss-row-actions><button type=button><span>"),Hs=e.template('<div class=oss-empty>No bookmarked tab groups yet. Click "Bookmark all open" above, select multiple tabs on the tab bar (Ctrl/Shift+Click) and right-click, or select rows in Sessions / Open tabs.'),Vs=e.template("<span class=oss-kbd>Shift+Enter"),Xs=e.template("<span class=oss-kbd>Alt+="),Js=e.template("<span class=oss-kbd>F2"),Qs=e.template("<span class=oss-kbd>Del"),Ws=e.template("<div class=oss-inline-box><div class=oss-inline-input-wrap>"),Zs=e.template('<div class=oss-group-card><div class=oss-group-hdr><div class=oss-group-title-row><button type=button class=oss-group-pill title="Cycle group color"></button><strong style=font-size:13.5px></strong><span class=oss-badge> sessions</span><span style=font-size:11px;opacity:0.6></span></div><div style=display:flex;gap:6px;flex-wrap:wrap></div></div><div class=oss-group-items>'),eo=e.template("<div class=oss-group-item><button type=button class=oss-group-item-btn><span style=font-size:12.5px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span><span class=oss-dir style=font-size:11px;opacity:0.65>");const to=`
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
`,Ae=[{id:"blue",label:"Steel",hex:"#3b82f6"},{id:"green",label:"Sage",hex:"#22c55e"},{id:"orange",label:"Copper",hex:"#f97316"},{id:"purple",label:"Iris",hex:"#8b5cf6"},{id:"pink",label:"Rose",hex:"#ec4899"},{id:"amber",label:"Amber",hex:"#eab308"}];function Bt(l){var K;return((K=Ae.find(J=>J.id===l))==null?void 0:K.hex)??Ae[0].hex}function no(l){const K=Ae.findIndex(J=>J.id===l);return Ae[(K+1)%Ae.length].id}const so=L.Schema.Struct({server:L.Schema.String,id:L.Schema.String}),oo=L.Schema.Struct({server:L.Schema.String,id:L.Schema.String,title:L.Schema.String,directory:L.Schema.String}),ro=L.Schema.Struct({id:L.Schema.String,name:L.Schema.String,color:L.Schema.String,updatedAt:L.Schema.Number,sessions:L.Schema.Array(oo)}),io=te.Plugin.define({stores:{sessionTabs:te.Store.global(L.Schema.Struct({open:L.Schema.Array(so),activeId:L.Schema.String}),{open:[],activeId:""}),bookmarks:te.Store.global(L.Schema.Struct({groups:L.Schema.Array(ro)}),{groups:[]}),doneSessions:te.Store.global(L.Schema.Struct({ids:L.Schema.Array(L.Schema.String)}),{ids:[]})}});function Tn(l){return String(l).padStart(2,"0")}function ao(l){const K=new Map;for(const ne of l){const F=new Date(ne.timeUpdated||ne.timeCreated),me=String(F.getFullYear()),ae=me.slice(-2),U=Tn(F.getMonth()+1),ve=Tn(F.getDate()),ke=ae,le=`${ae}/${U}`,Pe=`${ae}/${U}/${ve}`;let X=K.get(ke);X||(X={yy:ae,fullYear:me,months:new Map,count:0},K.set(ke,X)),X.count++;let ce=X.months.get(le);if(!ce){const xe=F.toLocaleDateString(void 0,{month:"short"});ce={mm:U,monthName:xe,days:new Map,count:0},X.months.set(le,ce)}ce.count++;let ye=ce.days.get(Pe);if(!ye){const xe=F.toLocaleDateString(void 0,{weekday:"short"});ye={dd:ve,weekday:xe,items:[]},ce.days.set(Pe,ye)}ye.items.push(ne)}const J=[];for(const[ne,F]of K){const me=[];for(const[ae,U]of F.months){const ve=[];for(const[ke,le]of U.days)ve.push({key:ke,dd:le.dd,weekday:le.weekday,items:le.items});me.push({key:ae,mm:U.mm,monthName:U.monthName,days:ve,count:U.count})}J.push({key:ne,yy:F.yy,fullYear:F.fullYear,months:me,count:F.count})}return J}function Kt(l){if(!l)return"";const K=new Date(l),J=new Date;return K.getFullYear()===J.getFullYear()&&K.getMonth()===J.getMonth()&&K.getDate()===J.getDate()?K.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):K.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function Mt(l){return l.replace(/^\/home\/[^/]+/,"~")}function Bn(l){if(!l)return"";const K=l.indexOf("/");return K>=0?l.slice(K+1):l}const lo=te.Plugin.define({...io,setup(l){l.add(te.Style,to);const K=()=>l.servers.list().find(r=>{var g;return(g=l.servers.get(r))==null?void 0:g.builtin})??"sidecar",J=o.createMemo(()=>new Set(l.stores.doneSessions.value.ids)),ne=r=>J().has(r),F=(r,g)=>{r.length!==0&&l.stores.doneSessions.update(f=>{const n=new Set(f.ids);for(const _ of r)g?n.add(_):n.delete(_);f.ids=[...n]})};let me=!1,ae="";o.createEffect(()=>{if(!l.layout.ready()||!l.stores.sessionTabs.ready()||l.servers.list().length===0)return;const g=l.tabs.list();if(!me){me=!0;const S=l.stores.sessionTabs.value;if(S.open.length>0){const $=new Set(g.map(D=>{var E;return(E=D.session)==null?void 0:E.id}).filter(D=>!!D)),m=K();for(const D of S.open){if($.has(D.id))continue;const E=l.servers.get(D.server)?D.server:m;l.tabs.open({server:E,id:D.id},{focus:S.activeId===D.id})}return}}const f=[];let n="";for(const S of g)S.session&&(f.push({server:S.session.server.id,id:S.session.id}),S.active&&(n=S.session.id));const _=JSON.stringify({open:f,activeId:n});_!==ae&&(ae=_,l.stores.sessionTabs.set({open:f,activeId:n}))});const U=(r,g=!1)=>{if(r.length===0)return;const f=K();if(g){const n=new Set(r.map(_=>_.id));for(const _ of l.tabs.list())_.session&&!n.has(_.session.id)&&l.tabs.close(_.key)}r.forEach((n,_)=>{const S=n.server&&l.servers.get(n.server)?n.server:f;l.tabs.open({server:S,id:n.id},{focus:_===r.length-1})})},ve=o.createMemo(()=>{const r=new Set;for(const g of l.tabs.list())g.session&&r.add(g.session.id);return r}),ke=r=>{const g=ve();let f=0;for(const n of r)g.has(n.id)&&f++;return f},le=r=>{const g=new Set(r.sessions.map(n=>n.id));let f=0;for(const n of l.tabs.list())n.session&&g.has(n.session.id)&&(l.tabs.close(n.key),f++);l.toast.show({variant:f>0?"success":"default",title:f>0?`Closed ${f} tab(s) from "${r.name}"`:`No open tabs in "${r.name}"`})},Pe=r=>{var n,_,S,$,m;if(!r.session)return;const g=((n=l.servers.get(r.session.server.id))==null?void 0:n.data)??((_=l.servers.get(K()))==null?void 0:_.data),f=g==null?void 0:g.session.get(r.session.id);return{server:r.session.server.id,id:r.session.id,title:((S=f==null?void 0:f.title)==null?void 0:S.trim())||r.session.id,directory:(($=r.session.location)==null?void 0:$.directory)||((m=f==null?void 0:f.location)==null?void 0:m.directory)||""}},X=()=>{const r=[],g=new Set;for(const f of l.tabs.list()){const n=Pe(f);!n||g.has(n.id)||(g.add(n.id),r.push(n))}return r},ce=r=>{if(r.length===0)return"Tab group";const g=new Set(r.map(f=>f.directory).filter(Boolean));if(g.size===1){const n=[...g][0].split("/").filter(Boolean).pop();if(n)return n}return r[0].title.slice(0,40)||"Tab group"},ye=(r,g)=>{const f=r.trim();if(!f||g.length===0)return!1;const n=Ae[l.stores.bookmarks.value.groups.length%Ae.length].id,_={id:`grp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:f,color:n,updatedAt:Date.now(),sessions:g.map(S=>({...S}))};return l.stores.bookmarks.update(S=>{S.groups.unshift(_)}),l.toast.show({variant:"success",title:`Saved tab group "${_.name}"`,description:`${g.length} session${g.length===1?"":"s"}`}),!0},xe=(r,g)=>{if(g.length===0)return;let f="",n=0;l.stores.bookmarks.update(_=>{const S=_.groups.find(m=>m.id===r);if(!S)return;f=S.name;const $=new Set(S.sessions.map(m=>m.id));for(const m of g)$.has(m.id)||(S.sessions.push({...m}),$.add(m.id),n++);S.updatedAt=Date.now()}),f&&l.toast.show({variant:"success",title:`Updated "${f}"`,description:n>0?`Added ${n} session(s)`:"All selected sessions were already in this group"})},[Fe,mt]=o.createSignal(null);let et;const ge=()=>mt(null),Lt=r=>{const g=l.stores.bookmarks.value.groups,f=r.sessions.length,n=r.sessions.every($=>ne($.id)),_=Math.min(r.x,Math.max(8,window.innerWidth-270)),S=Math.min(r.y,Math.max(8,window.innerHeight-320));return(()=>{var $=ts(),m=$.firstChild,D=m.firstChild,E=D.nextSibling;E.nextSibling;var j=m.nextSibling;j.firstChild;var G=j.nextSibling,Z=G.nextSibling,Se=Z.firstChild;$.$$contextmenu=M=>M.preventDefault();var Ge=et;return typeof Ge=="function"?e.use(Ge,$):et=$,e.setStyleProperty($,"left",`${_}px`),e.setStyleProperty($,"top",`${S}px`),e.insert(m,f,D),e.insert(m,f===1?"session":"sessions",E),j.$$click=()=>{const M=r.sessions,Y=r.onDone;ge(),Ce&&tt?tt(M):Ne("bookmarks",M),Y==null||Y()},e.insert(j,e.createComponent(l.ui.Icon,{name:"plus",size:"small"}),null),e.insert($,e.createComponent(o.Show,{get when(){return g.length>0},get children(){return[Qn(),Wn(),e.createComponent(o.For,{each:g,children:M=>(()=>{var Y=ns(),se=Y.firstChild,pe=se.firstChild,oe=pe.nextSibling,Ue=se.nextSibling;return Y.$$click=()=>{var Be;xe(M.id,r.sessions),(Be=r.onDone)==null||Be.call(r),ge()},e.insert(oe,()=>M.name),e.insert(Ue,()=>M.sessions.length),e.effect(Be=>e.setStyleProperty(pe,"background",Bt(M.color))),Y})()})]}}),G),e.insert($,e.createComponent(o.Show,{get when(){return r.showOpenAction},get children(){var M=Zn(),Y=M.firstChild;return Y.firstChild,M.$$click=()=>{var se;U(r.sessions,!1),(se=r.onDone)==null||se.call(r),ge()},e.insert(Y,f>1?`${f} sessions`:"session",null),M}}),Z),e.insert($,e.createComponent(o.Show,{get when(){return e.memo(()=>!!(r.showCloseTabsAction&&r.tabKeys))()&&r.tabKeys.length>0},get children(){var M=es(),Y=M.firstChild,se=Y.firstChild,pe=se.nextSibling;return pe.nextSibling,M.$$click=()=>{var oe;for(const Ue of r.tabKeys??[])l.tabs.close(Ue);(oe=r.onDone)==null||oe.call(r),ge()},e.insert(Y,()=>r.tabKeys.length,pe),M}}),Z),Z.$$click=()=>{F(r.sessions.map(M=>M.id),!n),ge()},e.insert(Se,n?"Mark as To be continued":"Mark as Done"),$})()},[we,Te]=o.createSignal(new Set);let je;o.createEffect(()=>{const r=we();document.querySelectorAll("[data-titlebar-tab-slot][data-tab-key]").forEach(f=>{const n=f.dataset.tabKey;n&&r.has(n)?f.setAttribute("data-oss-tab-selected","true"):f.removeAttribute("data-oss-tab-selected")})});const Et=r=>{Fe()&&et&&!et.contains(r.target)&&ge()},Rt=r=>{var _,S,$;if(r.button!==0)return;const g=r.target,f=(_=g==null?void 0:g.closest)==null?void 0:_.call(g,"[data-titlebar-tab-slot][data-tab-key]");if(!f){we().size>0&&!((S=g==null?void 0:g.closest)!=null&&S.call(g,".oss-ctx-menu"))&&Te(new Set);return}const n=f.dataset.tabKey;if(n)if(r.ctrlKey||r.metaKey)r.preventDefault(),r.stopPropagation(),Te(m=>{const D=new Set(m);return D.has(n)?D.delete(n):D.add(n),D}),je=n;else if(r.shiftKey){r.preventDefault(),r.stopPropagation();const m=l.tabs.list().map(G=>G.key),D=je??(($=l.tabs.list().find(G=>G.active))==null?void 0:$.key)??n,E=m.indexOf(D),j=m.indexOf(n);if(E!==-1&&j!==-1){const[G,Z]=E<=j?[E,j]:[j,E];Te(new Set(m.slice(G,Z+1)))}else Te(new Set([n]));je=n}else we().size>0&&Te(new Set),je=n},qt=r=>{var E;const g=r.target,f=(E=g==null?void 0:g.closest)==null?void 0:E.call(g,"[data-titlebar-tab-slot][data-tab-key]");if(!f)return;const n=f.dataset.tabKey;if(!n)return;const _=we(),S=_.size>0&&_.has(n)?[..._]:r.ctrlKey||r.metaKey||r.shiftKey?[n]:[];if(S.length===0)return;const $=new Map(l.tabs.list().map(j=>[j.key,j])),m=[],D=[];for(const j of S){const G=$.get(j),Z=G?Pe(G):void 0;Z&&(m.push(Z),D.push(j))}m.length!==0&&(r.preventDefault(),r.stopPropagation(),mt({x:r.clientX,y:r.clientY,sessions:m,tabKeys:D,showCloseTabsAction:!0,onDone:()=>Te(new Set)}))},Ot=r=>{r.key==="Escape"&&Fe()&&ge()};document.addEventListener("pointerdown",Et,!0),document.addEventListener("click",Rt,!0),document.addEventListener("contextmenu",qt,!0),document.addEventListener("keydown",Ot,!0),o.onCleanup(()=>{document.removeEventListener("pointerdown",Et,!0),document.removeEventListener("click",Rt,!0),document.removeEventListener("contextmenu",qt,!0),document.removeEventListener("keydown",Ot,!0)});let Ce,tt;const Ne=(r="sessions",g)=>{var S;Ce&&(Ce.close(),Ce=void 0);const f=(S=l.sessions.current())==null?void 0:S.directory,n=l.ui,_=l.dialogs.open($=>{const[m,D]=o.createSignal(r),[E,j]=o.createSignal(""),[G,Z]=o.createSignal(!1),[Se,Ge]=o.createSignal(!1),[M,Y]=o.createSignal("tbc"),[se,pe]=o.createSignal(500),[oe,Ue]=o.createSignal(null),[Be,Ft]=o.createSignal(!0),[Kn,jt]=o.createSignal(!1),[Mn,Nt]=o.createSignal(!1),[$e,gt]=o.createSignal(null),[Ln,nt]=o.createSignal(null),[_e,Ie]=o.createSignal(void 0),[De,ht]=o.createSignal(void 0),[T,R]=o.createSignal(new Set),[En,Gt]=o.createSignal(void 0),[ft,Ut]=o.createSignal(!1),[Rn,Yt]=o.createSignal(!1),[Ht,bt]=o.createSignal([]),[qn,st]=o.createSignal({}),[vt,Vt]=o.createSignal("auto"),[Xt,Ke]=o.createSignal(g&&g.length>0?{sessions:g,name:ce(g)}:null),[Jt,Me]=o.createSignal(null),[kt,yt]=o.createSignal("");let Ye,He=null;const ot=(t,a)=>{if(t.length===0){l.toast.show({variant:"default",title:"No sessions selected to bookmark"});return}Ke({sessions:t,name:ce(t),onSaved:a})};tt=t=>{ot(t)},o.onCleanup(()=>{Ce===_&&(Ce=void 0),tt=void 0});const On=o.createMemo(()=>{var i;const t=l.servers.get(K()),a=t==null?void 0:t.data,p=new Set,x=new Set;if(a){for(const c of a.session.active())p.add(a.session.root(c));for(const c of a.session.permission.sessions())x.add(a.session.root(c));for(const c of a.session.form.sessions())x.add(a.session.root(c))}const s=new Set;let d;for(const c of l.tabs.list()){const y=(i=c.session)==null?void 0:i.id;if(!y)continue;const v=a?a.session.root(y):y;s.add(v),c.active&&(d=v)}return{runningRoots:p,attentionRoots:x,openTabs:s,focusedSessionId:d}}),Qt=t=>{const a=On();return a.attentionRoots.has(t)?"attention":a.runningRoots.has(t)?"running":a.focusedSessionId===t?"focused":a.openTabs.has(t)?"open":"idle"};let w,rt=0,it=0;const he=o.createMemo(()=>{var t;return((t=oe())==null?void 0:t.items)??[]}),xt=o.createMemo(()=>ao(he())),H=o.createMemo(()=>l.stores.bookmarks.value.groups),Q=o.createMemo(()=>{var x;const t=K(),a=(x=l.servers.get(t))==null?void 0:x.data,p=[];for(const s of l.tabs.list()){const d=Pe(s);if(!d)continue;const i=a==null?void 0:a.session.get(d.id),c=i==null?void 0:i.model,y=c?`${c.providerID}/${c.id}`:"";p.push({tabKey:s.key,session:d,active:s.active,lastModel:y})}return p}),Fn=o.createMemo(()=>{const t=new Set,a=xt();if(a.length===0)return t;const p=a[0];if(t.add(p.key),p.months.length>0){const x=p.months[0];t.add(x.key);for(const s of x.days.slice(0,2))t.add(s.key)}return t}),ze=t=>{const a=qn()[t];if(a!==void 0)return a;if(E().trim().length>0||$e()!==null)return!0;const p=vt();return p==="expanded"?!0:p==="collapsed"?!1:Fn().has(t)},wt=t=>{const a=!ze(t);st(p=>({...p,[t]:a}))},Le=o.createMemo(()=>{const t=[];for(const a of xt())if(ze(a.key)){for(const p of a.months)if(ze(p.key))for(const x of p.days)ze(x.key)&&t.push(...x.items)}return t}),Ve=o.createMemo(()=>{const t=_e(),a=Le();return(t?a.find(p=>p.sessionId===t):void 0)??a[0]??he()[0]}),Ct=o.createMemo(()=>{const t=T(),a=K();return m()==="openTabs"?Q().filter(p=>t.has(p.session.id)).map(p=>p.session):he().filter(p=>t.has(p.sessionId)).map(p=>({server:a,id:p.sessionId,title:p.title,directory:p.directory}))}),Xe=(t,a=!1)=>{const p=m()==="openTabs"?Q().map(s=>s.session.id):Le().map(s=>s.sessionId),x=En();if(a&&x&&x!==t){const s=p.indexOf(x),d=p.indexOf(t);if(s!==-1&&d!==-1){const[i,c]=s<=d?[s,d]:[d,s];R(y=>{const v=new Set(y);for(const z of p.slice(i,c+1))v.add(z);return v}),Gt(t);return}}R(s=>{const d=new Set(s);return d.has(t)?d.delete(t):d.add(t),d}),Gt(t)},at=t=>{t.length!==0&&R(a=>{const p=new Set(a);if(t.every(s=>p.has(s)))for(const s of t)p.delete(s);else for(const s of t)p.add(s);return p})},Wt=async(t,a,p,x,s,d,i)=>{var y;const c=++rt;Ft(!0),nt(null);try{const v=d?[...d.reasons.keys()]:x==="done"?s:void 0,z=!d&&x==="tbc"?s:void 0,A=await l.client.rpc(ut).search({query:t,directory:a&&f?f:void 0,includeArchived:p,onlySessionIds:v,excludeSessionIds:z,limit:i,offset:0});if(c!==rt)return;Ue(A),(!_e()||!A.items.some(I=>I.sessionId===_e()))&&Ie((y=A.items[0])==null?void 0:y.sessionId)}catch(v){if(c!==rt)return;nt(v instanceof Error?v.message:String(v))}finally{c===rt&&Ft(!1)}};let St;o.createEffect(()=>{const t=E(),a=G(),p=Se(),x=M(),s=l.stores.doneSessions.value.ids,d=$e(),i=se();clearTimeout(St),St=setTimeout(()=>{Wt(t,a,p,x,s,d,i)},t?110:0)}),o.onCleanup(()=>clearTimeout(St)),o.createEffect(()=>{const t=ft(),a=Ve();if(!t||!a||m()!=="sessions"){bt([]);return}const p=++it;Yt(!0),l.client.rpc(ut).prompts({sessionId:a.sessionId}).then(x=>{if(p!==it)return;bt(x.prompts)}).catch(()=>{p===it&&bt([])}).finally(()=>{p===it&&Yt(!1)})});const $t=t=>{const a=t??Ve();a&&(U([{id:a.sessionId}]),$.close())},_t=()=>{const t=Ct();t.length!==0&&(U(t),$.close())},It=()=>{const t=Ct();t.length!==0&&ot(t,()=>R(new Set))},Zt=async()=>{jt(!0);try{await l.client.rpc(ut).refresh({}),await Wt(E(),G(),Se(),M(),l.stores.doneSessions.value.ids,$e(),se())}finally{jt(!1)}},en=async()=>{Nt(!0),nt(null);try{const t=await l.client.rpc(ut).findUnfinished({excludeSessionIds:l.stores.doneSessions.value.ids,directory:G()&&f?f:void 0,includeArchived:Se(),limit:120}),a=new Map;for(const p of t.matches)a.set(p.sessionId,p.reason);gt({scanned:t.scanned,model:t.model,reasons:a}),D("sessions")}catch(t){nt(t instanceof Error?t.message:String(t))}finally{Nt(!1)}},tn=(t,a,p)=>{t.preventDefault(),t.stopPropagation();const x=T();let s,d;x.size>0&&x.has(a.id)?(s=Ct(),m()==="openTabs"&&(d=Q().filter(i=>x.has(i.session.id)).map(i=>i.tabKey))):(s=[a],p&&(d=[p])),mt({x:t.clientX,y:t.clientY,sessions:s,tabKeys:d,showOpenAction:m()==="sessions",showCloseTabsAction:m()==="openTabs",onDone:()=>R(new Set)})},Ee=o.createMemo(()=>m()==="sessions"?Le().map(t=>t.sessionId):m()==="openTabs"?Q().map(t=>t.session.id):m()==="bookmarks"?H().map(t=>t.id):[]),jn=t=>{if(!w)return;const a=w.getBoundingClientRect(),p=m()==="bookmarks"?"data-group-id":"data-session-id",s=Array.from(w.querySelectorAll(`[${p}]`)).filter(y=>{const v=y.getBoundingClientRect();return v.bottom>a.top+6&&v.top<a.bottom-6});if(s.length===0)return;const d=s.filter(y=>{const v=y.getBoundingClientRect();return v.top>=a.top-2&&v.bottom<=a.bottom+2}),i=d.length>0?d:s,c=t==="first"?i[0]:i[i.length-1];return(c==null?void 0:c.getAttribute(p))??void 0},nn=t=>{if(!t||!w)return!1;const a=m()==="bookmarks"?"data-group-id":"data-session-id",p=w.querySelector(`[${a}="${t}"]`);if(!p)return!1;const x=w.getBoundingClientRect(),s=p.getBoundingClientRect();return s.bottom>x.top+4&&s.top<x.bottom-4},sn=t=>{var y,v,z,A;const a=Ee();if(a.length===0)return;const p=document.activeElement;p&&(p.tagName==="INPUT"||p.tagName==="TEXTAREA")&&(w==null||w.focus({preventScroll:!0}));const x=m()==="bookmarks"?De():_e(),s=t>0&&He==="down"||t>0&&!nn(x)?"first":t<0&&He==="up"||t<0&&!nn(x)?"last":null;if(He=null,s){const I=jn(s);if(I){m()==="bookmarks"?(ht(I),(y=w==null?void 0:w.querySelector(`[data-group-id="${I}"]`))==null||y.scrollIntoView({block:"nearest"})):(Ie(I),(v=w==null?void 0:w.querySelector(`[data-session-id="${I}"]`))==null||v.scrollIntoView({block:"nearest"}));return}}if(m()==="bookmarks"){const I=x?a.indexOf(x):-1,W=I===-1?t>0?0:a.length-1:(I+t+a.length)%a.length,u=a[W];ht(u),(z=w==null?void 0:w.querySelector(`[data-group-id="${u}"]`))==null||z.scrollIntoView({block:"nearest"});return}const d=x?a.indexOf(x):-1,i=d===-1?t>0?0:a.length-1:(d+t+a.length)%a.length,c=a[i];Ie(c),(A=w==null?void 0:w.querySelector(`[data-session-id="${c}"]`))==null||A.scrollIntoView({block:"nearest"})},on=t=>{var d,i,c,y,v,z,A,I,W;const a=t.target,p=(a==null?void 0:a.tagName)==="INPUT"&&a.type!=="checkbox"&&a.type!=="button",x=(a==null?void 0:a.tagName)==="TEXTAREA",s=p||x;if(t.key==="Escape"){if(Fe()){t.preventDefault(),t.stopPropagation(),ge();return}if(Xt()){t.preventDefault(),t.stopPropagation(),Ke(null);return}if(Jt()){t.preventDefault(),t.stopPropagation(),Me(null);return}if(E().trim().length>0){t.preventDefault(),t.stopPropagation(),j("");return}return}if(!((d=a==null?void 0:a.closest)!=null&&d.call(a,".oss-inline-box"))){if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="f"){t.preventDefault(),t.stopPropagation();const u=Ye==null?void 0:Ye.querySelector(".oss-search-wrap input");u==null||u.focus(),u==null||u.select();return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="r"){t.preventDefault(),t.stopPropagation(),Zt();return}if(t.altKey&&!t.ctrlKey&&!t.metaKey){const u=t.key.toLowerCase();if(u==="1"){t.preventDefault(),t.stopPropagation(),R(new Set),D("sessions");return}if(u==="2"){t.preventDefault(),t.stopPropagation(),R(new Set),D("openTabs");return}if(u==="3"){t.preventDefault(),t.stopPropagation(),R(new Set),D("bookmarks");return}if(u==="w"){t.preventDefault(),t.stopPropagation(),R(new Set),D(h=>h==="sessions"?"openTabs":h==="openTabs"?"bookmarks":"sessions");return}if(u==="b"){t.preventDefault(),t.stopPropagation(),ot(X());return}if(u==="u"){t.preventDefault(),t.stopPropagation(),$e()?gt(null):en();return}if(u==="l"&&m()==="sessions"){(((i=oe())==null?void 0:i.total)??0)>he().length&&(t.preventDefault(),t.stopPropagation(),pe(h=>h+500));return}if(u==="s"){t.preventDefault(),t.stopPropagation(),Y(h=>h==="tbc"?"all":h==="all"?"done":"tbc");return}if(u==="p"&&f){t.preventDefault(),t.stopPropagation(),Z(h=>!h);return}if(u==="h"){t.preventDefault(),t.stopPropagation(),Ge(h=>!h);return}if(u==="e"){t.preventDefault(),t.stopPropagation(),st({}),Vt(h=>h==="expanded"?"collapsed":"expanded");return}if(u==="i"&&m()==="sessions"){t.preventDefault(),t.stopPropagation(),Ut(h=>!h);return}if(u==="g"&&T().size>0){t.preventDefault(),t.stopPropagation(),It();return}if(u==="m"&&T().size>0){t.preventDefault(),t.stopPropagation(),F([...T()],!0),R(new Set);return}if(u==="t"&&T().size>0){t.preventDefault(),t.stopPropagation(),F([...T()],!1),R(new Set);return}if(u==="c"){if(m()==="bookmarks"){const h=De()??((c=H()[0])==null?void 0:c.id),P=H().find(C=>C.id===h);P&&(t.preventDefault(),t.stopPropagation(),le(P));return}if(m()==="openTabs"&&T().size>0){t.preventDefault(),t.stopPropagation();const h=T();for(const P of Q())h.has(P.session.id)&&l.tabs.close(P.tabKey);R(new Set);return}}if((u==="="||u==="+")&&m()==="bookmarks"){const h=De()??((y=H()[0])==null?void 0:y.id),P=H().find(C=>C.id===h);P&&(t.preventDefault(),t.stopPropagation(),xe(P.id,X()));return}if(u==="0"&&T().size>0){t.preventDefault(),t.stopPropagation(),R(new Set);return}}if(t.key==="F2"&&m()==="bookmarks"){const u=De()??((v=H()[0])==null?void 0:v.id),h=H().find(P=>P.id===u);h&&(t.preventDefault(),t.stopPropagation(),Me(h.id),yt(h.name));return}if(t.key==="Delete"&&!s&&m()==="bookmarks"){const u=De()??((z=H()[0])==null?void 0:z.id),h=H().find(P=>P.id===u);h&&(t.preventDefault(),t.stopPropagation(),l.stores.bookmarks.update(P=>{P.groups=P.groups.filter(C=>C.id!==h.id)}));return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="a"&&!s){const u=Ee();u.length>0&&(t.preventDefault(),t.stopPropagation(),at(u));return}if(t.key==="PageDown"){if(w){t.preventDefault(),t.stopPropagation();const u=Math.max(100,w.clientHeight-40);w.scrollTop=Math.min(w.scrollHeight-w.clientHeight,w.scrollTop+u),He="down";const h=document.activeElement;h&&(h.tagName==="INPUT"||h.tagName==="TEXTAREA")&&w.focus({preventScroll:!0})}return}if(t.key==="PageUp"){if(w){t.preventDefault(),t.stopPropagation();const u=Math.max(100,w.clientHeight-40);w.scrollTop=Math.max(0,w.scrollTop-u),He="up";const h=document.activeElement;h&&(h.tagName==="INPUT"||h.tagName==="TEXTAREA")&&w.focus({preventScroll:!0})}return}if(t.key==="ArrowDown"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="n"){t.preventDefault(),t.stopPropagation(),sn(1);return}if(t.key==="ArrowUp"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="p"){t.preventDefault(),t.stopPropagation(),sn(-1);return}if(t.key==="Home"&&!s){const u=Ee();u.length>0&&(t.preventDefault(),t.stopPropagation(),Ie(u[0]),(A=w==null?void 0:w.querySelector(`[data-session-id="${u[0]}"]`))==null||A.scrollIntoView({block:"nearest"}));return}if(t.key==="End"&&!s){const u=Ee();if(u.length>0){t.preventDefault(),t.stopPropagation();const h=u[u.length-1];Ie(h),(I=w==null?void 0:w.querySelector(`[data-session-id="${h}"]`))==null||I.scrollIntoView({block:"nearest"})}return}if(t.code==="Space"&&(!s||t.ctrlKey||t.metaKey)){if(m()==="sessions"||m()==="openTabs"){const u=_e()??Ee()[0];u&&(t.preventDefault(),t.stopPropagation(),Xe(u,t.shiftKey))}return}if(t.key==="Enter"&&!t.isComposing){if(t.preventDefault(),t.stopPropagation(),m()==="bookmarks"){const u=De()??((W=H()[0])==null?void 0:W.id),h=H().find(P=>P.id===u);h&&(U(h.sessions,t.shiftKey),$.close());return}if(T().size>0)_t();else if(m()==="openTabs"){const u=_e()??Ee()[0],h=Q().find(P=>P.session.id===u);h&&(l.tabs.focus(h.tabKey),$.close())}else $t()}}};return document.addEventListener("keydown",on,!0),o.onCleanup(()=>document.removeEventListener("keydown",on,!0)),e.createComponent(n.Dialog,{title:"All sessions, prompts & tab groups",description:"Browse YY/MM/DD history, mark Done/TBC, find unfinished sessions with an LLM, or right-click multi-selected tabs to bookmark into Chrome-style groups.",size:"x-large",get footer(){return(()=>{var t=_s(),a=t.firstChild,p=a.nextSibling;return e.insert(p,e.createComponent(o.Show,{get when(){return m()==="sessions"},get children(){return e.createComponent(n.Button,{variant:"ghost",icon:"comment",onClick:()=>Ut(x=>!x),get children(){return[e.memo(()=>ft()?"Hide prompts":"Inspect prompts"),$s()]}})}}),null),e.insert(p,e.createComponent(n.Button,{variant:"neutral",icon:"close",get onClick(){return $.close},get children(){return["Close",Pt()]}}),null),e.insert(p,e.createComponent(o.Show,{get when(){return T().size>0},get fallback(){return e.createComponent(o.Show,{get when(){return m()==="sessions"},get children(){return e.createComponent(n.Button,{variant:"contrast",icon:"arrow-up-right",get disabled(){return!Ve()},onClick:()=>$t(),get children(){return["Open session",Oe()]}})}})},get children(){return e.createComponent(n.Button,{variant:"contrast",icon:"arrow-up-right",onClick:_t,get children(){return["Open ",e.memo(()=>T().size)," selected",Oe()]}})}}),null),t})()},get children(){var t=Ss(),a=t.firstChild,p=a.firstChild,x=Ye;return typeof x=="function"?e.use(x,t):Ye=t,e.insert(p,e.createComponent(n.Button,{size:"small",get variant(){return m()==="sessions"?"contrast":"ghost"},icon:"calendar",onClick:()=>{R(new Set),D("sessions")},get children(){return["Sessions (YY/MM/DD)",ss()]}}),null),e.insert(p,e.createComponent(n.Button,{size:"small",get variant(){return m()==="openTabs"?"contrast":"ghost"},icon:"sessions-stack",onClick:()=>{R(new Set),D("openTabs")},get children(){return["Open tabs (",e.memo(()=>Q().length),")",os()]}}),null),e.insert(p,e.createComponent(n.Button,{size:"small",get variant(){return m()==="bookmarks"?"contrast":"ghost"},icon:"pin",onClick:()=>{R(new Set),D("bookmarks")},get children(){return["Bookmarked tab groups (",e.memo(()=>H().length),")",rs()]}}),null),e.insert(a,e.createComponent(n.Button,{size:"small",variant:"neutral",icon:"plus",onClick:()=>ot(X()),get children(){return["Bookmark all open (",e.memo(()=>X().length),")",is()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return Xt()},keyed:!0,children:s=>(()=>{var d=Is(),i=d.firstChild,c=i.firstChild,y=c.nextSibling;y.nextSibling;var v=i.nextSibling;return e.insert(i,()=>s.sessions.length,y),e.insert(v,e.createComponent(n.TextInput,{label:"Tab group name",placeholder:"Group name (e.g. vedAH-svara)",get value(){return s.name},onInput:z=>Ke(A=>A?{...A,name:z}:null),onSubmit:z=>{var A;ye(z,s.sessions)&&((A=s.onSaved)==null||A.call(s),Ke(null))},autofocus:!0})),e.insert(d,e.createComponent(n.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!s.name.trim()},onClick:()=>{var z;ye(s.name,s.sessions)&&((z=s.onSaved)==null||z.call(s),Ke(null))},get children(){return["Save group",Oe()]}}),null),e.insert(d,e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Ke(null),get children(){return["Cancel",Pt()]}}),null),d})()}),null),e.insert(t,e.createComponent(o.Show,{get when(){return m()==="sessions"},get children(){return[(()=>{var s=us(),d=s.firstChild,i=d.nextSibling;return e.insert(d,e.createComponent(n.TextInput,{label:"Search sessions and prompts",placeholder:"Search titles, prompts, folder, or ses_... ID (Ctrl+F)",type:"search",get value(){return E()},onInput:c=>{st({}),pe(500),j(c)},autofocus:!0})),e.insert(i,e.createComponent(n.Button,{size:"small",get variant(){return $e()?"contrast":"neutral"},icon:"bolt",get busy(){return Mn()},onClick:()=>void en(),get children(){return["Find unfinished (LLM)",yn()]}}),null),e.insert(i,e.createComponent(n.Button,{size:"small",get variant(){return M()==="tbc"?"contrast":"neutral"},icon:"checklist",onClick:()=>Y(c=>c==="tbc"?"all":c==="all"?"done":"tbc"),get children(){return[e.memo(()=>e.memo(()=>M()==="tbc")()?"Status: TBC only":M()==="done"?"Status: Done only":"Status: All"),as()]}}),null),e.insert(i,e.createComponent(o.Show,{when:f,get children(){return e.createComponent(n.Button,{size:"small",get variant(){return G()?"contrast":"neutral"},icon:"folder",onClick:()=>Z(c=>!c),get children(){return[e.memo(()=>G()?"Current folder":"All projects"),ls()]}})}}),null),e.insert(i,e.createComponent(n.Button,{size:"small",get variant(){return Se()?"contrast":"neutral"},icon:"archive",onClick:()=>Ge(c=>!c),get children(){return[e.memo(()=>Se()?"Archived: shown":"Archived: hidden"),cs()]}}),null),e.insert(i,e.createComponent(n.Button,{size:"small",variant:"ghost",get icon(){return vt()==="expanded"?"collapse":"expand"},onClick:()=>{st({}),Vt(c=>c==="expanded"?"collapsed":"expanded")},get children(){return[e.memo(()=>vt()==="expanded"?"Collapse all":"Expand all"),ps()]}}),null),e.insert(i,e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"refresh",get busy(){return Kn()},onClick:()=>void Zt(),get children(){return["Refresh",ds()]}}),null),s})(),e.createComponent(o.Show,{get when(){return $e()},children:s=>(()=>{var d=Ds(),i=d.firstChild,c=i.firstChild,y=c.nextSibling,v=y.nextSibling,z=v.nextSibling,A=z.nextSibling,I=A.nextSibling;return I.nextSibling,e.insert(y,()=>s().reasons.size),e.insert(i,()=>s().scanned,z),e.insert(i,()=>s().model,I),e.insert(d,e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>gt(null),get children(){return["Clear LLM filter",yn()]}}),null),d})()}),e.createComponent(o.Show,{get when(){return T().size>0},get children(){var s=hs(),d=s.firstChild,i=d.firstChild;return e.insert(i,()=>T().size),e.insert(s,e.createComponent(n.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:_t,get children(){return["Open ",e.memo(()=>T().size)," selected",Oe()]}}),null),e.insert(s,e.createComponent(n.Button,{size:"small",variant:"neutral",icon:"pin",onClick:It,get children(){return["Bookmark as group",xn()]}}),null),e.insert(s,e.createComponent(n.Button,{size:"small",variant:"neutral",icon:"circle-check",onClick:()=>{F([...T()],!0),R(new Set)},get children(){return["Mark Done",ms()]}}),null),e.insert(s,e.createComponent(n.Button,{size:"small",variant:"neutral",icon:"clock",onClick:()=>{F([...T()],!1),R(new Set)},get children(){return["Mark TBC",gs()]}}),null),e.insert(s,e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>R(new Set),get children(){return["Clear",wn()]}}),null),s}}),(()=>{var s=fs(),d=s.firstChild,i=d.nextSibling;return e.insert(d,e.createComponent(o.Show,{get when(){return oe()},fallback:"Indexing sessions…",children:c=>`Showing ${c().items.length} of ${c().total} matches (${c().indexedSessions} sessions · ${c().indexedPrompts} user prompts · ${J().size} marked done)`})),e.insert(i,e.createComponent(o.Show,{get when(){return Le().length>0},get children(){return e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>at(Le().map(c=>c.sessionId)),get children(){return[e.memo(()=>Le().every(c=>T().has(c.sessionId))?"Unselect visible":"Select visible"),Cn()]}})}}),null),e.insert(i,e.createComponent(o.Show,{get when(){return Be()},get children(){return e.createComponent(n.Loader,{size:"small"})}}),null),s})(),e.createComponent(o.Show,{get when(){return Ln()},children:s=>(()=>{var d=zs();return d.firstChild,e.insert(d,s,null),d})()}),(()=>{var s=xs(),d=s.firstChild,i=w;return typeof i=="function"?e.use(i,d):w=d,e.insert(d,e.createComponent(o.Show,{get when(){return!Be()||he().length>0},get fallback(){return(()=>{var c=_n();return e.insert(c,e.createComponent(n.Loader,{size:"normal"})),c})()},get children(){return e.createComponent(o.Show,{get when(){return he().length>0},get fallback(){return As()},get children(){return[e.createComponent(o.For,{get each(){return xt()},children:c=>{const y=()=>ze(c.key);return(()=>{var v=In(),z=v.firstChild,A=z.firstChild,I=A.firstChild,W=I.firstChild,u=I.nextSibling,h=u.nextSibling;return A.$$click=()=>wt(c.key),e.insert(A,e.createComponent(n.Icon,{get name(){return y()?"chevron-down":"chevron-right"},size:"small"}),I),e.insert(I,()=>c.yy,W),e.insert(u,()=>c.fullYear),e.insert(h,()=>c.count),e.insert(v,e.createComponent(o.Show,{get when(){return y()},get children(){var P=Tt();return e.insert(P,e.createComponent(o.For,{get each(){return c.months},children:C=>{const O=()=>ze(C.key);return(()=>{var q=In(),V=q.firstChild,k=V.firstChild,N=k.firstChild,ee=N.firstChild,de=N.nextSibling,lt=de.nextSibling;return k.$$click=()=>wt(C.key),e.insert(k,e.createComponent(n.Icon,{get name(){return O()?"chevron-down":"chevron-right"},size:"small"}),N),e.insert(N,()=>C.key,ee),e.insert(de,()=>C.monthName),e.insert(lt,()=>C.count),e.insert(q,e.createComponent(o.Show,{get when(){return O()},get children(){var rn=Tt();return e.insert(rn,e.createComponent(o.For,{get each(){return C.days},children:ue=>{const an=()=>ze(ue.key),Dt=()=>ue.items.map(Je=>Je.sessionId);return(()=>{var Je=Ps(),Nn=Je.firstChild,ct=Nn.firstChild,zt=ct.nextSibling,At=zt.firstChild,ln=At.nextSibling,Gn=ln.nextSibling;return ct.addEventListener("change",()=>at(Dt())),zt.$$click=()=>wt(ue.key),e.insert(zt,e.createComponent(n.Icon,{get name(){return an()?"chevron-down":"chevron-right"},size:"small"}),At),e.insert(At,()=>ue.key),e.insert(ln,()=>ue.weekday),e.insert(Gn,()=>ue.items.length),e.insert(Je,e.createComponent(o.Show,{get when(){return an()},get children(){var pt=Tt();return e.insert(pt,e.createComponent(o.For,{get each(){return ue.items},children:B=>{const fe=()=>Qt(B.sessionId),cn=()=>Bn(B.lastModel),Qe=()=>ne(B.sessionId),Un=()=>{var re;return(re=$e())==null?void 0:re.reasons.get(B.sessionId)},Yn=()=>({server:K(),id:B.sessionId,title:B.title,directory:B.directory});return(()=>{var re=Fs(),pn=re.firstChild,dn=pn.firstChild,dt=pn.nextSibling,un=dt.firstChild,Re=un.firstChild,We=Re.firstChild,Hn=Re.nextSibling,ie=un.nextSibling,mn=ie.firstChild,be=mn.nextSibling,Vn=be.firstChild,Xn=dt.nextSibling,Ze=Xn.firstChild,gn=Ze.firstChild;return re.$$contextmenu=b=>tn(b,Yn()),re.addEventListener("mouseenter",()=>Ie(B.sessionId)),dn.$$click=b=>{b.stopPropagation(),Xe(B.sessionId,b.shiftKey)},dt.$$click=b=>{if(b.shiftKey||b.ctrlKey||b.metaKey){b.preventDefault(),Xe(B.sessionId,b.shiftKey);return}$t(B)},e.insert(Re,e.createComponent(o.Show,{get when(){return fe()==="running"},get children(){var b=Dn();return b.firstChild,e.insert(b,e.createComponent(n.Icon,{name:"bolt",size:"small"}),null),b}}),We),e.insert(Re,e.createComponent(o.Show,{get when(){return fe()==="attention"},get children(){var b=Ts();return b.firstChild,e.insert(b,e.createComponent(n.Icon,{name:"circle-exclamation",size:"small"}),null),b}}),We),e.insert(Re,e.createComponent(o.Show,{get when(){return fe()==="focused"},get children(){var b=zn();return b.firstChild,e.insert(b,e.createComponent(n.Icon,{name:"status-active",size:"small"}),null),b}}),We),e.insert(Re,e.createComponent(o.Show,{get when(){return fe()==="open"},get children(){var b=Bs();return b.firstChild,e.insert(b,e.createComponent(n.Icon,{name:"eye",size:"small"}),null),b}}),We),e.insert(We,()=>B.title),e.insert(Hn,()=>Kt(B.timeUpdated)),e.insert(mn,()=>Mt(B.directory)),e.insert(ie,e.createComponent(o.Show,{get when(){return fe()==="running"},get children(){return Ks()}}),be),e.insert(ie,e.createComponent(o.Show,{get when(){return fe()==="attention"},get children(){return Ms()}}),be),e.insert(ie,e.createComponent(o.Show,{get when(){return fe()==="focused"},get children(){return An()}}),be),e.insert(ie,e.createComponent(o.Show,{get when(){return fe()==="open"},get children(){return Ls()}}),be),e.insert(ie,e.createComponent(o.Show,{get when(){return Un()},children:b=>(()=>{var qe=js();return qe.firstChild,e.insert(qe,b,null),qe})()}),be),e.insert(ie,e.createComponent(o.Show,{get when(){return cn()},get children(){var b=Pn();return e.insert(b,cn),e.effect(()=>e.setAttribute(b,"title",B.lastModel)),b}}),be),e.insert(be,()=>B.promptCount,Vn),e.insert(ie,e.createComponent(o.Show,{get when(){return B.matchSource!=="browse"},get children(){var b=Es();return b.firstChild,e.insert(b,()=>B.matchSource,null),b}}),null),e.insert(ie,e.createComponent(o.Show,{get when(){return B.archived},get children(){return Rs()}}),null),e.insert(ie,e.createComponent(o.Show,{get when(){return B.outcome==="failed"},get children(){return qs()}}),null),e.insert(dt,e.createComponent(o.Show,{get when(){return B.snippet},get children(){var b=Os();return e.insert(b,()=>B.snippet),b}}),null),Ze.$$click=b=>{b.stopPropagation(),F([B.sessionId],!Qe())},e.insert(Ze,e.createComponent(n.Icon,{get name(){return Qe()?"circle-check":"clock"},size:"small"}),gn),e.insert(gn,()=>Qe()?"Done":"TBC"),e.effect(b=>{var kn;var qe=B.sessionId,hn=((kn=Ve())==null?void 0:kn.sessionId)===B.sessionId?"true":"false",fn=T().has(B.sessionId)?"true":"false",bn=`oss-status-btn ${Qe()?"oss-status-done":""}`,vn=Qe()?"Marked Done — click to set To be continued":"To be continued — click to mark Done";return qe!==b.e&&e.setAttribute(re,"data-session-id",b.e=qe),hn!==b.t&&e.setAttribute(re,"data-active",b.t=hn),fn!==b.a&&e.setAttribute(re,"data-checked",b.a=fn),bn!==b.o&&e.className(Ze,b.o=bn),vn!==b.i&&e.setAttribute(Ze,"title",b.i=vn),b},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),e.effect(()=>dn.checked=T().has(B.sessionId)),re})()}})),pt}}),null),e.effect(()=>e.setAttribute(ct,"title",`Select all ${ue.items.length} sessions on ${ue.key}`)),e.effect(()=>ct.checked=Dt().length>0&&Dt().every(pt=>T().has(pt))),Je})()}})),rn}}),null),q})()}})),P}}),null),v})()}}),e.createComponent(o.Show,{get when(){var c;return(((c=oe())==null?void 0:c.total)??0)>he().length},get children(){var c=vs();return e.insert(c,e.createComponent(n.Button,{size:"small",variant:"neutral",icon:"arrow-down-to-line",onClick:()=>pe(y=>y+500),get children(){return["Load 500 more (",e.memo(()=>{var y;return(((y=oe())==null?void 0:y.total)??0)-he().length})," remaining)",bs()]}})),c}})]}})}})),e.insert(s,e.createComponent(o.Show,{get when(){return ft()},get children(){var c=ys(),y=c.firstChild;return e.insert(y,()=>{var v;return((v=Ve())==null?void 0:v.title)??"Prompts"}),e.insert(c,e.createComponent(o.Show,{get when(){return!Rn()},get fallback(){return(()=>{var v=_n();return e.insert(v,e.createComponent(n.Loader,{size:"small"})),v})()},get children(){var v=ks();return e.insert(v,e.createComponent(o.Show,{get when(){return Ht().length>0},get fallback(){return Ns()},get children(){return e.createComponent(o.For,{get each(){return Ht()},children:z=>(()=>{var A=Gs(),I=A.firstChild,W=I.nextSibling;return e.insert(I,()=>Kt(z.timeCreated)),e.insert(W,()=>z.text),A})()})}})),v}}),null),c}}),null),s})()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return m()==="openTabs"},get children(){return[(()=>{var s=ws();return s.firstChild,e.insert(s,e.createComponent(o.Show,{get when(){return Q().length>0},get children(){return e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>at(Q().map(d=>d.session.id)),get children(){return[e.memo(()=>Q().every(d=>T().has(d.session.id))?"Unselect all":"Select all"),Cn()]}})}}),null),s})(),e.createComponent(o.Show,{get when(){return T().size>0},get children(){var s=Cs(),d=s.firstChild,i=d.firstChild;return e.insert(i,()=>T().size),e.insert(s,e.createComponent(n.Button,{size:"small",variant:"contrast",icon:"pin",onClick:It,get children(){return["Bookmark to new group…",xn()]}}),null),e.insert(s,e.createComponent(n.Button,{size:"small",variant:"danger",icon:"close",onClick:()=>{const c=T();for(const y of Q())c.has(y.session.id)&&l.tabs.close(y.tabKey);R(new Set)},get children(){return["Close selected tabs",Sn()]}}),null),e.insert(s,e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"close-small",onClick:()=>R(new Set),get children(){return["Clear",wn()]}}),null),s}}),(()=>{var s=$n(),d=w;return typeof d=="function"?e.use(d,s):w=s,e.insert(s,e.createComponent(o.Show,{get when(){return Q().length>0},get fallback(){return Us()},get children(){return e.createComponent(o.For,{get each(){return Q()},children:i=>{const c=()=>Qt(i.session.id),y=()=>ne(i.session.id);return(()=>{var v=Ys(),z=v.firstChild,A=z.firstChild,I=z.nextSibling,W=I.firstChild,u=W.firstChild,h=u.firstChild,P=W.nextSibling,C=P.firstChild,O=I.nextSibling,q=O.firstChild,V=q.firstChild;return v.$$contextmenu=k=>tn(k,i.session,i.tabKey),v.addEventListener("mouseenter",()=>Ie(i.session.id)),A.$$click=k=>{k.stopPropagation(),Xe(i.session.id,k.shiftKey)},I.$$click=k=>{if(k.shiftKey||k.ctrlKey||k.metaKey){k.preventDefault(),Xe(i.session.id,k.shiftKey);return}l.tabs.focus(i.tabKey),$.close()},e.insert(u,e.createComponent(o.Show,{get when(){return c()==="running"},get children(){var k=Dn();return k.firstChild,e.insert(k,e.createComponent(n.Icon,{name:"bolt",size:"small"}),null),k}}),h),e.insert(u,e.createComponent(o.Show,{get when(){return i.active},get children(){var k=zn();return k.firstChild,e.insert(k,e.createComponent(n.Icon,{name:"status-active",size:"small"}),null),k}}),h),e.insert(h,()=>i.session.title),e.insert(C,()=>Mt(i.session.directory)),e.insert(P,e.createComponent(o.Show,{get when(){return i.active},get children(){return An()}}),null),e.insert(P,e.createComponent(o.Show,{get when(){return i.lastModel},get children(){var k=Pn();return e.insert(k,()=>Bn(i.lastModel)),e.effect(()=>e.setAttribute(k,"title",i.lastModel)),k}}),null),q.$$click=k=>{k.stopPropagation(),F([i.session.id],!y())},e.insert(q,e.createComponent(n.Icon,{get name(){return y()?"circle-check":"clock"},size:"small"}),V),e.insert(V,()=>y()?"Done":"TBC"),e.effect(k=>{var N=i.session.id,ee=_e()===i.session.id?"true":"false",de=T().has(i.session.id)?"true":"false",lt=`oss-status-btn ${y()?"oss-status-done":""}`;return N!==k.e&&e.setAttribute(v,"data-session-id",k.e=N),ee!==k.t&&e.setAttribute(v,"data-active",k.t=ee),de!==k.a&&e.setAttribute(v,"data-checked",k.a=de),lt!==k.o&&e.className(q,k.o=lt),k},{e:void 0,t:void 0,a:void 0,o:void 0}),e.effect(()=>A.checked=T().has(i.session.id)),v})()}})}})),s})()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return m()==="bookmarks"},get children(){var s=$n(),d=w;return typeof d=="function"?e.use(d,s):w=s,e.insert(s,e.createComponent(o.Show,{get when(){return H().length>0},get fallback(){return Hs()},get children(){return e.createComponent(o.For,{get each(){return H()},children:i=>(()=>{var c=Zs(),y=c.firstChild,v=y.firstChild,z=v.firstChild,A=z.nextSibling,I=A.nextSibling,W=I.firstChild,u=I.nextSibling,h=v.nextSibling,P=y.nextSibling;return c.addEventListener("mouseenter",()=>ht(i.id)),z.$$click=()=>{l.stores.bookmarks.update(C=>{const O=C.groups.find(q=>q.id===i.id);O&&(O.color=no(O.color))})},e.insert(A,()=>i.name),e.insert(I,()=>i.sessions.length,W),e.insert(u,()=>Kt(i.updatedAt)),e.insert(h,e.createComponent(n.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:()=>{U(i.sessions,!1),$.close()},get children(){return["Open all",Oe()]}}),null),e.insert(h,e.createComponent(n.Button,{size:"small",variant:"neutral",icon:"repeat",onClick:()=>{U(i.sessions,!0),$.close()},get children(){return["Replace open tabs",Vs()]}}),null),e.insert(h,e.createComponent(n.Button,{size:"small",variant:"neutral",icon:"close",get disabled(){return ke(i.sessions)===0},onClick:()=>le(i),get children(){return["Close group (",e.memo(()=>ke(i.sessions)),")",Sn()]}}),null),e.insert(h,e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"plus",onClick:()=>xe(i.id,X()),get children(){return["Add open tabs",Xs()]}}),null),e.insert(h,e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"pencil-line",onClick:()=>{Me(i.id),yt(i.name)},get children(){return["Rename",Js()]}}),null),e.insert(h,e.createComponent(n.Button,{size:"small",variant:"danger",icon:"trash",onClick:()=>{l.stores.bookmarks.update(C=>{C.groups=C.groups.filter(O=>O.id!==i.id)})},get children(){return["Delete",Qs()]}}),null),e.insert(c,e.createComponent(o.Show,{get when(){return Jt()===i.id},get children(){var C=Ws(),O=C.firstChild;return e.insert(O,e.createComponent(n.TextInput,{label:"New group name",get value(){return kt()},onInput:yt,onSubmit:q=>{const V=q.trim();V&&(l.stores.bookmarks.update(k=>{const N=k.groups.find(ee=>ee.id===i.id);N&&(N.name=V,N.updatedAt=Date.now())}),Me(null))},autofocus:!0})),e.insert(C,e.createComponent(n.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!kt().trim()},onClick:()=>{const q=kt().trim();q&&(l.stores.bookmarks.update(V=>{const k=V.groups.find(N=>N.id===i.id);k&&(k.name=q,k.updatedAt=Date.now())}),Me(null))},get children(){return["Save",Oe()]}}),null),e.insert(C,e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Me(null),get children(){return["Cancel",Pt()]}}),null),C}}),P),e.insert(P,e.createComponent(o.For,{get each(){return i.sessions},children:C=>(()=>{var O=eo(),q=O.firstChild,V=q.firstChild,k=V.nextSibling;return q.$$click=()=>{U([C],!1),$.close()},e.insert(V,()=>C.title),e.insert(k,()=>Mt(C.directory)),e.insert(O,e.createComponent(n.IconButton,{icon:"close-small",label:"Remove from group",size:"small",variant:"ghost",onClick:()=>{l.stores.bookmarks.update(N=>{const ee=N.groups.find(de=>de.id===i.id);ee&&(ee.sessions=ee.sessions.filter(de=>de.id!==C.id),ee.updatedAt=Date.now())})}}),null),O})()})),e.effect(C=>{var N;var O=i.id,q=(De()??((N=H()[0])==null?void 0:N.id))===i.id?"true":"false",V=Bt(i.color),k=Bt(i.color);return O!==C.e&&e.setAttribute(c,"data-group-id",C.e=O),q!==C.t&&e.setAttribute(c,"data-active",C.t=q),V!==C.a&&e.setStyleProperty(z,"background",C.a=V),k!==C.o&&e.setStyleProperty(P,"border-left-color",C.o=k),C},{e:void 0,t:void 0,a:void 0,o:void 0}),c})()})}})),s}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return Fe()},keyed:!0,children:s=>Lt(s)}),null),t}})});Ce=_};l.add(te.Slot,{at:"window.bottom",render:()=>e.createComponent(o.Show,{get when(){return e.memo(()=>!l.dialogs.active())()?Fe():null},keyed:!0,children:r=>Lt(r)})}),l.add(te.Command,()=>({id:"search",title:"Search all sessions & prompts",description:"Full-text search across all past sessions, user prompts, and bookmarked tab groups",keywords:"history past sessions prompts search fts unfinished",section:"navigation",bind:"mod+shift+k",slash:{name:"history"},featured:!0,run:()=>Ne("sessions")})),l.add(te.Command,()=>({id:"bookmark-open-tabs",title:"Bookmark open sessions as tab group",description:"Save all currently open session tabs into a named Chrome-style tab group",keywords:"bookmark tab group save open sessions",section:"navigation",run:()=>Ne("bookmarks",X())})),l.add(te.Command,()=>({id:"open-bookmark-group",title:"Bookmarked tab groups (open or create)",description:"Open, create, rename, or manage saved Chrome-style tab groups",keywords:"bookmark tab group open create restore",section:"navigation",bind:"mod+shift+b",run:()=>{const r=l.stores.bookmarks.value.groups;Ne("bookmarks",r.length===0?X():void 0)}})),l.add(te.TitlebarItem,()=>({id:"search",icon:"magnifying-glass",label:we().size>0?`All sessions (${we().size} tabs)`:"All sessions",title:"Search all past sessions, prompts & bookmarked tab groups",run:()=>Ne(we().size>0?"openTabs":"sessions")}))}});e.delegateEvents(["contextmenu","click"]);exports.default=lo;
