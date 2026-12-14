"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),K=require("effect"),o=require("solid-js"),W=require("@opencode/plugin/gui"),On=require("@opencode/plugin/rpc"),it=On.Rpc.define({id:"opencode-san.session-search",methods:{search:{input:{type:"object",properties:{query:{type:"string"},directory:{type:"string"},includeArchived:{type:"boolean"},includeEphemeral:{type:"boolean"},onlySessionIds:{type:"array",items:{type:"string"}},excludeSessionIds:{type:"array",items:{type:"string"}},limit:{type:"integer"},offset:{type:"integer"}},required:["query"],additionalProperties:!1},output:{type:"object",properties:{total:{type:"integer"},indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},items:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},title:{type:"string"},directory:{type:"string"},timeCreated:{type:"integer"},timeUpdated:{type:"integer"},archived:{type:"boolean"},outcome:{type:"string"},lastModel:{type:"string"},matchSource:{type:"string"},snippet:{type:"string"},promptCount:{type:"integer"}},required:["sessionId","title","directory","timeCreated","timeUpdated","archived","outcome","lastModel","matchSource","snippet","promptCount"],additionalProperties:!1}}},required:["total","indexedSessions","indexedPrompts","items"],additionalProperties:!1}},prompts:{input:{type:"object",properties:{sessionId:{type:"string"}},required:["sessionId"],additionalProperties:!1},output:{type:"object",properties:{sessionId:{type:"string"},prompts:{type:"array",items:{type:"object",properties:{messageId:{type:"string"},timeCreated:{type:"integer"},text:{type:"string"}},required:["messageId","timeCreated","text"],additionalProperties:!1}}},required:["sessionId","prompts"],additionalProperties:!1}},refresh:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},syncedMs:{type:"integer"}},required:["indexedSessions","indexedPrompts","syncedMs"],additionalProperties:!1}},findUnfinished:{input:{type:"object",properties:{excludeSessionIds:{type:"array",items:{type:"string"}},directory:{type:"string"},includeArchived:{type:"boolean"},limit:{type:"integer"}},additionalProperties:!1},output:{type:"object",properties:{scanned:{type:"integer"},model:{type:"string"},matches:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},reason:{type:"string"}},required:["sessionId","reason"],additionalProperties:!1}}},required:["scanned","model","matches"],additionalProperties:!1}}},events:{}});var jn=e.template("<div class=oss-ctx-sep>"),Fn=e.template("<div class=oss-ctx-label>Add to tab group"),Nn=e.template("<button type=button class=oss-ctx-item><span>Open "),Un=e.template("<button type=button class=oss-ctx-item><span>Close <!> open tab(s)"),Yn=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label> <!> selected</div><button type=button class=oss-ctx-item><span>Bookmark to new tab group…</span></button><div class=oss-ctx-sep></div><button type=button class=oss-ctx-item><span>"),Gn=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px;overflow:hidden><span class=oss-dot></span><span style=overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span></span><span style=opacity:0.6;font-size:11px>"),Hn=e.template("<div class=oss-toolbar><div class=oss-search-wrap></div><div class=oss-controls>"),Vn=e.template("<div class=oss-bulk-bar><span><strong></strong> selected (right-click any row for tab groups)"),Xn=e.template("<div class=oss-meta-bar><span></span><div style=display:flex;align-items:center;gap:8px>"),Jn=e.template("<div class=oss-footer-row>"),Qn=e.template("<div class=oss-preview-list>"),Wn=e.template("<div class=oss-preview><div style=font-size:12px;font-weight:600>"),Zn=e.template("<div class=oss-body><div class=oss-list tabindex=-1>"),es=e.template("<div class=oss-meta-bar><span>Select multiple open tabs (checkbox, Shift+click, or Ctrl+click) and <strong>right-click</strong> to bookmark to a tab group."),ts=e.template("<div class=oss-bulk-bar><span><strong></strong> tab(s) selected"),un=e.template("<div class=oss-list tabindex=-1>"),ns=e.template("<div class=oss-root><div class=oss-nav-tabs><div class=oss-nav-pills>"),ss=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><span style=font-size:12px;opacity:0.68>↑/↓ navigate · Space toggle checkbox · Enter open · Ctrl+F find · Esc clear</span><div style=display:flex;gap:8px>"),os=e.template("<div class=oss-inline-box><span style=font-size:12.5px;font-weight:600>Save <!> session(s) as group:</span><div class=oss-inline-input-wrap>"),rs=e.template("<div class=oss-llm-bar><span>LLM filter active: <strong></strong> unfinished out of <!> checked (<!>)"),is=e.template("<div class=oss-empty>Failed: "),mn=e.template("<div class=oss-empty>"),as=e.template("<div class=oss-empty>No sessions matched the current filter."),Ct=e.template("<div class=oss-tree-children>"),hn=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label>/</span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),ls=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><input type=checkbox class=oss-check><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label></span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),gn=e.template('<span class=oss-active-icon title="Running right now"><span class="oss-dot oss-dot-running">'),cs=e.template('<span class=oss-active-icon title="Needs approval or input"><span class="oss-dot oss-dot-attention">'),fn=e.template('<span class=oss-active-icon title="Current active tab"><span class="oss-dot oss-dot-open">'),ds=e.template('<span class=oss-active-icon title="Open in a tab"><span class="oss-dot oss-dot-open">'),ps=e.template('<span class="oss-badge oss-badge-running">running'),us=e.template('<span class="oss-badge oss-badge-attention">needs input'),bn=e.template('<span class="oss-badge oss-badge-open">current tab'),ms=e.template('<span class="oss-badge oss-badge-open">open tab'),vn=e.template('<span class="oss-badge oss-badge-model">'),hs=e.template("<span class=oss-badge>matched: "),gs=e.template("<span class=oss-badge>archived"),fs=e.template("<span class=oss-badge>failed"),bs=e.template("<div class=oss-snippet>"),vs=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div><span class=oss-row-date></span></div><div class=oss-row-sub><span class=oss-dir></span><span class=oss-badge> prompts</span></div></button><div class=oss-row-actions><button type=button><span>"),ys=e.template('<span class="oss-badge oss-badge-llm">LLM: '),xs=e.template("<div class=oss-empty>No user prompts recorded."),ks=e.template("<div class=oss-prompt-card><div class=oss-prompt-time></div><div>"),ws=e.template("<div class=oss-empty>No session tabs currently open."),Cs=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div></div><div class=oss-row-sub><span class=oss-dir></span></div></button><div class=oss-row-actions><button type=button><span>"),Ss=e.template('<div class=oss-empty>No bookmarked tab groups yet. Click "Bookmark all open" above, select multiple tabs on the tab bar (Ctrl/Shift+Click) and right-click, or select rows in Sessions / Open tabs.'),$s=e.template("<div class=oss-inline-box><div class=oss-inline-input-wrap>"),_s=e.template('<div class=oss-group-card><div class=oss-group-hdr><div class=oss-group-title-row><button type=button class=oss-group-pill title="Cycle group color"></button><strong style=font-size:13.5px></strong><span class=oss-badge> sessions</span><span style=font-size:11px;opacity:0.6></span></div><div style=display:flex;gap:6px;flex-wrap:wrap></div></div><div class=oss-group-items>'),Is=e.template("<div class=oss-group-item><button type=button class=oss-group-item-btn><span style=font-size:12.5px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span><span class=oss-dir style=font-size:11px;opacity:0.65>");const zs=`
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
`,ze=[{id:"blue",label:"Steel",hex:"#3b82f6"},{id:"green",label:"Sage",hex:"#22c55e"},{id:"orange",label:"Copper",hex:"#f97316"},{id:"purple",label:"Iris",hex:"#8b5cf6"},{id:"pink",label:"Rose",hex:"#ec4899"},{id:"amber",label:"Amber",hex:"#eab308"}];function St(c){var T;return((T=ze.find(Y=>Y.id===c))==null?void 0:T.hex)??ze[0].hex}function Ds(c){const T=ze.findIndex(Y=>Y.id===c);return ze[(T+1)%ze.length].id}const Ts=K.Schema.Struct({server:K.Schema.String,id:K.Schema.String}),Bs=K.Schema.Struct({server:K.Schema.String,id:K.Schema.String,title:K.Schema.String,directory:K.Schema.String}),Ks=K.Schema.Struct({id:K.Schema.String,name:K.Schema.String,color:K.Schema.String,updatedAt:K.Schema.Number,sessions:K.Schema.Array(Bs)}),Ms=W.Plugin.define({stores:{sessionTabs:W.Store.global(K.Schema.Struct({open:K.Schema.Array(Ts),activeId:K.Schema.String}),{open:[],activeId:""}),bookmarks:W.Store.global(K.Schema.Struct({groups:K.Schema.Array(Ks)}),{groups:[]}),doneSessions:W.Store.global(K.Schema.Struct({ids:K.Schema.Array(K.Schema.String)}),{ids:[]})}});function yn(c){return String(c).padStart(2,"0")}function As(c){const T=new Map;for(const Z of c){const O=new Date(Z.timeUpdated||Z.timeCreated),me=String(O.getFullYear()),ie=me.slice(-2),j=yn(O.getMonth()+1),ae=yn(O.getDate()),ee=ie,le=`${ie}/${j}`,Ee=`${ie}/${j}/${ae}`;let ce=T.get(ee);ce||(ce={yy:ie,fullYear:me,months:new Map,count:0},T.set(ee,ce)),ce.count++;let G=ce.months.get(le);if(!G){const ge=O.toLocaleDateString(void 0,{month:"short"});G={mm:j,monthName:ge,days:new Map,count:0},ce.months.set(le,G)}G.count++;let he=G.days.get(Ee);if(!he){const ge=O.toLocaleDateString(void 0,{weekday:"short"});he={dd:ae,weekday:ge,items:[]},G.days.set(Ee,he)}he.items.push(Z)}const Y=[];for(const[Z,O]of T){const me=[];for(const[ie,j]of O.months){const ae=[];for(const[ee,le]of j.days)ae.push({key:ee,dd:le.dd,weekday:le.weekday,items:le.items});me.push({key:ie,mm:j.mm,monthName:j.monthName,days:ae,count:j.count})}Y.push({key:Z,yy:O.yy,fullYear:O.fullYear,months:me,count:O.count})}return Y}function $t(c){if(!c)return"";const T=new Date(c),Y=new Date;return T.getFullYear()===Y.getFullYear()&&T.getMonth()===Y.getMonth()&&T.getDate()===Y.getDate()?T.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):T.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function _t(c){return c.replace(/^\/home\/[^/]+/,"~")}function xn(c){if(!c)return"";const T=c.indexOf("/");return T>=0?c.slice(T+1):c}const Ps=W.Plugin.define({...Ms,setup(c){c.add(W.Style,zs);const T=()=>c.servers.list().find(a=>{var h;return(h=c.servers.get(a))==null?void 0:h.builtin})??"sidecar",Y=o.createMemo(()=>new Set(c.stores.doneSessions.value.ids)),Z=a=>Y().has(a),O=(a,h)=>{a.length!==0&&c.stores.doneSessions.update(b=>{const s=new Set(b.ids);for(const S of a)h?s.add(S):s.delete(S);b.ids=[...s]})};let me=!1,ie="";o.createEffect(()=>{if(!c.layout.ready()||!c.stores.sessionTabs.ready()||c.servers.list().length===0)return;const h=c.tabs.list();if(!me){me=!0;const w=c.stores.sessionTabs.value;if(w.open.length>0){const C=new Set(h.map(z=>{var M;return(M=z.session)==null?void 0:M.id}).filter(z=>!!z)),m=T();for(const z of w.open){if(C.has(z.id))continue;const M=c.servers.get(z.server)?z.server:m;c.tabs.open({server:M,id:z.id},{focus:w.activeId===z.id})}return}}const b=[];let s="";for(const w of h)w.session&&(b.push({server:w.session.server.id,id:w.session.id}),w.active&&(s=w.session.id));const S=JSON.stringify({open:b,activeId:s});S!==ie&&(ie=S,c.stores.sessionTabs.set({open:b,activeId:s}))});const j=(a,h=!1)=>{if(a.length===0)return;const b=T();if(h){const s=new Set(a.map(S=>S.id));for(const S of c.tabs.list())S.session&&!s.has(S.session.id)&&c.tabs.close(S.key)}a.forEach((s,S)=>{const w=s.server&&c.servers.get(s.server)?s.server:b;c.tabs.open({server:w,id:s.id},{focus:S===a.length-1})})},ae=a=>{var s,S,w,C,m;if(!a.session)return;const h=((s=c.servers.get(a.session.server.id))==null?void 0:s.data)??((S=c.servers.get(T()))==null?void 0:S.data),b=h==null?void 0:h.session.get(a.session.id);return{server:a.session.server.id,id:a.session.id,title:((w=b==null?void 0:b.title)==null?void 0:w.trim())||a.session.id,directory:((C=a.session.location)==null?void 0:C.directory)||((m=b==null?void 0:b.location)==null?void 0:m.directory)||""}},ee=()=>{const a=[],h=new Set;for(const b of c.tabs.list()){const s=ae(b);!s||h.has(s.id)||(h.add(s.id),a.push(s))}return a},le=a=>{if(a.length===0)return"Tab group";const h=new Set(a.map(b=>b.directory).filter(Boolean));if(h.size===1){const s=[...h][0].split("/").filter(Boolean).pop();if(s)return s}return a[0].title.slice(0,40)||"Tab group"},Ee=(a,h)=>{const b=a.trim();if(!b||h.length===0)return!1;const s=ze[c.stores.bookmarks.value.groups.length%ze.length].id,S={id:`grp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:b,color:s,updatedAt:Date.now(),sessions:h.map(w=>({...w}))};return c.stores.bookmarks.update(w=>{w.groups.unshift(S)}),c.toast.show({variant:"success",title:`Saved tab group "${S.name}"`,description:`${h.length} session${h.length===1?"":"s"}`}),!0},ce=(a,h)=>{if(h.length===0)return;let b="",s=0;c.stores.bookmarks.update(S=>{const w=S.groups.find(m=>m.id===a);if(!w)return;b=w.name;const C=new Set(w.sessions.map(m=>m.id));for(const m of h)C.has(m.id)||(w.sessions.push({...m}),C.add(m.id),s++);w.updatedAt=Date.now()}),b&&c.toast.show({variant:"success",title:`Updated "${b}"`,description:s>0?`Added ${s} session(s)`:"All selected sessions were already in this group"})},[G,he]=o.createSignal(null);let ge;const fe=()=>he(null),It=a=>{const h=c.stores.bookmarks.value.groups,b=a.sessions.length,s=a.sessions.every(C=>Z(C.id)),S=Math.min(a.x,Math.max(8,window.innerWidth-270)),w=Math.min(a.y,Math.max(8,window.innerHeight-320));return(()=>{var C=Yn(),m=C.firstChild,z=m.firstChild,M=z.nextSibling;M.nextSibling;var E=m.nextSibling;E.firstChild;var q=E.nextSibling,V=q.nextSibling,we=V.firstChild;C.$$contextmenu=B=>B.preventDefault();var Qe=ge;return typeof Qe=="function"?e.use(Qe,C):ge=C,e.setStyleProperty(C,"left",`${S}px`),e.setStyleProperty(C,"top",`${w}px`),e.insert(m,b,z),e.insert(m,b===1?"session":"sessions",M),E.$$click=()=>{const B=a.sessions,F=a.onDone;fe(),ke&&Je?Je(B):qe("bookmarks",B),F==null||F()},e.insert(E,e.createComponent(c.ui.Icon,{name:"plus",size:"small"}),null),e.insert(C,e.createComponent(o.Show,{get when(){return h.length>0},get children(){return[jn(),Fn(),e.createComponent(o.For,{each:h,children:B=>(()=>{var F=Gn(),te=F.firstChild,be=te.firstChild,de=be.nextSibling,Oe=te.nextSibling;return F.$$click=()=>{var Te;ce(B.id,a.sessions),(Te=a.onDone)==null||Te.call(a),fe()},e.insert(de,()=>B.name),e.insert(Oe,()=>B.sessions.length),e.effect(Te=>e.setStyleProperty(be,"background",St(B.color))),F})()})]}}),q),e.insert(C,e.createComponent(o.Show,{get when(){return a.showOpenAction},get children(){var B=Nn(),F=B.firstChild;return F.firstChild,B.$$click=()=>{var te;j(a.sessions,!1),(te=a.onDone)==null||te.call(a),fe()},e.insert(F,b>1?`${b} sessions`:"session",null),B}}),V),e.insert(C,e.createComponent(o.Show,{get when(){return e.memo(()=>!!(a.showCloseTabsAction&&a.tabKeys))()&&a.tabKeys.length>0},get children(){var B=Un(),F=B.firstChild,te=F.firstChild,be=te.nextSibling;return be.nextSibling,B.$$click=()=>{var de;for(const Oe of a.tabKeys??[])c.tabs.close(Oe);(de=a.onDone)==null||de.call(a),fe()},e.insert(F,()=>a.tabKeys.length,be),B}}),V),V.$$click=()=>{O(a.sessions.map(B=>B.id),!s),fe()},e.insert(we,s?"Mark as To be continued":"Mark as Done"),C})()},[xe,De]=o.createSignal(new Set);let Re;o.createEffect(()=>{const a=xe();document.querySelectorAll("[data-titlebar-tab-slot][data-tab-key]").forEach(b=>{const s=b.dataset.tabKey;s&&a.has(s)?b.setAttribute("data-oss-tab-selected","true"):b.removeAttribute("data-oss-tab-selected")})});const zt=a=>{G()&&ge&&!ge.contains(a.target)&&fe()},Dt=a=>{var S,w,C;if(a.button!==0)return;const h=a.target,b=(S=h==null?void 0:h.closest)==null?void 0:S.call(h,"[data-titlebar-tab-slot][data-tab-key]");if(!b){xe().size>0&&!((w=h==null?void 0:h.closest)!=null&&w.call(h,".oss-ctx-menu"))&&De(new Set);return}const s=b.dataset.tabKey;if(s)if(a.ctrlKey||a.metaKey)a.preventDefault(),a.stopPropagation(),De(m=>{const z=new Set(m);return z.has(s)?z.delete(s):z.add(s),z}),Re=s;else if(a.shiftKey){a.preventDefault(),a.stopPropagation();const m=c.tabs.list().map(q=>q.key),z=Re??((C=c.tabs.list().find(q=>q.active))==null?void 0:C.key)??s,M=m.indexOf(z),E=m.indexOf(s);if(M!==-1&&E!==-1){const[q,V]=M<=E?[M,E]:[E,M];De(new Set(m.slice(q,V+1)))}else De(new Set([s]));Re=s}else xe().size>0&&De(new Set),Re=s},Tt=a=>{var M;const h=a.target,b=(M=h==null?void 0:h.closest)==null?void 0:M.call(h,"[data-titlebar-tab-slot][data-tab-key]");if(!b)return;const s=b.dataset.tabKey;if(!s)return;const S=xe(),w=S.size>0&&S.has(s)?[...S]:a.ctrlKey||a.metaKey||a.shiftKey?[s]:[];if(w.length===0)return;const C=new Map(c.tabs.list().map(E=>[E.key,E])),m=[],z=[];for(const E of w){const q=C.get(E),V=q?ae(q):void 0;V&&(m.push(V),z.push(E))}m.length!==0&&(a.preventDefault(),a.stopPropagation(),he({x:a.clientX,y:a.clientY,sessions:m,tabKeys:z,showCloseTabsAction:!0,onDone:()=>De(new Set)}))},Bt=a=>{a.key==="Escape"&&G()&&fe()};document.addEventListener("pointerdown",zt,!0),document.addEventListener("click",Dt,!0),document.addEventListener("contextmenu",Tt,!0),document.addEventListener("keydown",Bt,!0),o.onCleanup(()=>{document.removeEventListener("pointerdown",zt,!0),document.removeEventListener("click",Dt,!0),document.removeEventListener("contextmenu",Tt,!0),document.removeEventListener("keydown",Bt,!0)});let ke,Je;const qe=(a="sessions",h)=>{var w;ke&&(ke.close(),ke=void 0);const b=(w=c.sessions.current())==null?void 0:w.directory,s=c.ui,S=c.dialogs.open(C=>{const[m,z]=o.createSignal(a),[M,E]=o.createSignal(""),[q,V]=o.createSignal(!1),[we,Qe]=o.createSignal(!1),[B,F]=o.createSignal("tbc"),[te,be]=o.createSignal(500),[de,Oe]=o.createSignal(null),[Te,Kt]=o.createSignal(!0),[kn,Mt]=o.createSignal(!1),[wn,At]=o.createSignal(!1),[Be,Pt]=o.createSignal(null),[Cn,We]=o.createSignal(null),[Ce,Se]=o.createSignal(void 0),[at,lt]=o.createSignal(void 0),[P,U]=o.createSignal(new Set),[Sn,Lt]=o.createSignal(void 0),[ct,$n]=o.createSignal(!1),[_n,Et]=o.createSignal(!1),[Rt,dt]=o.createSignal([]),[In,pt]=o.createSignal({}),[qt,zn]=o.createSignal("auto"),[Ot,Ke]=o.createSignal(h&&h.length>0?{sessions:h,name:le(h)}:null),[jt,je]=o.createSignal(null),[ut,Ft]=o.createSignal("");let Fe,Ne=null;const mt=(t,r)=>{if(t.length===0){c.toast.show({variant:"default",title:"No sessions selected to bookmark"});return}Ke({sessions:t,name:le(t),onSaved:r})};Je=t=>{mt(t)},o.onCleanup(()=>{ke===S&&(ke=void 0),Je=void 0});const Dn=o.createMemo(()=>{var i;const t=c.servers.get(T()),r=t==null?void 0:t.data,p=new Set,y=new Set;if(r){for(const l of r.session.active())p.add(r.session.root(l));for(const l of r.session.permission.sessions())y.add(r.session.root(l));for(const l of r.session.form.sessions())y.add(r.session.root(l))}const n=new Set;let u;for(const l of c.tabs.list()){const v=(i=l.session)==null?void 0:i.id;if(!v)continue;const d=r?r.session.root(v):v;n.add(d),l.active&&(u=d)}return{runningRoots:p,attentionRoots:y,openTabs:n,focusedSessionId:u}}),Nt=t=>{const r=Dn();return r.attentionRoots.has(t)?"attention":r.runningRoots.has(t)?"running":r.focusedSessionId===t?"focused":r.openTabs.has(t)?"open":"idle"};let x,Ze=0,et=0;const $e=o.createMemo(()=>{var t;return((t=de())==null?void 0:t.items)??[]}),ht=o.createMemo(()=>As($e())),_e=o.createMemo(()=>c.stores.bookmarks.value.groups),H=o.createMemo(()=>{var y;const t=T(),r=(y=c.servers.get(t))==null?void 0:y.data,p=[];for(const n of c.tabs.list()){const u=ae(n);if(!u)continue;const i=r==null?void 0:r.session.get(u.id),l=i==null?void 0:i.model,v=l?`${l.providerID}/${l.id}`:"";p.push({tabKey:n.key,session:u,active:n.active,lastModel:v})}return p}),Tn=o.createMemo(()=>{const t=new Set,r=ht();if(r.length===0)return t;const p=r[0];if(t.add(p.key),p.months.length>0){const y=p.months[0];t.add(y.key);for(const n of y.days.slice(0,2))t.add(n.key)}return t}),Ie=t=>{const r=In()[t];if(r!==void 0)return r;if(M().trim().length>0||Be()!==null)return!0;const p=qt();return p==="expanded"?!0:p==="collapsed"?!1:Tn().has(t)},gt=t=>{const r=!Ie(t);pt(p=>({...p,[t]:r}))},Me=o.createMemo(()=>{const t=[];for(const r of ht())if(Ie(r.key)){for(const p of r.months)if(Ie(p.key))for(const y of p.days)Ie(y.key)&&t.push(...y.items)}return t}),Ue=o.createMemo(()=>{const t=Ce(),r=Me();return(t?r.find(p=>p.sessionId===t):void 0)??r[0]??$e()[0]}),ft=o.createMemo(()=>{const t=P(),r=T();return m()==="openTabs"?H().filter(p=>t.has(p.session.id)).map(p=>p.session):$e().filter(p=>t.has(p.sessionId)).map(p=>({server:r,id:p.sessionId,title:p.title,directory:p.directory}))}),Ye=(t,r=!1)=>{const p=m()==="openTabs"?H().map(n=>n.session.id):Me().map(n=>n.sessionId),y=Sn();if(r&&y&&y!==t){const n=p.indexOf(y),u=p.indexOf(t);if(n!==-1&&u!==-1){const[i,l]=n<=u?[n,u]:[u,n];U(v=>{const d=new Set(v);for(const k of p.slice(i,l+1))d.add(k);return d}),Lt(t);return}}U(n=>{const u=new Set(n);return u.has(t)?u.delete(t):u.add(t),u}),Lt(t)},tt=t=>{t.length!==0&&U(r=>{const p=new Set(r);if(t.every(n=>p.has(n)))for(const n of t)p.delete(n);else for(const n of t)p.add(n);return p})},Ut=async(t,r,p,y,n,u,i)=>{var v;const l=++Ze;Kt(!0),We(null);try{const d=u?[...u.reasons.keys()]:y==="done"?n:void 0,k=!u&&y==="tbc"?n:void 0,_=await c.client.rpc(it).search({query:t,directory:r&&b?b:void 0,includeArchived:p,onlySessionIds:d,excludeSessionIds:k,limit:i,offset:0});if(l!==Ze)return;Oe(_),(!Ce()||!_.items.some(I=>I.sessionId===Ce()))&&Se((v=_.items[0])==null?void 0:v.sessionId)}catch(d){if(l!==Ze)return;We(d instanceof Error?d.message:String(d))}finally{l===Ze&&Kt(!1)}};let bt;o.createEffect(()=>{const t=M(),r=q(),p=we(),y=B(),n=c.stores.doneSessions.value.ids,u=Be(),i=te();clearTimeout(bt),bt=setTimeout(()=>{Ut(t,r,p,y,n,u,i)},t?110:0)}),o.onCleanup(()=>clearTimeout(bt)),o.createEffect(()=>{const t=ct(),r=Ue();if(!t||!r||m()!=="sessions"){dt([]);return}const p=++et;Et(!0),c.client.rpc(it).prompts({sessionId:r.sessionId}).then(y=>{if(p!==et)return;dt(y.prompts)}).catch(()=>{p===et&&dt([])}).finally(()=>{p===et&&Et(!1)})});const vt=t=>{const r=t??Ue();r&&(j([{id:r.sessionId}]),C.close())},yt=()=>{const t=ft();t.length!==0&&(j(t),C.close())},Yt=()=>{const t=ft();t.length!==0&&mt(t,()=>U(new Set))},Gt=async()=>{Mt(!0);try{await c.client.rpc(it).refresh({}),await Ut(M(),q(),we(),B(),c.stores.doneSessions.value.ids,Be(),te())}finally{Mt(!1)}},Bn=async()=>{At(!0),We(null);try{const t=await c.client.rpc(it).findUnfinished({excludeSessionIds:c.stores.doneSessions.value.ids,directory:q()&&b?b:void 0,includeArchived:we(),limit:120}),r=new Map;for(const p of t.matches)r.set(p.sessionId,p.reason);Pt({scanned:t.scanned,model:t.model,reasons:r}),z("sessions")}catch(t){We(t instanceof Error?t.message:String(t))}finally{At(!1)}},Ht=(t,r,p)=>{t.preventDefault(),t.stopPropagation();const y=P();let n,u;y.size>0&&y.has(r.id)?(n=ft(),m()==="openTabs"&&(u=H().filter(i=>y.has(i.session.id)).map(i=>i.tabKey))):(n=[r],p&&(u=[p])),he({x:t.clientX,y:t.clientY,sessions:n,tabKeys:u,showOpenAction:m()==="sessions",showCloseTabsAction:m()==="openTabs",onDone:()=>U(new Set)})},Ae=o.createMemo(()=>m()==="sessions"?Me().map(t=>t.sessionId):m()==="openTabs"?H().map(t=>t.session.id):m()==="bookmarks"?_e().map(t=>t.id):[]),Kn=t=>{if(!x)return;const r=x.getBoundingClientRect(),p=m()==="bookmarks"?"data-group-id":"data-session-id",n=Array.from(x.querySelectorAll(`[${p}]`)).filter(v=>{const d=v.getBoundingClientRect();return d.bottom>r.top+6&&d.top<r.bottom-6});if(n.length===0)return;const u=n.filter(v=>{const d=v.getBoundingClientRect();return d.top>=r.top-2&&d.bottom<=r.bottom+2}),i=u.length>0?u:n,l=t==="first"?i[0]:i[i.length-1];return(l==null?void 0:l.getAttribute(p))??void 0},Vt=t=>{if(!t||!x)return!1;const r=m()==="bookmarks"?"data-group-id":"data-session-id",p=x.querySelector(`[${r}="${t}"]`);if(!p)return!1;const y=x.getBoundingClientRect(),n=p.getBoundingClientRect();return n.bottom>y.top+4&&n.top<y.bottom-4},Xt=t=>{var v,d,k,_;const r=Ae();if(r.length===0)return;const p=document.activeElement;p&&(p.tagName==="INPUT"||p.tagName==="TEXTAREA")&&(x==null||x.focus({preventScroll:!0}));const y=m()==="bookmarks"?at():Ce(),n=t>0&&Ne==="down"||t>0&&!Vt(y)?"first":t<0&&Ne==="up"||t<0&&!Vt(y)?"last":null;if(Ne=null,n){const I=Kn(n);if(I){m()==="bookmarks"?(lt(I),(v=x==null?void 0:x.querySelector(`[data-group-id="${I}"]`))==null||v.scrollIntoView({block:"nearest"})):(Se(I),(d=x==null?void 0:x.querySelector(`[data-session-id="${I}"]`))==null||d.scrollIntoView({block:"nearest"}));return}}if(m()==="bookmarks"){const I=y?r.indexOf(y):-1,ne=I===-1?t>0?0:r.length-1:(I+t+r.length)%r.length,X=r[ne];lt(X),(k=x==null?void 0:x.querySelector(`[data-group-id="${X}"]`))==null||k.scrollIntoView({block:"nearest"});return}const u=y?r.indexOf(y):-1,i=u===-1?t>0?0:r.length-1:(u+t+r.length)%r.length,l=r[i];Se(l),(_=x==null?void 0:x.querySelector(`[data-session-id="${l}"]`))==null||_.scrollIntoView({block:"nearest"})},Jt=t=>{var u,i,l,v;const r=t.target,p=(r==null?void 0:r.tagName)==="INPUT"&&r.type!=="checkbox"&&r.type!=="button",y=(r==null?void 0:r.tagName)==="TEXTAREA",n=p||y;if(t.key==="Escape"){if(G()){t.preventDefault(),t.stopPropagation(),fe();return}if(Ot()){t.preventDefault(),t.stopPropagation(),Ke(null);return}if(jt()){t.preventDefault(),t.stopPropagation(),je(null);return}if(M().trim().length>0){t.preventDefault(),t.stopPropagation(),E("");return}return}if(!((u=r==null?void 0:r.closest)!=null&&u.call(r,".oss-inline-box"))){if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="f"){t.preventDefault(),t.stopPropagation();const d=Fe==null?void 0:Fe.querySelector(".oss-search-wrap input");d==null||d.focus(),d==null||d.select();return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="r"){t.preventDefault(),t.stopPropagation(),Gt();return}if(t.altKey&&!t.ctrlKey&&!t.metaKey&&t.key.toLowerCase()==="w"){t.preventDefault(),t.stopPropagation(),U(new Set),z(d=>d==="sessions"?"openTabs":d==="openTabs"?"bookmarks":"sessions");return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="a"&&!n){const d=Ae();d.length>0&&(t.preventDefault(),t.stopPropagation(),tt(d));return}if(t.key==="PageDown"){if(x){t.preventDefault(),t.stopPropagation();const d=Math.max(100,x.clientHeight-40);x.scrollTop=Math.min(x.scrollHeight-x.clientHeight,x.scrollTop+d),Ne="down";const k=document.activeElement;k&&(k.tagName==="INPUT"||k.tagName==="TEXTAREA")&&x.focus({preventScroll:!0})}return}if(t.key==="PageUp"){if(x){t.preventDefault(),t.stopPropagation();const d=Math.max(100,x.clientHeight-40);x.scrollTop=Math.max(0,x.scrollTop-d),Ne="up";const k=document.activeElement;k&&(k.tagName==="INPUT"||k.tagName==="TEXTAREA")&&x.focus({preventScroll:!0})}return}if(t.key==="ArrowDown"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="n"){t.preventDefault(),t.stopPropagation(),Xt(1);return}if(t.key==="ArrowUp"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="p"){t.preventDefault(),t.stopPropagation(),Xt(-1);return}if(t.key==="Home"&&!n){const d=Ae();d.length>0&&(t.preventDefault(),t.stopPropagation(),Se(d[0]),(i=x==null?void 0:x.querySelector(`[data-session-id="${d[0]}"]`))==null||i.scrollIntoView({block:"nearest"}));return}if(t.key==="End"&&!n){const d=Ae();if(d.length>0){t.preventDefault(),t.stopPropagation();const k=d[d.length-1];Se(k),(l=x==null?void 0:x.querySelector(`[data-session-id="${k}"]`))==null||l.scrollIntoView({block:"nearest"})}return}if(t.code==="Space"&&(!n||t.ctrlKey||t.metaKey)){if(m()==="sessions"||m()==="openTabs"){const d=Ce()??Ae()[0];d&&(t.preventDefault(),t.stopPropagation(),Ye(d,t.shiftKey))}return}if(t.key==="Enter"&&!t.isComposing){if(t.preventDefault(),t.stopPropagation(),m()==="bookmarks"){const d=at()??((v=_e()[0])==null?void 0:v.id),k=_e().find(_=>_.id===d);k&&(j(k.sessions,!1),C.close());return}if(P().size>0)yt();else if(m()==="openTabs"){const d=Ce()??Ae()[0],k=H().find(_=>_.session.id===d);k&&(c.tabs.focus(k.tabKey),C.close())}else vt()}}};return document.addEventListener("keydown",Jt,!0),o.onCleanup(()=>document.removeEventListener("keydown",Jt,!0)),e.createComponent(s.Dialog,{title:"All sessions, prompts & tab groups",description:"Browse YY/MM/DD history, mark Done/TBC, find unfinished sessions with an LLM, or right-click multi-selected tabs to bookmark into Chrome-style groups.",size:"x-large",get footer(){return(()=>{var t=ss(),r=t.firstChild,p=r.nextSibling;return e.insert(p,e.createComponent(o.Show,{get when(){return m()==="sessions"},get children(){return e.createComponent(s.Button,{variant:"ghost",onClick:()=>$n(y=>!y),get children(){return ct()?"Hide prompts pane":"Inspect prompts"}})}}),null),e.insert(p,e.createComponent(s.Button,{variant:"neutral",get onClick(){return C.close},children:"Close"}),null),e.insert(p,e.createComponent(o.Show,{get when(){return P().size>0},get fallback(){return e.createComponent(o.Show,{get when(){return m()==="sessions"},get children(){return e.createComponent(s.Button,{variant:"contrast",get disabled(){return!Ue()},onClick:()=>vt(),children:"Open session"})}})},get children(){return e.createComponent(s.Button,{variant:"contrast",onClick:yt,get children(){return["Open ",e.memo(()=>P().size)," selected"]}})}}),null),t})()},get children(){var t=ns(),r=t.firstChild,p=r.firstChild,y=Fe;return typeof y=="function"?e.use(y,t):Fe=t,e.insert(p,e.createComponent(s.Button,{size:"small",get variant(){return m()==="sessions"?"contrast":"ghost"},onClick:()=>{U(new Set),z("sessions")},children:"Sessions (YY/MM/DD)"}),null),e.insert(p,e.createComponent(s.Button,{size:"small",get variant(){return m()==="openTabs"?"contrast":"ghost"},onClick:()=>{U(new Set),z("openTabs")},get children(){return["Open tabs (",e.memo(()=>H().length),")"]}}),null),e.insert(p,e.createComponent(s.Button,{size:"small",get variant(){return m()==="bookmarks"?"contrast":"ghost"},icon:"pin",onClick:()=>{U(new Set),z("bookmarks")},get children(){return["Bookmarked tab groups (",e.memo(()=>_e().length),")"]}}),null),e.insert(r,e.createComponent(s.Button,{size:"small",variant:"neutral",icon:"plus",onClick:()=>mt(ee()),get children(){return["Bookmark all open (",e.memo(()=>ee().length),")"]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return Ot()},keyed:!0,children:n=>(()=>{var u=os(),i=u.firstChild,l=i.firstChild,v=l.nextSibling;v.nextSibling;var d=i.nextSibling;return e.insert(i,()=>n.sessions.length,v),e.insert(d,e.createComponent(s.TextInput,{label:"Tab group name",placeholder:"Group name (e.g. vedAH-svara)",get value(){return n.name},onInput:k=>Ke(_=>_?{..._,name:k}:null),onSubmit:k=>{var _;Ee(k,n.sessions)&&((_=n.onSaved)==null||_.call(n),Ke(null))},autofocus:!0})),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"contrast",get disabled(){return!n.name.trim()},onClick:()=>{var k;Ee(n.name,n.sessions)&&((k=n.onSaved)==null||k.call(n),Ke(null))},children:"Save group"}),null),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"ghost",onClick:()=>Ke(null),children:"Cancel"}),null),u})()}),null),e.insert(t,e.createComponent(o.Show,{get when(){return m()==="sessions"},get children(){return[(()=>{var n=Hn(),u=n.firstChild,i=u.nextSibling;return e.insert(u,e.createComponent(s.TextInput,{label:"Search sessions and prompts",placeholder:"Search titles, prompts, directory, or ses_... ID (empty to browse)",type:"search",get value(){return M()},onInput:l=>{pt({}),be(500),E(l)},autofocus:!0})),e.insert(i,e.createComponent(s.Button,{size:"small",get variant(){return Be()?"contrast":"neutral"},icon:"bolt",get busy(){return wn()},onClick:()=>void Bn(),children:"Find unfinished (LLM)"}),null),e.insert(i,e.createComponent(s.Button,{size:"small",get variant(){return B()==="tbc"?"contrast":"neutral"},onClick:()=>F(l=>l==="tbc"?"all":l==="all"?"done":"tbc"),get children(){return e.memo(()=>B()==="tbc")()?"Status: TBC only":B()==="done"?"Status: Done only":"Status: All"}}),null),e.insert(i,e.createComponent(o.Show,{when:b,get children(){return e.createComponent(s.Button,{size:"small",get variant(){return q()?"contrast":"neutral"},onClick:()=>V(l=>!l),get children(){return q()?"Current folder":"All projects"}})}}),null),e.insert(i,e.createComponent(s.Button,{size:"small",get variant(){return we()?"contrast":"neutral"},onClick:()=>Qe(l=>!l),get children(){return we()?"Archived: shown":"Archived: hidden"}}),null),e.insert(i,e.createComponent(s.Button,{size:"small",variant:"ghost",onClick:()=>{pt({}),zn(l=>l==="expanded"?"collapsed":"expanded")},get children(){return qt()==="expanded"?"Collapse all":"Expand all"}}),null),e.insert(i,e.createComponent(s.Button,{size:"small",variant:"ghost",icon:"refresh",get busy(){return kn()},onClick:()=>void Gt(),children:"Refresh"}),null),n})(),e.createComponent(o.Show,{get when(){return Be()},children:n=>(()=>{var u=rs(),i=u.firstChild,l=i.firstChild,v=l.nextSibling,d=v.nextSibling,k=d.nextSibling,_=k.nextSibling,I=_.nextSibling;return I.nextSibling,e.insert(v,()=>n().reasons.size),e.insert(i,()=>n().scanned,k),e.insert(i,()=>n().model,I),e.insert(u,e.createComponent(s.Button,{size:"small",variant:"ghost",onClick:()=>Pt(null),children:"Clear LLM filter"}),null),u})()}),e.createComponent(o.Show,{get when(){return P().size>0},get children(){var n=Vn(),u=n.firstChild,i=u.firstChild;return e.insert(i,()=>P().size),e.insert(n,e.createComponent(s.Button,{size:"small",variant:"contrast",onClick:yt,get children(){return["Open ",e.memo(()=>P().size)," selected"]}}),null),e.insert(n,e.createComponent(s.Button,{size:"small",variant:"neutral",onClick:Yt,children:"Bookmark as group"}),null),e.insert(n,e.createComponent(s.Button,{size:"small",variant:"neutral",onClick:()=>{O([...P()],!0),U(new Set)},children:"Mark Done"}),null),e.insert(n,e.createComponent(s.Button,{size:"small",variant:"neutral",onClick:()=>{O([...P()],!1),U(new Set)},children:"Mark TBC"}),null),e.insert(n,e.createComponent(s.Button,{size:"small",variant:"ghost",onClick:()=>U(new Set),children:"Clear"}),null),n}}),(()=>{var n=Xn(),u=n.firstChild,i=u.nextSibling;return e.insert(u,e.createComponent(o.Show,{get when(){return de()},fallback:"Indexing sessions…",children:l=>`Showing ${l().items.length} of ${l().total} matches (${l().indexedSessions} sessions · ${l().indexedPrompts} user prompts · ${Y().size} marked done)`})),e.insert(i,e.createComponent(o.Show,{get when(){return Me().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",onClick:()=>tt(Me().map(l=>l.sessionId)),get children(){return Me().every(l=>P().has(l.sessionId))?"Unselect visible":"Select visible"}})}}),null),e.insert(i,e.createComponent(o.Show,{get when(){return Te()},get children(){return e.createComponent(s.Loader,{size:"small"})}}),null),n})(),e.createComponent(o.Show,{get when(){return Cn()},children:n=>(()=>{var u=is();return u.firstChild,e.insert(u,n,null),u})()}),(()=>{var n=Zn(),u=n.firstChild,i=x;return typeof i=="function"?e.use(i,u):x=u,e.insert(u,e.createComponent(o.Show,{get when(){return!Te()||$e().length>0},get fallback(){return(()=>{var l=mn();return e.insert(l,e.createComponent(s.Loader,{size:"normal"})),l})()},get children(){return e.createComponent(o.Show,{get when(){return $e().length>0},get fallback(){return as()},get children(){return[e.createComponent(o.For,{get each(){return ht()},children:l=>{const v=()=>Ie(l.key);return(()=>{var d=hn(),k=d.firstChild,_=k.firstChild,I=_.firstChild,ne=I.firstChild,X=I.nextSibling,J=X.nextSibling;return _.$$click=()=>gt(l.key),e.insert(_,e.createComponent(s.Icon,{get name(){return v()?"chevron-down":"chevron-right"},size:"small"}),I),e.insert(I,()=>l.yy,ne),e.insert(X,()=>l.fullYear),e.insert(J,()=>l.count),e.insert(d,e.createComponent(o.Show,{get when(){return v()},get children(){var se=Ct();return e.insert(se,e.createComponent(o.For,{get each(){return l.months},children:$=>{const L=()=>Ie($.key);return(()=>{var A=hn(),N=A.firstChild,f=N.firstChild,R=f.firstChild,Q=R.firstChild,pe=R.nextSibling,nt=pe.nextSibling;return f.$$click=()=>gt($.key),e.insert(f,e.createComponent(s.Icon,{get name(){return L()?"chevron-down":"chevron-right"},size:"small"}),R),e.insert(R,()=>$.key,Q),e.insert(pe,()=>$.monthName),e.insert(nt,()=>$.count),e.insert(A,e.createComponent(o.Show,{get when(){return L()},get children(){var Qt=Ct();return e.insert(Qt,e.createComponent(o.For,{get each(){return $.days},children:ue=>{const Wt=()=>Ie(ue.key),xt=()=>ue.items.map(Ge=>Ge.sessionId);return(()=>{var Ge=ls(),Mn=Ge.firstChild,st=Mn.firstChild,kt=st.nextSibling,wt=kt.firstChild,Zt=wt.nextSibling,An=Zt.nextSibling;return st.addEventListener("change",()=>tt(xt())),kt.$$click=()=>gt(ue.key),e.insert(kt,e.createComponent(s.Icon,{get name(){return Wt()?"chevron-down":"chevron-right"},size:"small"}),wt),e.insert(wt,()=>ue.key),e.insert(Zt,()=>ue.weekday),e.insert(An,()=>ue.items.length),e.insert(Ge,e.createComponent(o.Show,{get when(){return Wt()},get children(){var ot=Ct();return e.insert(ot,e.createComponent(o.For,{get each(){return ue.items},children:D=>{const ve=()=>Nt(D.sessionId),en=()=>xn(D.lastModel),He=()=>Z(D.sessionId),Pn=()=>{var oe;return(oe=Be())==null?void 0:oe.reasons.get(D.sessionId)},Ln=()=>({server:T(),id:D.sessionId,title:D.title,directory:D.directory});return(()=>{var oe=vs(),tn=oe.firstChild,nn=tn.firstChild,rt=tn.nextSibling,sn=rt.firstChild,Pe=sn.firstChild,Ve=Pe.firstChild,En=Pe.nextSibling,re=sn.nextSibling,on=re.firstChild,ye=on.nextSibling,Rn=ye.firstChild,qn=rt.nextSibling,Xe=qn.firstChild,rn=Xe.firstChild;return oe.$$contextmenu=g=>Ht(g,Ln()),oe.addEventListener("mouseenter",()=>Se(D.sessionId)),nn.$$click=g=>{g.stopPropagation(),Ye(D.sessionId,g.shiftKey)},rt.$$click=g=>{if(g.shiftKey||g.ctrlKey||g.metaKey){g.preventDefault(),Ye(D.sessionId,g.shiftKey);return}vt(D)},e.insert(Pe,e.createComponent(o.Show,{get when(){return ve()==="running"},get children(){var g=gn();return g.firstChild,e.insert(g,e.createComponent(s.Icon,{name:"bolt",size:"small"}),null),g}}),Ve),e.insert(Pe,e.createComponent(o.Show,{get when(){return ve()==="attention"},get children(){var g=cs();return g.firstChild,e.insert(g,e.createComponent(s.Icon,{name:"circle-exclamation",size:"small"}),null),g}}),Ve),e.insert(Pe,e.createComponent(o.Show,{get when(){return ve()==="focused"},get children(){var g=fn();return g.firstChild,e.insert(g,e.createComponent(s.Icon,{name:"status-active",size:"small"}),null),g}}),Ve),e.insert(Pe,e.createComponent(o.Show,{get when(){return ve()==="open"},get children(){var g=ds();return g.firstChild,e.insert(g,e.createComponent(s.Icon,{name:"eye",size:"small"}),null),g}}),Ve),e.insert(Ve,()=>D.title),e.insert(En,()=>$t(D.timeUpdated)),e.insert(on,()=>_t(D.directory)),e.insert(re,e.createComponent(o.Show,{get when(){return ve()==="running"},get children(){return ps()}}),ye),e.insert(re,e.createComponent(o.Show,{get when(){return ve()==="attention"},get children(){return us()}}),ye),e.insert(re,e.createComponent(o.Show,{get when(){return ve()==="focused"},get children(){return bn()}}),ye),e.insert(re,e.createComponent(o.Show,{get when(){return ve()==="open"},get children(){return ms()}}),ye),e.insert(re,e.createComponent(o.Show,{get when(){return Pn()},children:g=>(()=>{var Le=ys();return Le.firstChild,e.insert(Le,g,null),Le})()}),ye),e.insert(re,e.createComponent(o.Show,{get when(){return en()},get children(){var g=vn();return e.insert(g,en),e.effect(()=>e.setAttribute(g,"title",D.lastModel)),g}}),ye),e.insert(ye,()=>D.promptCount,Rn),e.insert(re,e.createComponent(o.Show,{get when(){return D.matchSource!=="browse"},get children(){var g=hs();return g.firstChild,e.insert(g,()=>D.matchSource,null),g}}),null),e.insert(re,e.createComponent(o.Show,{get when(){return D.archived},get children(){return gs()}}),null),e.insert(re,e.createComponent(o.Show,{get when(){return D.outcome==="failed"},get children(){return fs()}}),null),e.insert(rt,e.createComponent(o.Show,{get when(){return D.snippet},get children(){var g=bs();return e.insert(g,()=>D.snippet),g}}),null),Xe.$$click=g=>{g.stopPropagation(),O([D.sessionId],!He())},e.insert(Xe,e.createComponent(s.Icon,{get name(){return He()?"circle-check":"clock"},size:"small"}),rn),e.insert(rn,()=>He()?"Done":"TBC"),e.effect(g=>{var pn;var Le=D.sessionId,an=((pn=Ue())==null?void 0:pn.sessionId)===D.sessionId?"true":"false",ln=P().has(D.sessionId)?"true":"false",cn=`oss-status-btn ${He()?"oss-status-done":""}`,dn=He()?"Marked Done — click to set To be continued":"To be continued — click to mark Done";return Le!==g.e&&e.setAttribute(oe,"data-session-id",g.e=Le),an!==g.t&&e.setAttribute(oe,"data-active",g.t=an),ln!==g.a&&e.setAttribute(oe,"data-checked",g.a=ln),cn!==g.o&&e.className(Xe,g.o=cn),dn!==g.i&&e.setAttribute(Xe,"title",g.i=dn),g},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),e.effect(()=>nn.checked=P().has(D.sessionId)),oe})()}})),ot}}),null),e.effect(()=>e.setAttribute(st,"title",`Select all ${ue.items.length} sessions on ${ue.key}`)),e.effect(()=>st.checked=xt().length>0&&xt().every(ot=>P().has(ot))),Ge})()}})),Qt}}),null),A})()}})),se}}),null),d})()}}),e.createComponent(o.Show,{get when(){var l;return(((l=de())==null?void 0:l.total)??0)>$e().length},get children(){var l=Jn();return e.insert(l,e.createComponent(s.Button,{size:"small",variant:"neutral",onClick:()=>be(v=>v+500),get children(){return["Load 500 more (",e.memo(()=>{var v;return(((v=de())==null?void 0:v.total)??0)-$e().length})," remaining)"]}})),l}})]}})}})),e.insert(n,e.createComponent(o.Show,{get when(){return ct()},get children(){var l=Wn(),v=l.firstChild;return e.insert(v,()=>{var d;return((d=Ue())==null?void 0:d.title)??"Prompts"}),e.insert(l,e.createComponent(o.Show,{get when(){return!_n()},get fallback(){return(()=>{var d=mn();return e.insert(d,e.createComponent(s.Loader,{size:"small"})),d})()},get children(){var d=Qn();return e.insert(d,e.createComponent(o.Show,{get when(){return Rt().length>0},get fallback(){return xs()},get children(){return e.createComponent(o.For,{get each(){return Rt()},children:k=>(()=>{var _=ks(),I=_.firstChild,ne=I.nextSibling;return e.insert(I,()=>$t(k.timeCreated)),e.insert(ne,()=>k.text),_})()})}})),d}}),null),l}}),null),n})()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return m()==="openTabs"},get children(){return[(()=>{var n=es();return n.firstChild,e.insert(n,e.createComponent(o.Show,{get when(){return H().length>0},get children(){return e.createComponent(s.Button,{size:"small",variant:"ghost",onClick:()=>tt(H().map(u=>u.session.id)),get children(){return H().every(u=>P().has(u.session.id))?"Unselect all":"Select all"}})}}),null),n})(),e.createComponent(o.Show,{get when(){return P().size>0},get children(){var n=ts(),u=n.firstChild,i=u.firstChild;return e.insert(i,()=>P().size),e.insert(n,e.createComponent(s.Button,{size:"small",variant:"contrast",onClick:Yt,children:"Bookmark to new group…"}),null),e.insert(n,e.createComponent(s.Button,{size:"small",variant:"danger",onClick:()=>{const l=P();for(const v of H())l.has(v.session.id)&&c.tabs.close(v.tabKey);U(new Set)},children:"Close selected tabs"}),null),e.insert(n,e.createComponent(s.Button,{size:"small",variant:"ghost",onClick:()=>U(new Set),children:"Clear"}),null),n}}),(()=>{var n=un(),u=x;return typeof u=="function"?e.use(u,n):x=n,e.insert(n,e.createComponent(o.Show,{get when(){return H().length>0},get fallback(){return ws()},get children(){return e.createComponent(o.For,{get each(){return H()},children:i=>{const l=()=>Nt(i.session.id),v=()=>Z(i.session.id);return(()=>{var d=Cs(),k=d.firstChild,_=k.firstChild,I=k.nextSibling,ne=I.firstChild,X=ne.firstChild,J=X.firstChild,se=ne.nextSibling,$=se.firstChild,L=I.nextSibling,A=L.firstChild,N=A.firstChild;return d.$$contextmenu=f=>Ht(f,i.session,i.tabKey),d.addEventListener("mouseenter",()=>Se(i.session.id)),_.$$click=f=>{f.stopPropagation(),Ye(i.session.id,f.shiftKey)},I.$$click=f=>{if(f.shiftKey||f.ctrlKey||f.metaKey){f.preventDefault(),Ye(i.session.id,f.shiftKey);return}c.tabs.focus(i.tabKey),C.close()},e.insert(X,e.createComponent(o.Show,{get when(){return l()==="running"},get children(){var f=gn();return f.firstChild,e.insert(f,e.createComponent(s.Icon,{name:"bolt",size:"small"}),null),f}}),J),e.insert(X,e.createComponent(o.Show,{get when(){return i.active},get children(){var f=fn();return f.firstChild,e.insert(f,e.createComponent(s.Icon,{name:"status-active",size:"small"}),null),f}}),J),e.insert(J,()=>i.session.title),e.insert($,()=>_t(i.session.directory)),e.insert(se,e.createComponent(o.Show,{get when(){return i.active},get children(){return bn()}}),null),e.insert(se,e.createComponent(o.Show,{get when(){return i.lastModel},get children(){var f=vn();return e.insert(f,()=>xn(i.lastModel)),e.effect(()=>e.setAttribute(f,"title",i.lastModel)),f}}),null),A.$$click=f=>{f.stopPropagation(),O([i.session.id],!v())},e.insert(A,e.createComponent(s.Icon,{get name(){return v()?"circle-check":"clock"},size:"small"}),N),e.insert(N,()=>v()?"Done":"TBC"),e.effect(f=>{var R=i.session.id,Q=Ce()===i.session.id?"true":"false",pe=P().has(i.session.id)?"true":"false",nt=`oss-status-btn ${v()?"oss-status-done":""}`;return R!==f.e&&e.setAttribute(d,"data-session-id",f.e=R),Q!==f.t&&e.setAttribute(d,"data-active",f.t=Q),pe!==f.a&&e.setAttribute(d,"data-checked",f.a=pe),nt!==f.o&&e.className(A,f.o=nt),f},{e:void 0,t:void 0,a:void 0,o:void 0}),e.effect(()=>_.checked=P().has(i.session.id)),d})()}})}})),n})()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return m()==="bookmarks"},get children(){var n=un(),u=x;return typeof u=="function"?e.use(u,n):x=n,e.insert(n,e.createComponent(o.Show,{get when(){return _e().length>0},get fallback(){return Ss()},get children(){return e.createComponent(o.For,{get each(){return _e()},children:i=>(()=>{var l=_s(),v=l.firstChild,d=v.firstChild,k=d.firstChild,_=k.nextSibling,I=_.nextSibling,ne=I.firstChild,X=I.nextSibling,J=d.nextSibling,se=v.nextSibling;return l.addEventListener("mouseenter",()=>lt(i.id)),k.$$click=()=>{c.stores.bookmarks.update($=>{const L=$.groups.find(A=>A.id===i.id);L&&(L.color=Ds(L.color))})},e.insert(_,()=>i.name),e.insert(I,()=>i.sessions.length,ne),e.insert(X,()=>$t(i.updatedAt)),e.insert(J,e.createComponent(s.Button,{size:"small",variant:"contrast",onClick:()=>{j(i.sessions,!1),C.close()},children:"Open all"}),null),e.insert(J,e.createComponent(s.Button,{size:"small",variant:"neutral",onClick:()=>{j(i.sessions,!0),C.close()},children:"Replace open tabs"}),null),e.insert(J,e.createComponent(s.Button,{size:"small",variant:"ghost",onClick:()=>ce(i.id,ee()),children:"+ Add open tabs"}),null),e.insert(J,e.createComponent(s.Button,{size:"small",variant:"ghost",onClick:()=>{je(i.id),Ft(i.name)},children:"Rename"}),null),e.insert(J,e.createComponent(s.Button,{size:"small",variant:"danger",onClick:()=>{c.stores.bookmarks.update($=>{$.groups=$.groups.filter(L=>L.id!==i.id)})},children:"Delete"}),null),e.insert(l,e.createComponent(o.Show,{get when(){return jt()===i.id},get children(){var $=$s(),L=$.firstChild;return e.insert(L,e.createComponent(s.TextInput,{label:"New group name",get value(){return ut()},onInput:Ft,onSubmit:A=>{const N=A.trim();N&&(c.stores.bookmarks.update(f=>{const R=f.groups.find(Q=>Q.id===i.id);R&&(R.name=N,R.updatedAt=Date.now())}),je(null))},autofocus:!0})),e.insert($,e.createComponent(s.Button,{size:"small",variant:"contrast",get disabled(){return!ut().trim()},onClick:()=>{const A=ut().trim();A&&(c.stores.bookmarks.update(N=>{const f=N.groups.find(R=>R.id===i.id);f&&(f.name=A,f.updatedAt=Date.now())}),je(null))},children:"Save"}),null),e.insert($,e.createComponent(s.Button,{size:"small",variant:"ghost",onClick:()=>je(null),children:"Cancel"}),null),$}}),se),e.insert(se,e.createComponent(o.For,{get each(){return i.sessions},children:$=>(()=>{var L=Is(),A=L.firstChild,N=A.firstChild,f=N.nextSibling;return A.$$click=()=>{j([$],!1),C.close()},e.insert(N,()=>$.title),e.insert(f,()=>_t($.directory)),e.insert(L,e.createComponent(s.IconButton,{icon:"close-small",label:"Remove from group",size:"small",variant:"ghost",onClick:()=>{c.stores.bookmarks.update(R=>{const Q=R.groups.find(pe=>pe.id===i.id);Q&&(Q.sessions=Q.sessions.filter(pe=>pe.id!==$.id),Q.updatedAt=Date.now())})}}),null),L})()})),e.effect($=>{var R;var L=i.id,A=(at()??((R=_e()[0])==null?void 0:R.id))===i.id?"true":"false",N=St(i.color),f=St(i.color);return L!==$.e&&e.setAttribute(l,"data-group-id",$.e=L),A!==$.t&&e.setAttribute(l,"data-active",$.t=A),N!==$.a&&e.setStyleProperty(k,"background",$.a=N),f!==$.o&&e.setStyleProperty(se,"border-left-color",$.o=f),$},{e:void 0,t:void 0,a:void 0,o:void 0}),l})()})}})),n}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return G()},keyed:!0,children:n=>It(n)}),null),t}})});ke=S};c.add(W.Slot,{at:"window.bottom",render:()=>e.createComponent(o.Show,{get when(){return e.memo(()=>!c.dialogs.active())()?G():null},keyed:!0,children:a=>It(a)})}),c.add(W.Command,()=>({id:"search",title:"Search all sessions & prompts",description:"Full-text search across all past sessions, user prompts, and bookmarked tab groups",keywords:"history past sessions prompts search fts unfinished",section:"navigation",bind:"mod+shift+k",slash:{name:"history"},featured:!0,run:()=>qe("sessions")})),c.add(W.Command,()=>({id:"bookmark-open-tabs",title:"Bookmark open sessions as tab group",description:"Save all currently open session tabs into a named Chrome-style tab group",keywords:"bookmark tab group save open sessions",section:"navigation",run:()=>qe("bookmarks",ee())})),c.add(W.Command,()=>({id:"open-bookmark-group",title:"Bookmarked tab groups (open or create)",description:"Open, create, rename, or manage saved Chrome-style tab groups",keywords:"bookmark tab group open create restore",section:"navigation",bind:"mod+shift+b",run:()=>{const a=c.stores.bookmarks.value.groups;qe("bookmarks",a.length===0?ee():void 0)}})),c.add(W.TitlebarItem,()=>({id:"search",icon:"magnifying-glass",label:xe().size>0?`All sessions (${xe().size} tabs)`:"All sessions",title:"Search all past sessions, prompts & bookmarked tab groups",run:()=>qe(xe().size>0?"openTabs":"sessions")}))}});e.delegateEvents(["contextmenu","click"]);exports.default=Ps;
