"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),r=require("solid-js"),M=require("@opencode/plugin/gui"),xe=require("@opencode/plugin/rpc"),N=xe.Rpc.define({id:"opencode-san.session-search",methods:{search:{input:{type:"object",properties:{query:{type:"string"},directory:{type:"string"},includeArchived:{type:"boolean"},limit:{type:"integer"},offset:{type:"integer"}},required:["query"],additionalProperties:!1},output:{type:"object",properties:{total:{type:"integer"},indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},items:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},title:{type:"string"},directory:{type:"string"},timeCreated:{type:"integer"},timeUpdated:{type:"integer"},archived:{type:"boolean"},outcome:{type:"string"},matchSource:{type:"string"},snippet:{type:"string"},promptCount:{type:"integer"}},required:["sessionId","title","directory","timeCreated","timeUpdated","archived","outcome","matchSource","snippet","promptCount"],additionalProperties:!1}}},required:["total","indexedSessions","indexedPrompts","items"],additionalProperties:!1}},prompts:{input:{type:"object",properties:{sessionId:{type:"string"}},required:["sessionId"],additionalProperties:!1},output:{type:"object",properties:{sessionId:{type:"string"},prompts:{type:"array",items:{type:"object",properties:{messageId:{type:"string"},timeCreated:{type:"integer"},text:{type:"string"}},required:["messageId","timeCreated","text"],additionalProperties:!1}}},required:["sessionId","prompts"],additionalProperties:!1}},refresh:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},syncedMs:{type:"integer"}},required:["indexedSessions","indexedPrompts","syncedMs"],additionalProperties:!1}}},events:{}});var ve=e.template("<div class=oss-footer-row>"),we=e.template("<div class=oss-preview-list>"),be=e.template("<div class=oss-preview><div style=font-size:12px;font-weight:600>"),Ce=e.template("<div class=oss-root><div class=oss-toolbar><div class=oss-search-wrap></div><div class=oss-controls></div></div><div class=oss-meta-bar><span></span></div><div class=oss-body><div class=oss-list>"),Se=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><span style=font-size:12px;opacity:0.68>↑/↓ navigate · Enter open · Esc close</span><div style=display:flex;gap:8px>"),$e=e.template("<div class=oss-empty>Failed to search sessions: "),oe=e.template("<div class=oss-empty>"),_e=e.template('<div class=oss-empty>No sessions matched "<!>".'),ke=e.template("<span class=oss-badge>matched: "),Ie=e.template("<span class=oss-badge>archived"),De=e.template("<span class=oss-badge>failed"),qe=e.template("<div class=oss-snippet>"),Pe=e.template("<button type=button class=oss-row><div class=oss-row-top><span class=oss-row-title></span><span class=oss-row-date></span></div><div class=oss-row-sub><span class=oss-dir></span><span class=oss-badge> prompts</span><span style=opacity:0.55;font-family:monospace>"),ze=e.template("<div class=oss-empty>No user prompts recorded."),je=e.template("<div class=oss-prompt-card><div class=oss-prompt-time></div><div>");const Ae=`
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
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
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
`;function ie(i){if(!i)return"";const m=new Date(i),v=new Date;return m.getFullYear()===v.getFullYear()&&m.getMonth()===v.getMonth()&&m.getDate()===v.getDate()?m.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):m.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function Le(i){return i.replace(/^\/home\/[^/]+/,"~")}const Me=M.Plugin.define({setup(i){i.add(M.Style,Ae);let m;const v=w=>{const p=i.servers.list().find(O=>{var b;return(b=i.servers.get(O))==null?void 0:b.builtin})??"sidecar";i.tabs.open({server:p,id:w},{focus:!0})},T=()=>{var b;m&&(m.close(),m=void 0);const w=(b=i.sessions.current())==null?void 0:b.directory,p=i.ui;m=i.dialogs.open(V=>{const[_,ae]=r.createSignal(""),[k,le]=r.createSignal(!1),[I,pe]=r.createSignal(!1),[H,J]=r.createSignal(80),[D,ce]=r.createSignal(null),[K,Q]=r.createSignal(!0),[de,G]=r.createSignal(!1),[ue,W]=r.createSignal(null),[q,f]=r.createSignal(0),[E,me]=r.createSignal(!1),[ge,X]=r.createSignal(!1),[Z,B]=r.createSignal([]);let g,P=0,z=0;const y=r.createMemo(()=>{var s;return((s=D())==null?void 0:s.items)??[]}),j=r.createMemo(()=>y()[q()]),ee=async(s,n,a,c)=>{const d=++P;Q(!0),W(null);try{const h=await i.client.rpc(N).search({query:s,directory:n&&w?w:void 0,includeArchived:a,limit:c,offset:0});if(d!==P)return;ce(h),f(C=>Math.min(C,Math.max(0,h.items.length-1)))}catch(h){if(d!==P)return;W(h instanceof Error?h.message:String(h))}finally{d===P&&Q(!1)}};let F;r.createEffect(()=>{const s=_(),n=k(),a=I(),c=H();clearTimeout(F),F=setTimeout(()=>{ee(s,n,a,c)},s?110:0)}),r.onCleanup(()=>clearTimeout(F)),r.createEffect(()=>{const s=E(),n=j();if(!s||!n){B([]);return}const a=++z;X(!0),i.client.rpc(N).prompts({sessionId:n.sessionId}).then(c=>{if(a!==z)return;B(c.prompts)}).catch(()=>{a===z&&B([])}).finally(()=>{a===z&&X(!1)})});const R=s=>{const n=s??j();n&&(v(n.sessionId),V.close())},he=async()=>{G(!0);try{await i.client.rpc(N).refresh({}),await ee(_(),k(),I(),H())}finally{G(!1)}},fe=s=>{var a,c;const n=y();if(s.key==="ArrowDown"){if(s.preventDefault(),n.length===0)return;const d=(q()+1)%n.length;f(d),(a=g==null?void 0:g.querySelector(`[data-idx="${d}"]`))==null||a.scrollIntoView({block:"nearest"})}else if(s.key==="ArrowUp"){if(s.preventDefault(),n.length===0)return;const d=(q()-1+n.length)%n.length;f(d),(c=g==null?void 0:g.querySelector(`[data-idx="${d}"]`))==null||c.scrollIntoView({block:"nearest"})}else s.key==="Enter"&&!s.isComposing&&(s.preventDefault(),R())};return e.createComponent(p.Dialog,{title:"All sessions & user prompts",description:"Search titles, directories, session IDs, and every prompt you sent. Click or press Enter to open.",size:"x-large",get footer(){return(()=>{var s=Se(),n=s.firstChild,a=n.nextSibling;return e.insert(a,e.createComponent(p.Button,{variant:"ghost",onClick:()=>me(c=>!c),get children(){return E()?"Hide prompts pane":"Inspect prompts"}}),null),e.insert(a,e.createComponent(p.Button,{variant:"neutral",get onClick(){return V.close},children:"Close"}),null),e.insert(a,e.createComponent(p.Button,{variant:"contrast",get disabled(){return!j()},onClick:()=>R(),children:"Open session"}),null),s})()},get children(){var s=Ce(),n=s.firstChild,a=n.firstChild,c=a.nextSibling,d=n.nextSibling,h=d.firstChild,C=d.nextSibling,U=C.firstChild;s.$$keydown=fe,e.insert(a,e.createComponent(p.TextInput,{label:"Search sessions and prompts",placeholder:"Search titles, your prompts, folder path, or ses_... ID (leave empty to browse)",type:"search",get value(){return _()},onInput:t=>{f(0),J(80),ae(t)},autofocus:!0})),e.insert(c,e.createComponent(r.Show,{when:w,get children(){return e.createComponent(p.Button,{size:"small",get variant(){return k()?"contrast":"neutral"},onClick:()=>{f(0),le(t=>!t)},get children(){return k()?"Current folder":"All projects"}})}}),null),e.insert(c,e.createComponent(p.Button,{size:"small",get variant(){return I()?"contrast":"neutral"},onClick:()=>{f(0),pe(t=>!t)},get children(){return I()?"Archived: shown":"Archived: hidden"}}),null),e.insert(c,e.createComponent(p.Button,{size:"small",variant:"ghost",icon:"refresh",get busy(){return de()},onClick:()=>void he(),children:"Refresh"}),null),e.insert(h,e.createComponent(r.Show,{get when(){return D()},fallback:"Indexing sessions…",children:t=>`Showing ${t().items.length} of ${t().total} matches (${t().indexedSessions} sessions · ${t().indexedPrompts} user prompts indexed)`})),e.insert(d,e.createComponent(r.Show,{get when(){return K()},get children(){return e.createComponent(p.Loader,{size:"small"})}}),null),e.insert(s,e.createComponent(r.Show,{get when(){return ue()},children:t=>(()=>{var l=$e();return l.firstChild,e.insert(l,t,null),l})()}),C);var te=g;return typeof te=="function"?e.use(te,U):g=U,e.insert(U,e.createComponent(r.Show,{get when(){return!K()||y().length>0},get fallback(){return(()=>{var t=oe();return e.insert(t,e.createComponent(p.Loader,{size:"normal"})),t})()},get children(){return e.createComponent(r.Show,{get when(){return y().length>0},get fallback(){return(()=>{var t=_e(),l=t.firstChild,o=l.nextSibling;return o.nextSibling,e.insert(t,_,o),t})()},get children(){return[e.createComponent(r.For,{get each(){return y()},children:(t,l)=>(()=>{var o=Pe(),S=o.firstChild,$=S.firstChild,A=$.nextSibling,x=S.nextSibling,re=x.firstChild,Y=re.nextSibling,ye=Y.firstChild,L=Y.nextSibling;return o.$$click=()=>R(t),o.addEventListener("mouseenter",()=>f(l())),e.insert($,()=>t.title),e.insert(A,()=>ie(t.timeUpdated)),e.insert(re,()=>Le(t.directory)),e.insert(Y,()=>t.promptCount,ye),e.insert(x,e.createComponent(r.Show,{get when(){return t.matchSource!=="browse"},get children(){var u=ke();return u.firstChild,e.insert(u,()=>t.matchSource,null),u}}),L),e.insert(x,e.createComponent(r.Show,{get when(){return t.archived},get children(){return Ie()}}),L),e.insert(x,e.createComponent(r.Show,{get when(){return t.outcome==="failed"},get children(){return De()}}),L),e.insert(L,()=>t.sessionId.slice(0,14)),e.insert(o,e.createComponent(r.Show,{get when(){return t.snippet},get children(){var u=qe();return e.insert(u,()=>t.snippet),u}}),null),e.effect(u=>{var se=l(),ne=q()===l()?"true":"false";return se!==u.e&&e.setAttribute(o,"data-idx",u.e=se),ne!==u.t&&e.setAttribute(o,"data-active",u.t=ne),u},{e:void 0,t:void 0}),o})()}),e.createComponent(r.Show,{get when(){var t;return(((t=D())==null?void 0:t.total)??0)>y().length},get children(){var t=ve();return e.insert(t,e.createComponent(p.Button,{size:"small",variant:"neutral",onClick:()=>J(l=>l+100),get children(){return["Load 100 more (",e.memo(()=>{var l;return(((l=D())==null?void 0:l.total)??0)-y().length})," remaining)"]}})),t}})]}})}})),e.insert(C,e.createComponent(r.Show,{get when(){return E()},get children(){var t=be(),l=t.firstChild;return e.insert(l,()=>{var o;return((o=j())==null?void 0:o.title)??"Prompts"}),e.insert(t,e.createComponent(r.Show,{get when(){return!ge()},get fallback(){return(()=>{var o=oe();return e.insert(o,e.createComponent(p.Loader,{size:"small"})),o})()},get children(){var o=we();return e.insert(o,e.createComponent(r.Show,{get when(){return Z().length>0},get fallback(){return ze()},get children(){return e.createComponent(r.For,{get each(){return Z()},children:S=>(()=>{var $=je(),A=$.firstChild,x=A.nextSibling;return e.insert(A,()=>ie(S.timeCreated)),e.insert(x,()=>S.text),$})()})}})),o}}),null),t}}),null),s}})})};i.add(M.Command,()=>({id:"search",title:"Search all sessions & prompts",description:"Full-text search across all past sessions and user prompts",keywords:"history past sessions prompts search fts",section:"navigation",bind:"mod+shift+k",slash:{name:"history"},featured:!0,run:()=>T()})),i.add(M.TitlebarItem,()=>({id:"search",icon:"magnifying-glass",label:"All sessions",title:"Search all past sessions & user prompts",run:()=>T()}))}});e.delegateEvents(["keydown","click"]);exports.default=Me;
