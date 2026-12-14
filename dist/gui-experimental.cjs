"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),T=require("effect"),s=require("solid-js"),Q=require("@opencode/plugin/gui"),Pn=require("@opencode/plugin/rpc"),ot=Pn.Rpc.define({id:"opencode-san.session-search",methods:{search:{input:{type:"object",properties:{query:{type:"string"},directory:{type:"string"},includeArchived:{type:"boolean"},includeEphemeral:{type:"boolean"},onlySessionIds:{type:"array",items:{type:"string"}},excludeSessionIds:{type:"array",items:{type:"string"}},limit:{type:"integer"},offset:{type:"integer"}},required:["query"],additionalProperties:!1},output:{type:"object",properties:{total:{type:"integer"},indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},items:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},title:{type:"string"},directory:{type:"string"},timeCreated:{type:"integer"},timeUpdated:{type:"integer"},archived:{type:"boolean"},outcome:{type:"string"},lastModel:{type:"string"},matchSource:{type:"string"},snippet:{type:"string"},promptCount:{type:"integer"}},required:["sessionId","title","directory","timeCreated","timeUpdated","archived","outcome","lastModel","matchSource","snippet","promptCount"],additionalProperties:!1}}},required:["total","indexedSessions","indexedPrompts","items"],additionalProperties:!1}},prompts:{input:{type:"object",properties:{sessionId:{type:"string"}},required:["sessionId"],additionalProperties:!1},output:{type:"object",properties:{sessionId:{type:"string"},prompts:{type:"array",items:{type:"object",properties:{messageId:{type:"string"},timeCreated:{type:"integer"},text:{type:"string"}},required:["messageId","timeCreated","text"],additionalProperties:!1}}},required:["sessionId","prompts"],additionalProperties:!1}},refresh:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},syncedMs:{type:"integer"}},required:["indexedSessions","indexedPrompts","syncedMs"],additionalProperties:!1}},findUnfinished:{input:{type:"object",properties:{excludeSessionIds:{type:"array",items:{type:"string"}},directory:{type:"string"},includeArchived:{type:"boolean"},limit:{type:"integer"}},additionalProperties:!1},output:{type:"object",properties:{scanned:{type:"integer"},model:{type:"string"},matches:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},reason:{type:"string"}},required:["sessionId","reason"],additionalProperties:!1}}},required:["scanned","model","matches"],additionalProperties:!1}}},events:{}});var An=e.template("<div class=oss-ctx-sep>"),Ln=e.template("<div class=oss-ctx-label>Add to tab group"),En=e.template("<button type=button class=oss-ctx-item><span>Open "),On=e.template("<button type=button class=oss-ctx-item><span>Close <!> open tab(s)"),qn=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label> <!> selected</div><button type=button class=oss-ctx-item><span>Bookmark to new tab group…</span></button><div class=oss-ctx-sep></div><button type=button class=oss-ctx-item><span>"),Rn=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px;overflow:hidden><span class=oss-dot></span><span style=overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span></span><span style=opacity:0.6;font-size:11px>"),jn=e.template("<div class=oss-toolbar><div class=oss-search-wrap></div><div class=oss-controls>"),Fn=e.template("<div class=oss-bulk-bar><span><strong></strong> selected (right-click any row for tab groups)"),Yn=e.template("<div class=oss-meta-bar><span></span><div style=display:flex;align-items:center;gap:8px>"),Nn=e.template("<div class=oss-footer-row>"),Un=e.template("<div class=oss-preview-list>"),Gn=e.template("<div class=oss-preview><div style=font-size:12px;font-weight:600>"),Hn=e.template("<div class=oss-body><div class=oss-list tabindex=-1>"),Vn=e.template("<div class=oss-meta-bar><span>Select multiple open tabs (checkbox, Shift+click, or Ctrl+click) and <strong>right-click</strong> to bookmark to a tab group."),Xn=e.template("<div class=oss-bulk-bar><span><strong></strong> tab(s) selected"),Jn=e.template("<div class=oss-list tabindex=-1>"),Qn=e.template("<div class=oss-list>"),Wn=e.template("<div class=oss-root><div class=oss-nav-tabs><div class=oss-nav-pills>"),Zn=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><span style=font-size:12px;opacity:0.68>↑/↓ navigate · Space toggle checkbox · Enter open · Ctrl+F find · Esc clear</span><div style=display:flex;gap:8px>"),es=e.template("<div class=oss-inline-box><span style=font-size:12.5px;font-weight:600>Save <!> session(s) as group:</span><div class=oss-inline-input-wrap>"),ts=e.template("<div class=oss-llm-bar><span>LLM filter active: <strong></strong> unfinished out of <!> checked (<!>)"),ns=e.template("<div class=oss-empty>Failed: "),ln=e.template("<div class=oss-empty>"),ss=e.template("<div class=oss-empty>No sessions matched the current filter."),xt=e.template("<div class=oss-tree-children>"),cn=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label>/</span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),os=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><input type=checkbox class=oss-check><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label></span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),dn=e.template('<span class=oss-active-icon title="Running right now"><span class="oss-dot oss-dot-running">'),rs=e.template('<span class=oss-active-icon title="Needs approval or input"><span class="oss-dot oss-dot-attention">'),pn=e.template('<span class=oss-active-icon title="Current active tab"><span class="oss-dot oss-dot-open">'),is=e.template('<span class=oss-active-icon title="Open in a tab"><span class="oss-dot oss-dot-open">'),as=e.template('<span class="oss-badge oss-badge-running">running'),ls=e.template('<span class="oss-badge oss-badge-attention">needs input'),un=e.template('<span class="oss-badge oss-badge-open">current tab'),cs=e.template('<span class="oss-badge oss-badge-open">open tab'),mn=e.template('<span class="oss-badge oss-badge-model">'),ds=e.template("<span class=oss-badge>matched: "),ps=e.template("<span class=oss-badge>archived"),us=e.template("<span class=oss-badge>failed"),ms=e.template("<div class=oss-snippet>"),hs=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div><span class=oss-row-date></span></div><div class=oss-row-sub><span class=oss-dir></span><span class=oss-badge> prompts</span></div></button><div class=oss-row-actions><button type=button><span>"),gs=e.template('<span class="oss-badge oss-badge-llm">LLM: '),fs=e.template("<div class=oss-empty>No user prompts recorded."),bs=e.template("<div class=oss-prompt-card><div class=oss-prompt-time></div><div>"),vs=e.template("<div class=oss-empty>No session tabs currently open."),ys=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div></div><div class=oss-row-sub><span class=oss-dir></span></div></button><div class=oss-row-actions><button type=button><span>"),xs=e.template("<div class=oss-empty>No bookmarked tab groups yet. Select multiple tabs on the tab bar (Ctrl/Shift+Click) and right-click, or select rows in Sessions / Open tabs."),ks=e.template("<div class=oss-inline-box><div class=oss-inline-input-wrap>"),ws=e.template('<div class=oss-group-card><div class=oss-group-hdr><div class=oss-group-title-row><button type=button class=oss-group-pill title="Cycle group color"></button><strong style=font-size:13.5px></strong><span class=oss-badge> sessions</span><span style=font-size:11px;opacity:0.6></span></div><div style=display:flex;gap:6px;flex-wrap:wrap></div></div><div class=oss-group-items>'),Cs=e.template("<div class=oss-group-item><button type=button class=oss-group-item-btn><span style=font-size:12.5px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span><span class=oss-dir style=font-size:11px;opacity:0.65>");const Ss=`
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
`,$e=[{id:"blue",label:"Steel",hex:"#3b82f6"},{id:"green",label:"Sage",hex:"#22c55e"},{id:"orange",label:"Copper",hex:"#f97316"},{id:"purple",label:"Iris",hex:"#8b5cf6"},{id:"pink",label:"Rose",hex:"#ec4899"},{id:"amber",label:"Amber",hex:"#eab308"}];function kt(l){var z;return((z=$e.find(U=>U.id===l))==null?void 0:z.hex)??$e[0].hex}function $s(l){const z=$e.findIndex(U=>U.id===l);return $e[(z+1)%$e.length].id}const _s=T.Schema.Struct({server:T.Schema.String,id:T.Schema.String}),zs=T.Schema.Struct({server:T.Schema.String,id:T.Schema.String,title:T.Schema.String,directory:T.Schema.String}),Is=T.Schema.Struct({id:T.Schema.String,name:T.Schema.String,color:T.Schema.String,updatedAt:T.Schema.Number,sessions:T.Schema.Array(zs)}),Ds=Q.Plugin.define({stores:{sessionTabs:Q.Store.global(T.Schema.Struct({open:T.Schema.Array(_s),activeId:T.Schema.String}),{open:[],activeId:""}),bookmarks:Q.Store.global(T.Schema.Struct({groups:T.Schema.Array(Is)}),{groups:[]}),doneSessions:Q.Store.global(T.Schema.Struct({ids:T.Schema.Array(T.Schema.String)}),{ids:[]})}});function hn(l){return String(l).padStart(2,"0")}function Ks(l){const z=new Map;for(const W of l){const O=new Date(W.timeUpdated||W.timeCreated),de=String(O.getFullYear()),ne=de.slice(-2),q=hn(O.getMonth()+1),se=hn(O.getDate()),oe=ne,re=`${ne}/${q}`,Ae=`${ne}/${q}/${se}`;let ie=z.get(oe);ie||(ie={yy:ne,fullYear:de,months:new Map,count:0},z.set(oe,ie)),ie.count++;let G=ie.months.get(re);if(!G){const ue=O.toLocaleDateString(void 0,{month:"short"});G={mm:q,monthName:ue,days:new Map,count:0},ie.months.set(re,G)}G.count++;let pe=G.days.get(Ae);if(!pe){const ue=O.toLocaleDateString(void 0,{weekday:"short"});pe={dd:se,weekday:ue,items:[]},G.days.set(Ae,pe)}pe.items.push(W)}const U=[];for(const[W,O]of z){const de=[];for(const[ne,q]of O.months){const se=[];for(const[oe,re]of q.days)se.push({key:oe,dd:re.dd,weekday:re.weekday,items:re.items});de.push({key:ne,mm:q.mm,monthName:q.monthName,days:se,count:q.count})}U.push({key:W,yy:O.yy,fullYear:O.fullYear,months:de,count:O.count})}return U}function wt(l){if(!l)return"";const z=new Date(l),U=new Date;return z.getFullYear()===U.getFullYear()&&z.getMonth()===U.getMonth()&&z.getDate()===U.getDate()?z.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):z.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function Ct(l){return l.replace(/^\/home\/[^/]+/,"~")}function gn(l){if(!l)return"";const z=l.indexOf("/");return z>=0?l.slice(z+1):l}const Ts=Q.Plugin.define({...Ds,setup(l){l.add(Q.Style,Ss);const z=()=>l.servers.list().find(r=>{var m;return(m=l.servers.get(r))==null?void 0:m.builtin})??"sidecar",U=s.createMemo(()=>new Set(l.stores.doneSessions.value.ids)),W=r=>U().has(r),O=(r,m)=>{r.length!==0&&l.stores.doneSessions.update(f=>{const n=new Set(f.ids);for(const x of r)m?n.add(x):n.delete(x);f.ids=[...n]})};let de=!1,ne="";s.createEffect(()=>{if(!l.layout.ready()||!l.stores.sessionTabs.ready()||l.servers.list().length===0)return;const m=l.tabs.list();if(!de){de=!0;const k=l.stores.sessionTabs.value;if(k.open.length>0){const w=new Set(m.map(C=>{var M;return(M=C.session)==null?void 0:M.id}).filter(C=>!!C)),h=z();for(const C of k.open){if(w.has(C.id))continue;const M=l.servers.get(C.server)?C.server:h;l.tabs.open({server:M,id:C.id},{focus:k.activeId===C.id})}return}}const f=[];let n="";for(const k of m)k.session&&(f.push({server:k.session.server.id,id:k.session.id}),k.active&&(n=k.session.id));const x=JSON.stringify({open:f,activeId:n});x!==ne&&(ne=x,l.stores.sessionTabs.set({open:f,activeId:n}))});const q=(r,m=!1)=>{if(r.length===0)return;const f=z();if(m){const n=new Set(r.map(x=>x.id));for(const x of l.tabs.list())x.session&&!n.has(x.session.id)&&l.tabs.close(x.key)}r.forEach((n,x)=>{const k=n.server&&l.servers.get(n.server)?n.server:f;l.tabs.open({server:k,id:n.id},{focus:x===r.length-1})})},se=r=>{var n,x,k,w,h;if(!r.session)return;const m=((n=l.servers.get(r.session.server.id))==null?void 0:n.data)??((x=l.servers.get(z()))==null?void 0:x.data),f=m==null?void 0:m.session.get(r.session.id);return{server:r.session.server.id,id:r.session.id,title:((k=f==null?void 0:f.title)==null?void 0:k.trim())||r.session.id,directory:((w=r.session.location)==null?void 0:w.directory)||((h=f==null?void 0:f.location)==null?void 0:h.directory)||""}},oe=()=>{const r=[],m=new Set;for(const f of l.tabs.list()){const n=se(f);!n||m.has(n.id)||(m.add(n.id),r.push(n))}return r},re=r=>{if(r.length===0)return"Tab group";const m=new Set(r.map(f=>f.directory).filter(Boolean));if(m.size===1){const n=[...m][0].split("/").filter(Boolean).pop();if(n)return n}return r[0].title.slice(0,40)||"Tab group"},Ae=(r,m)=>{const f=r.trim();if(!f||m.length===0)return!1;const n=$e[l.stores.bookmarks.value.groups.length%$e.length].id,x={id:`grp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:f,color:n,updatedAt:Date.now(),sessions:m.map(k=>({...k}))};return l.stores.bookmarks.update(k=>{k.groups.unshift(x)}),l.toast.show({variant:"success",title:`Saved tab group "${x.name}"`,description:`${m.length} session${m.length===1?"":"s"}`}),!0},ie=(r,m)=>{if(m.length===0)return;let f="",n=0;l.stores.bookmarks.update(x=>{const k=x.groups.find(h=>h.id===r);if(!k)return;f=k.name;const w=new Set(k.sessions.map(h=>h.id));for(const h of m)w.has(h.id)||(k.sessions.push({...h}),w.add(h.id),n++);k.updatedAt=Date.now()}),f&&l.toast.show({variant:"success",title:`Updated "${f}"`,description:n>0?`Added ${n} session(s)`:"All selected sessions were already in this group"})},[G,pe]=s.createSignal(null);let ue;const me=()=>pe(null),St=r=>{const m=l.stores.bookmarks.value.groups,f=r.sessions.length,n=r.sessions.every(w=>W(w.id)),x=Math.min(r.x,Math.max(8,window.innerWidth-270)),k=Math.min(r.y,Math.max(8,window.innerHeight-320));return(()=>{var w=qn(),h=w.firstChild,C=h.firstChild,M=C.nextSibling;M.nextSibling;var P=h.nextSibling;P.firstChild;var L=P.nextSibling,J=L.nextSibling,we=J.firstChild;w.$$contextmenu=I=>I.preventDefault();var Xe=ue;return typeof Xe=="function"?e.use(Xe,w):ue=w,e.setStyleProperty(w,"left",`${x}px`),e.setStyleProperty(w,"top",`${k}px`),e.insert(h,f,C),e.insert(h,f===1?"session":"sessions",M),P.$$click=()=>{const I=r.sessions,F=r.onDone;me(),ke&&Ve?Ve(I):Ee("bookmarks",I),F==null||F()},e.insert(P,e.createComponent(l.ui.Icon,{name:"plus",size:"small"}),null),e.insert(w,e.createComponent(s.Show,{get when(){return m.length>0},get children(){return[An(),Ln(),e.createComponent(s.For,{each:m,children:I=>(()=>{var F=Rn(),Z=F.firstChild,he=Z.firstChild,ae=he.nextSibling,Oe=Z.nextSibling;return F.$$click=()=>{var ze;ie(I.id,r.sessions),(ze=r.onDone)==null||ze.call(r),me()},e.insert(ae,()=>I.name),e.insert(Oe,()=>I.sessions.length),e.effect(ze=>e.setStyleProperty(he,"background",kt(I.color))),F})()})]}}),L),e.insert(w,e.createComponent(s.Show,{get when(){return r.showOpenAction},get children(){var I=En(),F=I.firstChild;return F.firstChild,I.$$click=()=>{var Z;q(r.sessions,!1),(Z=r.onDone)==null||Z.call(r),me()},e.insert(F,f>1?`${f} sessions`:"session",null),I}}),J),e.insert(w,e.createComponent(s.Show,{get when(){return e.memo(()=>!!(r.showCloseTabsAction&&r.tabKeys))()&&r.tabKeys.length>0},get children(){var I=On(),F=I.firstChild,Z=F.firstChild,he=Z.nextSibling;return he.nextSibling,I.$$click=()=>{var ae;for(const Oe of r.tabKeys??[])l.tabs.close(Oe);(ae=r.onDone)==null||ae.call(r),me()},e.insert(F,()=>r.tabKeys.length,he),I}}),J),J.$$click=()=>{O(r.sessions.map(I=>I.id),!n),me()},e.insert(we,n?"Mark as To be continued":"Mark as Done"),w})()},[xe,_e]=s.createSignal(new Set);let Le;s.createEffect(()=>{const r=xe();document.querySelectorAll("[data-titlebar-tab-slot][data-tab-key]").forEach(f=>{const n=f.dataset.tabKey;n&&r.has(n)?f.setAttribute("data-oss-tab-selected","true"):f.removeAttribute("data-oss-tab-selected")})});const $t=r=>{G()&&ue&&!ue.contains(r.target)&&me()},_t=r=>{var x,k,w;if(r.button!==0)return;const m=r.target,f=(x=m==null?void 0:m.closest)==null?void 0:x.call(m,"[data-titlebar-tab-slot][data-tab-key]");if(!f){xe().size>0&&!((k=m==null?void 0:m.closest)!=null&&k.call(m,".oss-ctx-menu"))&&_e(new Set);return}const n=f.dataset.tabKey;if(n)if(r.ctrlKey||r.metaKey)r.preventDefault(),r.stopPropagation(),_e(h=>{const C=new Set(h);return C.has(n)?C.delete(n):C.add(n),C}),Le=n;else if(r.shiftKey){r.preventDefault(),r.stopPropagation();const h=l.tabs.list().map(L=>L.key),C=Le??((w=l.tabs.list().find(L=>L.active))==null?void 0:w.key)??n,M=h.indexOf(C),P=h.indexOf(n);if(M!==-1&&P!==-1){const[L,J]=M<=P?[M,P]:[P,M];_e(new Set(h.slice(L,J+1)))}else _e(new Set([n]));Le=n}else xe().size>0&&_e(new Set),Le=n},zt=r=>{var M;const m=r.target,f=(M=m==null?void 0:m.closest)==null?void 0:M.call(m,"[data-titlebar-tab-slot][data-tab-key]");if(!f)return;const n=f.dataset.tabKey;if(!n)return;const x=xe(),k=x.size>0&&x.has(n)?[...x]:r.ctrlKey||r.metaKey||r.shiftKey?[n]:[];if(k.length===0)return;const w=new Map(l.tabs.list().map(P=>[P.key,P])),h=[],C=[];for(const P of k){const L=w.get(P),J=L?se(L):void 0;J&&(h.push(J),C.push(P))}h.length!==0&&(r.preventDefault(),r.stopPropagation(),pe({x:r.clientX,y:r.clientY,sessions:h,tabKeys:C,showCloseTabsAction:!0,onDone:()=>_e(new Set)}))},It=r=>{r.key==="Escape"&&G()&&me()};document.addEventListener("pointerdown",$t,!0),document.addEventListener("click",_t,!0),document.addEventListener("contextmenu",zt,!0),document.addEventListener("keydown",It,!0),s.onCleanup(()=>{document.removeEventListener("pointerdown",$t,!0),document.removeEventListener("click",_t,!0),document.removeEventListener("contextmenu",zt,!0),document.removeEventListener("keydown",It,!0)});let ke,Ve;const Ee=(r="sessions",m)=>{var k;ke&&(ke.close(),ke=void 0);const f=(k=l.sessions.current())==null?void 0:k.directory,n=l.ui,x=l.dialogs.open(w=>{const[h,C]=s.createSignal(r),[M,P]=s.createSignal(""),[L,J]=s.createSignal(!1),[we,Xe]=s.createSignal(!1),[I,F]=s.createSignal("tbc"),[Z,he]=s.createSignal(500),[ae,Oe]=s.createSignal(null),[ze,Dt]=s.createSignal(!0),[fn,Kt]=s.createSignal(!1),[bn,Tt]=s.createSignal(!1),[Ie,Mt]=s.createSignal(null),[vn,Je]=s.createSignal(null),[ge,De]=s.createSignal(void 0),[B,Y]=s.createSignal(new Set),[yn,Bt]=s.createSignal(void 0),[rt,xn]=s.createSignal(!1),[kn,Pt]=s.createSignal(!1),[At,it]=s.createSignal([]),[wn,at]=s.createSignal({}),[Lt,Cn]=s.createSignal("auto"),[Et,Ke]=s.createSignal(m&&m.length>0?{sessions:m,name:re(m)}:null),[Ot,qe]=s.createSignal(null),[lt,qt]=s.createSignal("");let Re;const ct=(t,a)=>{if(t.length===0){l.toast.show({variant:"default",title:"No sessions selected to bookmark"});return}Ke({sessions:t,name:re(t),onSaved:a})};Ve=t=>{ct(t)},s.onCleanup(()=>{ke===x&&(ke=void 0),Ve=void 0});const Sn=s.createMemo(()=>{var c;const t=l.servers.get(z()),a=t==null?void 0:t.data,p=new Set,y=new Set;if(a){for(const d of a.session.active())p.add(a.session.root(d));for(const d of a.session.permission.sessions())y.add(a.session.root(d));for(const d of a.session.form.sessions())y.add(a.session.root(d))}const o=new Set;let i;for(const d of l.tabs.list()){const u=(c=d.session)==null?void 0:c.id;if(!u)continue;const b=a?a.session.root(u):u;o.add(b),d.active&&(i=b)}return{runningRoots:p,attentionRoots:y,openTabs:o,focusedSessionId:i}}),Rt=t=>{const a=Sn();return a.attentionRoots.has(t)?"attention":a.runningRoots.has(t)?"running":a.focusedSessionId===t?"focused":a.openTabs.has(t)?"open":"idle"};let R,Qe=0,We=0;const Ce=s.createMemo(()=>{var t;return((t=ae())==null?void 0:t.items)??[]}),dt=s.createMemo(()=>Ks(Ce())),pt=s.createMemo(()=>l.stores.bookmarks.value.groups),H=s.createMemo(()=>{var y;const t=z(),a=(y=l.servers.get(t))==null?void 0:y.data,p=[];for(const o of l.tabs.list()){const i=se(o);if(!i)continue;const c=a==null?void 0:a.session.get(i.id),d=c==null?void 0:c.model,u=d?`${d.providerID}/${d.id}`:"";p.push({tabKey:o.key,session:i,active:o.active,lastModel:u})}return p}),$n=s.createMemo(()=>{const t=new Set,a=dt();if(a.length===0)return t;const p=a[0];if(t.add(p.key),p.months.length>0){const y=p.months[0];t.add(y.key);for(const o of y.days.slice(0,2))t.add(o.key)}return t}),Se=t=>{const a=wn()[t];if(a!==void 0)return a;if(M().trim().length>0||Ie()!==null)return!0;const p=Lt();return p==="expanded"?!0:p==="collapsed"?!1:$n().has(t)},ut=t=>{const a=!Se(t);at(p=>({...p,[t]:a}))},Te=s.createMemo(()=>{const t=[];for(const a of dt())if(Se(a.key)){for(const p of a.months)if(Se(p.key))for(const y of p.days)Se(y.key)&&t.push(...y.items)}return t}),je=s.createMemo(()=>{const t=ge(),a=Te();return(t?a.find(p=>p.sessionId===t):void 0)??a[0]??Ce()[0]}),mt=s.createMemo(()=>{const t=B(),a=z();return h()==="openTabs"?H().filter(p=>t.has(p.session.id)).map(p=>p.session):Ce().filter(p=>t.has(p.sessionId)).map(p=>({server:a,id:p.sessionId,title:p.title,directory:p.directory}))}),Fe=(t,a=!1)=>{const p=h()==="openTabs"?H().map(o=>o.session.id):Te().map(o=>o.sessionId),y=yn();if(a&&y&&y!==t){const o=p.indexOf(y),i=p.indexOf(t);if(o!==-1&&i!==-1){const[c,d]=o<=i?[o,i]:[i,o];Y(u=>{const b=new Set(u);for(const _ of p.slice(c,d+1))b.add(_);return b}),Bt(t);return}}Y(o=>{const i=new Set(o);return i.has(t)?i.delete(t):i.add(t),i}),Bt(t)},Ze=t=>{t.length!==0&&Y(a=>{const p=new Set(a);if(t.every(o=>p.has(o)))for(const o of t)p.delete(o);else for(const o of t)p.add(o);return p})},jt=async(t,a,p,y,o,i,c)=>{var u;const d=++Qe;Dt(!0),Je(null);try{const b=i?[...i.reasons.keys()]:y==="done"?o:void 0,_=!i&&y==="tbc"?o:void 0,D=await l.client.rpc(ot).search({query:t,directory:a&&f?f:void 0,includeArchived:p,onlySessionIds:b,excludeSessionIds:_,limit:c,offset:0});if(d!==Qe)return;Oe(D),(!ge()||!D.items.some(A=>A.sessionId===ge()))&&De((u=D.items[0])==null?void 0:u.sessionId)}catch(b){if(d!==Qe)return;Je(b instanceof Error?b.message:String(b))}finally{d===Qe&&Dt(!1)}};let ht;s.createEffect(()=>{const t=M(),a=L(),p=we(),y=I(),o=l.stores.doneSessions.value.ids,i=Ie(),c=Z();clearTimeout(ht),ht=setTimeout(()=>{jt(t,a,p,y,o,i,c)},t?110:0)}),s.onCleanup(()=>clearTimeout(ht)),s.createEffect(()=>{const t=rt(),a=je();if(!t||!a||h()!=="sessions"){it([]);return}const p=++We;Pt(!0),l.client.rpc(ot).prompts({sessionId:a.sessionId}).then(y=>{if(p!==We)return;it(y.prompts)}).catch(()=>{p===We&&it([])}).finally(()=>{p===We&&Pt(!1)})});const gt=t=>{const a=t??je();a&&(q([{id:a.sessionId}]),w.close())},ft=()=>{const t=mt();t.length!==0&&(q(t),w.close())},Ft=()=>{const t=mt();t.length!==0&&ct(t,()=>Y(new Set))},Yt=async()=>{Kt(!0);try{await l.client.rpc(ot).refresh({}),await jt(M(),L(),we(),I(),l.stores.doneSessions.value.ids,Ie(),Z())}finally{Kt(!1)}},_n=async()=>{Tt(!0),Je(null);try{const t=await l.client.rpc(ot).findUnfinished({excludeSessionIds:l.stores.doneSessions.value.ids,directory:L()&&f?f:void 0,includeArchived:we(),limit:120}),a=new Map;for(const p of t.matches)a.set(p.sessionId,p.reason);Mt({scanned:t.scanned,model:t.model,reasons:a}),C("sessions")}catch(t){Je(t instanceof Error?t.message:String(t))}finally{Tt(!1)}},Nt=(t,a,p)=>{t.preventDefault(),t.stopPropagation();const y=B();let o,i;y.size>0&&y.has(a.id)?(o=mt(),h()==="openTabs"&&(i=H().filter(c=>y.has(c.session.id)).map(c=>c.tabKey))):(o=[a],p&&(i=[p])),pe({x:t.clientX,y:t.clientY,sessions:o,tabKeys:i,showOpenAction:h()==="sessions",showCloseTabsAction:h()==="openTabs",onDone:()=>Y(new Set)})},Me=s.createMemo(()=>h()==="sessions"?Te().map(t=>t.sessionId):h()==="openTabs"?H().map(t=>t.session.id):[]),Ut=t=>{var c;const a=Me();if(a.length===0)return;const p=ge()?a.indexOf(ge()):-1,y=p===-1?t>0?0:a.length-1:(p+t+a.length)%a.length,o=a[y];De(o);const i=document.activeElement;i&&(i.tagName==="INPUT"||i.tagName==="TEXTAREA")&&(R==null||R.focus({preventScroll:!0})),(c=R==null?void 0:R.querySelector(`[data-session-id="${o}"]`))==null||c.scrollIntoView({block:"nearest"})},Gt=t=>{var i,c,d;const a=t.target,p=(a==null?void 0:a.tagName)==="INPUT"&&a.type!=="checkbox"&&a.type!=="button",y=(a==null?void 0:a.tagName)==="TEXTAREA",o=p||y;if(t.key==="Escape"){if(G()){t.preventDefault(),t.stopPropagation(),me();return}if(Et()){t.preventDefault(),t.stopPropagation(),Ke(null);return}if(Ot()){t.preventDefault(),t.stopPropagation(),qe(null);return}if(M().trim().length>0){t.preventDefault(),t.stopPropagation(),P("");return}return}if(!((i=a==null?void 0:a.closest)!=null&&i.call(a,".oss-inline-box"))){if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="f"){t.preventDefault(),t.stopPropagation();const u=Re==null?void 0:Re.querySelector(".oss-search-wrap input");u==null||u.focus(),u==null||u.select();return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="r"){t.preventDefault(),t.stopPropagation(),Yt();return}if(t.altKey&&!t.ctrlKey&&!t.metaKey&&t.key.toLowerCase()==="w"){t.preventDefault(),t.stopPropagation(),Y(new Set),C(u=>u==="sessions"?"openTabs":u==="openTabs"?"bookmarks":"sessions");return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="a"&&!o){const u=Me();u.length>0&&(t.preventDefault(),t.stopPropagation(),Ze(u));return}if(t.key==="ArrowDown"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="n"){(h()==="sessions"||h()==="openTabs")&&(t.preventDefault(),t.stopPropagation(),Ut(1));return}if(t.key==="ArrowUp"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="p"){(h()==="sessions"||h()==="openTabs")&&(t.preventDefault(),t.stopPropagation(),Ut(-1));return}if(t.key==="Home"&&!o){const u=Me();u.length>0&&(t.preventDefault(),t.stopPropagation(),De(u[0]),(c=R==null?void 0:R.querySelector(`[data-session-id="${u[0]}"]`))==null||c.scrollIntoView({block:"nearest"}));return}if(t.key==="End"&&!o){const u=Me();if(u.length>0){t.preventDefault(),t.stopPropagation();const b=u[u.length-1];De(b),(d=R==null?void 0:R.querySelector(`[data-session-id="${b}"]`))==null||d.scrollIntoView({block:"nearest"})}return}if(t.code==="Space"&&(!o||t.ctrlKey||t.metaKey)){if(h()==="sessions"||h()==="openTabs"){const u=ge()??Me()[0];u&&(t.preventDefault(),t.stopPropagation(),Fe(u,t.shiftKey))}return}if(t.key==="Enter"&&!t.isComposing&&(h()==="sessions"||h()==="openTabs"))if(t.preventDefault(),t.stopPropagation(),B().size>0)ft();else if(h()==="openTabs"){const u=ge()??Me()[0],b=H().find(_=>_.session.id===u);b&&(l.tabs.focus(b.tabKey),w.close())}else gt()}};return document.addEventListener("keydown",Gt,!0),s.onCleanup(()=>document.removeEventListener("keydown",Gt,!0)),e.createComponent(n.Dialog,{title:"All sessions, prompts & tab groups",description:"Browse YY/MM/DD history, mark Done/TBC, find unfinished sessions with an LLM, or right-click multi-selected tabs to bookmark into Chrome-style groups.",size:"x-large",get footer(){return(()=>{var t=Zn(),a=t.firstChild,p=a.nextSibling;return e.insert(p,e.createComponent(s.Show,{get when(){return h()==="sessions"},get children(){return e.createComponent(n.Button,{variant:"ghost",onClick:()=>xn(y=>!y),get children(){return rt()?"Hide prompts pane":"Inspect prompts"}})}}),null),e.insert(p,e.createComponent(n.Button,{variant:"neutral",get onClick(){return w.close},children:"Close"}),null),e.insert(p,e.createComponent(s.Show,{get when(){return B().size>0},get fallback(){return e.createComponent(s.Show,{get when(){return h()==="sessions"},get children(){return e.createComponent(n.Button,{variant:"contrast",get disabled(){return!je()},onClick:()=>gt(),children:"Open session"})}})},get children(){return e.createComponent(n.Button,{variant:"contrast",onClick:ft,get children(){return["Open ",e.memo(()=>B().size)," selected"]}})}}),null),t})()},get children(){var t=Wn(),a=t.firstChild,p=a.firstChild,y=Re;return typeof y=="function"?e.use(y,t):Re=t,e.insert(p,e.createComponent(n.Button,{size:"small",get variant(){return h()==="sessions"?"contrast":"ghost"},onClick:()=>{Y(new Set),C("sessions")},children:"Sessions (YY/MM/DD)"}),null),e.insert(p,e.createComponent(n.Button,{size:"small",get variant(){return h()==="openTabs"?"contrast":"ghost"},onClick:()=>{Y(new Set),C("openTabs")},get children(){return["Open tabs (",e.memo(()=>H().length),")"]}}),null),e.insert(p,e.createComponent(n.Button,{size:"small",get variant(){return h()==="bookmarks"?"contrast":"ghost"},icon:"pin",onClick:()=>{Y(new Set),C("bookmarks")},get children(){return["Bookmarked tab groups (",e.memo(()=>pt().length),")"]}}),null),e.insert(a,e.createComponent(n.Button,{size:"small",variant:"neutral",icon:"plus",onClick:()=>ct(oe()),get children(){return["Bookmark all open (",e.memo(()=>oe().length),")"]}}),null),e.insert(t,e.createComponent(s.Show,{get when(){return Et()},keyed:!0,children:o=>(()=>{var i=es(),c=i.firstChild,d=c.firstChild,u=d.nextSibling;u.nextSibling;var b=c.nextSibling;return e.insert(c,()=>o.sessions.length,u),e.insert(b,e.createComponent(n.TextInput,{label:"Tab group name",placeholder:"Group name (e.g. vedAH-svara)",get value(){return o.name},onInput:_=>Ke(D=>D?{...D,name:_}:null),onSubmit:_=>{var D;Ae(_,o.sessions)&&((D=o.onSaved)==null||D.call(o),Ke(null))},autofocus:!0})),e.insert(i,e.createComponent(n.Button,{size:"small",variant:"contrast",get disabled(){return!o.name.trim()},onClick:()=>{var _;Ae(o.name,o.sessions)&&((_=o.onSaved)==null||_.call(o),Ke(null))},children:"Save group"}),null),e.insert(i,e.createComponent(n.Button,{size:"small",variant:"ghost",onClick:()=>Ke(null),children:"Cancel"}),null),i})()}),null),e.insert(t,e.createComponent(s.Show,{get when(){return h()==="sessions"},get children(){return[(()=>{var o=jn(),i=o.firstChild,c=i.nextSibling;return e.insert(i,e.createComponent(n.TextInput,{label:"Search sessions and prompts",placeholder:"Search titles, prompts, directory, or ses_... ID (empty to browse)",type:"search",get value(){return M()},onInput:d=>{at({}),he(500),P(d)},autofocus:!0})),e.insert(c,e.createComponent(n.Button,{size:"small",get variant(){return Ie()?"contrast":"neutral"},icon:"bolt",get busy(){return bn()},onClick:()=>void _n(),children:"Find unfinished (LLM)"}),null),e.insert(c,e.createComponent(n.Button,{size:"small",get variant(){return I()==="tbc"?"contrast":"neutral"},onClick:()=>F(d=>d==="tbc"?"all":d==="all"?"done":"tbc"),get children(){return e.memo(()=>I()==="tbc")()?"Status: TBC only":I()==="done"?"Status: Done only":"Status: All"}}),null),e.insert(c,e.createComponent(s.Show,{when:f,get children(){return e.createComponent(n.Button,{size:"small",get variant(){return L()?"contrast":"neutral"},onClick:()=>J(d=>!d),get children(){return L()?"Current folder":"All projects"}})}}),null),e.insert(c,e.createComponent(n.Button,{size:"small",get variant(){return we()?"contrast":"neutral"},onClick:()=>Xe(d=>!d),get children(){return we()?"Archived: shown":"Archived: hidden"}}),null),e.insert(c,e.createComponent(n.Button,{size:"small",variant:"ghost",onClick:()=>{at({}),Cn(d=>d==="expanded"?"collapsed":"expanded")},get children(){return Lt()==="expanded"?"Collapse all":"Expand all"}}),null),e.insert(c,e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"refresh",get busy(){return fn()},onClick:()=>void Yt(),children:"Refresh"}),null),o})(),e.createComponent(s.Show,{get when(){return Ie()},children:o=>(()=>{var i=ts(),c=i.firstChild,d=c.firstChild,u=d.nextSibling,b=u.nextSibling,_=b.nextSibling,D=_.nextSibling,A=D.nextSibling;return A.nextSibling,e.insert(u,()=>o().reasons.size),e.insert(c,()=>o().scanned,_),e.insert(c,()=>o().model,A),e.insert(i,e.createComponent(n.Button,{size:"small",variant:"ghost",onClick:()=>Mt(null),children:"Clear LLM filter"}),null),i})()}),e.createComponent(s.Show,{get when(){return B().size>0},get children(){var o=Fn(),i=o.firstChild,c=i.firstChild;return e.insert(c,()=>B().size),e.insert(o,e.createComponent(n.Button,{size:"small",variant:"contrast",onClick:ft,get children(){return["Open ",e.memo(()=>B().size)," selected"]}}),null),e.insert(o,e.createComponent(n.Button,{size:"small",variant:"neutral",onClick:Ft,children:"Bookmark as group"}),null),e.insert(o,e.createComponent(n.Button,{size:"small",variant:"neutral",onClick:()=>{O([...B()],!0),Y(new Set)},children:"Mark Done"}),null),e.insert(o,e.createComponent(n.Button,{size:"small",variant:"neutral",onClick:()=>{O([...B()],!1),Y(new Set)},children:"Mark TBC"}),null),e.insert(o,e.createComponent(n.Button,{size:"small",variant:"ghost",onClick:()=>Y(new Set),children:"Clear"}),null),o}}),(()=>{var o=Yn(),i=o.firstChild,c=i.nextSibling;return e.insert(i,e.createComponent(s.Show,{get when(){return ae()},fallback:"Indexing sessions…",children:d=>`Showing ${d().items.length} of ${d().total} matches (${d().indexedSessions} sessions · ${d().indexedPrompts} user prompts · ${U().size} marked done)`})),e.insert(c,e.createComponent(s.Show,{get when(){return Te().length>0},get children(){return e.createComponent(n.Button,{size:"small",variant:"ghost",onClick:()=>Ze(Te().map(d=>d.sessionId)),get children(){return Te().every(d=>B().has(d.sessionId))?"Unselect visible":"Select visible"}})}}),null),e.insert(c,e.createComponent(s.Show,{get when(){return ze()},get children(){return e.createComponent(n.Loader,{size:"small"})}}),null),o})(),e.createComponent(s.Show,{get when(){return vn()},children:o=>(()=>{var i=ns();return i.firstChild,e.insert(i,o,null),i})()}),(()=>{var o=Hn(),i=o.firstChild,c=R;return typeof c=="function"?e.use(c,i):R=i,e.insert(i,e.createComponent(s.Show,{get when(){return!ze()||Ce().length>0},get fallback(){return(()=>{var d=ln();return e.insert(d,e.createComponent(n.Loader,{size:"normal"})),d})()},get children(){return e.createComponent(s.Show,{get when(){return Ce().length>0},get fallback(){return ss()},get children(){return[e.createComponent(s.For,{get each(){return dt()},children:d=>{const u=()=>Se(d.key);return(()=>{var b=cn(),_=b.firstChild,D=_.firstChild,A=D.firstChild,fe=A.firstChild,V=A.nextSibling,le=V.nextSibling;return D.$$click=()=>ut(d.key),e.insert(D,e.createComponent(n.Icon,{get name(){return u()?"chevron-down":"chevron-right"},size:"small"}),A),e.insert(A,()=>d.yy,fe),e.insert(V,()=>d.fullYear),e.insert(le,()=>d.count),e.insert(b,e.createComponent(s.Show,{get when(){return u()},get children(){var S=xt();return e.insert(S,e.createComponent(s.For,{get each(){return d.months},children:K=>{const E=()=>Se(K.key);return(()=>{var j=cn(),X=j.firstChild,v=X.firstChild,N=v.firstChild,be=N.firstChild,Ye=N.nextSibling,et=Ye.nextSibling;return v.$$click=()=>ut(K.key),e.insert(v,e.createComponent(n.Icon,{get name(){return E()?"chevron-down":"chevron-right"},size:"small"}),N),e.insert(N,()=>K.key,be),e.insert(Ye,()=>K.monthName),e.insert(et,()=>K.count),e.insert(j,e.createComponent(s.Show,{get when(){return E()},get children(){var Ht=xt();return e.insert(Ht,e.createComponent(s.For,{get each(){return K.days},children:ce=>{const Vt=()=>Se(ce.key),bt=()=>ce.items.map(Ne=>Ne.sessionId);return(()=>{var Ne=os(),zn=Ne.firstChild,tt=zn.firstChild,vt=tt.nextSibling,yt=vt.firstChild,Xt=yt.nextSibling,In=Xt.nextSibling;return tt.addEventListener("change",()=>Ze(bt())),vt.$$click=()=>ut(ce.key),e.insert(vt,e.createComponent(n.Icon,{get name(){return Vt()?"chevron-down":"chevron-right"},size:"small"}),yt),e.insert(yt,()=>ce.key),e.insert(Xt,()=>ce.weekday),e.insert(In,()=>ce.items.length),e.insert(Ne,e.createComponent(s.Show,{get when(){return Vt()},get children(){var nt=xt();return e.insert(nt,e.createComponent(s.For,{get each(){return ce.items},children:$=>{const ve=()=>Rt($.sessionId),Jt=()=>gn($.lastModel),Ue=()=>W($.sessionId),Dn=()=>{var ee;return(ee=Ie())==null?void 0:ee.reasons.get($.sessionId)},Kn=()=>({server:z(),id:$.sessionId,title:$.title,directory:$.directory});return(()=>{var ee=hs(),Qt=ee.firstChild,Wt=Qt.firstChild,st=Qt.nextSibling,Zt=st.firstChild,Be=Zt.firstChild,Ge=Be.firstChild,Tn=Be.nextSibling,te=Zt.nextSibling,en=te.firstChild,ye=en.nextSibling,Mn=ye.firstChild,Bn=st.nextSibling,He=Bn.firstChild,tn=He.firstChild;return ee.$$contextmenu=g=>Nt(g,Kn()),ee.addEventListener("mouseenter",()=>De($.sessionId)),Wt.$$click=g=>{g.stopPropagation(),Fe($.sessionId,g.shiftKey)},st.$$click=g=>{if(g.shiftKey||g.ctrlKey||g.metaKey){g.preventDefault(),Fe($.sessionId,g.shiftKey);return}gt($)},e.insert(Be,e.createComponent(s.Show,{get when(){return ve()==="running"},get children(){var g=dn();return g.firstChild,e.insert(g,e.createComponent(n.Icon,{name:"bolt",size:"small"}),null),g}}),Ge),e.insert(Be,e.createComponent(s.Show,{get when(){return ve()==="attention"},get children(){var g=rs();return g.firstChild,e.insert(g,e.createComponent(n.Icon,{name:"circle-exclamation",size:"small"}),null),g}}),Ge),e.insert(Be,e.createComponent(s.Show,{get when(){return ve()==="focused"},get children(){var g=pn();return g.firstChild,e.insert(g,e.createComponent(n.Icon,{name:"status-active",size:"small"}),null),g}}),Ge),e.insert(Be,e.createComponent(s.Show,{get when(){return ve()==="open"},get children(){var g=is();return g.firstChild,e.insert(g,e.createComponent(n.Icon,{name:"eye",size:"small"}),null),g}}),Ge),e.insert(Ge,()=>$.title),e.insert(Tn,()=>wt($.timeUpdated)),e.insert(en,()=>Ct($.directory)),e.insert(te,e.createComponent(s.Show,{get when(){return ve()==="running"},get children(){return as()}}),ye),e.insert(te,e.createComponent(s.Show,{get when(){return ve()==="attention"},get children(){return ls()}}),ye),e.insert(te,e.createComponent(s.Show,{get when(){return ve()==="focused"},get children(){return un()}}),ye),e.insert(te,e.createComponent(s.Show,{get when(){return ve()==="open"},get children(){return cs()}}),ye),e.insert(te,e.createComponent(s.Show,{get when(){return Dn()},children:g=>(()=>{var Pe=gs();return Pe.firstChild,e.insert(Pe,g,null),Pe})()}),ye),e.insert(te,e.createComponent(s.Show,{get when(){return Jt()},get children(){var g=mn();return e.insert(g,Jt),e.effect(()=>e.setAttribute(g,"title",$.lastModel)),g}}),ye),e.insert(ye,()=>$.promptCount,Mn),e.insert(te,e.createComponent(s.Show,{get when(){return $.matchSource!=="browse"},get children(){var g=ds();return g.firstChild,e.insert(g,()=>$.matchSource,null),g}}),null),e.insert(te,e.createComponent(s.Show,{get when(){return $.archived},get children(){return ps()}}),null),e.insert(te,e.createComponent(s.Show,{get when(){return $.outcome==="failed"},get children(){return us()}}),null),e.insert(st,e.createComponent(s.Show,{get when(){return $.snippet},get children(){var g=ms();return e.insert(g,()=>$.snippet),g}}),null),He.$$click=g=>{g.stopPropagation(),O([$.sessionId],!Ue())},e.insert(He,e.createComponent(n.Icon,{get name(){return Ue()?"circle-check":"clock"},size:"small"}),tn),e.insert(tn,()=>Ue()?"Done":"TBC"),e.effect(g=>{var an;var Pe=$.sessionId,nn=((an=je())==null?void 0:an.sessionId)===$.sessionId?"true":"false",sn=B().has($.sessionId)?"true":"false",on=`oss-status-btn ${Ue()?"oss-status-done":""}`,rn=Ue()?"Marked Done — click to set To be continued":"To be continued — click to mark Done";return Pe!==g.e&&e.setAttribute(ee,"data-session-id",g.e=Pe),nn!==g.t&&e.setAttribute(ee,"data-active",g.t=nn),sn!==g.a&&e.setAttribute(ee,"data-checked",g.a=sn),on!==g.o&&e.className(He,g.o=on),rn!==g.i&&e.setAttribute(He,"title",g.i=rn),g},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),e.effect(()=>Wt.checked=B().has($.sessionId)),ee})()}})),nt}}),null),e.effect(()=>e.setAttribute(tt,"title",`Select all ${ce.items.length} sessions on ${ce.key}`)),e.effect(()=>tt.checked=bt().length>0&&bt().every(nt=>B().has(nt))),Ne})()}})),Ht}}),null),j})()}})),S}}),null),b})()}}),e.createComponent(s.Show,{get when(){var d;return(((d=ae())==null?void 0:d.total)??0)>Ce().length},get children(){var d=Nn();return e.insert(d,e.createComponent(n.Button,{size:"small",variant:"neutral",onClick:()=>he(u=>u+500),get children(){return["Load 500 more (",e.memo(()=>{var u;return(((u=ae())==null?void 0:u.total)??0)-Ce().length})," remaining)"]}})),d}})]}})}})),e.insert(o,e.createComponent(s.Show,{get when(){return rt()},get children(){var d=Gn(),u=d.firstChild;return e.insert(u,()=>{var b;return((b=je())==null?void 0:b.title)??"Prompts"}),e.insert(d,e.createComponent(s.Show,{get when(){return!kn()},get fallback(){return(()=>{var b=ln();return e.insert(b,e.createComponent(n.Loader,{size:"small"})),b})()},get children(){var b=Un();return e.insert(b,e.createComponent(s.Show,{get when(){return At().length>0},get fallback(){return fs()},get children(){return e.createComponent(s.For,{get each(){return At()},children:_=>(()=>{var D=bs(),A=D.firstChild,fe=A.nextSibling;return e.insert(A,()=>wt(_.timeCreated)),e.insert(fe,()=>_.text),D})()})}})),b}}),null),d}}),null),o})()]}}),null),e.insert(t,e.createComponent(s.Show,{get when(){return h()==="openTabs"},get children(){return[(()=>{var o=Vn();return o.firstChild,e.insert(o,e.createComponent(s.Show,{get when(){return H().length>0},get children(){return e.createComponent(n.Button,{size:"small",variant:"ghost",onClick:()=>Ze(H().map(i=>i.session.id)),get children(){return H().every(i=>B().has(i.session.id))?"Unselect all":"Select all"}})}}),null),o})(),e.createComponent(s.Show,{get when(){return B().size>0},get children(){var o=Xn(),i=o.firstChild,c=i.firstChild;return e.insert(c,()=>B().size),e.insert(o,e.createComponent(n.Button,{size:"small",variant:"contrast",onClick:Ft,children:"Bookmark to new group…"}),null),e.insert(o,e.createComponent(n.Button,{size:"small",variant:"danger",onClick:()=>{const d=B();for(const u of H())d.has(u.session.id)&&l.tabs.close(u.tabKey);Y(new Set)},children:"Close selected tabs"}),null),e.insert(o,e.createComponent(n.Button,{size:"small",variant:"ghost",onClick:()=>Y(new Set),children:"Clear"}),null),o}}),(()=>{var o=Jn(),i=R;return typeof i=="function"?e.use(i,o):R=o,e.insert(o,e.createComponent(s.Show,{get when(){return H().length>0},get fallback(){return vs()},get children(){return e.createComponent(s.For,{get each(){return H()},children:c=>{const d=()=>Rt(c.session.id),u=()=>W(c.session.id);return(()=>{var b=ys(),_=b.firstChild,D=_.firstChild,A=_.nextSibling,fe=A.firstChild,V=fe.firstChild,le=V.firstChild,S=fe.nextSibling,K=S.firstChild,E=A.nextSibling,j=E.firstChild,X=j.firstChild;return b.$$contextmenu=v=>Nt(v,c.session,c.tabKey),b.addEventListener("mouseenter",()=>De(c.session.id)),D.$$click=v=>{v.stopPropagation(),Fe(c.session.id,v.shiftKey)},A.$$click=v=>{if(v.shiftKey||v.ctrlKey||v.metaKey){v.preventDefault(),Fe(c.session.id,v.shiftKey);return}l.tabs.focus(c.tabKey),w.close()},e.insert(V,e.createComponent(s.Show,{get when(){return d()==="running"},get children(){var v=dn();return v.firstChild,e.insert(v,e.createComponent(n.Icon,{name:"bolt",size:"small"}),null),v}}),le),e.insert(V,e.createComponent(s.Show,{get when(){return c.active},get children(){var v=pn();return v.firstChild,e.insert(v,e.createComponent(n.Icon,{name:"status-active",size:"small"}),null),v}}),le),e.insert(le,()=>c.session.title),e.insert(K,()=>Ct(c.session.directory)),e.insert(S,e.createComponent(s.Show,{get when(){return c.active},get children(){return un()}}),null),e.insert(S,e.createComponent(s.Show,{get when(){return c.lastModel},get children(){var v=mn();return e.insert(v,()=>gn(c.lastModel)),e.effect(()=>e.setAttribute(v,"title",c.lastModel)),v}}),null),j.$$click=v=>{v.stopPropagation(),O([c.session.id],!u())},e.insert(j,e.createComponent(n.Icon,{get name(){return u()?"circle-check":"clock"},size:"small"}),X),e.insert(X,()=>u()?"Done":"TBC"),e.effect(v=>{var N=c.session.id,be=ge()===c.session.id?"true":"false",Ye=B().has(c.session.id)?"true":"false",et=`oss-status-btn ${u()?"oss-status-done":""}`;return N!==v.e&&e.setAttribute(b,"data-session-id",v.e=N),be!==v.t&&e.setAttribute(b,"data-active",v.t=be),Ye!==v.a&&e.setAttribute(b,"data-checked",v.a=Ye),et!==v.o&&e.className(j,v.o=et),v},{e:void 0,t:void 0,a:void 0,o:void 0}),e.effect(()=>D.checked=B().has(c.session.id)),b})()}})}})),o})()]}}),null),e.insert(t,e.createComponent(s.Show,{get when(){return h()==="bookmarks"},get children(){var o=Qn();return e.insert(o,e.createComponent(s.Show,{get when(){return pt().length>0},get fallback(){return xs()},get children(){return e.createComponent(s.For,{get each(){return pt()},children:i=>(()=>{var c=ws(),d=c.firstChild,u=d.firstChild,b=u.firstChild,_=b.nextSibling,D=_.nextSibling,A=D.firstChild,fe=D.nextSibling,V=u.nextSibling,le=d.nextSibling;return b.$$click=()=>{l.stores.bookmarks.update(S=>{const K=S.groups.find(E=>E.id===i.id);K&&(K.color=$s(K.color))})},e.insert(_,()=>i.name),e.insert(D,()=>i.sessions.length,A),e.insert(fe,()=>wt(i.updatedAt)),e.insert(V,e.createComponent(n.Button,{size:"small",variant:"contrast",onClick:()=>{q(i.sessions,!1),w.close()},children:"Open all"}),null),e.insert(V,e.createComponent(n.Button,{size:"small",variant:"neutral",onClick:()=>{q(i.sessions,!0),w.close()},children:"Replace open tabs"}),null),e.insert(V,e.createComponent(n.Button,{size:"small",variant:"ghost",onClick:()=>ie(i.id,oe()),children:"+ Add open tabs"}),null),e.insert(V,e.createComponent(n.Button,{size:"small",variant:"ghost",onClick:()=>{qe(i.id),qt(i.name)},children:"Rename"}),null),e.insert(V,e.createComponent(n.Button,{size:"small",variant:"danger",onClick:()=>{l.stores.bookmarks.update(S=>{S.groups=S.groups.filter(K=>K.id!==i.id)})},children:"Delete"}),null),e.insert(c,e.createComponent(s.Show,{get when(){return Ot()===i.id},get children(){var S=ks(),K=S.firstChild;return e.insert(K,e.createComponent(n.TextInput,{label:"New group name",get value(){return lt()},onInput:qt,onSubmit:E=>{const j=E.trim();j&&(l.stores.bookmarks.update(X=>{const v=X.groups.find(N=>N.id===i.id);v&&(v.name=j,v.updatedAt=Date.now())}),qe(null))},autofocus:!0})),e.insert(S,e.createComponent(n.Button,{size:"small",variant:"contrast",get disabled(){return!lt().trim()},onClick:()=>{const E=lt().trim();E&&(l.stores.bookmarks.update(j=>{const X=j.groups.find(v=>v.id===i.id);X&&(X.name=E,X.updatedAt=Date.now())}),qe(null))},children:"Save"}),null),e.insert(S,e.createComponent(n.Button,{size:"small",variant:"ghost",onClick:()=>qe(null),children:"Cancel"}),null),S}}),le),e.insert(le,e.createComponent(s.For,{get each(){return i.sessions},children:S=>(()=>{var K=Cs(),E=K.firstChild,j=E.firstChild,X=j.nextSibling;return E.$$click=()=>{q([S],!1),w.close()},e.insert(j,()=>S.title),e.insert(X,()=>Ct(S.directory)),e.insert(K,e.createComponent(n.IconButton,{icon:"close-small",label:"Remove from group",size:"small",variant:"ghost",onClick:()=>{l.stores.bookmarks.update(v=>{const N=v.groups.find(be=>be.id===i.id);N&&(N.sessions=N.sessions.filter(be=>be.id!==S.id),N.updatedAt=Date.now())})}}),null),K})()})),e.effect(S=>{var K=kt(i.color),E=kt(i.color);return K!==S.e&&e.setStyleProperty(b,"background",S.e=K),E!==S.t&&e.setStyleProperty(le,"border-left-color",S.t=E),S},{e:void 0,t:void 0}),c})()})}})),o}}),null),e.insert(t,e.createComponent(s.Show,{get when(){return G()},keyed:!0,children:o=>St(o)}),null),t}})});ke=x};l.add(Q.Slot,{at:"window.bottom",render:()=>e.createComponent(s.Show,{get when(){return e.memo(()=>!l.dialogs.active())()?G():null},keyed:!0,children:r=>St(r)})}),l.add(Q.Command,()=>({id:"search",title:"Search all sessions & prompts",description:"Full-text search across all past sessions, user prompts, and bookmarked tab groups",keywords:"history past sessions prompts search fts unfinished",section:"navigation",bind:"mod+shift+k",slash:{name:"history"},featured:!0,run:()=>Ee("sessions")})),l.add(Q.Command,()=>({id:"bookmark-open-tabs",title:"Bookmark open sessions as tab group",description:"Save all currently open session tabs into a named Chrome-style tab group",keywords:"bookmark tab group save open sessions",section:"navigation",run:()=>Ee("bookmarks",oe())})),l.add(Q.Command,()=>({id:"open-bookmark-group",title:"Open bookmarked tab group",description:"Pick a saved tab group to open its sessions",keywords:"bookmark tab group open restore",section:"navigation",bind:"mod+shift+b",run:async()=>{const r=l.stores.bookmarks.value.groups;if(r.length===0){Ee("bookmarks");return}const m=await l.dialogs.select({title:"Open bookmarked tab group",placeholder:"Pick a saved tab group",options:r.map(n=>({title:n.name,description:`${n.sessions.length} sessions · ${n.sessions.map(x=>x.title).slice(0,3).join(", ")}`,value:n.id}))});if(!m)return;const f=r.find(n=>n.id===m);f&&q(f.sessions,!1)}})),l.add(Q.TitlebarItem,()=>({id:"search",icon:"magnifying-glass",label:xe().size>0?`All sessions (${xe().size} tabs)`:"All sessions",title:"Search all past sessions, prompts & bookmarked tab groups",run:()=>Ee(xe().size>0?"openTabs":"sessions")}))}});e.delegateEvents(["contextmenu","click"]);exports.default=Ts;
