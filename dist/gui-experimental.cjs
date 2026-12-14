"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),n=require("solid-js"),B=require("@opencode/plugin/gui"),Se=require("@opencode/plugin/rpc"),J=Se.Rpc.define({id:"opencode-san.session-search",methods:{search:{input:{type:"object",properties:{query:{type:"string"},directory:{type:"string"},includeArchived:{type:"boolean"},includeEphemeral:{type:"boolean"},limit:{type:"integer"},offset:{type:"integer"}},required:["query"],additionalProperties:!1},output:{type:"object",properties:{total:{type:"integer"},indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},items:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},title:{type:"string"},directory:{type:"string"},timeCreated:{type:"integer"},timeUpdated:{type:"integer"},archived:{type:"boolean"},outcome:{type:"string"},matchSource:{type:"string"},snippet:{type:"string"},promptCount:{type:"integer"}},required:["sessionId","title","directory","timeCreated","timeUpdated","archived","outcome","matchSource","snippet","promptCount"],additionalProperties:!1}}},required:["total","indexedSessions","indexedPrompts","items"],additionalProperties:!1}},prompts:{input:{type:"object",properties:{sessionId:{type:"string"}},required:["sessionId"],additionalProperties:!1},output:{type:"object",properties:{sessionId:{type:"string"},prompts:{type:"array",items:{type:"object",properties:{messageId:{type:"string"},timeCreated:{type:"integer"},text:{type:"string"}},required:["messageId","timeCreated","text"],additionalProperties:!1}}},required:["sessionId","prompts"],additionalProperties:!1}},refresh:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},syncedMs:{type:"integer"}},required:["indexedSessions","indexedPrompts","syncedMs"],additionalProperties:!1}}},events:{}});var $e=e.template("<div class=oss-footer-row>"),_e=e.template("<div class=oss-preview-list>"),ke=e.template("<div class=oss-preview><div style=font-size:12px;font-weight:600>"),Ie=e.template("<div class=oss-root><div class=oss-toolbar><div class=oss-search-wrap></div><div class=oss-controls></div></div><div class=oss-meta-bar><span></span></div><div class=oss-body><div class=oss-list>"),De=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><span style=font-size:12px;opacity:0.68>↑/↓ navigate · Enter open · Esc close</span><div style=display:flex;gap:8px>"),ze=e.template("<div class=oss-empty>Failed to search sessions: "),ae=e.template("<div class=oss-empty>"),qe=e.template('<div class=oss-empty>No sessions matched "<!>".'),Pe=e.template('<span class=oss-active-icon title="Running right now"><span class="oss-dot oss-dot-running">'),je=e.template('<span class=oss-active-icon title="Needs approval or input"><span class="oss-dot oss-dot-attention">'),Ae=e.template('<span class=oss-active-icon title="Current active tab"><span class="oss-dot oss-dot-open">'),Le=e.template('<span class=oss-active-icon title="Open in a tab"><span class="oss-dot oss-dot-open">'),Me=e.template('<span class="oss-badge oss-badge-running">running'),Re=e.template('<span class="oss-badge oss-badge-attention">needs input'),Te=e.template('<span class="oss-badge oss-badge-open">current tab'),Ee=e.template('<span class="oss-badge oss-badge-open">open tab'),Be=e.template("<span class=oss-badge>matched: "),Fe=e.template("<span class=oss-badge>archived"),Ue=e.template("<span class=oss-badge>failed"),Ne=e.template("<div class=oss-snippet>"),Oe=e.template("<button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div><span class=oss-row-date></span></div><div class=oss-row-sub><span class=oss-dir></span><span class=oss-badge> prompts</span><span style=opacity:0.55;font-family:monospace>"),Ye=e.template("<div class=oss-empty>No user prompts recorded."),Ve=e.template("<div class=oss-prompt-card><div class=oss-prompt-time></div><div>");const He=`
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
`;function le(i){if(!i)return"";const h=new Date(i),I=new Date;return h.getFullYear()===I.getFullYear()&&h.getMonth()===I.getMonth()&&h.getDate()===I.getDate()?h.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):h.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function Je(i){return i.replace(/^\/home\/[^/]+/,"~")}const Ke=B.Plugin.define({setup(i){i.add(B.Style,He);let h;const I=D=>{const p=i.servers.list().find(U=>{var N;return(N=i.servers.get(U))==null?void 0:N.builtin})??"sidecar";i.tabs.open({server:p,id:D},{focus:!0})},F=()=>{var K;h&&(h.close(),h=void 0);const D=(K=i.sessions.current())==null?void 0:K.directory,p=i.ui,U=()=>i.servers.list().find(q=>{var b;return(b=i.servers.get(q))==null?void 0:b.builtin})??"sidecar";h=i.dialogs.open(q=>{const[b,pe]=n.createSignal(""),[P,ce]=n.createSignal(!1),[j,de]=n.createSignal(!1),[Q,G]=n.createSignal(80),[A,ue]=n.createSignal(null),[W,X]=n.createSignal(!0),[me,Z]=n.createSignal(!1),[ge,ee]=n.createSignal(null),[L,C]=n.createSignal(0),[O,he]=n.createSignal(!1),[fe,te]=n.createSignal(!1),[ne,Y]=n.createSignal([]),xe=n.createMemo(()=>{var y;const r=i.servers.get(U()),s=r==null?void 0:r.data,a=new Set,c=new Set;if(s){for(const m of s.session.active())a.add(s.session.root(m));for(const m of s.session.permission.sessions())c.add(s.session.root(m));for(const m of s.session.form.sessions())c.add(s.session.root(m))}const d=new Set;let g;for(const m of i.tabs.list()){const k=(y=m.session)==null?void 0:y.id;if(!k)continue;const t=s?s.session.root(k):k;d.add(t),m.active&&(g=t)}return{runningRoots:a,attentionRoots:c,openTabs:d,focusedSessionId:g}}),we=r=>{const s=xe();return s.attentionRoots.has(r)?"attention":s.runningRoots.has(r)?"running":s.focusedSessionId===r?"focused":s.openTabs.has(r)?"open":"idle"};let w,M=0,R=0;const S=n.createMemo(()=>{var r;return((r=A())==null?void 0:r.items)??[]}),T=n.createMemo(()=>S()[L()]),re=async(r,s,a,c)=>{const d=++M;X(!0),ee(null);try{const g=await i.client.rpc(J).search({query:r,directory:s&&D?D:void 0,includeArchived:a,limit:c,offset:0});if(d!==M)return;ue(g),C(y=>Math.min(y,Math.max(0,g.items.length-1)))}catch(g){if(d!==M)return;ee(g instanceof Error?g.message:String(g))}finally{d===M&&X(!1)}};let V;n.createEffect(()=>{const r=b(),s=P(),a=j(),c=Q();clearTimeout(V),V=setTimeout(()=>{re(r,s,a,c)},r?110:0)}),n.onCleanup(()=>clearTimeout(V)),n.createEffect(()=>{const r=O(),s=T();if(!r||!s){Y([]);return}const a=++R;te(!0),i.client.rpc(J).prompts({sessionId:s.sessionId}).then(c=>{if(a!==R)return;Y(c.prompts)}).catch(()=>{a===R&&Y([])}).finally(()=>{a===R&&te(!1)})});const H=r=>{const s=r??T();s&&(I(s.sessionId),q.close())},ye=async()=>{Z(!0);try{await i.client.rpc(J).refresh({}),await re(b(),P(),j(),Q())}finally{Z(!1)}},ve=r=>{var a,c;const s=S();if(r.key==="ArrowDown"){if(r.preventDefault(),s.length===0)return;const d=(L()+1)%s.length;C(d),(a=w==null?void 0:w.querySelector(`[data-idx="${d}"]`))==null||a.scrollIntoView({block:"nearest"})}else if(r.key==="ArrowUp"){if(r.preventDefault(),s.length===0)return;const d=(L()-1+s.length)%s.length;C(d),(c=w==null?void 0:w.querySelector(`[data-idx="${d}"]`))==null||c.scrollIntoView({block:"nearest"})}else r.key==="Enter"&&!r.isComposing&&(r.preventDefault(),H())};return e.createComponent(p.Dialog,{title:"All sessions & user prompts",description:"Search titles, directories, session IDs, and every prompt you sent. Click or press Enter to open.",size:"x-large",get footer(){return(()=>{var r=De(),s=r.firstChild,a=s.nextSibling;return e.insert(a,e.createComponent(p.Button,{variant:"ghost",onClick:()=>he(c=>!c),get children(){return O()?"Hide prompts pane":"Inspect prompts"}}),null),e.insert(a,e.createComponent(p.Button,{variant:"neutral",get onClick(){return q.close},children:"Close"}),null),e.insert(a,e.createComponent(p.Button,{variant:"contrast",get disabled(){return!T()},onClick:()=>H(),children:"Open session"}),null),r})()},get children(){var r=Ie(),s=r.firstChild,a=s.firstChild,c=a.nextSibling,d=s.nextSibling,g=d.firstChild,y=d.nextSibling,m=y.firstChild;r.$$keydown=ve,e.insert(a,e.createComponent(p.TextInput,{label:"Search sessions and prompts",placeholder:"Search titles, your prompts, folder path, or ses_... ID (leave empty to browse)",type:"search",get value(){return b()},onInput:t=>{C(0),G(80),pe(t)},autofocus:!0})),e.insert(c,e.createComponent(n.Show,{when:D,get children(){return e.createComponent(p.Button,{size:"small",get variant(){return P()?"contrast":"neutral"},onClick:()=>{C(0),ce(t=>!t)},get children(){return P()?"Current folder":"All projects"}})}}),null),e.insert(c,e.createComponent(p.Button,{size:"small",get variant(){return j()?"contrast":"neutral"},onClick:()=>{C(0),de(t=>!t)},get children(){return j()?"Archived: shown":"Archived: hidden"}}),null),e.insert(c,e.createComponent(p.Button,{size:"small",variant:"ghost",icon:"refresh",get busy(){return me()},onClick:()=>void ye(),children:"Refresh"}),null),e.insert(g,e.createComponent(n.Show,{get when(){return A()},fallback:"Indexing sessions…",children:t=>`Showing ${t().items.length} of ${t().total} matches (${t().indexedSessions} sessions · ${t().indexedPrompts} user prompts indexed)`})),e.insert(d,e.createComponent(n.Show,{get when(){return W()},get children(){return e.createComponent(p.Loader,{size:"small"})}}),null),e.insert(r,e.createComponent(n.Show,{get when(){return ge()},children:t=>(()=>{var u=ze();return u.firstChild,e.insert(u,t,null),u})()}),y);var k=w;return typeof k=="function"?e.use(k,m):w=m,e.insert(m,e.createComponent(n.Show,{get when(){return!W()||S().length>0},get fallback(){return(()=>{var t=ae();return e.insert(t,e.createComponent(p.Loader,{size:"normal"})),t})()},get children(){return e.createComponent(n.Show,{get when(){return S().length>0},get fallback(){return(()=>{var t=qe(),u=t.firstChild,l=u.nextSibling;return l.nextSibling,e.insert(t,b,l),t})()},get children(){return[e.createComponent(n.For,{get each(){return S()},children:(t,u)=>{const l=()=>we(t.sessionId);return(()=>{var f=Oe(),z=f.firstChild,x=z.firstChild,$=x.firstChild,be=x.nextSibling,v=z.nextSibling,se=v.firstChild,_=se.nextSibling,Ce=_.firstChild,E=_.nextSibling;return f.$$click=()=>H(t),f.addEventListener("mouseenter",()=>C(u())),e.insert(x,e.createComponent(n.Show,{get when(){return l()==="running"},get children(){var o=Pe();return o.firstChild,e.insert(o,e.createComponent(p.Icon,{name:"bolt",size:"small"}),null),o}}),$),e.insert(x,e.createComponent(n.Show,{get when(){return l()==="attention"},get children(){var o=je();return o.firstChild,e.insert(o,e.createComponent(p.Icon,{name:"circle-exclamation",size:"small"}),null),o}}),$),e.insert(x,e.createComponent(n.Show,{get when(){return l()==="focused"},get children(){var o=Ae();return o.firstChild,e.insert(o,e.createComponent(p.Icon,{name:"status-active",size:"small"}),null),o}}),$),e.insert(x,e.createComponent(n.Show,{get when(){return l()==="open"},get children(){var o=Le();return o.firstChild,e.insert(o,e.createComponent(p.Icon,{name:"eye",size:"small"}),null),o}}),$),e.insert($,()=>t.title),e.insert(be,()=>le(t.timeUpdated)),e.insert(se,()=>Je(t.directory)),e.insert(v,e.createComponent(n.Show,{get when(){return l()==="running"},get children(){return Me()}}),_),e.insert(v,e.createComponent(n.Show,{get when(){return l()==="attention"},get children(){return Re()}}),_),e.insert(v,e.createComponent(n.Show,{get when(){return l()==="focused"},get children(){return Te()}}),_),e.insert(v,e.createComponent(n.Show,{get when(){return l()==="open"},get children(){return Ee()}}),_),e.insert(_,()=>t.promptCount,Ce),e.insert(v,e.createComponent(n.Show,{get when(){return t.matchSource!=="browse"},get children(){var o=Be();return o.firstChild,e.insert(o,()=>t.matchSource,null),o}}),E),e.insert(v,e.createComponent(n.Show,{get when(){return t.archived},get children(){return Fe()}}),E),e.insert(v,e.createComponent(n.Show,{get when(){return t.outcome==="failed"},get children(){return Ue()}}),E),e.insert(E,()=>t.sessionId.slice(0,14)),e.insert(f,e.createComponent(n.Show,{get when(){return t.snippet},get children(){var o=Ne();return e.insert(o,()=>t.snippet),o}}),null),e.effect(o=>{var oe=u(),ie=L()===u()?"true":"false";return oe!==o.e&&e.setAttribute(f,"data-idx",o.e=oe),ie!==o.t&&e.setAttribute(f,"data-active",o.t=ie),o},{e:void 0,t:void 0}),f})()}}),e.createComponent(n.Show,{get when(){var t;return(((t=A())==null?void 0:t.total)??0)>S().length},get children(){var t=$e();return e.insert(t,e.createComponent(p.Button,{size:"small",variant:"neutral",onClick:()=>G(u=>u+100),get children(){return["Load 100 more (",e.memo(()=>{var u;return(((u=A())==null?void 0:u.total)??0)-S().length})," remaining)"]}})),t}})]}})}})),e.insert(y,e.createComponent(n.Show,{get when(){return O()},get children(){var t=ke(),u=t.firstChild;return e.insert(u,()=>{var l;return((l=T())==null?void 0:l.title)??"Prompts"}),e.insert(t,e.createComponent(n.Show,{get when(){return!fe()},get fallback(){return(()=>{var l=ae();return e.insert(l,e.createComponent(p.Loader,{size:"small"})),l})()},get children(){var l=_e();return e.insert(l,e.createComponent(n.Show,{get when(){return ne().length>0},get fallback(){return Ye()},get children(){return e.createComponent(n.For,{get each(){return ne()},children:f=>(()=>{var z=Ve(),x=z.firstChild,$=x.nextSibling;return e.insert(x,()=>le(f.timeCreated)),e.insert($,()=>f.text),z})()})}})),l}}),null),t}}),null),r}})})};i.add(B.Command,()=>({id:"search",title:"Search all sessions & prompts",description:"Full-text search across all past sessions and user prompts",keywords:"history past sessions prompts search fts",section:"navigation",bind:"mod+shift+k",slash:{name:"history"},featured:!0,run:()=>F()})),i.add(B.TitlebarItem,()=>({id:"search",icon:"magnifying-glass",label:"All sessions",title:"Search all past sessions & user prompts",run:()=>F()}))}});e.delegateEvents(["keydown","click"]);exports.default=Ke;
