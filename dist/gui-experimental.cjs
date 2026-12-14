"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),s=require("solid-js"),ee=require("@opencode/plugin/gui"),at=require("@opencode/plugin/rpc"),he=at.Rpc.define({id:"opencode-san.session-search",methods:{search:{input:{type:"object",properties:{query:{type:"string"},directory:{type:"string"},includeArchived:{type:"boolean"},includeEphemeral:{type:"boolean"},limit:{type:"integer"},offset:{type:"integer"}},required:["query"],additionalProperties:!1},output:{type:"object",properties:{total:{type:"integer"},indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},items:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},title:{type:"string"},directory:{type:"string"},timeCreated:{type:"integer"},timeUpdated:{type:"integer"},archived:{type:"boolean"},outcome:{type:"string"},matchSource:{type:"string"},snippet:{type:"string"},promptCount:{type:"integer"}},required:["sessionId","title","directory","timeCreated","timeUpdated","archived","outcome","matchSource","snippet","promptCount"],additionalProperties:!1}}},required:["total","indexedSessions","indexedPrompts","items"],additionalProperties:!1}},prompts:{input:{type:"object",properties:{sessionId:{type:"string"}},required:["sessionId"],additionalProperties:!1},output:{type:"object",properties:{sessionId:{type:"string"},prompts:{type:"array",items:{type:"object",properties:{messageId:{type:"string"},timeCreated:{type:"integer"},text:{type:"string"}},required:["messageId","timeCreated","text"],additionalProperties:!1}}},required:["sessionId","prompts"],additionalProperties:!1}},refresh:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},syncedMs:{type:"integer"}},required:["indexedSessions","indexedPrompts","syncedMs"],additionalProperties:!1}}},events:{}});var lt=e.template("<div class=oss-footer-row>"),ct=e.template("<div class=oss-preview-list>"),pt=e.template("<div class=oss-preview><div style=font-size:12px;font-weight:600>"),dt=e.template("<div class=oss-root><div class=oss-toolbar><div class=oss-search-wrap></div><div class=oss-controls></div></div><div class=oss-meta-bar><span></span></div><div class=oss-body><div class=oss-list>"),ut=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><span style=font-size:12px;opacity:0.68>↑/↓ navigate · Enter open · Esc close</span><div style=display:flex;gap:8px>"),mt=e.template("<div class=oss-empty>Failed to search sessions: "),Fe=e.template("<div class=oss-empty>"),ht=e.template('<div class=oss-empty>No sessions matched "<!>".'),ge=e.template("<div class=oss-tree-children>"),Be=e.template("<div class=oss-tree-group><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label>/</span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),gt=e.template("<div class=oss-tree-group><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label></span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),ft=e.template('<span class=oss-active-icon title="Running right now"><span class="oss-dot oss-dot-running">'),yt=e.template('<span class=oss-active-icon title="Needs approval or input"><span class="oss-dot oss-dot-attention">'),xt=e.template('<span class=oss-active-icon title="Current active tab"><span class="oss-dot oss-dot-open">'),wt=e.template('<span class=oss-active-icon title="Open in a tab"><span class="oss-dot oss-dot-open">'),vt=e.template('<span class="oss-badge oss-badge-running">running'),bt=e.template('<span class="oss-badge oss-badge-attention">needs input'),Ct=e.template('<span class="oss-badge oss-badge-open">current tab'),St=e.template('<span class="oss-badge oss-badge-open">open tab'),$t=e.template("<span class=oss-badge>matched: "),kt=e.template("<span class=oss-badge>archived"),_t=e.template("<span class=oss-badge>failed"),It=e.template("<div class=oss-snippet>"),zt=e.template("<button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div><span class=oss-row-date></span></div><div class=oss-row-sub><span class=oss-dir></span><span class=oss-badge> prompts</span><span style=opacity:0.55;font-family:monospace>"),Dt=e.template("<div class=oss-empty>No user prompts recorded."),qt=e.template("<div class=oss-prompt-card><div class=oss-prompt-time></div><div>");const Pt=`
.oss-root {
  display: flex;
  flex-direction: column;
  gap: 10px;
  height: min(72vh, 680px);
  min-height: 380px;
}
.oss-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.oss-search-wrap {
  flex: 1 1 280px;
  min-width: 220px;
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
  opacity: 0.72;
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
.oss-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 9px 11px;
  border-radius: 8px;
  border: 1px solid transparent;
  cursor: pointer;
  text-align: left;
  background: transparent;
  color: inherit;
  width: 100%;
}
.oss-row:hover {
  background: color-mix(in oklch, currentColor 6%, transparent);
}
.oss-row[data-active="true"] {
  background: color-mix(in oklch, currentColor 10%, transparent);
  border-color: color-mix(in oklch, currentColor 20%, transparent);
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
  opacity: 0.7;
}
.oss-dir {
  font-family: monospace;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 420px;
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
  width: 100%;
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
`;function Ye(l){return String(l).padStart(2,"0")}function Mt(l){const x=new Map;for(const S of l){const m=new Date(S.timeUpdated||S.timeCreated),i=String(m.getFullYear()),C=i.slice(-2),w=Ye(m.getMonth()+1),z=Ye(m.getDate()),$=C,g=`${C}/${w}`,V=`${C}/${w}/${z}`;let b=x.get($);b||(b={yy:C,fullYear:i,months:new Map,count:0},x.set($,b)),b.count++;let D=b.months.get(g);if(!D){const O=m.toLocaleDateString(void 0,{month:"short"});D={mm:w,monthName:O,days:new Map,count:0},b.months.set(g,D)}D.count++;let k=D.days.get(V);if(!k){const O=m.toLocaleDateString(void 0,{weekday:"short"});k={dd:z,weekday:O,items:[]},D.days.set(V,k)}k.items.push(S)}const I=[];for(const[S,m]of x){const i=[];for(const[C,w]of m.months){const z=[];for(const[$,g]of w.days)z.push({key:$,dd:g.dd,weekday:g.weekday,items:g.items});i.push({key:C,mm:w.mm,monthName:w.monthName,days:z,count:w.count})}I.push({key:S,yy:m.yy,fullYear:m.fullYear,months:i,count:m.count})}return I}function Ke(l){if(!l)return"";const x=new Date(l),I=new Date;return x.getFullYear()===I.getFullYear()&&x.getMonth()===I.getMonth()&&x.getDate()===I.getDate()?x.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):x.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function jt(l){return l.replace(/^\/home\/[^/]+/,"~")}const At=ee.Plugin.define({setup(l){l.add(ee.Style,Pt);let x;const I=m=>{const i=l.servers.list().find(C=>{var w;return(w=l.servers.get(C))==null?void 0:w.builtin})??"sidecar";l.tabs.open({server:i,id:m},{focus:!0})},S=()=>{var z;x&&(x.close(),x=void 0);const m=(z=l.sessions.current())==null?void 0:z.directory,i=l.ui,C=()=>l.servers.list().find($=>{var g;return(g=l.servers.get($))==null?void 0:g.builtin})??"sidecar";x=l.dialogs.open($=>{const[g,V]=s.createSignal(""),[b,D]=s.createSignal(!1),[k,O]=s.createSignal(!1),[fe,ye]=s.createSignal(500),[H,Oe]=s.createSignal(null),[xe,we]=s.createSignal(!0),[Ue,ve]=s.createSignal(!1),[Ve,be]=s.createSignal(null),[te,J]=s.createSignal(void 0),[ne,He]=s.createSignal(!1),[Je,Ce]=s.createSignal(!1),[Se,se]=s.createSignal([]),[Qe,re]=s.createSignal({}),[$e,Ge]=s.createSignal("auto"),Ne=s.createMemo(()=>{var p;const t=l.servers.get(C()),n=t==null?void 0:t.data,o=new Set,c=new Set;if(n){for(const d of n.session.active())o.add(n.session.root(d));for(const d of n.session.permission.sessions())c.add(n.session.root(d));for(const d of n.session.form.sessions())c.add(n.session.root(d))}const u=new Set;let v;for(const d of l.tabs.list()){const _=(p=d.session)==null?void 0:p.id;if(!_)continue;const r=n?n.session.root(_):_;u.add(r),d.active&&(v=r)}return{runningRoots:o,attentionRoots:c,openTabs:u,focusedSessionId:v}}),We=t=>{const n=Ne();return n.attentionRoots.has(t)?"attention":n.runningRoots.has(t)?"running":n.focusedSessionId===t?"focused":n.openTabs.has(t)?"open":"idle"};let q,Q=0,G=0;const R=s.createMemo(()=>{var t;return((t=H())==null?void 0:t.items)??[]}),oe=s.createMemo(()=>Mt(R())),Xe=s.createMemo(()=>{const t=new Set,n=oe();if(n.length===0)return t;const o=n[0];if(t.add(o.key),o.months.length>0){const c=o.months[0];t.add(c.key);for(const u of c.days.slice(0,2))t.add(u.key)}return t}),j=t=>{const n=Qe()[t];if(n!==void 0)return n;if(g().trim().length>0)return!0;const o=$e();return o==="expanded"?!0:o==="collapsed"?!1:Xe().has(t)},ie=t=>{const n=!j(t);re(o=>({...o,[t]:n}))},ke=s.createMemo(()=>{const t=[];for(const n of oe())if(j(n.key)){for(const o of n.months)if(j(o.key))for(const c of o.days)j(c.key)&&t.push(...c.items)}return t}),A=s.createMemo(()=>{const t=te(),n=ke();return(t?n.find(o=>o.sessionId===t):void 0)??n[0]??R()[0]}),_e=async(t,n,o,c)=>{var v;const u=++Q;we(!0),be(null);try{const p=await l.client.rpc(he).search({query:t,directory:n&&m?m:void 0,includeArchived:o,limit:c,offset:0});if(u!==Q)return;Oe(p),(!te()||!p.items.some(d=>d.sessionId===te()))&&J((v=p.items[0])==null?void 0:v.sessionId)}catch(p){if(u!==Q)return;be(p instanceof Error?p.message:String(p))}finally{u===Q&&we(!1)}};let ae;s.createEffect(()=>{const t=g(),n=b(),o=k(),c=fe();clearTimeout(ae),ae=setTimeout(()=>{_e(t,n,o,c)},t?110:0)}),s.onCleanup(()=>clearTimeout(ae)),s.createEffect(()=>{const t=ne(),n=A();if(!t||!n){se([]);return}const o=++G;Ce(!0),l.client.rpc(he).prompts({sessionId:n.sessionId}).then(c=>{if(o!==G)return;se(c.prompts)}).catch(()=>{o===G&&se([])}).finally(()=>{o===G&&Ce(!1)})});const le=t=>{const n=t??A();n&&(I(n.sessionId),$.close())},Ze=async()=>{ve(!0);try{await l.client.rpc(he).refresh({}),await _e(g(),b(),k(),fe())}finally{ve(!1)}},et=t=>{var o,c;const n=ke();if(t.key==="ArrowDown"){if(t.preventDefault(),n.length===0)return;const u=n.findIndex(p=>{var d;return p.sessionId===((d=A())==null?void 0:d.sessionId)}),v=n[(u+1+n.length)%n.length];J(v.sessionId),(o=q==null?void 0:q.querySelector(`[data-session-id="${v.sessionId}"]`))==null||o.scrollIntoView({block:"nearest"})}else if(t.key==="ArrowUp"){if(t.preventDefault(),n.length===0)return;const u=n.findIndex(d=>{var _;return d.sessionId===((_=A())==null?void 0:_.sessionId)}),v=u<=0?n.length-1:u-1,p=n[v];J(p.sessionId),(c=q==null?void 0:q.querySelector(`[data-session-id="${p.sessionId}"]`))==null||c.scrollIntoView({block:"nearest"})}else t.key==="Enter"&&!t.isComposing&&(t.preventDefault(),le())};return e.createComponent(i.Dialog,{title:"All sessions & user prompts",description:"Search titles, directories, session IDs, and every prompt you sent. Click or press Enter to open.",size:"x-large",get footer(){return(()=>{var t=ut(),n=t.firstChild,o=n.nextSibling;return e.insert(o,e.createComponent(i.Button,{variant:"ghost",onClick:()=>He(c=>!c),get children(){return ne()?"Hide prompts pane":"Inspect prompts"}}),null),e.insert(o,e.createComponent(i.Button,{variant:"neutral",get onClick(){return $.close},children:"Close"}),null),e.insert(o,e.createComponent(i.Button,{variant:"contrast",get disabled(){return!A()},onClick:()=>le(),children:"Open session"}),null),t})()},get children(){var t=dt(),n=t.firstChild,o=n.firstChild,c=o.nextSibling,u=n.nextSibling,v=u.firstChild,p=u.nextSibling,d=p.firstChild;t.$$keydown=et,e.insert(o,e.createComponent(i.TextInput,{label:"Search sessions and prompts",placeholder:"Search titles, your prompts, folder path, or ses_... ID (leave empty to browse)",type:"search",get value(){return g()},onInput:r=>{re({}),ye(500),V(r)},autofocus:!0})),e.insert(c,e.createComponent(s.Show,{when:m,get children(){return e.createComponent(i.Button,{size:"small",get variant(){return b()?"contrast":"neutral"},onClick:()=>{D(r=>!r)},get children(){return b()?"Current folder":"All projects"}})}}),null),e.insert(c,e.createComponent(i.Button,{size:"small",get variant(){return k()?"contrast":"neutral"},onClick:()=>{O(r=>!r)},get children(){return k()?"Archived: shown":"Archived: hidden"}}),null),e.insert(c,e.createComponent(i.Button,{size:"small",variant:"ghost",onClick:()=>{re({}),Ge(r=>r==="expanded"?"collapsed":"expanded")},get children(){return $e()==="expanded"?"Collapse all":"Expand all"}}),null),e.insert(c,e.createComponent(i.Button,{size:"small",variant:"ghost",icon:"refresh",get busy(){return Ue()},onClick:()=>void Ze(),children:"Refresh"}),null),e.insert(v,e.createComponent(s.Show,{get when(){return H()},fallback:"Indexing sessions…",children:r=>`Showing ${r().items.length} of ${r().total} matches (${r().indexedSessions} sessions · ${r().indexedPrompts} user prompts indexed)`})),e.insert(u,e.createComponent(s.Show,{get when(){return xe()},get children(){return e.createComponent(i.Loader,{size:"small"})}}),null),e.insert(t,e.createComponent(s.Show,{get when(){return Ve()},children:r=>(()=>{var f=mt();return f.firstChild,e.insert(f,r,null),f})()}),p);var _=q;return typeof _=="function"?e.use(_,d):q=d,e.insert(d,e.createComponent(s.Show,{get when(){return!xe()||R().length>0},get fallback(){return(()=>{var r=Fe();return e.insert(r,e.createComponent(i.Loader,{size:"normal"})),r})()},get children(){return e.createComponent(s.Show,{get when(){return R().length>0},get fallback(){return(()=>{var r=ht(),f=r.firstChild,y=f.nextSibling;return y.nextSibling,e.insert(r,g,y),r})()},get children(){return[e.createComponent(s.For,{get each(){return oe()},children:r=>{const f=()=>j(r.key);return(()=>{var y=Be(),F=y.firstChild,L=F.firstChild,N=L.firstChild,W=L.nextSibling,tt=W.nextSibling;return F.$$click=()=>ie(r.key),e.insert(F,e.createComponent(i.Icon,{get name(){return f()?"chevron-down":"chevron-right"},size:"small"}),L),e.insert(L,()=>r.yy,N),e.insert(W,()=>r.fullYear),e.insert(tt,()=>r.count),e.insert(y,e.createComponent(s.Show,{get when(){return f()},get children(){var Ie=ge();return e.insert(Ie,e.createComponent(s.For,{get each(){return r.months},children:B=>{const ze=()=>j(B.key);return(()=>{var ce=Be(),pe=ce.firstChild,X=pe.firstChild,nt=X.firstChild,De=X.nextSibling,st=De.nextSibling;return pe.$$click=()=>ie(B.key),e.insert(pe,e.createComponent(i.Icon,{get name(){return ze()?"chevron-down":"chevron-right"},size:"small"}),X),e.insert(X,()=>B.key,nt),e.insert(De,()=>B.monthName),e.insert(st,()=>B.count),e.insert(ce,e.createComponent(s.Show,{get when(){return ze()},get children(){var qe=ge();return e.insert(qe,e.createComponent(s.For,{get each(){return B.days},children:Y=>{const Pe=()=>j(Y.key);return(()=>{var de=gt(),ue=de.firstChild,me=ue.firstChild,Me=me.nextSibling,rt=Me.nextSibling;return ue.$$click=()=>ie(Y.key),e.insert(ue,e.createComponent(i.Icon,{get name(){return Pe()?"chevron-down":"chevron-right"},size:"small"}),me),e.insert(me,()=>Y.key),e.insert(Me,()=>Y.weekday),e.insert(rt,()=>Y.items.length),e.insert(de,e.createComponent(s.Show,{get when(){return Pe()},get children(){var je=ge();return e.insert(je,e.createComponent(s.For,{get each(){return Y.items},children:h=>{const P=()=>We(h.sessionId);return(()=>{var T=zt(),Ae=T.firstChild,K=Ae.firstChild,U=K.firstChild,ot=K.nextSibling,M=Ae.nextSibling,Le=M.firstChild,E=Le.nextSibling,it=E.firstChild,Z=E.nextSibling;return T.$$click=()=>le(h),T.addEventListener("mouseenter",()=>J(h.sessionId)),e.insert(K,e.createComponent(s.Show,{get when(){return P()==="running"},get children(){var a=ft();return a.firstChild,e.insert(a,e.createComponent(i.Icon,{name:"bolt",size:"small"}),null),a}}),U),e.insert(K,e.createComponent(s.Show,{get when(){return P()==="attention"},get children(){var a=yt();return a.firstChild,e.insert(a,e.createComponent(i.Icon,{name:"circle-exclamation",size:"small"}),null),a}}),U),e.insert(K,e.createComponent(s.Show,{get when(){return P()==="focused"},get children(){var a=xt();return a.firstChild,e.insert(a,e.createComponent(i.Icon,{name:"status-active",size:"small"}),null),a}}),U),e.insert(K,e.createComponent(s.Show,{get when(){return P()==="open"},get children(){var a=wt();return a.firstChild,e.insert(a,e.createComponent(i.Icon,{name:"eye",size:"small"}),null),a}}),U),e.insert(U,()=>h.title),e.insert(ot,()=>Ke(h.timeUpdated)),e.insert(Le,()=>jt(h.directory)),e.insert(M,e.createComponent(s.Show,{get when(){return P()==="running"},get children(){return vt()}}),E),e.insert(M,e.createComponent(s.Show,{get when(){return P()==="attention"},get children(){return bt()}}),E),e.insert(M,e.createComponent(s.Show,{get when(){return P()==="focused"},get children(){return Ct()}}),E),e.insert(M,e.createComponent(s.Show,{get when(){return P()==="open"},get children(){return St()}}),E),e.insert(E,()=>h.promptCount,it),e.insert(M,e.createComponent(s.Show,{get when(){return h.matchSource!=="browse"},get children(){var a=$t();return a.firstChild,e.insert(a,()=>h.matchSource,null),a}}),Z),e.insert(M,e.createComponent(s.Show,{get when(){return h.archived},get children(){return kt()}}),Z),e.insert(M,e.createComponent(s.Show,{get when(){return h.outcome==="failed"},get children(){return _t()}}),Z),e.insert(Z,()=>h.sessionId.slice(0,14)),e.insert(T,e.createComponent(s.Show,{get when(){return h.snippet},get children(){var a=It();return e.insert(a,()=>h.snippet),a}}),null),e.effect(a=>{var Re;var Te=h.sessionId,Ee=((Re=A())==null?void 0:Re.sessionId)===h.sessionId?"true":"false";return Te!==a.e&&e.setAttribute(T,"data-session-id",a.e=Te),Ee!==a.t&&e.setAttribute(T,"data-active",a.t=Ee),a},{e:void 0,t:void 0}),T})()}})),je}}),null),de})()}})),qe}}),null),ce})()}})),Ie}}),null),y})()}}),e.createComponent(s.Show,{get when(){var r;return(((r=H())==null?void 0:r.total)??0)>R().length},get children(){var r=lt();return e.insert(r,e.createComponent(i.Button,{size:"small",variant:"neutral",onClick:()=>ye(f=>f+500),get children(){return["Load 500 more (",e.memo(()=>{var f;return(((f=H())==null?void 0:f.total)??0)-R().length})," remaining)"]}})),r}})]}})}})),e.insert(p,e.createComponent(s.Show,{get when(){return ne()},get children(){var r=pt(),f=r.firstChild;return e.insert(f,()=>{var y;return((y=A())==null?void 0:y.title)??"Prompts"}),e.insert(r,e.createComponent(s.Show,{get when(){return!Je()},get fallback(){return(()=>{var y=Fe();return e.insert(y,e.createComponent(i.Loader,{size:"small"})),y})()},get children(){var y=ct();return e.insert(y,e.createComponent(s.Show,{get when(){return Se().length>0},get fallback(){return Dt()},get children(){return e.createComponent(s.For,{get each(){return Se()},children:F=>(()=>{var L=qt(),N=L.firstChild,W=N.nextSibling;return e.insert(N,()=>Ke(F.timeCreated)),e.insert(W,()=>F.text),L})()})}})),y}}),null),r}}),null),t}})})};l.add(ee.Command,()=>({id:"search",title:"Search all sessions & prompts",description:"Full-text search across all past sessions and user prompts",keywords:"history past sessions prompts search fts",section:"navigation",bind:"mod+shift+k",slash:{name:"history"},featured:!0,run:()=>S()})),l.add(ee.TitlebarItem,()=>({id:"search",icon:"magnifying-glass",label:"All sessions",title:"Search all past sessions & user prompts",run:()=>S()}))}});e.delegateEvents(["keydown","click"]);exports.default=At;
