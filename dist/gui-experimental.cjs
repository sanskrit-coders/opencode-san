"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),C=require("effect"),s=require("solid-js"),U=require("@opencode/plugin/gui"),At=require("@opencode/plugin/rpc"),qe=At.Rpc.define({id:"opencode-san.session-search",methods:{search:{input:{type:"object",properties:{query:{type:"string"},directory:{type:"string"},includeArchived:{type:"boolean"},includeEphemeral:{type:"boolean"},limit:{type:"integer"},offset:{type:"integer"}},required:["query"],additionalProperties:!1},output:{type:"object",properties:{total:{type:"integer"},indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},items:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},title:{type:"string"},directory:{type:"string"},timeCreated:{type:"integer"},timeUpdated:{type:"integer"},archived:{type:"boolean"},outcome:{type:"string"},lastModel:{type:"string"},matchSource:{type:"string"},snippet:{type:"string"},promptCount:{type:"integer"}},required:["sessionId","title","directory","timeCreated","timeUpdated","archived","outcome","lastModel","matchSource","snippet","promptCount"],additionalProperties:!1}}},required:["total","indexedSessions","indexedPrompts","items"],additionalProperties:!1}},prompts:{input:{type:"object",properties:{sessionId:{type:"string"}},required:["sessionId"],additionalProperties:!1},output:{type:"object",properties:{sessionId:{type:"string"},prompts:{type:"array",items:{type:"object",properties:{messageId:{type:"string"},timeCreated:{type:"integer"},text:{type:"string"}},required:["messageId","timeCreated","text"],additionalProperties:!1}}},required:["sessionId","prompts"],additionalProperties:!1}},refresh:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},syncedMs:{type:"integer"}},required:["indexedSessions","indexedPrompts","syncedMs"],additionalProperties:!1}}},events:{}});var Pt=e.template("<div class=oss-toolbar><div class=oss-search-wrap></div><div class=oss-controls>"),qt=e.template("<div class=oss-bulk-bar><span><strong></strong> selected"),Ot=e.template("<div class=oss-meta-bar><span></span><div style=display:flex;align-items:center;gap:8px>"),Rt=e.template("<div class=oss-footer-row>"),jt=e.template("<div class=oss-preview-list>"),Lt=e.template("<div class=oss-preview><div style=font-size:12px;font-weight:600>"),Tt=e.template("<div class=oss-body><div class=oss-list>"),Et=e.template("<div class=oss-list>"),Ft=e.template("<div class=oss-root><div class=oss-nav-tabs><div class=oss-nav-pills>"),Yt=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><span style=font-size:12px;opacity:0.68>↑/↓ navigate · Enter open · Checkboxes for multi-open · Esc close</span><div style=display:flex;gap:8px>"),Kt=e.template("<div class=oss-empty>Failed to search sessions: "),at=e.template("<div class=oss-empty>"),Ut=e.template('<div class=oss-empty>No sessions matched "<!>".'),Oe=e.template("<div class=oss-tree-children>"),lt=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label>/</span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),Gt=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><input type=checkbox class=oss-check><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label></span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),Ht=e.template('<span class=oss-active-icon title="Running right now"><span class="oss-dot oss-dot-running">'),Nt=e.template('<span class=oss-active-icon title="Needs approval or input"><span class="oss-dot oss-dot-attention">'),Vt=e.template('<span class=oss-active-icon title="Current active tab"><span class="oss-dot oss-dot-open">'),Jt=e.template('<span class=oss-active-icon title="Open in a tab"><span class="oss-dot oss-dot-open">'),Qt=e.template('<span class="oss-badge oss-badge-running">running'),Wt=e.template('<span class="oss-badge oss-badge-attention">needs input'),Xt=e.template('<span class="oss-badge oss-badge-open">current tab'),Zt=e.template('<span class="oss-badge oss-badge-open">open tab'),es=e.template('<span class="oss-badge oss-badge-model">'),ts=e.template("<span class=oss-badge>matched: "),ss=e.template("<span class=oss-badge>archived"),ns=e.template("<span class=oss-badge>failed"),rs=e.template("<div class=oss-snippet>"),os=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div><span class=oss-row-date></span></div><div class=oss-row-sub><span class=oss-dir></span><span class=oss-badge> prompts</span><span style=opacity:0.55;font-family:monospace>"),is=e.template("<div class=oss-empty>No user prompts recorded."),as=e.template("<div class=oss-prompt-card><div class=oss-prompt-time></div><div>"),ls=e.template('<div class=oss-empty>No bookmarked tab groups yet. Click "Bookmark open tabs" above, or select sessions in the Sessions tab and click "Save as tab group".'),cs=e.template('<div class=oss-group-card><div class=oss-group-hdr><div class=oss-group-title-row><button type=button class=oss-group-pill title="Cycle group color"></button><strong style=font-size:13.5px></strong><span class=oss-badge> sessions</span><span style=font-size:11px;opacity:0.6></span></div><div style=display:flex;gap:6px;flex-wrap:wrap></div></div><div class=oss-group-items>'),ps=e.template("<div class=oss-group-item><button type=button class=oss-group-item-btn><span style=font-size:12.5px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span><span class=oss-dir style=font-size:11px;opacity:0.65>");const ds=`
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
}
.oss-nav-pills {
  display: flex;
  align-items: center;
  gap: 6px;
}
.oss-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.oss-search-wrap {
  flex: 1 1 260px;
  min-width: 200px;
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
  opacity: 0.74;
}
.oss-dir {
  font-family: monospace;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 340px;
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
`,te=[{id:"blue",label:"Steel",hex:"#3b82f6"},{id:"green",label:"Sage",hex:"#22c55e"},{id:"orange",label:"Copper",hex:"#f97316"},{id:"purple",label:"Iris",hex:"#8b5cf6"},{id:"pink",label:"Rose",hex:"#ec4899"},{id:"amber",label:"Amber",hex:"#eab308"}];function ct(r){var x;return((x=te.find(D=>D.id===r))==null?void 0:x.hex)??te[0].hex}function us(r){const x=te.findIndex(D=>D.id===r);return te[(x+1)%te.length].id}const ms=C.Schema.Struct({server:C.Schema.String,id:C.Schema.String}),hs=C.Schema.Struct({server:C.Schema.String,id:C.Schema.String,title:C.Schema.String,directory:C.Schema.String}),gs=C.Schema.Struct({id:C.Schema.String,name:C.Schema.String,color:C.Schema.String,updatedAt:C.Schema.Number,sessions:C.Schema.Array(hs)}),fs=U.Plugin.define({stores:{sessionTabs:U.Store.global(C.Schema.Struct({open:C.Schema.Array(ms),activeId:C.Schema.String}),{open:[],activeId:""}),bookmarks:U.Store.global(C.Schema.Struct({groups:C.Schema.Array(gs)}),{groups:[]})}});function pt(r){return String(r).padStart(2,"0")}function bs(r){const x=new Map;for(const L of r){const _=new Date(L.timeUpdated||L.timeCreated),P=String(_.getFullYear()),q=P.slice(-2),B=pt(_.getMonth()+1),T=pt(_.getDate()),g=q,v=`${q}/${B}`,i=`${q}/${B}/${T}`;let d=x.get(g);d||(d={yy:q,fullYear:P,months:new Map,count:0},x.set(g,d)),d.count++;let h=d.months.get(v);if(!h){const I=_.toLocaleDateString(void 0,{month:"short"});h={mm:B,monthName:I,days:new Map,count:0},d.months.set(v,h)}h.count++;let u=h.days.get(i);if(!u){const I=_.toLocaleDateString(void 0,{weekday:"short"});u={dd:T,weekday:I,items:[]},h.days.set(i,u)}u.items.push(L)}const D=[];for(const[L,_]of x){const P=[];for(const[q,B]of _.months){const T=[];for(const[g,v]of B.days)T.push({key:g,dd:v.dd,weekday:v.weekday,items:v.items});P.push({key:q,mm:B.mm,monthName:B.monthName,days:T,count:B.count})}D.push({key:L,yy:_.yy,fullYear:_.fullYear,months:P,count:_.count})}return D}function Re(r){if(!r)return"";const x=new Date(r),D=new Date;return x.getFullYear()===D.getFullYear()&&x.getMonth()===D.getMonth()&&x.getDate()===D.getDate()?x.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):x.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function dt(r){return r.replace(/^\/home\/[^/]+/,"~")}function vs(r){if(!r)return"";const x=r.indexOf("/");return x>=0?r.slice(x+1):r}const ys=U.Plugin.define({...fs,setup(r){r.add(U.Style,ds);const x=()=>r.servers.list().find(g=>{var v;return(v=r.servers.get(g))==null?void 0:v.builtin})??"sidecar";let D=!1,L="";s.createEffect(()=>{if(!r.layout.ready()||!r.stores.sessionTabs.ready()||r.servers.list().length===0)return;const v=r.tabs.list();if(!D){D=!0;const u=r.stores.sessionTabs.value;if(u.open.length>0){const I=new Set(v.map($=>{var z;return(z=$.session)==null?void 0:z.id}).filter($=>!!$)),W=x();for(const $ of u.open){if(I.has($.id))continue;const z=r.servers.get($.server)?$.server:W;r.tabs.open({server:z,id:$.id},{focus:u.activeId===$.id})}return}}const i=[];let d="";for(const u of v)u.session&&(i.push({server:u.session.server.id,id:u.session.id}),u.active&&(d=u.session.id));const h=JSON.stringify({open:i,activeId:d});h!==L&&(L=h,r.stores.sessionTabs.set({open:i,activeId:d}))});const _=(g,v=!1)=>{if(g.length===0)return;const i=x();if(v){const d=new Set(g.map(h=>h.id));for(const h of r.tabs.list())h.session&&!d.has(h.session.id)&&r.tabs.close(h.key)}g.forEach((d,h)=>{const u=d.server&&r.servers.get(d.server)?d.server:i;r.tabs.open({server:u,id:d.id},{focus:h===g.length-1})})},P=()=>{var h,u,I,W,$;const g=x(),v=(h=r.servers.get(g))==null?void 0:h.data,i=[],d=new Set;for(const z of r.tabs.list()){if(!z.session||d.has(z.session.id))continue;d.add(z.session.id);const G=((u=r.servers.get(z.session.server.id))==null?void 0:u.data)??v,H=G==null?void 0:G.session.get(z.session.id);i.push({server:z.session.server.id,id:z.session.id,title:((I=H==null?void 0:H.title)==null?void 0:I.trim())||z.session.id,directory:((W=z.session.location)==null?void 0:W.directory)||(($=H==null?void 0:H.location)==null?void 0:$.directory)||""})}return i},q=async(g,v)=>{if(g.length===0)return r.toast.show({variant:"default",title:"No sessions selected to bookmark"}),!1;const i=await r.dialogs.prompt({title:"Bookmark tab group",description:`Save ${g.length} session${g.length===1?"":"s"} into a Chrome-style tab group`,placeholder:"e.g. vedAH-svara, rAmAnujIyam-OCR, opencode-san",value:v,submit:"Save group"});if(!i)return!1;const d=te[r.stores.bookmarks.value.groups.length%te.length].id,h={id:`grp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:i.trim(),color:d,updatedAt:Date.now(),sessions:g.map(u=>({...u}))};return r.stores.bookmarks.update(u=>{u.groups.unshift(h)}),r.toast.show({variant:"success",title:`Saved tab group "${h.name}"`,description:`${g.length} session${g.length===1?"":"s"}`}),!0};let B;const T=(g="sessions")=>{var h;B&&(B.close(),B=void 0);const v=(h=r.sessions.current())==null?void 0:h.directory,i=r.ui;B=r.dialogs.open(u=>{const[I,W]=s.createSignal(g),[$,z]=s.createSignal(""),[G,H]=s.createSignal(!1),[pe,ut]=s.createSignal(!1),[je,Le]=s.createSignal(500),[de,mt]=s.createSignal(null),[Te,Ee]=s.createSignal(!0),[ht,Fe]=s.createSignal(!1),[gt,Ye]=s.createSignal(null),[xe,ue]=s.createSignal(void 0),[O,me]=s.createSignal(new Set),[we,ft]=s.createSignal(!1),[bt,Ke]=s.createSignal(!1),[Ue,ke]=s.createSignal([]),[vt,Se]=s.createSignal({}),[Ge,yt]=s.createSignal("auto"),xt=s.createMemo(()=>{var o;const t=r.servers.get(x()),n=t==null?void 0:t.data,c=new Set,l=new Set;if(n){for(const m of n.session.active())c.add(n.session.root(m));for(const m of n.session.permission.sessions())l.add(n.session.root(m));for(const m of n.session.form.sessions())l.add(n.session.root(m))}const a=new Set;let f;for(const m of r.tabs.list()){const b=(o=m.session)==null?void 0:o.id;if(!b)continue;const R=n?n.session.root(b):b;a.add(R),m.active&&(f=R)}return{runningRoots:c,attentionRoots:l,openTabs:a,focusedSessionId:f}}),wt=t=>{const n=xt();return n.attentionRoots.has(t)?"attention":n.runningRoots.has(t)?"running":n.focusedSessionId===t?"focused":n.openTabs.has(t)?"open":"idle"};let N,he=0,ge=0;const X=s.createMemo(()=>{var t;return((t=de())==null?void 0:t.items)??[]}),Ce=s.createMemo(()=>bs(X())),$e=s.createMemo(()=>r.stores.bookmarks.value.groups),kt=s.createMemo(()=>{const t=new Set,n=Ce();if(n.length===0)return t;const c=n[0];if(t.add(c.key),c.months.length>0){const l=c.months[0];t.add(l.key);for(const a of l.days.slice(0,2))t.add(a.key)}return t}),Z=t=>{const n=vt()[t];if(n!==void 0)return n;if($().trim().length>0)return!0;const c=Ge();return c==="expanded"?!0:c==="collapsed"?!1:kt().has(t)},_e=t=>{const n=!Z(t);Se(c=>({...c,[t]:n}))},ne=s.createMemo(()=>{const t=[];for(const n of Ce())if(Z(n.key)){for(const c of n.months)if(Z(c.key))for(const l of c.days)Z(l.key)&&t.push(...l.items)}return t}),ee=s.createMemo(()=>{const t=xe(),n=ne();return(t?n.find(c=>c.sessionId===t):void 0)??n[0]??X()[0]}),He=s.createMemo(()=>{const t=O();return X().filter(n=>t.has(n.sessionId))}),St=t=>{me(n=>{const c=new Set(n);return c.has(t)?c.delete(t):c.add(t),c})},Ne=t=>{t.length!==0&&me(n=>{const c=new Set(n);if(t.every(a=>c.has(a)))for(const a of t)c.delete(a);else for(const a of t)c.add(a);return c})},Ve=async(t,n,c,l)=>{var f;const a=++he;Ee(!0),Ye(null);try{const o=await r.client.rpc(qe).search({query:t,directory:n&&v?v:void 0,includeArchived:c,limit:l,offset:0});if(a!==he)return;mt(o),(!xe()||!o.items.some(m=>m.sessionId===xe()))&&ue((f=o.items[0])==null?void 0:f.sessionId)}catch(o){if(a!==he)return;Ye(o instanceof Error?o.message:String(o))}finally{a===he&&Ee(!1)}};let Ie;s.createEffect(()=>{const t=$(),n=G(),c=pe(),l=je();clearTimeout(Ie),Ie=setTimeout(()=>{Ve(t,n,c,l)},t?110:0)}),s.onCleanup(()=>clearTimeout(Ie)),s.createEffect(()=>{const t=we(),n=ee();if(!t||!n||I()!=="sessions"){ke([]);return}const c=++ge;Ke(!0),r.client.rpc(qe).prompts({sessionId:n.sessionId}).then(l=>{if(c!==ge)return;ke(l.prompts)}).catch(()=>{c===ge&&ke([])}).finally(()=>{c===ge&&Ke(!1)})});const ze=t=>{const n=t??ee();n&&(_([{id:n.sessionId}]),u.close())},De=()=>{const t=He();t.length!==0&&(_(t.map(n=>({id:n.sessionId}))),u.close())},Ct=async()=>{const t=He();if(t.length===0)return;const n=x();await q(t.map(l=>({server:n,id:l.sessionId,title:l.title,directory:l.directory})))&&me(new Set)},$t=async()=>{Fe(!0);try{await r.client.rpc(qe).refresh({}),await Ve($(),G(),pe(),je())}finally{Fe(!1)}},_t=t=>{var c,l;if(I()!=="sessions")return;const n=ne();if(t.key==="ArrowDown"){if(t.preventDefault(),n.length===0)return;const a=n.findIndex(o=>{var m;return o.sessionId===((m=ee())==null?void 0:m.sessionId)}),f=n[(a+1+n.length)%n.length];ue(f.sessionId),(c=N==null?void 0:N.querySelector(`[data-session-id="${f.sessionId}"]`))==null||c.scrollIntoView({block:"nearest"})}else if(t.key==="ArrowUp"){if(t.preventDefault(),n.length===0)return;const a=n.findIndex(m=>{var b;return m.sessionId===((b=ee())==null?void 0:b.sessionId)}),f=a<=0?n.length-1:a-1,o=n[f];ue(o.sessionId),(l=N==null?void 0:N.querySelector(`[data-session-id="${o.sessionId}"]`))==null||l.scrollIntoView({block:"nearest"})}else t.key==="Enter"&&!t.isComposing&&(t.preventDefault(),O().size>0?De():ze())};return e.createComponent(i.Dialog,{title:"All sessions, prompts & tab groups",description:"Search titles, directories, and user prompts; select multiple sessions; or save Chrome-style bookmarked tab groups.",size:"x-large",get footer(){return(()=>{var t=Yt(),n=t.firstChild,c=n.nextSibling;return e.insert(c,e.createComponent(s.Show,{get when(){return I()==="sessions"},get children(){return e.createComponent(i.Button,{variant:"ghost",onClick:()=>ft(l=>!l),get children(){return we()?"Hide prompts pane":"Inspect prompts"}})}}),null),e.insert(c,e.createComponent(i.Button,{variant:"neutral",get onClick(){return u.close},children:"Close"}),null),e.insert(c,e.createComponent(s.Show,{get when(){return O().size>0},get fallback(){return e.createComponent(s.Show,{get when(){return I()==="sessions"},get children(){return e.createComponent(i.Button,{variant:"contrast",get disabled(){return!ee()},onClick:()=>ze(),children:"Open session"})}})},get children(){return e.createComponent(i.Button,{variant:"contrast",onClick:De,get children(){return["Open ",e.memo(()=>O().size)," selected"]}})}}),null),t})()},get children(){var t=Ft(),n=t.firstChild,c=n.firstChild;return t.$$keydown=_t,e.insert(c,e.createComponent(i.Button,{size:"small",get variant(){return I()==="sessions"?"contrast":"ghost"},onClick:()=>W("sessions"),children:"Sessions (YY/MM/DD)"}),null),e.insert(c,e.createComponent(i.Button,{size:"small",get variant(){return I()==="bookmarks"?"contrast":"ghost"},icon:"pin",onClick:()=>W("bookmarks"),get children(){return["Bookmarked tab groups (",e.memo(()=>$e().length),")"]}}),null),e.insert(n,e.createComponent(i.Button,{size:"small",variant:"neutral",icon:"plus",onClick:()=>void q(P()),get children(){return["Bookmark open tabs (",e.memo(()=>P().length),")"]}}),null),e.insert(t,e.createComponent(s.Show,{get when(){return I()==="sessions"},get children(){return[(()=>{var l=Pt(),a=l.firstChild,f=a.nextSibling;return e.insert(a,e.createComponent(i.TextInput,{label:"Search sessions and prompts",placeholder:"Search titles, your prompts, folder path, or ses_... ID (leave empty to browse)",type:"search",get value(){return $()},onInput:o=>{Se({}),Le(500),z(o)},autofocus:!0})),e.insert(f,e.createComponent(s.Show,{when:v,get children(){return e.createComponent(i.Button,{size:"small",get variant(){return G()?"contrast":"neutral"},onClick:()=>H(o=>!o),get children(){return G()?"Current folder":"All projects"}})}}),null),e.insert(f,e.createComponent(i.Button,{size:"small",get variant(){return pe()?"contrast":"neutral"},onClick:()=>ut(o=>!o),get children(){return pe()?"Archived: shown":"Archived: hidden"}}),null),e.insert(f,e.createComponent(i.Button,{size:"small",variant:"ghost",onClick:()=>{Se({}),yt(o=>o==="expanded"?"collapsed":"expanded")},get children(){return Ge()==="expanded"?"Collapse all":"Expand all"}}),null),e.insert(f,e.createComponent(i.Button,{size:"small",variant:"ghost",icon:"refresh",get busy(){return ht()},onClick:()=>void $t(),children:"Refresh"}),null),l})(),e.createComponent(s.Show,{get when(){return O().size>0},get children(){var l=qt(),a=l.firstChild,f=a.firstChild;return e.insert(f,()=>O().size),e.insert(l,e.createComponent(i.Button,{size:"small",variant:"contrast",onClick:De,get children(){return["Open ",e.memo(()=>O().size)," selected"]}}),null),e.insert(l,e.createComponent(i.Button,{size:"small",variant:"neutral",onClick:()=>void Ct(),children:"Save as tab group"}),null),e.insert(l,e.createComponent(i.Button,{size:"small",variant:"ghost",onClick:()=>me(new Set),children:"Clear"}),null),l}}),(()=>{var l=Ot(),a=l.firstChild,f=a.nextSibling;return e.insert(a,e.createComponent(s.Show,{get when(){return de()},fallback:"Indexing sessions…",children:o=>`Showing ${o().items.length} of ${o().total} matches (${o().indexedSessions} sessions · ${o().indexedPrompts} user prompts indexed)`})),e.insert(f,e.createComponent(s.Show,{get when(){return ne().length>0},get children(){return e.createComponent(i.Button,{size:"small",variant:"ghost",onClick:()=>Ne(ne().map(o=>o.sessionId)),get children(){return ne().every(o=>O().has(o.sessionId))?"Unselect visible":"Select visible"}})}}),null),e.insert(f,e.createComponent(s.Show,{get when(){return Te()},get children(){return e.createComponent(i.Loader,{size:"small"})}}),null),l})(),e.createComponent(s.Show,{get when(){return gt()},children:l=>(()=>{var a=Kt();return a.firstChild,e.insert(a,l,null),a})()}),(()=>{var l=Tt(),a=l.firstChild,f=N;return typeof f=="function"?e.use(f,a):N=a,e.insert(a,e.createComponent(s.Show,{get when(){return!Te()||X().length>0},get fallback(){return(()=>{var o=at();return e.insert(o,e.createComponent(i.Loader,{size:"normal"})),o})()},get children(){return e.createComponent(s.Show,{get when(){return X().length>0},get fallback(){return(()=>{var o=Ut(),m=o.firstChild,b=m.nextSibling;return b.nextSibling,e.insert(o,$,b),o})()},get children(){return[e.createComponent(s.For,{get each(){return Ce()},children:o=>{const m=()=>Z(o.key);return(()=>{var b=lt(),R=b.firstChild,j=R.firstChild,E=j.firstChild,re=E.firstChild,V=E.nextSibling,fe=V.nextSibling;return j.$$click=()=>_e(o.key),e.insert(j,e.createComponent(i.Icon,{get name(){return m()?"chevron-down":"chevron-right"},size:"small"}),E),e.insert(E,()=>o.yy,re),e.insert(V,()=>o.fullYear),e.insert(fe,()=>o.count),e.insert(b,e.createComponent(s.Show,{get when(){return m()},get children(){var y=Oe();return e.insert(y,e.createComponent(s.For,{get each(){return o.months},children:w=>{const S=()=>Z(w.key);return(()=>{var M=lt(),A=M.firstChild,oe=A.firstChild,F=oe.firstChild,ie=F.firstChild,Je=F.nextSibling,It=Je.nextSibling;return oe.$$click=()=>_e(w.key),e.insert(oe,e.createComponent(i.Icon,{get name(){return S()?"chevron-down":"chevron-right"},size:"small"}),F),e.insert(F,()=>w.key,ie),e.insert(Je,()=>w.monthName),e.insert(It,()=>w.count),e.insert(M,e.createComponent(s.Show,{get when(){return S()},get children(){var Qe=Oe();return e.insert(Qe,e.createComponent(s.For,{get each(){return w.days},children:Y=>{const We=()=>Z(Y.key),Be=()=>Y.items.map(ae=>ae.sessionId);return(()=>{var ae=Gt(),zt=ae.firstChild,be=zt.firstChild,Me=be.nextSibling,Ae=Me.firstChild,Xe=Ae.nextSibling,Dt=Xe.nextSibling;return be.addEventListener("change",()=>Ne(Be())),Me.$$click=()=>_e(Y.key),e.insert(Me,e.createComponent(i.Icon,{get name(){return We()?"chevron-down":"chevron-right"},size:"small"}),Ae),e.insert(Ae,()=>Y.key),e.insert(Xe,()=>Y.weekday),e.insert(Dt,()=>Y.items.length),e.insert(ae,e.createComponent(s.Show,{get when(){return We()},get children(){var ve=Oe();return e.insert(ve,e.createComponent(s.For,{get each(){return Y.items},children:k=>{const J=()=>wt(k.sessionId),Ze=()=>vs(k.lastModel);return(()=>{var le=os(),et=le.firstChild,tt=et.firstChild,Pe=et.nextSibling,st=Pe.firstChild,se=st.firstChild,ce=se.firstChild,Bt=se.nextSibling,K=st.nextSibling,nt=K.firstChild,Q=nt.nextSibling,Mt=Q.firstChild,ye=Q.nextSibling;return le.addEventListener("mouseenter",()=>ue(k.sessionId)),tt.addEventListener("change",()=>St(k.sessionId)),Pe.$$click=()=>ze(k),e.insert(se,e.createComponent(s.Show,{get when(){return J()==="running"},get children(){var p=Ht();return p.firstChild,e.insert(p,e.createComponent(i.Icon,{name:"bolt",size:"small"}),null),p}}),ce),e.insert(se,e.createComponent(s.Show,{get when(){return J()==="attention"},get children(){var p=Nt();return p.firstChild,e.insert(p,e.createComponent(i.Icon,{name:"circle-exclamation",size:"small"}),null),p}}),ce),e.insert(se,e.createComponent(s.Show,{get when(){return J()==="focused"},get children(){var p=Vt();return p.firstChild,e.insert(p,e.createComponent(i.Icon,{name:"status-active",size:"small"}),null),p}}),ce),e.insert(se,e.createComponent(s.Show,{get when(){return J()==="open"},get children(){var p=Jt();return p.firstChild,e.insert(p,e.createComponent(i.Icon,{name:"eye",size:"small"}),null),p}}),ce),e.insert(ce,()=>k.title),e.insert(Bt,()=>Re(k.timeUpdated)),e.insert(nt,()=>dt(k.directory)),e.insert(K,e.createComponent(s.Show,{get when(){return J()==="running"},get children(){return Qt()}}),Q),e.insert(K,e.createComponent(s.Show,{get when(){return J()==="attention"},get children(){return Wt()}}),Q),e.insert(K,e.createComponent(s.Show,{get when(){return J()==="focused"},get children(){return Xt()}}),Q),e.insert(K,e.createComponent(s.Show,{get when(){return J()==="open"},get children(){return Zt()}}),Q),e.insert(K,e.createComponent(s.Show,{get when(){return Ze()},get children(){var p=es();return e.insert(p,Ze),e.effect(()=>e.setAttribute(p,"title",k.lastModel)),p}}),Q),e.insert(Q,()=>k.promptCount,Mt),e.insert(K,e.createComponent(s.Show,{get when(){return k.matchSource!=="browse"},get children(){var p=ts();return p.firstChild,e.insert(p,()=>k.matchSource,null),p}}),ye),e.insert(K,e.createComponent(s.Show,{get when(){return k.archived},get children(){return ss()}}),ye),e.insert(K,e.createComponent(s.Show,{get when(){return k.outcome==="failed"},get children(){return ns()}}),ye),e.insert(ye,()=>k.sessionId.slice(0,14)),e.insert(Pe,e.createComponent(s.Show,{get when(){return k.snippet},get children(){var p=rs();return e.insert(p,()=>k.snippet),p}}),null),e.effect(p=>{var it;var rt=k.sessionId,ot=((it=ee())==null?void 0:it.sessionId)===k.sessionId?"true":"false";return rt!==p.e&&e.setAttribute(le,"data-session-id",p.e=rt),ot!==p.t&&e.setAttribute(le,"data-active",p.t=ot),p},{e:void 0,t:void 0}),e.effect(()=>tt.checked=O().has(k.sessionId)),le})()}})),ve}}),null),e.effect(()=>e.setAttribute(be,"title",`Select all ${Y.items.length} sessions on ${Y.key}`)),e.effect(()=>be.checked=Be().length>0&&Be().every(ve=>O().has(ve))),ae})()}})),Qe}}),null),M})()}})),y}}),null),b})()}}),e.createComponent(s.Show,{get when(){var o;return(((o=de())==null?void 0:o.total)??0)>X().length},get children(){var o=Rt();return e.insert(o,e.createComponent(i.Button,{size:"small",variant:"neutral",onClick:()=>Le(m=>m+500),get children(){return["Load 500 more (",e.memo(()=>{var m;return(((m=de())==null?void 0:m.total)??0)-X().length})," remaining)"]}})),o}})]}})}})),e.insert(l,e.createComponent(s.Show,{get when(){return we()},get children(){var o=Lt(),m=o.firstChild;return e.insert(m,()=>{var b;return((b=ee())==null?void 0:b.title)??"Prompts"}),e.insert(o,e.createComponent(s.Show,{get when(){return!bt()},get fallback(){return(()=>{var b=at();return e.insert(b,e.createComponent(i.Loader,{size:"small"})),b})()},get children(){var b=jt();return e.insert(b,e.createComponent(s.Show,{get when(){return Ue().length>0},get fallback(){return is()},get children(){return e.createComponent(s.For,{get each(){return Ue()},children:R=>(()=>{var j=as(),E=j.firstChild,re=E.nextSibling;return e.insert(E,()=>Re(R.timeCreated)),e.insert(re,()=>R.text),j})()})}})),b}}),null),o}}),null),l})()]}}),null),e.insert(t,e.createComponent(s.Show,{get when(){return I()==="bookmarks"},get children(){var l=Et();return e.insert(l,e.createComponent(s.Show,{get when(){return $e().length>0},get fallback(){return ls()},get children(){return e.createComponent(s.For,{get each(){return $e()},children:a=>(()=>{var f=cs(),o=f.firstChild,m=o.firstChild,b=m.firstChild,R=b.nextSibling,j=R.nextSibling,E=j.firstChild,re=j.nextSibling,V=m.nextSibling,fe=o.nextSibling;return b.$$click=()=>{r.stores.bookmarks.update(y=>{const w=y.groups.find(S=>S.id===a.id);w&&(w.color=us(w.color))})},e.insert(R,()=>a.name),e.insert(j,()=>a.sessions.length,E),e.insert(re,()=>Re(a.updatedAt)),e.insert(V,e.createComponent(i.Button,{size:"small",variant:"contrast",onClick:()=>{_(a.sessions,!1),u.close()},children:"Open all"}),null),e.insert(V,e.createComponent(i.Button,{size:"small",variant:"neutral",onClick:()=>{_(a.sessions,!0),u.close()},children:"Replace open tabs"}),null),e.insert(V,e.createComponent(i.Button,{size:"small",variant:"ghost",onClick:()=>{const y=P();y.length!==0&&r.stores.bookmarks.update(w=>{const S=w.groups.find(A=>A.id===a.id);if(!S)return;const M=new Set(S.sessions.map(A=>A.id));for(const A of y)M.has(A.id)||(S.sessions.push(A),M.add(A.id));S.updatedAt=Date.now()})},children:"+ Add open tabs"}),null),e.insert(V,e.createComponent(i.Button,{size:"small",variant:"ghost",onClick:async()=>{const y=await r.dialogs.prompt({title:"Rename tab group",value:a.name,submit:"Rename"});y&&r.stores.bookmarks.update(w=>{const S=w.groups.find(M=>M.id===a.id);S&&(S.name=y.trim(),S.updatedAt=Date.now())})},children:"Rename"}),null),e.insert(V,e.createComponent(i.Button,{size:"small",variant:"danger",onClick:()=>{r.stores.bookmarks.update(y=>{y.groups=y.groups.filter(w=>w.id!==a.id)})},children:"Delete"}),null),e.insert(fe,e.createComponent(s.For,{get each(){return a.sessions},children:y=>(()=>{var w=ps(),S=w.firstChild,M=S.firstChild,A=M.nextSibling;return S.$$click=()=>{_([y],!1),u.close()},e.insert(M,()=>y.title),e.insert(A,()=>dt(y.directory)),e.insert(w,e.createComponent(i.IconButton,{icon:"close-small",label:"Remove from group",size:"small",variant:"ghost",onClick:()=>{r.stores.bookmarks.update(oe=>{const F=oe.groups.find(ie=>ie.id===a.id);F&&(F.sessions=F.sessions.filter(ie=>ie.id!==y.id),F.updatedAt=Date.now())})}}),null),w})()})),e.effect(y=>{var w=ct(a.color),S=ct(a.color);return w!==y.e&&e.setStyleProperty(b,"background",y.e=w),S!==y.t&&e.setStyleProperty(fe,"border-left-color",y.t=S),y},{e:void 0,t:void 0}),f})()})}})),l}}),null),t}})})};r.add(U.Command,()=>({id:"search",title:"Search all sessions & prompts",description:"Full-text search across all past sessions, user prompts, and bookmarked tab groups",keywords:"history past sessions prompts search fts",section:"navigation",bind:"mod+shift+k",slash:{name:"history"},featured:!0,run:()=>T("sessions")})),r.add(U.Command,()=>({id:"bookmark-open-tabs",title:"Bookmark open sessions as tab group",description:"Save all currently open session tabs into a named Chrome-style tab group",keywords:"bookmark tab group save open sessions",section:"navigation",run:()=>void q(P())})),r.add(U.Command,()=>({id:"open-bookmark-group",title:"Open bookmarked tab group",description:"Pick a saved tab group to open its sessions",keywords:"bookmark tab group open restore",section:"navigation",bind:"mod+shift+b",run:async()=>{const g=r.stores.bookmarks.value.groups;if(g.length===0){T("bookmarks");return}const v=await r.dialogs.select({title:"Open bookmarked tab group",placeholder:"Pick a saved tab group",options:g.map(d=>({title:d.name,description:`${d.sessions.length} sessions · ${d.sessions.map(h=>h.title).slice(0,3).join(", ")}`,value:d.id}))});if(!v)return;const i=g.find(d=>d.id===v);i&&_(i.sessions,!1)}})),r.add(U.TitlebarItem,()=>({id:"search",icon:"magnifying-glass",label:"All sessions",title:"Search all past sessions, prompts & bookmarked tab groups",run:()=>T("sessions")}))}});e.delegateEvents(["keydown","click"]);exports.default=ys;
