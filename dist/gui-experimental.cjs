"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),I=require("effect"),s=require("solid-js"),Q=require("@opencode/plugin/gui"),xs=require("@opencode/plugin/rpc"),Ge=xs.Rpc.define({id:"opencode-san.session-search",methods:{search:{input:{type:"object",properties:{query:{type:"string"},directory:{type:"string"},includeArchived:{type:"boolean"},includeEphemeral:{type:"boolean"},onlySessionIds:{type:"array",items:{type:"string"}},excludeSessionIds:{type:"array",items:{type:"string"}},limit:{type:"integer"},offset:{type:"integer"}},required:["query"],additionalProperties:!1},output:{type:"object",properties:{total:{type:"integer"},indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},items:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},title:{type:"string"},directory:{type:"string"},timeCreated:{type:"integer"},timeUpdated:{type:"integer"},archived:{type:"boolean"},outcome:{type:"string"},lastModel:{type:"string"},matchSource:{type:"string"},snippet:{type:"string"},promptCount:{type:"integer"}},required:["sessionId","title","directory","timeCreated","timeUpdated","archived","outcome","lastModel","matchSource","snippet","promptCount"],additionalProperties:!1}}},required:["total","indexedSessions","indexedPrompts","items"],additionalProperties:!1}},prompts:{input:{type:"object",properties:{sessionId:{type:"string"}},required:["sessionId"],additionalProperties:!1},output:{type:"object",properties:{sessionId:{type:"string"},prompts:{type:"array",items:{type:"object",properties:{messageId:{type:"string"},timeCreated:{type:"integer"},text:{type:"string"}},required:["messageId","timeCreated","text"],additionalProperties:!1}}},required:["sessionId","prompts"],additionalProperties:!1}},refresh:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},syncedMs:{type:"integer"}},required:["indexedSessions","indexedPrompts","syncedMs"],additionalProperties:!1}},findUnfinished:{input:{type:"object",properties:{excludeSessionIds:{type:"array",items:{type:"string"}},directory:{type:"string"},includeArchived:{type:"boolean"},limit:{type:"integer"}},additionalProperties:!1},output:{type:"object",properties:{scanned:{type:"integer"},model:{type:"string"},matches:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},reason:{type:"string"}},required:["sessionId","reason"],additionalProperties:!1}}},required:["scanned","model","matches"],additionalProperties:!1}}},events:{}});var ws=e.template("<div class=oss-ctx-sep>"),ks=e.template("<div class=oss-ctx-label>Add to tab group"),Cs=e.template("<button type=button class=oss-ctx-item><span>Open "),Ss=e.template("<button type=button class=oss-ctx-item><span>Close <!> open tab(s)"),$s=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label> <!> selected</div><button type=button class=oss-ctx-item><span>Bookmark to new tab group…</span></button><div class=oss-ctx-sep></div><button type=button class=oss-ctx-item><span>"),_s=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px;overflow:hidden><span class=oss-dot></span><span style=overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span></span><span style=opacity:0.6;font-size:11px>"),zs=e.template("<div class=oss-toolbar><div class=oss-search-wrap></div><div class=oss-controls>"),Is=e.template("<div class=oss-bulk-bar><span><strong></strong> selected (right-click any row for tab groups)"),Ds=e.template("<div class=oss-meta-bar><span></span><div style=display:flex;align-items:center;gap:8px>"),Ms=e.template("<div class=oss-footer-row>"),Bs=e.template("<div class=oss-preview-list>"),As=e.template("<div class=oss-preview><div style=font-size:12px;font-weight:600>"),Ks=e.template("<div class=oss-body><div class=oss-list>"),Ls=e.template("<div class=oss-meta-bar><span>Select multiple open tabs (checkbox, Shift+click, or Ctrl+click) and <strong>right-click</strong> to bookmark to a tab group."),Ts=e.template("<div class=oss-bulk-bar><span><strong></strong> tab(s) selected"),Ut=e.template("<div class=oss-list>"),Ps=e.template("<div class=oss-root><div class=oss-nav-tabs><div class=oss-nav-pills>"),Os=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><span style=font-size:12px;opacity:0.68>Shift/Ctrl+click multi-select · Right-click to bookmark group · Enter open</span><div style=display:flex;gap:8px>"),qs=e.template("<div class=oss-llm-bar><span>LLM filter active: <strong></strong> unfinished out of <!> checked (<!>)"),Es=e.template("<div class=oss-empty>Failed: "),Gt=e.template("<div class=oss-empty>"),js=e.template("<div class=oss-empty>No sessions matched the current filter."),ct=e.template("<div class=oss-tree-children>"),Nt=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label>/</span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),Rs=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><input type=checkbox class=oss-check><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label></span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),Ht=e.template('<span class=oss-active-icon title="Running right now"><span class="oss-dot oss-dot-running">'),Fs=e.template('<span class=oss-active-icon title="Needs approval or input"><span class="oss-dot oss-dot-attention">'),Vt=e.template('<span class=oss-active-icon title="Current active tab"><span class="oss-dot oss-dot-open">'),Ys=e.template('<span class=oss-active-icon title="Open in a tab"><span class="oss-dot oss-dot-open">'),Us=e.template('<span class="oss-badge oss-badge-running">running'),Gs=e.template('<span class="oss-badge oss-badge-attention">needs input'),Jt=e.template('<span class="oss-badge oss-badge-open">current tab'),Ns=e.template('<span class="oss-badge oss-badge-open">open tab'),Xt=e.template('<span class="oss-badge oss-badge-model">'),Hs=e.template("<span class=oss-badge>matched: "),Vs=e.template("<span class=oss-badge>archived"),Js=e.template("<span class=oss-badge>failed"),Xs=e.template("<div class=oss-snippet>"),Qs=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div><span class=oss-row-date></span></div><div class=oss-row-sub><span class=oss-dir></span><span class=oss-badge> prompts</span></div></button><div class=oss-row-actions><button type=button><span>"),Ws=e.template('<span class="oss-badge oss-badge-llm">LLM: '),Zs=e.template("<div class=oss-empty>No user prompts recorded."),en=e.template("<div class=oss-prompt-card><div class=oss-prompt-time></div><div>"),tn=e.template("<div class=oss-empty>No session tabs currently open."),sn=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div></div><div class=oss-row-sub><span class=oss-dir></span></div></button><div class=oss-row-actions><button type=button><span>"),nn=e.template("<div class=oss-empty>No bookmarked tab groups yet. Select multiple tabs on the tab bar (Ctrl/Shift+Click) and right-click, or select rows in Sessions / Open tabs."),on=e.template('<div class=oss-group-card><div class=oss-group-hdr><div class=oss-group-title-row><button type=button class=oss-group-pill title="Cycle group color"></button><strong style=font-size:13.5px></strong><span class=oss-badge> sessions</span><span style=font-size:11px;opacity:0.6></span></div><div style=display:flex;gap:6px;flex-wrap:wrap></div></div><div class=oss-group-items>'),rn=e.template("<div class=oss-group-item><button type=button class=oss-group-item-btn><span style=font-size:12.5px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span><span class=oss-dir style=font-size:11px;opacity:0.65>");const an=`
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
`,xe=[{id:"blue",label:"Steel",hex:"#3b82f6"},{id:"green",label:"Sage",hex:"#22c55e"},{id:"orange",label:"Copper",hex:"#f97316"},{id:"purple",label:"Iris",hex:"#8b5cf6"},{id:"pink",label:"Rose",hex:"#ec4899"},{id:"amber",label:"Amber",hex:"#eab308"}];function dt(i){var S;return((S=xe.find(j=>j.id===i))==null?void 0:S.hex)??xe[0].hex}function ln(i){const S=xe.findIndex(j=>j.id===i);return xe[(S+1)%xe.length].id}const cn=I.Schema.Struct({server:I.Schema.String,id:I.Schema.String}),dn=I.Schema.Struct({server:I.Schema.String,id:I.Schema.String,title:I.Schema.String,directory:I.Schema.String}),pn=I.Schema.Struct({id:I.Schema.String,name:I.Schema.String,color:I.Schema.String,updatedAt:I.Schema.Number,sessions:I.Schema.Array(dn)}),un=Q.Plugin.define({stores:{sessionTabs:Q.Store.global(I.Schema.Struct({open:I.Schema.Array(cn),activeId:I.Schema.String}),{open:[],activeId:""}),bookmarks:Q.Store.global(I.Schema.Struct({groups:I.Schema.Array(pn)}),{groups:[]}),doneSessions:Q.Store.global(I.Schema.Struct({ids:I.Schema.Array(I.Schema.String)}),{ids:[]})}});function Qt(i){return String(i).padStart(2,"0")}function hn(i){const S=new Map;for(const W of i){const P=new Date(W.timeUpdated||W.timeCreated),ce=String(P.getFullYear()),oe=ce.slice(-2),O=Qt(P.getMonth()+1),re=Qt(P.getDate()),ie=oe,N=`${oe}/${O}`,De=`${oe}/${O}/${re}`;let H=S.get(ie);H||(H={yy:oe,fullYear:ce,months:new Map,count:0},S.set(ie,H)),H.count++;let Z=H.months.get(N);if(!Z){const V=P.toLocaleDateString(void 0,{month:"short"});Z={mm:O,monthName:V,days:new Map,count:0},H.months.set(N,Z)}Z.count++;let ae=Z.days.get(De);if(!ae){const V=P.toLocaleDateString(void 0,{weekday:"short"});ae={dd:re,weekday:V,items:[]},Z.days.set(De,ae)}ae.items.push(W)}const j=[];for(const[W,P]of S){const ce=[];for(const[oe,O]of P.months){const re=[];for(const[ie,N]of O.days)re.push({key:ie,dd:N.dd,weekday:N.weekday,items:N.items});ce.push({key:oe,mm:O.mm,monthName:O.monthName,days:re,count:O.count})}j.push({key:W,yy:P.yy,fullYear:P.fullYear,months:ce,count:P.count})}return j}function pt(i){if(!i)return"";const S=new Date(i),j=new Date;return S.getFullYear()===j.getFullYear()&&S.getMonth()===j.getMonth()&&S.getDate()===j.getDate()?S.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):S.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function ut(i){return i.replace(/^\/home\/[^/]+/,"~")}function Wt(i){if(!i)return"";const S=i.indexOf("/");return S>=0?i.slice(S+1):i}const mn=Q.Plugin.define({...un,setup(i){i.add(Q.Style,an);const S=()=>i.servers.list().find(r=>{var m;return(m=i.servers.get(r))==null?void 0:m.builtin})??"sidecar",j=s.createMemo(()=>new Set(i.stores.doneSessions.value.ids)),W=r=>j().has(r),P=(r,m)=>{r.length!==0&&i.stores.doneSessions.update(o=>{const p=new Set(o.ids);for(const v of r)m?p.add(v):p.delete(v);o.ids=[...p]})};let ce=!1,oe="";s.createEffect(()=>{if(!i.layout.ready()||!i.stores.sessionTabs.ready()||i.servers.list().length===0)return;const m=i.tabs.list();if(!ce){ce=!0;const b=i.stores.sessionTabs.value;if(b.open.length>0){const f=new Set(m.map(k=>{var T;return(T=k.session)==null?void 0:T.id}).filter(k=>!!k)),w=S();for(const k of b.open){if(f.has(k.id))continue;const T=i.servers.get(k.server)?k.server:w;i.tabs.open({server:T,id:k.id},{focus:b.activeId===k.id})}return}}const o=[];let p="";for(const b of m)b.session&&(o.push({server:b.session.server.id,id:b.session.id}),b.active&&(p=b.session.id));const v=JSON.stringify({open:o,activeId:p});v!==oe&&(oe=v,i.stores.sessionTabs.set({open:o,activeId:p}))});const O=(r,m=!1)=>{if(r.length===0)return;const o=S();if(m){const p=new Set(r.map(v=>v.id));for(const v of i.tabs.list())v.session&&!p.has(v.session.id)&&i.tabs.close(v.key)}r.forEach((p,v)=>{const b=p.server&&i.servers.get(p.server)?p.server:o;i.tabs.open({server:b,id:p.id},{focus:v===r.length-1})})},re=r=>{var p,v,b,f,w;if(!r.session)return;const m=((p=i.servers.get(r.session.server.id))==null?void 0:p.data)??((v=i.servers.get(S()))==null?void 0:v.data),o=m==null?void 0:m.session.get(r.session.id);return{server:r.session.server.id,id:r.session.id,title:((b=o==null?void 0:o.title)==null?void 0:b.trim())||r.session.id,directory:((f=r.session.location)==null?void 0:f.directory)||((w=o==null?void 0:o.location)==null?void 0:w.directory)||""}},ie=()=>{const r=[],m=new Set;for(const o of i.tabs.list()){const p=re(o);!p||m.has(p.id)||(m.add(p.id),r.push(p))}return r},N=async(r,m)=>{if(r.length===0)return i.toast.show({variant:"default",title:"No sessions selected to bookmark"}),!1;const o=await i.dialogs.prompt({title:"Bookmark tab group",description:`Save ${r.length} session${r.length===1?"":"s"} into a Chrome-style tab group`,placeholder:"e.g. vedAH-svara, rAmAnujIyam-OCR, opencode-san",value:m,submit:"Save group"});if(!o)return!1;const p=xe[i.stores.bookmarks.value.groups.length%xe.length].id,v={id:`grp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:o.trim(),color:p,updatedAt:Date.now(),sessions:r.map(b=>({...b}))};return i.stores.bookmarks.update(b=>{b.groups.unshift(v)}),i.toast.show({variant:"success",title:`Saved tab group "${v.name}"`,description:`${r.length} session${r.length===1?"":"s"}`}),!0},De=(r,m)=>{if(m.length===0)return;let o="",p=0;i.stores.bookmarks.update(v=>{const b=v.groups.find(w=>w.id===r);if(!b)return;o=b.name;const f=new Set(b.sessions.map(w=>w.id));for(const w of m)f.has(w.id)||(b.sessions.push({...w}),f.add(w.id),p++);b.updatedAt=Date.now()}),o&&i.toast.show({variant:"success",title:`Updated "${o}"`,description:p>0?`Added ${p} session(s)`:"All selected sessions were already in this group"})},[H,Z]=s.createSignal(null);let ae;const V=()=>Z(null),ht=r=>{const m=i.stores.bookmarks.value.groups,o=r.sessions.length,p=r.sessions.every(f=>W(f.id)),v=Math.min(r.x,Math.max(8,window.innerWidth-270)),b=Math.min(r.y,Math.max(8,window.innerHeight-320));return(()=>{var f=$s(),w=f.firstChild,k=w.firstChild,T=k.nextSibling;T.nextSibling;var D=w.nextSibling;D.firstChild;var R=D.nextSibling,E=R.nextSibling,He=E.firstChild;f.$$contextmenu=M=>M.preventDefault();var de=ae;return typeof de=="function"?e.use(de,f):ae=f,e.setStyleProperty(f,"left",`${v}px`),e.setStyleProperty(f,"top",`${b}px`),e.insert(w,o,k),e.insert(w,o===1?"session":"sessions",T),D.$$click=()=>{const M=r.sessions,q=r.onDone;V(),N(M).then(Y=>{Y&&(q==null||q())})},e.insert(D,e.createComponent(i.ui.Icon,{name:"plus",size:"small"}),null),e.insert(f,e.createComponent(s.Show,{get when(){return m.length>0},get children(){return[ws(),ks(),e.createComponent(s.For,{each:m,children:M=>(()=>{var q=_s(),Y=q.firstChild,ee=Y.firstChild,ke=ee.nextSibling,Ce=Y.nextSibling;return q.$$click=()=>{var Se;De(M.id,r.sessions),(Se=r.onDone)==null||Se.call(r),V()},e.insert(ke,()=>M.name),e.insert(Ce,()=>M.sessions.length),e.effect(Se=>e.setStyleProperty(ee,"background",dt(M.color))),q})()})]}}),R),e.insert(f,e.createComponent(s.Show,{get when(){return r.showOpenAction},get children(){var M=Cs(),q=M.firstChild;return q.firstChild,M.$$click=()=>{var Y;O(r.sessions,!1),(Y=r.onDone)==null||Y.call(r),V()},e.insert(q,o>1?`${o} sessions`:"session",null),M}}),E),e.insert(f,e.createComponent(s.Show,{get when(){return e.memo(()=>!!(r.showCloseTabsAction&&r.tabKeys))()&&r.tabKeys.length>0},get children(){var M=Ss(),q=M.firstChild,Y=q.firstChild,ee=Y.nextSibling;return ee.nextSibling,M.$$click=()=>{var ke;for(const Ce of r.tabKeys??[])i.tabs.close(Ce);(ke=r.onDone)==null||ke.call(r),V()},e.insert(q,()=>r.tabKeys.length,ee),M}}),E),E.$$click=()=>{P(r.sessions.map(M=>M.id),!p),V()},e.insert(He,p?"Mark as To be continued":"Mark as Done"),f})()},[fe,we]=s.createSignal(new Set);let Me;s.createEffect(()=>{const r=fe();document.querySelectorAll("[data-titlebar-tab-slot][data-tab-key]").forEach(o=>{const p=o.dataset.tabKey;p&&r.has(p)?o.setAttribute("data-oss-tab-selected","true"):o.removeAttribute("data-oss-tab-selected")})});const mt=r=>{H()&&ae&&!ae.contains(r.target)&&V()},gt=r=>{var v,b,f;if(r.button!==0)return;const m=r.target,o=(v=m==null?void 0:m.closest)==null?void 0:v.call(m,"[data-titlebar-tab-slot][data-tab-key]");if(!o){fe().size>0&&!((b=m==null?void 0:m.closest)!=null&&b.call(m,".oss-ctx-menu"))&&we(new Set);return}const p=o.dataset.tabKey;if(p)if(r.ctrlKey||r.metaKey)r.preventDefault(),r.stopPropagation(),we(w=>{const k=new Set(w);return k.has(p)?k.delete(p):k.add(p),k}),Me=p;else if(r.shiftKey){r.preventDefault(),r.stopPropagation();const w=i.tabs.list().map(R=>R.key),k=Me??((f=i.tabs.list().find(R=>R.active))==null?void 0:f.key)??p,T=w.indexOf(k),D=w.indexOf(p);if(T!==-1&&D!==-1){const[R,E]=T<=D?[T,D]:[D,T];we(new Set(w.slice(R,E+1)))}else we(new Set([p]));Me=p}else fe().size>0&&we(new Set),Me=p},ft=r=>{var T;const m=r.target,o=(T=m==null?void 0:m.closest)==null?void 0:T.call(m,"[data-titlebar-tab-slot][data-tab-key]");if(!o)return;const p=o.dataset.tabKey;if(!p)return;const v=fe(),b=v.size>0&&v.has(p)?[...v]:r.ctrlKey||r.metaKey||r.shiftKey?[p]:[];if(b.length===0)return;const f=new Map(i.tabs.list().map(D=>[D.key,D])),w=[],k=[];for(const D of b){const R=f.get(D),E=R?re(R):void 0;E&&(w.push(E),k.push(D))}w.length!==0&&(r.preventDefault(),r.stopPropagation(),Z({x:r.clientX,y:r.clientY,sessions:w,tabKeys:k,showCloseTabsAction:!0,onDone:()=>we(new Set)}))},bt=r=>{r.key==="Escape"&&H()&&V()};document.addEventListener("pointerdown",mt,!0),document.addEventListener("click",gt,!0),document.addEventListener("contextmenu",ft,!0),document.addEventListener("keydown",bt,!0),s.onCleanup(()=>{document.removeEventListener("pointerdown",mt,!0),document.removeEventListener("click",gt,!0),document.removeEventListener("contextmenu",ft,!0),document.removeEventListener("keydown",bt,!0)});let Pe;const Ne=(r="sessions")=>{var v;Pe&&(Pe.close(),Pe=void 0);const m=(v=i.sessions.current())==null?void 0:v.directory,o=i.ui;Pe=i.dialogs.open(b=>{const[f,w]=s.createSignal(r),[k,T]=s.createSignal(""),[D,R]=s.createSignal(!1),[E,He]=s.createSignal(!1),[de,M]=s.createSignal("tbc"),[q,Y]=s.createSignal(500),[ee,ke]=s.createSignal(null),[Ce,Se]=s.createSignal(!0),[Zt,vt]=s.createSignal(!1),[es,yt]=s.createSignal(!1),[$e,xt]=s.createSignal(null),[ts,Oe]=s.createSignal(null),[Ve,qe]=s.createSignal(void 0),[B,F]=s.createSignal(new Set),[ss,wt]=s.createSignal(void 0),[Je,ns]=s.createSignal(!1),[os,kt]=s.createSignal(!1),[Ct,Xe]=s.createSignal([]),[rs,Qe]=s.createSignal({}),[St,is]=s.createSignal("auto"),as=s.createMemo(()=>{var l;const n=i.servers.get(S()),c=n==null?void 0:n.data,d=new Set,a=new Set;if(c){for(const g of c.session.active())d.add(c.session.root(g));for(const g of c.session.permission.sessions())a.add(c.session.root(g));for(const g of c.session.form.sessions())a.add(c.session.root(g))}const t=new Set;let u;for(const g of i.tabs.list()){const y=(l=g.session)==null?void 0:l.id;if(!y)continue;const $=c?c.session.root(y):y;t.add($),g.active&&(u=$)}return{runningRoots:d,attentionRoots:a,openTabs:t,focusedSessionId:u}}),$t=n=>{const c=as();return c.attentionRoots.has(n)?"attention":c.runningRoots.has(n)?"running":c.focusedSessionId===n?"focused":c.openTabs.has(n)?"open":"idle"};let pe,Ee=0,je=0;const be=s.createMemo(()=>{var n;return((n=ee())==null?void 0:n.items)??[]}),We=s.createMemo(()=>hn(be())),Ze=s.createMemo(()=>i.stores.bookmarks.value.groups),te=s.createMemo(()=>{var a;const n=S(),c=(a=i.servers.get(n))==null?void 0:a.data,d=[];for(const t of i.tabs.list()){const u=re(t);if(!u)continue;const l=c==null?void 0:c.session.get(u.id),g=l==null?void 0:l.model,y=g?`${g.providerID}/${g.id}`:"";d.push({tabKey:t.key,session:u,active:t.active,lastModel:y})}return d}),ls=s.createMemo(()=>{const n=new Set,c=We();if(c.length===0)return n;const d=c[0];if(n.add(d.key),d.months.length>0){const a=d.months[0];n.add(a.key);for(const t of a.days.slice(0,2))n.add(t.key)}return n}),ve=n=>{const c=rs()[n];if(c!==void 0)return c;if(k().trim().length>0||$e()!==null)return!0;const d=St();return d==="expanded"?!0:d==="collapsed"?!1:ls().has(n)},et=n=>{const c=!ve(n);Qe(d=>({...d,[n]:c}))},_e=s.createMemo(()=>{const n=[];for(const c of We())if(ve(c.key)){for(const d of c.months)if(ve(d.key))for(const a of d.days)ve(a.key)&&n.push(...a.items)}return n}),ye=s.createMemo(()=>{const n=Ve(),c=_e();return(n?c.find(d=>d.sessionId===n):void 0)??c[0]??be()[0]}),tt=s.createMemo(()=>{const n=B(),c=S();return f()==="openTabs"?te().filter(d=>n.has(d.session.id)).map(d=>d.session):be().filter(d=>n.has(d.sessionId)).map(d=>({server:c,id:d.sessionId,title:d.title,directory:d.directory}))}),Re=(n,c=!1)=>{const d=f()==="openTabs"?te().map(t=>t.session.id):_e().map(t=>t.sessionId),a=ss();if(c&&a&&a!==n){const t=d.indexOf(a),u=d.indexOf(n);if(t!==-1&&u!==-1){const[l,g]=t<=u?[t,u]:[u,t];F(y=>{const $=new Set(y);for(const A of d.slice(l,g+1))$.add(A);return $}),wt(n);return}}F(t=>{const u=new Set(t);return u.has(n)?u.delete(n):u.add(n),u}),wt(n)},st=n=>{n.length!==0&&F(c=>{const d=new Set(c);if(n.every(t=>d.has(t)))for(const t of n)d.delete(t);else for(const t of n)d.add(t);return d})},_t=async(n,c,d,a,t,u,l)=>{var y;const g=++Ee;Se(!0),Oe(null);try{const $=u?[...u.reasons.keys()]:a==="done"?t:void 0,A=!u&&a==="tbc"?t:void 0,K=await i.client.rpc(Ge).search({query:n,directory:c&&m?m:void 0,includeArchived:d,onlySessionIds:$,excludeSessionIds:A,limit:l,offset:0});if(g!==Ee)return;ke(K),(!Ve()||!K.items.some(J=>J.sessionId===Ve()))&&qe((y=K.items[0])==null?void 0:y.sessionId)}catch($){if(g!==Ee)return;Oe($ instanceof Error?$.message:String($))}finally{g===Ee&&Se(!1)}};let nt;s.createEffect(()=>{const n=k(),c=D(),d=E(),a=de(),t=i.stores.doneSessions.value.ids,u=$e(),l=q();clearTimeout(nt),nt=setTimeout(()=>{_t(n,c,d,a,t,u,l)},n?110:0)}),s.onCleanup(()=>clearTimeout(nt)),s.createEffect(()=>{const n=Je(),c=ye();if(!n||!c||f()!=="sessions"){Xe([]);return}const d=++je;kt(!0),i.client.rpc(Ge).prompts({sessionId:c.sessionId}).then(a=>{if(d!==je)return;Xe(a.prompts)}).catch(()=>{d===je&&Xe([])}).finally(()=>{d===je&&kt(!1)})});const ot=n=>{const c=n??ye();c&&(O([{id:c.sessionId}]),b.close())},rt=()=>{const n=tt();n.length!==0&&(O(n),b.close())},zt=async()=>{const n=tt();if(n.length===0)return;await N(n)&&F(new Set)},cs=async()=>{vt(!0);try{await i.client.rpc(Ge).refresh({}),await _t(k(),D(),E(),de(),i.stores.doneSessions.value.ids,$e(),q())}finally{vt(!1)}},ds=async()=>{yt(!0),Oe(null);try{const n=await i.client.rpc(Ge).findUnfinished({excludeSessionIds:i.stores.doneSessions.value.ids,directory:D()&&m?m:void 0,includeArchived:E(),limit:120}),c=new Map;for(const d of n.matches)c.set(d.sessionId,d.reason);xt({scanned:n.scanned,model:n.model,reasons:c}),w("sessions")}catch(n){Oe(n instanceof Error?n.message:String(n))}finally{yt(!1)}},It=(n,c,d)=>{n.preventDefault(),n.stopPropagation();const a=B();let t,u;a.size>0&&a.has(c.id)?(t=tt(),f()==="openTabs"&&(u=te().filter(l=>a.has(l.session.id)).map(l=>l.tabKey))):(t=[c],d&&(u=[d])),Z({x:n.clientX,y:n.clientY,sessions:t,tabKeys:u,showOpenAction:f()==="sessions",showCloseTabsAction:f()==="openTabs",onDone:()=>F(new Set)})},ps=n=>{var d,a;if(f()!=="sessions")return;const c=_e();if(n.key==="ArrowDown"){if(n.preventDefault(),c.length===0)return;const t=c.findIndex(l=>{var g;return l.sessionId===((g=ye())==null?void 0:g.sessionId)}),u=c[(t+1+c.length)%c.length];qe(u.sessionId),(d=pe==null?void 0:pe.querySelector(`[data-session-id="${u.sessionId}"]`))==null||d.scrollIntoView({block:"nearest"})}else if(n.key==="ArrowUp"){if(n.preventDefault(),c.length===0)return;const t=c.findIndex(g=>{var y;return g.sessionId===((y=ye())==null?void 0:y.sessionId)}),u=t<=0?c.length-1:t-1,l=c[u];qe(l.sessionId),(a=pe==null?void 0:pe.querySelector(`[data-session-id="${l.sessionId}"]`))==null||a.scrollIntoView({block:"nearest"})}else n.key==="Enter"&&!n.isComposing&&(n.preventDefault(),B().size>0?rt():ot())};return e.createComponent(o.Dialog,{title:"All sessions, prompts & tab groups",description:"Browse YY/MM/DD history, mark Done/TBC, find unfinished sessions with an LLM, or right-click multi-selected tabs to bookmark into Chrome-style groups.",size:"x-large",get footer(){return(()=>{var n=Os(),c=n.firstChild,d=c.nextSibling;return e.insert(d,e.createComponent(s.Show,{get when(){return f()==="sessions"},get children(){return e.createComponent(o.Button,{variant:"ghost",onClick:()=>ns(a=>!a),get children(){return Je()?"Hide prompts pane":"Inspect prompts"}})}}),null),e.insert(d,e.createComponent(o.Button,{variant:"neutral",get onClick(){return b.close},children:"Close"}),null),e.insert(d,e.createComponent(s.Show,{get when(){return B().size>0},get fallback(){return e.createComponent(s.Show,{get when(){return f()==="sessions"},get children(){return e.createComponent(o.Button,{variant:"contrast",get disabled(){return!ye()},onClick:()=>ot(),children:"Open session"})}})},get children(){return e.createComponent(o.Button,{variant:"contrast",onClick:rt,get children(){return["Open ",e.memo(()=>B().size)," selected"]}})}}),null),n})()},get children(){var n=Ps(),c=n.firstChild,d=c.firstChild;return n.$$keydown=ps,e.insert(d,e.createComponent(o.Button,{size:"small",get variant(){return f()==="sessions"?"contrast":"ghost"},onClick:()=>{F(new Set),w("sessions")},children:"Sessions (YY/MM/DD)"}),null),e.insert(d,e.createComponent(o.Button,{size:"small",get variant(){return f()==="openTabs"?"contrast":"ghost"},onClick:()=>{F(new Set),w("openTabs")},get children(){return["Open tabs (",e.memo(()=>te().length),")"]}}),null),e.insert(d,e.createComponent(o.Button,{size:"small",get variant(){return f()==="bookmarks"?"contrast":"ghost"},icon:"pin",onClick:()=>{F(new Set),w("bookmarks")},get children(){return["Bookmarked tab groups (",e.memo(()=>Ze().length),")"]}}),null),e.insert(c,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"plus",onClick:()=>void N(ie()),get children(){return["Bookmark all open (",e.memo(()=>ie().length),")"]}}),null),e.insert(n,e.createComponent(s.Show,{get when(){return f()==="sessions"},get children(){return[(()=>{var a=zs(),t=a.firstChild,u=t.nextSibling;return e.insert(t,e.createComponent(o.TextInput,{label:"Search sessions and prompts",placeholder:"Search titles, prompts, directory, or ses_... ID (empty to browse)",type:"search",get value(){return k()},onInput:l=>{Qe({}),Y(500),T(l)},autofocus:!0})),e.insert(u,e.createComponent(o.Button,{size:"small",get variant(){return $e()?"contrast":"neutral"},icon:"bolt",get busy(){return es()},onClick:()=>void ds(),children:"Find unfinished (LLM)"}),null),e.insert(u,e.createComponent(o.Button,{size:"small",get variant(){return de()==="tbc"?"contrast":"neutral"},onClick:()=>M(l=>l==="tbc"?"all":l==="all"?"done":"tbc"),get children(){return e.memo(()=>de()==="tbc")()?"Status: TBC only":de()==="done"?"Status: Done only":"Status: All"}}),null),e.insert(u,e.createComponent(s.Show,{when:m,get children(){return e.createComponent(o.Button,{size:"small",get variant(){return D()?"contrast":"neutral"},onClick:()=>R(l=>!l),get children(){return D()?"Current folder":"All projects"}})}}),null),e.insert(u,e.createComponent(o.Button,{size:"small",get variant(){return E()?"contrast":"neutral"},onClick:()=>He(l=>!l),get children(){return E()?"Archived: shown":"Archived: hidden"}}),null),e.insert(u,e.createComponent(o.Button,{size:"small",variant:"ghost",onClick:()=>{Qe({}),is(l=>l==="expanded"?"collapsed":"expanded")},get children(){return St()==="expanded"?"Collapse all":"Expand all"}}),null),e.insert(u,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"refresh",get busy(){return Zt()},onClick:()=>void cs(),children:"Refresh"}),null),a})(),e.createComponent(s.Show,{get when(){return $e()},children:a=>(()=>{var t=qs(),u=t.firstChild,l=u.firstChild,g=l.nextSibling,y=g.nextSibling,$=y.nextSibling,A=$.nextSibling,K=A.nextSibling;return K.nextSibling,e.insert(g,()=>a().reasons.size),e.insert(u,()=>a().scanned,$),e.insert(u,()=>a().model,K),e.insert(t,e.createComponent(o.Button,{size:"small",variant:"ghost",onClick:()=>xt(null),children:"Clear LLM filter"}),null),t})()}),e.createComponent(s.Show,{get when(){return B().size>0},get children(){var a=Is(),t=a.firstChild,u=t.firstChild;return e.insert(u,()=>B().size),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"contrast",onClick:rt,get children(){return["Open ",e.memo(()=>B().size)," selected"]}}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"neutral",onClick:()=>void zt(),children:"Bookmark as group"}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"neutral",onClick:()=>{P([...B()],!0),F(new Set)},children:"Mark Done"}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"neutral",onClick:()=>{P([...B()],!1),F(new Set)},children:"Mark TBC"}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"ghost",onClick:()=>F(new Set),children:"Clear"}),null),a}}),(()=>{var a=Ds(),t=a.firstChild,u=t.nextSibling;return e.insert(t,e.createComponent(s.Show,{get when(){return ee()},fallback:"Indexing sessions…",children:l=>`Showing ${l().items.length} of ${l().total} matches (${l().indexedSessions} sessions · ${l().indexedPrompts} user prompts · ${j().size} marked done)`})),e.insert(u,e.createComponent(s.Show,{get when(){return _e().length>0},get children(){return e.createComponent(o.Button,{size:"small",variant:"ghost",onClick:()=>st(_e().map(l=>l.sessionId)),get children(){return _e().every(l=>B().has(l.sessionId))?"Unselect visible":"Select visible"}})}}),null),e.insert(u,e.createComponent(s.Show,{get when(){return Ce()},get children(){return e.createComponent(o.Loader,{size:"small"})}}),null),a})(),e.createComponent(s.Show,{get when(){return ts()},children:a=>(()=>{var t=Es();return t.firstChild,e.insert(t,a,null),t})()}),(()=>{var a=Ks(),t=a.firstChild,u=pe;return typeof u=="function"?e.use(u,t):pe=t,e.insert(t,e.createComponent(s.Show,{get when(){return!Ce()||be().length>0},get fallback(){return(()=>{var l=Gt();return e.insert(l,e.createComponent(o.Loader,{size:"normal"})),l})()},get children(){return e.createComponent(s.Show,{get when(){return be().length>0},get fallback(){return js()},get children(){return[e.createComponent(s.For,{get each(){return We()},children:l=>{const g=()=>ve(l.key);return(()=>{var y=Nt(),$=y.firstChild,A=$.firstChild,K=A.firstChild,J=K.firstChild,U=K.nextSibling,ue=U.nextSibling;return A.$$click=()=>et(l.key),e.insert(A,e.createComponent(o.Icon,{get name(){return g()?"chevron-down":"chevron-right"},size:"small"}),K),e.insert(K,()=>l.yy,J),e.insert(U,()=>l.fullYear),e.insert(ue,()=>l.count),e.insert(y,e.createComponent(s.Show,{get when(){return g()},get children(){var _=ct();return e.insert(_,e.createComponent(s.For,{get each(){return l.months},children:z=>{const L=()=>ve(z.key);return(()=>{var X=Nt(),x=X.firstChild,he=x.firstChild,G=he.firstChild,Be=G.firstChild,Dt=G.nextSibling,us=Dt.nextSibling;return he.$$click=()=>et(z.key),e.insert(he,e.createComponent(o.Icon,{get name(){return L()?"chevron-down":"chevron-right"},size:"small"}),G),e.insert(G,()=>z.key,Be),e.insert(Dt,()=>z.monthName),e.insert(us,()=>z.count),e.insert(X,e.createComponent(s.Show,{get when(){return L()},get children(){var Mt=ct();return e.insert(Mt,e.createComponent(s.For,{get each(){return z.days},children:le=>{const Bt=()=>ve(le.key),it=()=>le.items.map(Ae=>Ae.sessionId);return(()=>{var Ae=Rs(),hs=Ae.firstChild,Fe=hs.firstChild,at=Fe.nextSibling,lt=at.firstChild,At=lt.nextSibling,ms=At.nextSibling;return Fe.addEventListener("change",()=>st(it())),at.$$click=()=>et(le.key),e.insert(at,e.createComponent(o.Icon,{get name(){return Bt()?"chevron-down":"chevron-right"},size:"small"}),lt),e.insert(lt,()=>le.key),e.insert(At,()=>le.weekday),e.insert(ms,()=>le.items.length),e.insert(Ae,e.createComponent(s.Show,{get when(){return Bt()},get children(){var Ye=ct();return e.insert(Ye,e.createComponent(s.For,{get each(){return le.items},children:C=>{const me=()=>$t(C.sessionId),Kt=()=>Wt(C.lastModel),Ke=()=>W(C.sessionId),gs=()=>{var se;return(se=$e())==null?void 0:se.reasons.get(C.sessionId)},fs=()=>({server:S(),id:C.sessionId,title:C.title,directory:C.directory});return(()=>{var se=Qs(),Lt=se.firstChild,Tt=Lt.firstChild,Ue=Lt.nextSibling,Pt=Ue.firstChild,ze=Pt.firstChild,Le=ze.firstChild,bs=ze.nextSibling,ne=Pt.nextSibling,Ot=ne.firstChild,ge=Ot.nextSibling,vs=ge.firstChild,ys=Ue.nextSibling,Te=ys.firstChild,qt=Te.firstChild;return se.$$contextmenu=h=>It(h,fs()),se.addEventListener("mouseenter",()=>qe(C.sessionId)),Tt.$$click=h=>{h.stopPropagation(),Re(C.sessionId,h.shiftKey)},Ue.$$click=h=>{if(h.shiftKey||h.ctrlKey||h.metaKey){h.preventDefault(),Re(C.sessionId,h.shiftKey);return}ot(C)},e.insert(ze,e.createComponent(s.Show,{get when(){return me()==="running"},get children(){var h=Ht();return h.firstChild,e.insert(h,e.createComponent(o.Icon,{name:"bolt",size:"small"}),null),h}}),Le),e.insert(ze,e.createComponent(s.Show,{get when(){return me()==="attention"},get children(){var h=Fs();return h.firstChild,e.insert(h,e.createComponent(o.Icon,{name:"circle-exclamation",size:"small"}),null),h}}),Le),e.insert(ze,e.createComponent(s.Show,{get when(){return me()==="focused"},get children(){var h=Vt();return h.firstChild,e.insert(h,e.createComponent(o.Icon,{name:"status-active",size:"small"}),null),h}}),Le),e.insert(ze,e.createComponent(s.Show,{get when(){return me()==="open"},get children(){var h=Ys();return h.firstChild,e.insert(h,e.createComponent(o.Icon,{name:"eye",size:"small"}),null),h}}),Le),e.insert(Le,()=>C.title),e.insert(bs,()=>pt(C.timeUpdated)),e.insert(Ot,()=>ut(C.directory)),e.insert(ne,e.createComponent(s.Show,{get when(){return me()==="running"},get children(){return Us()}}),ge),e.insert(ne,e.createComponent(s.Show,{get when(){return me()==="attention"},get children(){return Gs()}}),ge),e.insert(ne,e.createComponent(s.Show,{get when(){return me()==="focused"},get children(){return Jt()}}),ge),e.insert(ne,e.createComponent(s.Show,{get when(){return me()==="open"},get children(){return Ns()}}),ge),e.insert(ne,e.createComponent(s.Show,{get when(){return gs()},children:h=>(()=>{var Ie=Ws();return Ie.firstChild,e.insert(Ie,h,null),Ie})()}),ge),e.insert(ne,e.createComponent(s.Show,{get when(){return Kt()},get children(){var h=Xt();return e.insert(h,Kt),e.effect(()=>e.setAttribute(h,"title",C.lastModel)),h}}),ge),e.insert(ge,()=>C.promptCount,vs),e.insert(ne,e.createComponent(s.Show,{get when(){return C.matchSource!=="browse"},get children(){var h=Hs();return h.firstChild,e.insert(h,()=>C.matchSource,null),h}}),null),e.insert(ne,e.createComponent(s.Show,{get when(){return C.archived},get children(){return Vs()}}),null),e.insert(ne,e.createComponent(s.Show,{get when(){return C.outcome==="failed"},get children(){return Js()}}),null),e.insert(Ue,e.createComponent(s.Show,{get when(){return C.snippet},get children(){var h=Xs();return e.insert(h,()=>C.snippet),h}}),null),Te.$$click=h=>{h.stopPropagation(),P([C.sessionId],!Ke())},e.insert(Te,e.createComponent(o.Icon,{get name(){return Ke()?"circle-check":"clock"},size:"small"}),qt),e.insert(qt,()=>Ke()?"Done":"TBC"),e.effect(h=>{var Yt;var Ie=C.sessionId,Et=((Yt=ye())==null?void 0:Yt.sessionId)===C.sessionId?"true":"false",jt=B().has(C.sessionId)?"true":"false",Rt=`oss-status-btn ${Ke()?"oss-status-done":""}`,Ft=Ke()?"Marked Done — click to set To be continued":"To be continued — click to mark Done";return Ie!==h.e&&e.setAttribute(se,"data-session-id",h.e=Ie),Et!==h.t&&e.setAttribute(se,"data-active",h.t=Et),jt!==h.a&&e.setAttribute(se,"data-checked",h.a=jt),Rt!==h.o&&e.className(Te,h.o=Rt),Ft!==h.i&&e.setAttribute(Te,"title",h.i=Ft),h},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),e.effect(()=>Tt.checked=B().has(C.sessionId)),se})()}})),Ye}}),null),e.effect(()=>e.setAttribute(Fe,"title",`Select all ${le.items.length} sessions on ${le.key}`)),e.effect(()=>Fe.checked=it().length>0&&it().every(Ye=>B().has(Ye))),Ae})()}})),Mt}}),null),X})()}})),_}}),null),y})()}}),e.createComponent(s.Show,{get when(){var l;return(((l=ee())==null?void 0:l.total)??0)>be().length},get children(){var l=Ms();return e.insert(l,e.createComponent(o.Button,{size:"small",variant:"neutral",onClick:()=>Y(g=>g+500),get children(){return["Load 500 more (",e.memo(()=>{var g;return(((g=ee())==null?void 0:g.total)??0)-be().length})," remaining)"]}})),l}})]}})}})),e.insert(a,e.createComponent(s.Show,{get when(){return Je()},get children(){var l=As(),g=l.firstChild;return e.insert(g,()=>{var y;return((y=ye())==null?void 0:y.title)??"Prompts"}),e.insert(l,e.createComponent(s.Show,{get when(){return!os()},get fallback(){return(()=>{var y=Gt();return e.insert(y,e.createComponent(o.Loader,{size:"small"})),y})()},get children(){var y=Bs();return e.insert(y,e.createComponent(s.Show,{get when(){return Ct().length>0},get fallback(){return Zs()},get children(){return e.createComponent(s.For,{get each(){return Ct()},children:$=>(()=>{var A=en(),K=A.firstChild,J=K.nextSibling;return e.insert(K,()=>pt($.timeCreated)),e.insert(J,()=>$.text),A})()})}})),y}}),null),l}}),null),a})()]}}),null),e.insert(n,e.createComponent(s.Show,{get when(){return f()==="openTabs"},get children(){return[(()=>{var a=Ls();return a.firstChild,e.insert(a,e.createComponent(s.Show,{get when(){return te().length>0},get children(){return e.createComponent(o.Button,{size:"small",variant:"ghost",onClick:()=>st(te().map(t=>t.session.id)),get children(){return te().every(t=>B().has(t.session.id))?"Unselect all":"Select all"}})}}),null),a})(),e.createComponent(s.Show,{get when(){return B().size>0},get children(){var a=Ts(),t=a.firstChild,u=t.firstChild;return e.insert(u,()=>B().size),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"contrast",onClick:()=>void zt(),children:"Bookmark to new group…"}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"danger",onClick:()=>{const l=B();for(const g of te())l.has(g.session.id)&&i.tabs.close(g.tabKey);F(new Set)},children:"Close selected tabs"}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"ghost",onClick:()=>F(new Set),children:"Clear"}),null),a}}),(()=>{var a=Ut();return e.insert(a,e.createComponent(s.Show,{get when(){return te().length>0},get fallback(){return tn()},get children(){return e.createComponent(s.For,{get each(){return te()},children:t=>{const u=()=>$t(t.session.id),l=()=>W(t.session.id);return(()=>{var g=sn(),y=g.firstChild,$=y.firstChild,A=y.nextSibling,K=A.firstChild,J=K.firstChild,U=J.firstChild,ue=K.nextSibling,_=ue.firstChild,z=A.nextSibling,L=z.firstChild,X=L.firstChild;return g.$$contextmenu=x=>It(x,t.session,t.tabKey),$.$$click=x=>{x.stopPropagation(),Re(t.session.id,x.shiftKey)},A.$$click=x=>{if(x.shiftKey||x.ctrlKey||x.metaKey){x.preventDefault(),Re(t.session.id,x.shiftKey);return}i.tabs.focus(t.tabKey),b.close()},e.insert(J,e.createComponent(s.Show,{get when(){return u()==="running"},get children(){var x=Ht();return x.firstChild,e.insert(x,e.createComponent(o.Icon,{name:"bolt",size:"small"}),null),x}}),U),e.insert(J,e.createComponent(s.Show,{get when(){return t.active},get children(){var x=Vt();return x.firstChild,e.insert(x,e.createComponent(o.Icon,{name:"status-active",size:"small"}),null),x}}),U),e.insert(U,()=>t.session.title),e.insert(_,()=>ut(t.session.directory)),e.insert(ue,e.createComponent(s.Show,{get when(){return t.active},get children(){return Jt()}}),null),e.insert(ue,e.createComponent(s.Show,{get when(){return t.lastModel},get children(){var x=Xt();return e.insert(x,()=>Wt(t.lastModel)),e.effect(()=>e.setAttribute(x,"title",t.lastModel)),x}}),null),L.$$click=x=>{x.stopPropagation(),P([t.session.id],!l())},e.insert(L,e.createComponent(o.Icon,{get name(){return l()?"circle-check":"clock"},size:"small"}),X),e.insert(X,()=>l()?"Done":"TBC"),e.effect(x=>{var he=B().has(t.session.id)?"true":"false",G=`oss-status-btn ${l()?"oss-status-done":""}`;return he!==x.e&&e.setAttribute(g,"data-checked",x.e=he),G!==x.t&&e.className(L,x.t=G),x},{e:void 0,t:void 0}),e.effect(()=>$.checked=B().has(t.session.id)),g})()}})}})),a})()]}}),null),e.insert(n,e.createComponent(s.Show,{get when(){return f()==="bookmarks"},get children(){var a=Ut();return e.insert(a,e.createComponent(s.Show,{get when(){return Ze().length>0},get fallback(){return nn()},get children(){return e.createComponent(s.For,{get each(){return Ze()},children:t=>(()=>{var u=on(),l=u.firstChild,g=l.firstChild,y=g.firstChild,$=y.nextSibling,A=$.nextSibling,K=A.firstChild,J=A.nextSibling,U=g.nextSibling,ue=l.nextSibling;return y.$$click=()=>{i.stores.bookmarks.update(_=>{const z=_.groups.find(L=>L.id===t.id);z&&(z.color=ln(z.color))})},e.insert($,()=>t.name),e.insert(A,()=>t.sessions.length,K),e.insert(J,()=>pt(t.updatedAt)),e.insert(U,e.createComponent(o.Button,{size:"small",variant:"contrast",onClick:()=>{O(t.sessions,!1),b.close()},children:"Open all"}),null),e.insert(U,e.createComponent(o.Button,{size:"small",variant:"neutral",onClick:()=>{O(t.sessions,!0),b.close()},children:"Replace open tabs"}),null),e.insert(U,e.createComponent(o.Button,{size:"small",variant:"ghost",onClick:()=>De(t.id,ie()),children:"+ Add open tabs"}),null),e.insert(U,e.createComponent(o.Button,{size:"small",variant:"ghost",onClick:async()=>{const _=await i.dialogs.prompt({title:"Rename tab group",value:t.name,submit:"Rename"});_&&i.stores.bookmarks.update(z=>{const L=z.groups.find(X=>X.id===t.id);L&&(L.name=_.trim(),L.updatedAt=Date.now())})},children:"Rename"}),null),e.insert(U,e.createComponent(o.Button,{size:"small",variant:"danger",onClick:()=>{i.stores.bookmarks.update(_=>{_.groups=_.groups.filter(z=>z.id!==t.id)})},children:"Delete"}),null),e.insert(ue,e.createComponent(s.For,{get each(){return t.sessions},children:_=>(()=>{var z=rn(),L=z.firstChild,X=L.firstChild,x=X.nextSibling;return L.$$click=()=>{O([_],!1),b.close()},e.insert(X,()=>_.title),e.insert(x,()=>ut(_.directory)),e.insert(z,e.createComponent(o.IconButton,{icon:"close-small",label:"Remove from group",size:"small",variant:"ghost",onClick:()=>{i.stores.bookmarks.update(he=>{const G=he.groups.find(Be=>Be.id===t.id);G&&(G.sessions=G.sessions.filter(Be=>Be.id!==_.id),G.updatedAt=Date.now())})}}),null),z})()})),e.effect(_=>{var z=dt(t.color),L=dt(t.color);return z!==_.e&&e.setStyleProperty(y,"background",_.e=z),L!==_.t&&e.setStyleProperty(ue,"border-left-color",_.t=L),_},{e:void 0,t:void 0}),u})()})}})),a}}),null),e.insert(n,e.createComponent(s.Show,{get when(){return H()},keyed:!0,children:a=>ht(a)}),null),n}})})};i.add(Q.Slot,{at:"window.bottom",render:()=>e.createComponent(s.Show,{get when(){return e.memo(()=>!i.dialogs.active())()?H():null},keyed:!0,children:r=>ht(r)})}),i.add(Q.Command,()=>({id:"search",title:"Search all sessions & prompts",description:"Full-text search across all past sessions, user prompts, and bookmarked tab groups",keywords:"history past sessions prompts search fts unfinished",section:"navigation",bind:"mod+shift+k",slash:{name:"history"},featured:!0,run:()=>Ne("sessions")})),i.add(Q.Command,()=>({id:"bookmark-open-tabs",title:"Bookmark open sessions as tab group",description:"Save all currently open session tabs into a named Chrome-style tab group",keywords:"bookmark tab group save open sessions",section:"navigation",run:()=>void N(ie())})),i.add(Q.Command,()=>({id:"open-bookmark-group",title:"Open bookmarked tab group",description:"Pick a saved tab group to open its sessions",keywords:"bookmark tab group open restore",section:"navigation",bind:"mod+shift+b",run:async()=>{const r=i.stores.bookmarks.value.groups;if(r.length===0){Ne("bookmarks");return}const m=await i.dialogs.select({title:"Open bookmarked tab group",placeholder:"Pick a saved tab group",options:r.map(p=>({title:p.name,description:`${p.sessions.length} sessions · ${p.sessions.map(v=>v.title).slice(0,3).join(", ")}`,value:p.id}))});if(!m)return;const o=r.find(p=>p.id===m);o&&O(o.sessions,!1)}})),i.add(Q.TitlebarItem,()=>({id:"search",icon:"magnifying-glass",label:fe().size>0?`All sessions (${fe().size} tabs)`:"All sessions",title:"Search all past sessions, prompts & bookmarked tab groups",run:()=>Ne(fe().size>0?"openTabs":"sessions")}))}});e.delegateEvents(["contextmenu","click","keydown"]);exports.default=mn;
