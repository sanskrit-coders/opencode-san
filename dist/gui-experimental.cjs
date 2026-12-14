"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),K=require("effect"),s=require("solid-js"),Q=require("@opencode/plugin/gui"),En=require("@opencode/plugin/rpc"),it=En.Rpc.define({id:"opencode-san.session-search",methods:{search:{input:{type:"object",properties:{query:{type:"string"},directory:{type:"string"},includeArchived:{type:"boolean"},includeEphemeral:{type:"boolean"},onlySessionIds:{type:"array",items:{type:"string"}},excludeSessionIds:{type:"array",items:{type:"string"}},limit:{type:"integer"},offset:{type:"integer"}},required:["query"],additionalProperties:!1},output:{type:"object",properties:{total:{type:"integer"},indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},items:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},title:{type:"string"},directory:{type:"string"},timeCreated:{type:"integer"},timeUpdated:{type:"integer"},archived:{type:"boolean"},outcome:{type:"string"},lastModel:{type:"string"},matchSource:{type:"string"},snippet:{type:"string"},promptCount:{type:"integer"}},required:["sessionId","title","directory","timeCreated","timeUpdated","archived","outcome","lastModel","matchSource","snippet","promptCount"],additionalProperties:!1}}},required:["total","indexedSessions","indexedPrompts","items"],additionalProperties:!1}},prompts:{input:{type:"object",properties:{sessionId:{type:"string"}},required:["sessionId"],additionalProperties:!1},output:{type:"object",properties:{sessionId:{type:"string"},prompts:{type:"array",items:{type:"object",properties:{messageId:{type:"string"},timeCreated:{type:"integer"},text:{type:"string"}},required:["messageId","timeCreated","text"],additionalProperties:!1}}},required:["sessionId","prompts"],additionalProperties:!1}},refresh:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},syncedMs:{type:"integer"}},required:["indexedSessions","indexedPrompts","syncedMs"],additionalProperties:!1}},findUnfinished:{input:{type:"object",properties:{excludeSessionIds:{type:"array",items:{type:"string"}},directory:{type:"string"},includeArchived:{type:"boolean"},limit:{type:"integer"}},additionalProperties:!1},output:{type:"object",properties:{scanned:{type:"integer"},model:{type:"string"},matches:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},reason:{type:"string"}},required:["sessionId","reason"],additionalProperties:!1}}},required:["scanned","model","matches"],additionalProperties:!1}}},events:{}});var On=e.template("<div class=oss-ctx-sep>"),qn=e.template("<div class=oss-ctx-label>Add to tab group"),Rn=e.template("<button type=button class=oss-ctx-item><span>Open "),jn=e.template("<button type=button class=oss-ctx-item><span>Close <!> open tab(s)"),Fn=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label> <!> selected</div><button type=button class=oss-ctx-item><span>Bookmark to new tab group…</span></button><div class=oss-ctx-sep></div><button type=button class=oss-ctx-item><span>"),Yn=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px;overflow:hidden><span class=oss-dot></span><span style=overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span></span><span style=opacity:0.6;font-size:11px>"),Gn=e.template("<div class=oss-toolbar><div class=oss-search-wrap></div><div class=oss-controls>"),Nn=e.template("<div class=oss-bulk-bar><span><strong></strong> selected (right-click any row for tab groups)"),Un=e.template("<div class=oss-meta-bar><span></span><div style=display:flex;align-items:center;gap:8px>"),Hn=e.template("<div class=oss-footer-row>"),Vn=e.template("<div class=oss-preview-list>"),Xn=e.template("<div class=oss-preview><div style=font-size:12px;font-weight:600>"),Jn=e.template("<div class=oss-body><div class=oss-list tabindex=-1>"),Qn=e.template("<div class=oss-meta-bar><span>Select multiple open tabs (checkbox, Shift+click, or Ctrl+click) and <strong>right-click</strong> to bookmark to a tab group."),Wn=e.template("<div class=oss-bulk-bar><span><strong></strong> tab(s) selected"),dn=e.template("<div class=oss-list tabindex=-1>"),Zn=e.template("<div class=oss-root><div class=oss-nav-tabs><div class=oss-nav-pills>"),es=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><span style=font-size:12px;opacity:0.68>↑/↓ navigate · Space toggle checkbox · Enter open · Ctrl+F find · Esc clear</span><div style=display:flex;gap:8px>"),ts=e.template("<div class=oss-inline-box><span style=font-size:12.5px;font-weight:600>Save <!> session(s) as group:</span><div class=oss-inline-input-wrap>"),ns=e.template("<div class=oss-llm-bar><span>LLM filter active: <strong></strong> unfinished out of <!> checked (<!>)"),ss=e.template("<div class=oss-empty>Failed: "),pn=e.template("<div class=oss-empty>"),os=e.template("<div class=oss-empty>No sessions matched the current filter."),kt=e.template("<div class=oss-tree-children>"),un=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label>/</span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),rs=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><input type=checkbox class=oss-check><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label></span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),mn=e.template('<span class=oss-active-icon title="Running right now"><span class="oss-dot oss-dot-running">'),is=e.template('<span class=oss-active-icon title="Needs approval or input"><span class="oss-dot oss-dot-attention">'),hn=e.template('<span class=oss-active-icon title="Current active tab"><span class="oss-dot oss-dot-open">'),as=e.template('<span class=oss-active-icon title="Open in a tab"><span class="oss-dot oss-dot-open">'),ls=e.template('<span class="oss-badge oss-badge-running">running'),cs=e.template('<span class="oss-badge oss-badge-attention">needs input'),gn=e.template('<span class="oss-badge oss-badge-open">current tab'),ds=e.template('<span class="oss-badge oss-badge-open">open tab'),fn=e.template('<span class="oss-badge oss-badge-model">'),ps=e.template("<span class=oss-badge>matched: "),us=e.template("<span class=oss-badge>archived"),ms=e.template("<span class=oss-badge>failed"),hs=e.template("<div class=oss-snippet>"),gs=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div><span class=oss-row-date></span></div><div class=oss-row-sub><span class=oss-dir></span><span class=oss-badge> prompts</span></div></button><div class=oss-row-actions><button type=button><span>"),fs=e.template('<span class="oss-badge oss-badge-llm">LLM: '),bs=e.template("<div class=oss-empty>No user prompts recorded."),vs=e.template("<div class=oss-prompt-card><div class=oss-prompt-time></div><div>"),ys=e.template("<div class=oss-empty>No session tabs currently open."),xs=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div></div><div class=oss-row-sub><span class=oss-dir></span></div></button><div class=oss-row-actions><button type=button><span>"),ks=e.template('<div class=oss-empty>No bookmarked tab groups yet. Click "Bookmark all open" above, select multiple tabs on the tab bar (Ctrl/Shift+Click) and right-click, or select rows in Sessions / Open tabs.'),ws=e.template("<div class=oss-inline-box><div class=oss-inline-input-wrap>"),Cs=e.template('<div class=oss-group-card><div class=oss-group-hdr><div class=oss-group-title-row><button type=button class=oss-group-pill title="Cycle group color"></button><strong style=font-size:13.5px></strong><span class=oss-badge> sessions</span><span style=font-size:11px;opacity:0.6></span></div><div style=display:flex;gap:6px;flex-wrap:wrap></div></div><div class=oss-group-items>'),Ss=e.template("<div class=oss-group-item><button type=button class=oss-group-item-btn><span style=font-size:12.5px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span><span class=oss-dir style=font-size:11px;opacity:0.65>");const $s=`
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
`,ze=[{id:"blue",label:"Steel",hex:"#3b82f6"},{id:"green",label:"Sage",hex:"#22c55e"},{id:"orange",label:"Copper",hex:"#f97316"},{id:"purple",label:"Iris",hex:"#8b5cf6"},{id:"pink",label:"Rose",hex:"#ec4899"},{id:"amber",label:"Amber",hex:"#eab308"}];function wt(l){var I;return((I=ze.find(N=>N.id===l))==null?void 0:I.hex)??ze[0].hex}function _s(l){const I=ze.findIndex(N=>N.id===l);return ze[(I+1)%ze.length].id}const zs=K.Schema.Struct({server:K.Schema.String,id:K.Schema.String}),Is=K.Schema.Struct({server:K.Schema.String,id:K.Schema.String,title:K.Schema.String,directory:K.Schema.String}),Ds=K.Schema.Struct({id:K.Schema.String,name:K.Schema.String,color:K.Schema.String,updatedAt:K.Schema.Number,sessions:K.Schema.Array(Is)}),Ks=Q.Plugin.define({stores:{sessionTabs:Q.Store.global(K.Schema.Struct({open:K.Schema.Array(zs),activeId:K.Schema.String}),{open:[],activeId:""}),bookmarks:Q.Store.global(K.Schema.Struct({groups:K.Schema.Array(Ds)}),{groups:[]}),doneSessions:Q.Store.global(K.Schema.Struct({ids:K.Schema.Array(K.Schema.String)}),{ids:[]})}});function bn(l){return String(l).padStart(2,"0")}function Bs(l){const I=new Map;for(const W of l){const R=new Date(W.timeUpdated||W.timeCreated),pe=String(R.getFullYear()),oe=pe.slice(-2),j=bn(R.getMonth()+1),re=bn(R.getDate()),Z=oe,ie=`${oe}/${j}`,Ee=`${oe}/${j}/${re}`;let ae=I.get(Z);ae||(ae={yy:oe,fullYear:pe,months:new Map,count:0},I.set(Z,ae)),ae.count++;let U=ae.months.get(ie);if(!U){const me=R.toLocaleDateString(void 0,{month:"short"});U={mm:j,monthName:me,days:new Map,count:0},ae.months.set(ie,U)}U.count++;let ue=U.days.get(Ee);if(!ue){const me=R.toLocaleDateString(void 0,{weekday:"short"});ue={dd:re,weekday:me,items:[]},U.days.set(Ee,ue)}ue.items.push(W)}const N=[];for(const[W,R]of I){const pe=[];for(const[oe,j]of R.months){const re=[];for(const[Z,ie]of j.days)re.push({key:Z,dd:ie.dd,weekday:ie.weekday,items:ie.items});pe.push({key:oe,mm:j.mm,monthName:j.monthName,days:re,count:j.count})}N.push({key:W,yy:R.yy,fullYear:R.fullYear,months:pe,count:R.count})}return N}function Ct(l){if(!l)return"";const I=new Date(l),N=new Date;return I.getFullYear()===N.getFullYear()&&I.getMonth()===N.getMonth()&&I.getDate()===N.getDate()?I.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):I.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function St(l){return l.replace(/^\/home\/[^/]+/,"~")}function vn(l){if(!l)return"";const I=l.indexOf("/");return I>=0?l.slice(I+1):l}const Ms=Q.Plugin.define({...Ks,setup(l){l.add(Q.Style,$s);const I=()=>l.servers.list().find(i=>{var m;return(m=l.servers.get(i))==null?void 0:m.builtin})??"sidecar",N=s.createMemo(()=>new Set(l.stores.doneSessions.value.ids)),W=i=>N().has(i),R=(i,m)=>{i.length!==0&&l.stores.doneSessions.update(b=>{const n=new Set(b.ids);for(const C of i)m?n.add(C):n.delete(C);b.ids=[...n]})};let pe=!1,oe="";s.createEffect(()=>{if(!l.layout.ready()||!l.stores.sessionTabs.ready()||l.servers.list().length===0)return;const m=l.tabs.list();if(!pe){pe=!0;const k=l.stores.sessionTabs.value;if(k.open.length>0){const w=new Set(m.map($=>{var B;return(B=$.session)==null?void 0:B.id}).filter($=>!!$)),g=I();for(const $ of k.open){if(w.has($.id))continue;const B=l.servers.get($.server)?$.server:g;l.tabs.open({server:B,id:$.id},{focus:k.activeId===$.id})}return}}const b=[];let n="";for(const k of m)k.session&&(b.push({server:k.session.server.id,id:k.session.id}),k.active&&(n=k.session.id));const C=JSON.stringify({open:b,activeId:n});C!==oe&&(oe=C,l.stores.sessionTabs.set({open:b,activeId:n}))});const j=(i,m=!1)=>{if(i.length===0)return;const b=I();if(m){const n=new Set(i.map(C=>C.id));for(const C of l.tabs.list())C.session&&!n.has(C.session.id)&&l.tabs.close(C.key)}i.forEach((n,C)=>{const k=n.server&&l.servers.get(n.server)?n.server:b;l.tabs.open({server:k,id:n.id},{focus:C===i.length-1})})},re=i=>{var n,C,k,w,g;if(!i.session)return;const m=((n=l.servers.get(i.session.server.id))==null?void 0:n.data)??((C=l.servers.get(I()))==null?void 0:C.data),b=m==null?void 0:m.session.get(i.session.id);return{server:i.session.server.id,id:i.session.id,title:((k=b==null?void 0:b.title)==null?void 0:k.trim())||i.session.id,directory:((w=i.session.location)==null?void 0:w.directory)||((g=b==null?void 0:b.location)==null?void 0:g.directory)||""}},Z=()=>{const i=[],m=new Set;for(const b of l.tabs.list()){const n=re(b);!n||m.has(n.id)||(m.add(n.id),i.push(n))}return i},ie=i=>{if(i.length===0)return"Tab group";const m=new Set(i.map(b=>b.directory).filter(Boolean));if(m.size===1){const n=[...m][0].split("/").filter(Boolean).pop();if(n)return n}return i[0].title.slice(0,40)||"Tab group"},Ee=(i,m)=>{const b=i.trim();if(!b||m.length===0)return!1;const n=ze[l.stores.bookmarks.value.groups.length%ze.length].id,C={id:`grp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:b,color:n,updatedAt:Date.now(),sessions:m.map(k=>({...k}))};return l.stores.bookmarks.update(k=>{k.groups.unshift(C)}),l.toast.show({variant:"success",title:`Saved tab group "${C.name}"`,description:`${m.length} session${m.length===1?"":"s"}`}),!0},ae=(i,m)=>{if(m.length===0)return;let b="",n=0;l.stores.bookmarks.update(C=>{const k=C.groups.find(g=>g.id===i);if(!k)return;b=k.name;const w=new Set(k.sessions.map(g=>g.id));for(const g of m)w.has(g.id)||(k.sessions.push({...g}),w.add(g.id),n++);k.updatedAt=Date.now()}),b&&l.toast.show({variant:"success",title:`Updated "${b}"`,description:n>0?`Added ${n} session(s)`:"All selected sessions were already in this group"})},[U,ue]=s.createSignal(null);let me;const he=()=>ue(null),$t=i=>{const m=l.stores.bookmarks.value.groups,b=i.sessions.length,n=i.sessions.every(w=>W(w.id)),C=Math.min(i.x,Math.max(8,window.innerWidth-270)),k=Math.min(i.y,Math.max(8,window.innerHeight-320));return(()=>{var w=Fn(),g=w.firstChild,$=g.firstChild,B=$.nextSibling;B.nextSibling;var E=g.nextSibling;E.firstChild;var q=E.nextSibling,V=q.nextSibling,Ce=V.firstChild;w.$$contextmenu=D=>D.preventDefault();var Je=me;return typeof Je=="function"?e.use(Je,w):me=w,e.setStyleProperty(w,"left",`${C}px`),e.setStyleProperty(w,"top",`${k}px`),e.insert(g,b,$),e.insert(g,b===1?"session":"sessions",B),E.$$click=()=>{const D=i.sessions,F=i.onDone;he(),we&&Xe?Xe(D):qe("bookmarks",D),F==null||F()},e.insert(E,e.createComponent(l.ui.Icon,{name:"plus",size:"small"}),null),e.insert(w,e.createComponent(s.Show,{get when(){return m.length>0},get children(){return[On(),qn(),e.createComponent(s.For,{each:m,children:D=>(()=>{var F=Yn(),ee=F.firstChild,ge=ee.firstChild,le=ge.nextSibling,Re=ee.nextSibling;return F.$$click=()=>{var De;ae(D.id,i.sessions),(De=i.onDone)==null||De.call(i),he()},e.insert(le,()=>D.name),e.insert(Re,()=>D.sessions.length),e.effect(De=>e.setStyleProperty(ge,"background",wt(D.color))),F})()})]}}),q),e.insert(w,e.createComponent(s.Show,{get when(){return i.showOpenAction},get children(){var D=Rn(),F=D.firstChild;return F.firstChild,D.$$click=()=>{var ee;j(i.sessions,!1),(ee=i.onDone)==null||ee.call(i),he()},e.insert(F,b>1?`${b} sessions`:"session",null),D}}),V),e.insert(w,e.createComponent(s.Show,{get when(){return e.memo(()=>!!(i.showCloseTabsAction&&i.tabKeys))()&&i.tabKeys.length>0},get children(){var D=jn(),F=D.firstChild,ee=F.firstChild,ge=ee.nextSibling;return ge.nextSibling,D.$$click=()=>{var le;for(const Re of i.tabKeys??[])l.tabs.close(Re);(le=i.onDone)==null||le.call(i),he()},e.insert(F,()=>i.tabKeys.length,ge),D}}),V),V.$$click=()=>{R(i.sessions.map(D=>D.id),!n),he()},e.insert(Ce,n?"Mark as To be continued":"Mark as Done"),w})()},[ke,Ie]=s.createSignal(new Set);let Oe;s.createEffect(()=>{const i=ke();document.querySelectorAll("[data-titlebar-tab-slot][data-tab-key]").forEach(b=>{const n=b.dataset.tabKey;n&&i.has(n)?b.setAttribute("data-oss-tab-selected","true"):b.removeAttribute("data-oss-tab-selected")})});const _t=i=>{U()&&me&&!me.contains(i.target)&&he()},zt=i=>{var C,k,w;if(i.button!==0)return;const m=i.target,b=(C=m==null?void 0:m.closest)==null?void 0:C.call(m,"[data-titlebar-tab-slot][data-tab-key]");if(!b){ke().size>0&&!((k=m==null?void 0:m.closest)!=null&&k.call(m,".oss-ctx-menu"))&&Ie(new Set);return}const n=b.dataset.tabKey;if(n)if(i.ctrlKey||i.metaKey)i.preventDefault(),i.stopPropagation(),Ie(g=>{const $=new Set(g);return $.has(n)?$.delete(n):$.add(n),$}),Oe=n;else if(i.shiftKey){i.preventDefault(),i.stopPropagation();const g=l.tabs.list().map(q=>q.key),$=Oe??((w=l.tabs.list().find(q=>q.active))==null?void 0:w.key)??n,B=g.indexOf($),E=g.indexOf(n);if(B!==-1&&E!==-1){const[q,V]=B<=E?[B,E]:[E,B];Ie(new Set(g.slice(q,V+1)))}else Ie(new Set([n]));Oe=n}else ke().size>0&&Ie(new Set),Oe=n},It=i=>{var B;const m=i.target,b=(B=m==null?void 0:m.closest)==null?void 0:B.call(m,"[data-titlebar-tab-slot][data-tab-key]");if(!b)return;const n=b.dataset.tabKey;if(!n)return;const C=ke(),k=C.size>0&&C.has(n)?[...C]:i.ctrlKey||i.metaKey||i.shiftKey?[n]:[];if(k.length===0)return;const w=new Map(l.tabs.list().map(E=>[E.key,E])),g=[],$=[];for(const E of k){const q=w.get(E),V=q?re(q):void 0;V&&(g.push(V),$.push(E))}g.length!==0&&(i.preventDefault(),i.stopPropagation(),ue({x:i.clientX,y:i.clientY,sessions:g,tabKeys:$,showCloseTabsAction:!0,onDone:()=>Ie(new Set)}))},Dt=i=>{i.key==="Escape"&&U()&&he()};document.addEventListener("pointerdown",_t,!0),document.addEventListener("click",zt,!0),document.addEventListener("contextmenu",It,!0),document.addEventListener("keydown",Dt,!0),s.onCleanup(()=>{document.removeEventListener("pointerdown",_t,!0),document.removeEventListener("click",zt,!0),document.removeEventListener("contextmenu",It,!0),document.removeEventListener("keydown",Dt,!0)});let we,Xe;const qe=(i="sessions",m)=>{var k;we&&(we.close(),we=void 0);const b=(k=l.sessions.current())==null?void 0:k.directory,n=l.ui,C=l.dialogs.open(w=>{const[g,$]=s.createSignal(i),[B,E]=s.createSignal(""),[q,V]=s.createSignal(!1),[Ce,Je]=s.createSignal(!1),[D,F]=s.createSignal("tbc"),[ee,ge]=s.createSignal(500),[le,Re]=s.createSignal(null),[De,Kt]=s.createSignal(!0),[yn,Bt]=s.createSignal(!1),[xn,Mt]=s.createSignal(!1),[Ke,Tt]=s.createSignal(null),[kn,Qe]=s.createSignal(null),[fe,Be]=s.createSignal(void 0),[We,At]=s.createSignal(void 0),[A,G]=s.createSignal(new Set),[wn,Pt]=s.createSignal(void 0),[at,Cn]=s.createSignal(!1),[Sn,Lt]=s.createSignal(!1),[Et,lt]=s.createSignal([]),[$n,ct]=s.createSignal({}),[Ot,_n]=s.createSignal("auto"),[qt,Me]=s.createSignal(m&&m.length>0?{sessions:m,name:ie(m)}:null),[Rt,je]=s.createSignal(null),[dt,jt]=s.createSignal("");let Fe;const pt=(t,a)=>{if(t.length===0){l.toast.show({variant:"default",title:"No sessions selected to bookmark"});return}Me({sessions:t,name:ie(t),onSaved:a})};Xe=t=>{pt(t)},s.onCleanup(()=>{we===C&&(we=void 0),Xe=void 0});const zn=s.createMemo(()=>{var r;const t=l.servers.get(I()),a=t==null?void 0:t.data,u=new Set,y=new Set;if(a){for(const c of a.session.active())u.add(a.session.root(c));for(const c of a.session.permission.sessions())y.add(a.session.root(c));for(const c of a.session.form.sessions())y.add(a.session.root(c))}const o=new Set;let d;for(const c of l.tabs.list()){const v=(r=c.session)==null?void 0:r.id;if(!v)continue;const p=a?a.session.root(v):v;o.add(p),c.active&&(d=p)}return{runningRoots:u,attentionRoots:y,openTabs:o,focusedSessionId:d}}),Ft=t=>{const a=zn();return a.attentionRoots.has(t)?"attention":a.runningRoots.has(t)?"running":a.focusedSessionId===t?"focused":a.openTabs.has(t)?"open":"idle"};let M,Ze=0,et=0;const Se=s.createMemo(()=>{var t;return((t=le())==null?void 0:t.items)??[]}),ut=s.createMemo(()=>Bs(Se())),$e=s.createMemo(()=>l.stores.bookmarks.value.groups),H=s.createMemo(()=>{var y;const t=I(),a=(y=l.servers.get(t))==null?void 0:y.data,u=[];for(const o of l.tabs.list()){const d=re(o);if(!d)continue;const r=a==null?void 0:a.session.get(d.id),c=r==null?void 0:r.model,v=c?`${c.providerID}/${c.id}`:"";u.push({tabKey:o.key,session:d,active:o.active,lastModel:v})}return u}),In=s.createMemo(()=>{const t=new Set,a=ut();if(a.length===0)return t;const u=a[0];if(t.add(u.key),u.months.length>0){const y=u.months[0];t.add(y.key);for(const o of y.days.slice(0,2))t.add(o.key)}return t}),_e=t=>{const a=$n()[t];if(a!==void 0)return a;if(B().trim().length>0||Ke()!==null)return!0;const u=Ot();return u==="expanded"?!0:u==="collapsed"?!1:In().has(t)},mt=t=>{const a=!_e(t);ct(u=>({...u,[t]:a}))},Te=s.createMemo(()=>{const t=[];for(const a of ut())if(_e(a.key)){for(const u of a.months)if(_e(u.key))for(const y of u.days)_e(y.key)&&t.push(...y.items)}return t}),Ye=s.createMemo(()=>{const t=fe(),a=Te();return(t?a.find(u=>u.sessionId===t):void 0)??a[0]??Se()[0]}),ht=s.createMemo(()=>{const t=A(),a=I();return g()==="openTabs"?H().filter(u=>t.has(u.session.id)).map(u=>u.session):Se().filter(u=>t.has(u.sessionId)).map(u=>({server:a,id:u.sessionId,title:u.title,directory:u.directory}))}),Ge=(t,a=!1)=>{const u=g()==="openTabs"?H().map(o=>o.session.id):Te().map(o=>o.sessionId),y=wn();if(a&&y&&y!==t){const o=u.indexOf(y),d=u.indexOf(t);if(o!==-1&&d!==-1){const[r,c]=o<=d?[o,d]:[d,o];G(v=>{const p=new Set(v);for(const x of u.slice(r,c+1))p.add(x);return p}),Pt(t);return}}G(o=>{const d=new Set(o);return d.has(t)?d.delete(t):d.add(t),d}),Pt(t)},tt=t=>{t.length!==0&&G(a=>{const u=new Set(a);if(t.every(o=>u.has(o)))for(const o of t)u.delete(o);else for(const o of t)u.add(o);return u})},Yt=async(t,a,u,y,o,d,r)=>{var v;const c=++Ze;Kt(!0),Qe(null);try{const p=d?[...d.reasons.keys()]:y==="done"?o:void 0,x=!d&&y==="tbc"?o:void 0,_=await l.client.rpc(it).search({query:t,directory:a&&b?b:void 0,includeArchived:u,onlySessionIds:p,excludeSessionIds:x,limit:r,offset:0});if(c!==Ze)return;Re(_),(!fe()||!_.items.some(P=>P.sessionId===fe()))&&Be((v=_.items[0])==null?void 0:v.sessionId)}catch(p){if(c!==Ze)return;Qe(p instanceof Error?p.message:String(p))}finally{c===Ze&&Kt(!1)}};let gt;s.createEffect(()=>{const t=B(),a=q(),u=Ce(),y=D(),o=l.stores.doneSessions.value.ids,d=Ke(),r=ee();clearTimeout(gt),gt=setTimeout(()=>{Yt(t,a,u,y,o,d,r)},t?110:0)}),s.onCleanup(()=>clearTimeout(gt)),s.createEffect(()=>{const t=at(),a=Ye();if(!t||!a||g()!=="sessions"){lt([]);return}const u=++et;Lt(!0),l.client.rpc(it).prompts({sessionId:a.sessionId}).then(y=>{if(u!==et)return;lt(y.prompts)}).catch(()=>{u===et&&lt([])}).finally(()=>{u===et&&Lt(!1)})});const ft=t=>{const a=t??Ye();a&&(j([{id:a.sessionId}]),w.close())},bt=()=>{const t=ht();t.length!==0&&(j(t),w.close())},Gt=()=>{const t=ht();t.length!==0&&pt(t,()=>G(new Set))},Nt=async()=>{Bt(!0);try{await l.client.rpc(it).refresh({}),await Yt(B(),q(),Ce(),D(),l.stores.doneSessions.value.ids,Ke(),ee())}finally{Bt(!1)}},Dn=async()=>{Mt(!0),Qe(null);try{const t=await l.client.rpc(it).findUnfinished({excludeSessionIds:l.stores.doneSessions.value.ids,directory:q()&&b?b:void 0,includeArchived:Ce(),limit:120}),a=new Map;for(const u of t.matches)a.set(u.sessionId,u.reason);Tt({scanned:t.scanned,model:t.model,reasons:a}),$("sessions")}catch(t){Qe(t instanceof Error?t.message:String(t))}finally{Mt(!1)}},Ut=(t,a,u)=>{t.preventDefault(),t.stopPropagation();const y=A();let o,d;y.size>0&&y.has(a.id)?(o=ht(),g()==="openTabs"&&(d=H().filter(r=>y.has(r.session.id)).map(r=>r.tabKey))):(o=[a],u&&(d=[u])),ue({x:t.clientX,y:t.clientY,sessions:o,tabKeys:d,showOpenAction:g()==="sessions",showCloseTabsAction:g()==="openTabs",onDone:()=>G(new Set)})},Ae=s.createMemo(()=>g()==="sessions"?Te().map(t=>t.sessionId):g()==="openTabs"?H().map(t=>t.session.id):g()==="bookmarks"?$e().map(t=>t.id):[]),Ht=t=>{var r,c;const a=Ae();if(a.length===0)return;if(g()==="bookmarks"){const v=We()?a.indexOf(We()):-1,p=v===-1?t>0?0:a.length-1:(v+t+a.length)%a.length,x=a[p];At(x),(r=M==null?void 0:M.querySelector(`[data-group-id="${x}"]`))==null||r.scrollIntoView({block:"nearest"});return}const u=fe()?a.indexOf(fe()):-1,y=u===-1?t>0?0:a.length-1:(u+t+a.length)%a.length,o=a[y];Be(o);const d=document.activeElement;d&&(d.tagName==="INPUT"||d.tagName==="TEXTAREA")&&(M==null||M.focus({preventScroll:!0})),(c=M==null?void 0:M.querySelector(`[data-session-id="${o}"]`))==null||c.scrollIntoView({block:"nearest"})},Vt=t=>{var d,r,c,v;const a=t.target,u=(a==null?void 0:a.tagName)==="INPUT"&&a.type!=="checkbox"&&a.type!=="button",y=(a==null?void 0:a.tagName)==="TEXTAREA",o=u||y;if(t.key==="Escape"){if(U()){t.preventDefault(),t.stopPropagation(),he();return}if(qt()){t.preventDefault(),t.stopPropagation(),Me(null);return}if(Rt()){t.preventDefault(),t.stopPropagation(),je(null);return}if(B().trim().length>0){t.preventDefault(),t.stopPropagation(),E("");return}return}if(!((d=a==null?void 0:a.closest)!=null&&d.call(a,".oss-inline-box"))){if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="f"){t.preventDefault(),t.stopPropagation();const p=Fe==null?void 0:Fe.querySelector(".oss-search-wrap input");p==null||p.focus(),p==null||p.select();return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="r"){t.preventDefault(),t.stopPropagation(),Nt();return}if(t.altKey&&!t.ctrlKey&&!t.metaKey&&t.key.toLowerCase()==="w"){t.preventDefault(),t.stopPropagation(),G(new Set),$(p=>p==="sessions"?"openTabs":p==="openTabs"?"bookmarks":"sessions");return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="a"&&!o){const p=Ae();p.length>0&&(t.preventDefault(),t.stopPropagation(),tt(p));return}if(t.key==="ArrowDown"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="n"){t.preventDefault(),t.stopPropagation(),Ht(1);return}if(t.key==="ArrowUp"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="p"){t.preventDefault(),t.stopPropagation(),Ht(-1);return}if(t.key==="Home"&&!o){const p=Ae();p.length>0&&(t.preventDefault(),t.stopPropagation(),Be(p[0]),(r=M==null?void 0:M.querySelector(`[data-session-id="${p[0]}"]`))==null||r.scrollIntoView({block:"nearest"}));return}if(t.key==="End"&&!o){const p=Ae();if(p.length>0){t.preventDefault(),t.stopPropagation();const x=p[p.length-1];Be(x),(c=M==null?void 0:M.querySelector(`[data-session-id="${x}"]`))==null||c.scrollIntoView({block:"nearest"})}return}if(t.code==="Space"&&(!o||t.ctrlKey||t.metaKey)){if(g()==="sessions"||g()==="openTabs"){const p=fe()??Ae()[0];p&&(t.preventDefault(),t.stopPropagation(),Ge(p,t.shiftKey))}return}if(t.key==="Enter"&&!t.isComposing){if(t.preventDefault(),t.stopPropagation(),g()==="bookmarks"){const p=We()??((v=$e()[0])==null?void 0:v.id),x=$e().find(_=>_.id===p);x&&(j(x.sessions,!1),w.close());return}if(A().size>0)bt();else if(g()==="openTabs"){const p=fe()??Ae()[0],x=H().find(_=>_.session.id===p);x&&(l.tabs.focus(x.tabKey),w.close())}else ft()}}};return document.addEventListener("keydown",Vt,!0),s.onCleanup(()=>document.removeEventListener("keydown",Vt,!0)),e.createComponent(n.Dialog,{title:"All sessions, prompts & tab groups",description:"Browse YY/MM/DD history, mark Done/TBC, find unfinished sessions with an LLM, or right-click multi-selected tabs to bookmark into Chrome-style groups.",size:"x-large",get footer(){return(()=>{var t=es(),a=t.firstChild,u=a.nextSibling;return e.insert(u,e.createComponent(s.Show,{get when(){return g()==="sessions"},get children(){return e.createComponent(n.Button,{variant:"ghost",onClick:()=>Cn(y=>!y),get children(){return at()?"Hide prompts pane":"Inspect prompts"}})}}),null),e.insert(u,e.createComponent(n.Button,{variant:"neutral",get onClick(){return w.close},children:"Close"}),null),e.insert(u,e.createComponent(s.Show,{get when(){return A().size>0},get fallback(){return e.createComponent(s.Show,{get when(){return g()==="sessions"},get children(){return e.createComponent(n.Button,{variant:"contrast",get disabled(){return!Ye()},onClick:()=>ft(),children:"Open session"})}})},get children(){return e.createComponent(n.Button,{variant:"contrast",onClick:bt,get children(){return["Open ",e.memo(()=>A().size)," selected"]}})}}),null),t})()},get children(){var t=Zn(),a=t.firstChild,u=a.firstChild,y=Fe;return typeof y=="function"?e.use(y,t):Fe=t,e.insert(u,e.createComponent(n.Button,{size:"small",get variant(){return g()==="sessions"?"contrast":"ghost"},onClick:()=>{G(new Set),$("sessions")},children:"Sessions (YY/MM/DD)"}),null),e.insert(u,e.createComponent(n.Button,{size:"small",get variant(){return g()==="openTabs"?"contrast":"ghost"},onClick:()=>{G(new Set),$("openTabs")},get children(){return["Open tabs (",e.memo(()=>H().length),")"]}}),null),e.insert(u,e.createComponent(n.Button,{size:"small",get variant(){return g()==="bookmarks"?"contrast":"ghost"},icon:"pin",onClick:()=>{G(new Set),$("bookmarks")},get children(){return["Bookmarked tab groups (",e.memo(()=>$e().length),")"]}}),null),e.insert(a,e.createComponent(n.Button,{size:"small",variant:"neutral",icon:"plus",onClick:()=>pt(Z()),get children(){return["Bookmark all open (",e.memo(()=>Z().length),")"]}}),null),e.insert(t,e.createComponent(s.Show,{get when(){return qt()},keyed:!0,children:o=>(()=>{var d=ts(),r=d.firstChild,c=r.firstChild,v=c.nextSibling;v.nextSibling;var p=r.nextSibling;return e.insert(r,()=>o.sessions.length,v),e.insert(p,e.createComponent(n.TextInput,{label:"Tab group name",placeholder:"Group name (e.g. vedAH-svara)",get value(){return o.name},onInput:x=>Me(_=>_?{..._,name:x}:null),onSubmit:x=>{var _;Ee(x,o.sessions)&&((_=o.onSaved)==null||_.call(o),Me(null))},autofocus:!0})),e.insert(d,e.createComponent(n.Button,{size:"small",variant:"contrast",get disabled(){return!o.name.trim()},onClick:()=>{var x;Ee(o.name,o.sessions)&&((x=o.onSaved)==null||x.call(o),Me(null))},children:"Save group"}),null),e.insert(d,e.createComponent(n.Button,{size:"small",variant:"ghost",onClick:()=>Me(null),children:"Cancel"}),null),d})()}),null),e.insert(t,e.createComponent(s.Show,{get when(){return g()==="sessions"},get children(){return[(()=>{var o=Gn(),d=o.firstChild,r=d.nextSibling;return e.insert(d,e.createComponent(n.TextInput,{label:"Search sessions and prompts",placeholder:"Search titles, prompts, directory, or ses_... ID (empty to browse)",type:"search",get value(){return B()},onInput:c=>{ct({}),ge(500),E(c)},autofocus:!0})),e.insert(r,e.createComponent(n.Button,{size:"small",get variant(){return Ke()?"contrast":"neutral"},icon:"bolt",get busy(){return xn()},onClick:()=>void Dn(),children:"Find unfinished (LLM)"}),null),e.insert(r,e.createComponent(n.Button,{size:"small",get variant(){return D()==="tbc"?"contrast":"neutral"},onClick:()=>F(c=>c==="tbc"?"all":c==="all"?"done":"tbc"),get children(){return e.memo(()=>D()==="tbc")()?"Status: TBC only":D()==="done"?"Status: Done only":"Status: All"}}),null),e.insert(r,e.createComponent(s.Show,{when:b,get children(){return e.createComponent(n.Button,{size:"small",get variant(){return q()?"contrast":"neutral"},onClick:()=>V(c=>!c),get children(){return q()?"Current folder":"All projects"}})}}),null),e.insert(r,e.createComponent(n.Button,{size:"small",get variant(){return Ce()?"contrast":"neutral"},onClick:()=>Je(c=>!c),get children(){return Ce()?"Archived: shown":"Archived: hidden"}}),null),e.insert(r,e.createComponent(n.Button,{size:"small",variant:"ghost",onClick:()=>{ct({}),_n(c=>c==="expanded"?"collapsed":"expanded")},get children(){return Ot()==="expanded"?"Collapse all":"Expand all"}}),null),e.insert(r,e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"refresh",get busy(){return yn()},onClick:()=>void Nt(),children:"Refresh"}),null),o})(),e.createComponent(s.Show,{get when(){return Ke()},children:o=>(()=>{var d=ns(),r=d.firstChild,c=r.firstChild,v=c.nextSibling,p=v.nextSibling,x=p.nextSibling,_=x.nextSibling,P=_.nextSibling;return P.nextSibling,e.insert(v,()=>o().reasons.size),e.insert(r,()=>o().scanned,x),e.insert(r,()=>o().model,P),e.insert(d,e.createComponent(n.Button,{size:"small",variant:"ghost",onClick:()=>Tt(null),children:"Clear LLM filter"}),null),d})()}),e.createComponent(s.Show,{get when(){return A().size>0},get children(){var o=Nn(),d=o.firstChild,r=d.firstChild;return e.insert(r,()=>A().size),e.insert(o,e.createComponent(n.Button,{size:"small",variant:"contrast",onClick:bt,get children(){return["Open ",e.memo(()=>A().size)," selected"]}}),null),e.insert(o,e.createComponent(n.Button,{size:"small",variant:"neutral",onClick:Gt,children:"Bookmark as group"}),null),e.insert(o,e.createComponent(n.Button,{size:"small",variant:"neutral",onClick:()=>{R([...A()],!0),G(new Set)},children:"Mark Done"}),null),e.insert(o,e.createComponent(n.Button,{size:"small",variant:"neutral",onClick:()=>{R([...A()],!1),G(new Set)},children:"Mark TBC"}),null),e.insert(o,e.createComponent(n.Button,{size:"small",variant:"ghost",onClick:()=>G(new Set),children:"Clear"}),null),o}}),(()=>{var o=Un(),d=o.firstChild,r=d.nextSibling;return e.insert(d,e.createComponent(s.Show,{get when(){return le()},fallback:"Indexing sessions…",children:c=>`Showing ${c().items.length} of ${c().total} matches (${c().indexedSessions} sessions · ${c().indexedPrompts} user prompts · ${N().size} marked done)`})),e.insert(r,e.createComponent(s.Show,{get when(){return Te().length>0},get children(){return e.createComponent(n.Button,{size:"small",variant:"ghost",onClick:()=>tt(Te().map(c=>c.sessionId)),get children(){return Te().every(c=>A().has(c.sessionId))?"Unselect visible":"Select visible"}})}}),null),e.insert(r,e.createComponent(s.Show,{get when(){return De()},get children(){return e.createComponent(n.Loader,{size:"small"})}}),null),o})(),e.createComponent(s.Show,{get when(){return kn()},children:o=>(()=>{var d=ss();return d.firstChild,e.insert(d,o,null),d})()}),(()=>{var o=Jn(),d=o.firstChild,r=M;return typeof r=="function"?e.use(r,d):M=d,e.insert(d,e.createComponent(s.Show,{get when(){return!De()||Se().length>0},get fallback(){return(()=>{var c=pn();return e.insert(c,e.createComponent(n.Loader,{size:"normal"})),c})()},get children(){return e.createComponent(s.Show,{get when(){return Se().length>0},get fallback(){return os()},get children(){return[e.createComponent(s.For,{get each(){return ut()},children:c=>{const v=()=>_e(c.key);return(()=>{var p=un(),x=p.firstChild,_=x.firstChild,P=_.firstChild,be=P.firstChild,ve=P.nextSibling,X=ve.nextSibling;return _.$$click=()=>mt(c.key),e.insert(_,e.createComponent(n.Icon,{get name(){return v()?"chevron-down":"chevron-right"},size:"small"}),P),e.insert(P,()=>c.yy,be),e.insert(ve,()=>c.fullYear),e.insert(X,()=>c.count),e.insert(p,e.createComponent(s.Show,{get when(){return v()},get children(){var te=kt();return e.insert(te,e.createComponent(s.For,{get each(){return c.months},children:S=>{const L=()=>_e(S.key);return(()=>{var T=un(),Y=T.firstChild,f=Y.firstChild,O=f.firstChild,J=O.firstChild,ce=O.nextSibling,nt=ce.nextSibling;return f.$$click=()=>mt(S.key),e.insert(f,e.createComponent(n.Icon,{get name(){return L()?"chevron-down":"chevron-right"},size:"small"}),O),e.insert(O,()=>S.key,J),e.insert(ce,()=>S.monthName),e.insert(nt,()=>S.count),e.insert(T,e.createComponent(s.Show,{get when(){return L()},get children(){var Xt=kt();return e.insert(Xt,e.createComponent(s.For,{get each(){return S.days},children:de=>{const Jt=()=>_e(de.key),vt=()=>de.items.map(Ne=>Ne.sessionId);return(()=>{var Ne=rs(),Kn=Ne.firstChild,st=Kn.firstChild,yt=st.nextSibling,xt=yt.firstChild,Qt=xt.nextSibling,Bn=Qt.nextSibling;return st.addEventListener("change",()=>tt(vt())),yt.$$click=()=>mt(de.key),e.insert(yt,e.createComponent(n.Icon,{get name(){return Jt()?"chevron-down":"chevron-right"},size:"small"}),xt),e.insert(xt,()=>de.key),e.insert(Qt,()=>de.weekday),e.insert(Bn,()=>de.items.length),e.insert(Ne,e.createComponent(s.Show,{get when(){return Jt()},get children(){var ot=kt();return e.insert(ot,e.createComponent(s.For,{get each(){return de.items},children:z=>{const ye=()=>Ft(z.sessionId),Wt=()=>vn(z.lastModel),Ue=()=>W(z.sessionId),Mn=()=>{var ne;return(ne=Ke())==null?void 0:ne.reasons.get(z.sessionId)},Tn=()=>({server:I(),id:z.sessionId,title:z.title,directory:z.directory});return(()=>{var ne=gs(),Zt=ne.firstChild,en=Zt.firstChild,rt=Zt.nextSibling,tn=rt.firstChild,Pe=tn.firstChild,He=Pe.firstChild,An=Pe.nextSibling,se=tn.nextSibling,nn=se.firstChild,xe=nn.nextSibling,Pn=xe.firstChild,Ln=rt.nextSibling,Ve=Ln.firstChild,sn=Ve.firstChild;return ne.$$contextmenu=h=>Ut(h,Tn()),ne.addEventListener("mouseenter",()=>Be(z.sessionId)),en.$$click=h=>{h.stopPropagation(),Ge(z.sessionId,h.shiftKey)},rt.$$click=h=>{if(h.shiftKey||h.ctrlKey||h.metaKey){h.preventDefault(),Ge(z.sessionId,h.shiftKey);return}ft(z)},e.insert(Pe,e.createComponent(s.Show,{get when(){return ye()==="running"},get children(){var h=mn();return h.firstChild,e.insert(h,e.createComponent(n.Icon,{name:"bolt",size:"small"}),null),h}}),He),e.insert(Pe,e.createComponent(s.Show,{get when(){return ye()==="attention"},get children(){var h=is();return h.firstChild,e.insert(h,e.createComponent(n.Icon,{name:"circle-exclamation",size:"small"}),null),h}}),He),e.insert(Pe,e.createComponent(s.Show,{get when(){return ye()==="focused"},get children(){var h=hn();return h.firstChild,e.insert(h,e.createComponent(n.Icon,{name:"status-active",size:"small"}),null),h}}),He),e.insert(Pe,e.createComponent(s.Show,{get when(){return ye()==="open"},get children(){var h=as();return h.firstChild,e.insert(h,e.createComponent(n.Icon,{name:"eye",size:"small"}),null),h}}),He),e.insert(He,()=>z.title),e.insert(An,()=>Ct(z.timeUpdated)),e.insert(nn,()=>St(z.directory)),e.insert(se,e.createComponent(s.Show,{get when(){return ye()==="running"},get children(){return ls()}}),xe),e.insert(se,e.createComponent(s.Show,{get when(){return ye()==="attention"},get children(){return cs()}}),xe),e.insert(se,e.createComponent(s.Show,{get when(){return ye()==="focused"},get children(){return gn()}}),xe),e.insert(se,e.createComponent(s.Show,{get when(){return ye()==="open"},get children(){return ds()}}),xe),e.insert(se,e.createComponent(s.Show,{get when(){return Mn()},children:h=>(()=>{var Le=fs();return Le.firstChild,e.insert(Le,h,null),Le})()}),xe),e.insert(se,e.createComponent(s.Show,{get when(){return Wt()},get children(){var h=fn();return e.insert(h,Wt),e.effect(()=>e.setAttribute(h,"title",z.lastModel)),h}}),xe),e.insert(xe,()=>z.promptCount,Pn),e.insert(se,e.createComponent(s.Show,{get when(){return z.matchSource!=="browse"},get children(){var h=ps();return h.firstChild,e.insert(h,()=>z.matchSource,null),h}}),null),e.insert(se,e.createComponent(s.Show,{get when(){return z.archived},get children(){return us()}}),null),e.insert(se,e.createComponent(s.Show,{get when(){return z.outcome==="failed"},get children(){return ms()}}),null),e.insert(rt,e.createComponent(s.Show,{get when(){return z.snippet},get children(){var h=hs();return e.insert(h,()=>z.snippet),h}}),null),Ve.$$click=h=>{h.stopPropagation(),R([z.sessionId],!Ue())},e.insert(Ve,e.createComponent(n.Icon,{get name(){return Ue()?"circle-check":"clock"},size:"small"}),sn),e.insert(sn,()=>Ue()?"Done":"TBC"),e.effect(h=>{var cn;var Le=z.sessionId,on=((cn=Ye())==null?void 0:cn.sessionId)===z.sessionId?"true":"false",rn=A().has(z.sessionId)?"true":"false",an=`oss-status-btn ${Ue()?"oss-status-done":""}`,ln=Ue()?"Marked Done — click to set To be continued":"To be continued — click to mark Done";return Le!==h.e&&e.setAttribute(ne,"data-session-id",h.e=Le),on!==h.t&&e.setAttribute(ne,"data-active",h.t=on),rn!==h.a&&e.setAttribute(ne,"data-checked",h.a=rn),an!==h.o&&e.className(Ve,h.o=an),ln!==h.i&&e.setAttribute(Ve,"title",h.i=ln),h},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),e.effect(()=>en.checked=A().has(z.sessionId)),ne})()}})),ot}}),null),e.effect(()=>e.setAttribute(st,"title",`Select all ${de.items.length} sessions on ${de.key}`)),e.effect(()=>st.checked=vt().length>0&&vt().every(ot=>A().has(ot))),Ne})()}})),Xt}}),null),T})()}})),te}}),null),p})()}}),e.createComponent(s.Show,{get when(){var c;return(((c=le())==null?void 0:c.total)??0)>Se().length},get children(){var c=Hn();return e.insert(c,e.createComponent(n.Button,{size:"small",variant:"neutral",onClick:()=>ge(v=>v+500),get children(){return["Load 500 more (",e.memo(()=>{var v;return(((v=le())==null?void 0:v.total)??0)-Se().length})," remaining)"]}})),c}})]}})}})),e.insert(o,e.createComponent(s.Show,{get when(){return at()},get children(){var c=Xn(),v=c.firstChild;return e.insert(v,()=>{var p;return((p=Ye())==null?void 0:p.title)??"Prompts"}),e.insert(c,e.createComponent(s.Show,{get when(){return!Sn()},get fallback(){return(()=>{var p=pn();return e.insert(p,e.createComponent(n.Loader,{size:"small"})),p})()},get children(){var p=Vn();return e.insert(p,e.createComponent(s.Show,{get when(){return Et().length>0},get fallback(){return bs()},get children(){return e.createComponent(s.For,{get each(){return Et()},children:x=>(()=>{var _=vs(),P=_.firstChild,be=P.nextSibling;return e.insert(P,()=>Ct(x.timeCreated)),e.insert(be,()=>x.text),_})()})}})),p}}),null),c}}),null),o})()]}}),null),e.insert(t,e.createComponent(s.Show,{get when(){return g()==="openTabs"},get children(){return[(()=>{var o=Qn();return o.firstChild,e.insert(o,e.createComponent(s.Show,{get when(){return H().length>0},get children(){return e.createComponent(n.Button,{size:"small",variant:"ghost",onClick:()=>tt(H().map(d=>d.session.id)),get children(){return H().every(d=>A().has(d.session.id))?"Unselect all":"Select all"}})}}),null),o})(),e.createComponent(s.Show,{get when(){return A().size>0},get children(){var o=Wn(),d=o.firstChild,r=d.firstChild;return e.insert(r,()=>A().size),e.insert(o,e.createComponent(n.Button,{size:"small",variant:"contrast",onClick:Gt,children:"Bookmark to new group…"}),null),e.insert(o,e.createComponent(n.Button,{size:"small",variant:"danger",onClick:()=>{const c=A();for(const v of H())c.has(v.session.id)&&l.tabs.close(v.tabKey);G(new Set)},children:"Close selected tabs"}),null),e.insert(o,e.createComponent(n.Button,{size:"small",variant:"ghost",onClick:()=>G(new Set),children:"Clear"}),null),o}}),(()=>{var o=dn(),d=M;return typeof d=="function"?e.use(d,o):M=o,e.insert(o,e.createComponent(s.Show,{get when(){return H().length>0},get fallback(){return ys()},get children(){return e.createComponent(s.For,{get each(){return H()},children:r=>{const c=()=>Ft(r.session.id),v=()=>W(r.session.id);return(()=>{var p=xs(),x=p.firstChild,_=x.firstChild,P=x.nextSibling,be=P.firstChild,ve=be.firstChild,X=ve.firstChild,te=be.nextSibling,S=te.firstChild,L=P.nextSibling,T=L.firstChild,Y=T.firstChild;return p.$$contextmenu=f=>Ut(f,r.session,r.tabKey),p.addEventListener("mouseenter",()=>Be(r.session.id)),_.$$click=f=>{f.stopPropagation(),Ge(r.session.id,f.shiftKey)},P.$$click=f=>{if(f.shiftKey||f.ctrlKey||f.metaKey){f.preventDefault(),Ge(r.session.id,f.shiftKey);return}l.tabs.focus(r.tabKey),w.close()},e.insert(ve,e.createComponent(s.Show,{get when(){return c()==="running"},get children(){var f=mn();return f.firstChild,e.insert(f,e.createComponent(n.Icon,{name:"bolt",size:"small"}),null),f}}),X),e.insert(ve,e.createComponent(s.Show,{get when(){return r.active},get children(){var f=hn();return f.firstChild,e.insert(f,e.createComponent(n.Icon,{name:"status-active",size:"small"}),null),f}}),X),e.insert(X,()=>r.session.title),e.insert(S,()=>St(r.session.directory)),e.insert(te,e.createComponent(s.Show,{get when(){return r.active},get children(){return gn()}}),null),e.insert(te,e.createComponent(s.Show,{get when(){return r.lastModel},get children(){var f=fn();return e.insert(f,()=>vn(r.lastModel)),e.effect(()=>e.setAttribute(f,"title",r.lastModel)),f}}),null),T.$$click=f=>{f.stopPropagation(),R([r.session.id],!v())},e.insert(T,e.createComponent(n.Icon,{get name(){return v()?"circle-check":"clock"},size:"small"}),Y),e.insert(Y,()=>v()?"Done":"TBC"),e.effect(f=>{var O=r.session.id,J=fe()===r.session.id?"true":"false",ce=A().has(r.session.id)?"true":"false",nt=`oss-status-btn ${v()?"oss-status-done":""}`;return O!==f.e&&e.setAttribute(p,"data-session-id",f.e=O),J!==f.t&&e.setAttribute(p,"data-active",f.t=J),ce!==f.a&&e.setAttribute(p,"data-checked",f.a=ce),nt!==f.o&&e.className(T,f.o=nt),f},{e:void 0,t:void 0,a:void 0,o:void 0}),e.effect(()=>_.checked=A().has(r.session.id)),p})()}})}})),o})()]}}),null),e.insert(t,e.createComponent(s.Show,{get when(){return g()==="bookmarks"},get children(){var o=dn(),d=M;return typeof d=="function"?e.use(d,o):M=o,e.insert(o,e.createComponent(s.Show,{get when(){return $e().length>0},get fallback(){return ks()},get children(){return e.createComponent(s.For,{get each(){return $e()},children:r=>(()=>{var c=Cs(),v=c.firstChild,p=v.firstChild,x=p.firstChild,_=x.nextSibling,P=_.nextSibling,be=P.firstChild,ve=P.nextSibling,X=p.nextSibling,te=v.nextSibling;return c.addEventListener("mouseenter",()=>At(r.id)),x.$$click=()=>{l.stores.bookmarks.update(S=>{const L=S.groups.find(T=>T.id===r.id);L&&(L.color=_s(L.color))})},e.insert(_,()=>r.name),e.insert(P,()=>r.sessions.length,be),e.insert(ve,()=>Ct(r.updatedAt)),e.insert(X,e.createComponent(n.Button,{size:"small",variant:"contrast",onClick:()=>{j(r.sessions,!1),w.close()},children:"Open all"}),null),e.insert(X,e.createComponent(n.Button,{size:"small",variant:"neutral",onClick:()=>{j(r.sessions,!0),w.close()},children:"Replace open tabs"}),null),e.insert(X,e.createComponent(n.Button,{size:"small",variant:"ghost",onClick:()=>ae(r.id,Z()),children:"+ Add open tabs"}),null),e.insert(X,e.createComponent(n.Button,{size:"small",variant:"ghost",onClick:()=>{je(r.id),jt(r.name)},children:"Rename"}),null),e.insert(X,e.createComponent(n.Button,{size:"small",variant:"danger",onClick:()=>{l.stores.bookmarks.update(S=>{S.groups=S.groups.filter(L=>L.id!==r.id)})},children:"Delete"}),null),e.insert(c,e.createComponent(s.Show,{get when(){return Rt()===r.id},get children(){var S=ws(),L=S.firstChild;return e.insert(L,e.createComponent(n.TextInput,{label:"New group name",get value(){return dt()},onInput:jt,onSubmit:T=>{const Y=T.trim();Y&&(l.stores.bookmarks.update(f=>{const O=f.groups.find(J=>J.id===r.id);O&&(O.name=Y,O.updatedAt=Date.now())}),je(null))},autofocus:!0})),e.insert(S,e.createComponent(n.Button,{size:"small",variant:"contrast",get disabled(){return!dt().trim()},onClick:()=>{const T=dt().trim();T&&(l.stores.bookmarks.update(Y=>{const f=Y.groups.find(O=>O.id===r.id);f&&(f.name=T,f.updatedAt=Date.now())}),je(null))},children:"Save"}),null),e.insert(S,e.createComponent(n.Button,{size:"small",variant:"ghost",onClick:()=>je(null),children:"Cancel"}),null),S}}),te),e.insert(te,e.createComponent(s.For,{get each(){return r.sessions},children:S=>(()=>{var L=Ss(),T=L.firstChild,Y=T.firstChild,f=Y.nextSibling;return T.$$click=()=>{j([S],!1),w.close()},e.insert(Y,()=>S.title),e.insert(f,()=>St(S.directory)),e.insert(L,e.createComponent(n.IconButton,{icon:"close-small",label:"Remove from group",size:"small",variant:"ghost",onClick:()=>{l.stores.bookmarks.update(O=>{const J=O.groups.find(ce=>ce.id===r.id);J&&(J.sessions=J.sessions.filter(ce=>ce.id!==S.id),J.updatedAt=Date.now())})}}),null),L})()})),e.effect(S=>{var O;var L=r.id,T=(We()??((O=$e()[0])==null?void 0:O.id))===r.id?"true":"false",Y=wt(r.color),f=wt(r.color);return L!==S.e&&e.setAttribute(c,"data-group-id",S.e=L),T!==S.t&&e.setAttribute(c,"data-active",S.t=T),Y!==S.a&&e.setStyleProperty(x,"background",S.a=Y),f!==S.o&&e.setStyleProperty(te,"border-left-color",S.o=f),S},{e:void 0,t:void 0,a:void 0,o:void 0}),c})()})}})),o}}),null),e.insert(t,e.createComponent(s.Show,{get when(){return U()},keyed:!0,children:o=>$t(o)}),null),t}})});we=C};l.add(Q.Slot,{at:"window.bottom",render:()=>e.createComponent(s.Show,{get when(){return e.memo(()=>!l.dialogs.active())()?U():null},keyed:!0,children:i=>$t(i)})}),l.add(Q.Command,()=>({id:"search",title:"Search all sessions & prompts",description:"Full-text search across all past sessions, user prompts, and bookmarked tab groups",keywords:"history past sessions prompts search fts unfinished",section:"navigation",bind:"mod+shift+k",slash:{name:"history"},featured:!0,run:()=>qe("sessions")})),l.add(Q.Command,()=>({id:"bookmark-open-tabs",title:"Bookmark open sessions as tab group",description:"Save all currently open session tabs into a named Chrome-style tab group",keywords:"bookmark tab group save open sessions",section:"navigation",run:()=>qe("bookmarks",Z())})),l.add(Q.Command,()=>({id:"open-bookmark-group",title:"Bookmarked tab groups (open or create)",description:"Open, create, rename, or manage saved Chrome-style tab groups",keywords:"bookmark tab group open create restore",section:"navigation",bind:"mod+shift+b",run:()=>{const i=l.stores.bookmarks.value.groups;qe("bookmarks",i.length===0?Z():void 0)}})),l.add(Q.TitlebarItem,()=>({id:"search",icon:"magnifying-glass",label:ke().size>0?`All sessions (${ke().size} tabs)`:"All sessions",title:"Search all past sessions, prompts & bookmarked tab groups",run:()=>qe(ke().size>0?"openTabs":"sessions")}))}});e.delegateEvents(["contextmenu","click"]);exports.default=Ms;
