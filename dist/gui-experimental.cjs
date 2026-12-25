"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),Y=require("effect"),Ne=require("electron"),yo=require("node:child_process"),wo=require("node:os"),En=require("node:path"),ko=require("node:url"),r=require("solid-js"),pe=require("@opencode/plugin/gui"),Co=require("@opencode/plugin/gui/review"),xo=require("@opencode/plugin/rpc"),Se=1,Hs=3,js=11,Gs=new Set(["ADDRESS","ARTICLE","ASIDE","BLOCKQUOTE","DD","DIV","DL","DT","FIELDSET","FIGCAPTION","FIGURE","FOOTER","FORM","H1","H2","H3","H4","H5","H6","HEADER","HR","LI","MAIN","NAV","OL","P","PRE","SECTION","TABLE","UL"]),$o=new Set(["A","B","CODE","DEL","EM","I","KBD","S","STRONG"]),So=new Set(["BLOCKQUOTE","H1","H2","H3","H4","H5","H6","LI","OL","PRE","UL"]);function Le(n){return n.nodeName.toUpperCase()}function he(n,c){var m;return((m=n.getAttribute)==null?void 0:m.call(n,c))??""}function ln(n,c){const m=he(n,"class")||(typeof n.className=="string"?n.className:"");return m?m.split(/\s+/).includes(c):!1}function Nt(n,c){for(let m=0;m<n.childNodes.length;m++){const h=n.childNodes[m];if(c(h))return h;const E=Nt(h,c);if(E)return E}}function Ws(n,c,m=[]){for(let h=0;h<n.childNodes.length;h++){const E=n.childNodes[h];c(E)&&m.push(E),Ws(E,c,m)}return m}function Ys(n){var h,E,K,x;if(n.nodeType!==Se)return!1;const c=Le(n);if(c==="BUTTON"||c==="INPUT"||c==="TEXTAREA"||c==="SELECT"||c==="SCRIPT"||c==="STYLE"||c==="TEMPLATE"||c==="SVG"||he(n,"aria-hidden")==="true"||ln(n,"sr-only")||ln(n,"markdown-link-favicon"))return!0;const m=he(n,"data-slot");return m==="markdown-copy-button"||m==="markdown-code-toolbar"||m==="markdown-wrap-button"||m==="markdown-mermaid-maximize"||m==="markdown-code-actions"||((h=n.getAttribute)==null?void 0:h.call(n,"data-markdown-gallery"))!==null&&((E=n.getAttribute)==null?void 0:E.call(n,"data-markdown-gallery"))!==void 0||((K=n.getAttribute)==null?void 0:K.call(n,"data-markdown-favicon"))!==null&&((x=n.getAttribute)==null?void 0:x.call(n,"data-markdown-favicon"))!==void 0}function Rt(n){if(n.nodeType===Hs)return n.textContent??"";if(n.nodeType!==Se&&n.nodeType!==js)return"";if(Le(n)==="BR")return`
`;if(Ys(n))return"";let m="";for(let h=0;h<n.childNodes.length;h++)m+=Rt(n.childNodes[h]);return m}function Pn(n,c){var K,x;if(!c.trim())return c;const m=((K=c.match(/^\s*/))==null?void 0:K[0])??"",h=((x=c.match(/\s*$/))==null?void 0:x[0])??"",E=c.slice(m.length,c.length-h.length);return`${m}${n}${E}${n}${h}`}function $s(n){const c=n.replace(/\r\n?/g,`
`).replace(/\n/g," ");let m=0;for(const K of c.matchAll(/`+/g))K[0].length>m&&(m=K[0].length);const h="`".repeat(m+1);return c.startsWith("`")||c.endsWith("`")?`${h} ${c} ${h}`:`${h}${c}${h}`}function Mn(n){var E;const c=((E=n.dataset)==null?void 0:E.language)||he(n,"data-language");if(c)return c.trim();const h=(he(n,"class")||(typeof n.className=="string"?n.className:"")).match(/(?:^|\s)language-([^\s]+)/);return h?h[1]:""}function Ss(n,c){const m=Nt(n,N=>N.nodeType===Se&&Le(N)==="CODE"),h=(m?Mn(m):"")||Mn(n)||(c?Mn(c):""),E=Rt(m||n).replace(/\r\n?/g,`
`).replace(/\n+$/,"");let K=2;for(const N of E.matchAll(/`+/g))N[0].length>K&&(K=N[0].length);const x="`".repeat(K+1);return`

${x}${h}
${E}
${x}

`}function Ee(n,c){let m="";for(let h=0;h<n.childNodes.length;h++)m+=Vs(n.childNodes[h],c);return m}function _o(n,c){const m=Ws(n,w=>w.nodeType===Se&&Le(w)==="TR");if(m.length===0)return"";const h=[];for(const w of m){const T=[];let H=!1;for(let Q=0;Q<w.childNodes.length;Q++){const U=w.childNodes[Q];if(U.nodeType!==Se)continue;const le=Le(U);if(le!=="TH"&&le!=="TD")continue;le==="TH"&&(H=!0);const _e=Ee(U,c).trim().replace(/\n{2,}/g,"<br>").replace(/\n/g," ").replace(/\|/g,"\\|");T.push(_e)}T.length>0&&h.push({cells:T,isHeader:H})}if(h.length===0)return"";const E=Math.max(...h.map(w=>w.cells.length)),K=w=>{const T=[...w];for(;T.length<E;)T.push("");return`| ${T.join(" | ")} |`},x=[],N=h[0];x.push(K(N.cells)),x.push(`| ${Array.from({length:E},()=>"---").join(" | ")} |`);for(let w=1;w<h.length;w++)x.push(K(h[w].cells));return`

${x.join(`
`)}

`}function _s(n,c,m){var N,w;const h=c?Number.parseInt(he(n,"start"),10):1;let E=Number.isFinite(h)&&h>0?h:1;const K=[];for(let T=0;T<n.childNodes.length;T++){const H=n.childNodes[T];if(H.nodeType!==Se||Le(H)!=="LI")continue;let Q="";const U=Nt(H,Pe=>Pe.nodeType===Se&&Le(Pe)==="INPUT"&&he(Pe,"type").toLowerCase()==="checkbox");U&&(Q=U.checked===!0||he(U,"data-oss-checked")==="true"||((N=U.getAttribute)==null?void 0:N.call(U,"checked"))!==null&&((w=U.getAttribute)==null?void 0:w.call(U,"checked"))!==void 0?"[x] ":"[ ] ");const le=c?`${E++}. `:"- ",_e=" ".repeat(le.length),nt=Ee(H,{inPre:!1,listDepth:m.listDepth+1}).replace(/^\n+|\n+$/g,"").replace(/\n{3,}/g,`

`).split(`
`),Ot=`${le}${Q}${nt[0]??""}`,Ie=nt.slice(1).map(Pe=>Pe?`${_e}${Pe}`:"").join(`
`);K.push(Ie?`${Ot}
${Ie}`:Ot)}if(K.length===0)return"";const x=K.join(`
`);return m.listDepth>0?`
${x}`:`

${x}

`}function Vs(n,c){var E,K,x,N;if(n.nodeType===Hs){const w=n.textContent??"";return c.inPre?w:w.replace(/\r\n?/g,`
`)}if(n.nodeType===js)return Ee(n,c);if(n.nodeType!==Se)return"";const m=Le(n);if(ln(n,"katex")){const w=Nt(n,H=>H.nodeType===Se&&Le(H)==="ANNOTATION"&&he(H,"encoding")==="application/x-tex"),T=(E=w==null?void 0:w.textContent)==null?void 0:E.trim();if(T)return ln(n,"katex-display")?`

$$
${T}
$$

`:`$${T}$`}const h=((K=n.dataset)==null?void 0:K.sessionReference)??he(n,"data-session-reference");if(h)return $s(h);if(Ys(n))return"";if(he(n,"data-component")==="markdown-code"){const w=Nt(n,T=>T.nodeType===Se&&Le(T)==="PRE");if(w)return Ss(w,n)}switch(m){case"BR":return`
`;case"HR":return`

---

`;case"H1":case"H2":case"H3":case"H4":case"H5":case"H6":{const w=Number(m.slice(1)),T=Ee(n,c).trim().replace(/\n+/g," ");return T?`

${"#".repeat(w)} ${T}

`:""}case"P":{const w=Ee(n,c).replace(/^\n+|\n+$/g,"");return w.trim()?`

${w}

`:""}case"PRE":return Ss(n);case"CODE":case"KBD":{if(c.inPre)return Rt(n);const w=Rt(n);return w?$s(w):""}case"STRONG":case"B":return Pn("**",Ee(n,c));case"EM":case"I":return Pn("*",Ee(n,c));case"DEL":case"S":return Pn("~~",Ee(n,c));case"A":{const w=(((x=n.dataset)==null?void 0:x.localLink)||he(n,"data-local-link")||he(n,"href")).trim(),T=Ee(n,c).trim();return w?!T||T===w?w:`[${T}](${w})`:T}case"IMG":{const w=(((N=n.dataset)==null?void 0:N.localImage)||he(n,"data-local-image")||he(n,"src")).trim(),T=he(n,"alt").trim();return w?`![${T}](${w})`:T}case"BLOCKQUOTE":{const w=Ee(n,c).trim();return w?`

${w.split(`
`).map(H=>H.trim()?`> ${H}`:">").join(`
`)}

`:""}case"UL":return _s(n,!1,c);case"OL":return _s(n,!0,c);case"TABLE":return _o(n,c);default:{const w=Ee(n,c);return Gs.has(m)?w.trim()?`

${w.replace(/^\n+|\n+$/g,"")}

`:"":w}}}function Io(n){return Vs(n,{inPre:!1,listDepth:0}).replace(/[ \t]+\n/g,`
`).replace(/\n{3,}/g,`

`).trim()}function Xs(n){if(n.nodeType===Se&&Gs.has(n.tagName.toUpperCase()))return!0;for(let c=0;c<n.childNodes.length;c++)if(Xs(n.childNodes[c]))return!0;return!1}function To(n,c){try{const m=c.ownerDocument.createRange();return m.setStart(c,0),m.setEnd(n.startContainer,n.startOffset),m.toString().trim().length===0}catch{return!1}}function Do(n){const c=n.cloneContents();let m=c;const h=Xs(c),E=n.commonAncestorContainer.nodeType===Se?n.commonAncestorContainer:n.commonAncestorContainer.parentElement;for(let x=E;x&&!x.matches('[data-component="markdown"], [data-markdown-block], main, #review-panel, body');x=x.parentElement){const N=x.tagName.toUpperCase();if($o.has(N)){const w=x.cloneNode(!1);w.appendChild(m),m=w;continue}if(N==="PRE"||N==="BLOCKQUOTE"){const w=x.cloneNode(!1);w.appendChild(m),m=w;continue}if(!h&&So.has(N)&&To(n,x)){const w=x.cloneNode(!1);w.appendChild(m),m=w}}const K=document.createElement("div");return K.appendChild(m),Io(K)}function Ao(n){if(!n||n.isCollapsed||n.rangeCount===0)return"";const c=[];for(let m=0;m<n.rangeCount;m++){const h=Do(n.getRangeAt(m));h&&c.push(h)}return c.join(`

`).trim()}const Je=xo.Rpc.define({id:"opencode-san.session-search",methods:{search:{input:{type:"object",properties:{query:{type:"string"},directory:{type:"string"},includeArchived:{type:"boolean"},includeEphemeral:{type:"boolean"},onlySessionIds:{type:"array",items:{type:"string"}},excludeSessionIds:{type:"array",items:{type:"string"}},limit:{type:"integer"},offset:{type:"integer"}},required:["query"],additionalProperties:!1},output:{type:"object",properties:{total:{type:"integer"},indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},items:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},title:{type:"string"},directory:{type:"string"},timeCreated:{type:"integer"},timeUpdated:{type:"integer"},archived:{type:"boolean"},outcome:{type:"string"},lastModel:{type:"string"},matchSource:{type:"string"},snippet:{type:"string"},promptCount:{type:"integer"}},required:["sessionId","title","directory","timeCreated","timeUpdated","archived","outcome","lastModel","matchSource","snippet","promptCount"],additionalProperties:!1}}},required:["total","indexedSessions","indexedPrompts","items"],additionalProperties:!1}},prompts:{input:{type:"object",properties:{sessionId:{type:"string"}},required:["sessionId"],additionalProperties:!1},output:{type:"object",properties:{sessionId:{type:"string"},prompts:{type:"array",items:{type:"object",properties:{messageId:{type:"string"},timeCreated:{type:"integer"},text:{type:"string"}},required:["messageId","timeCreated","text"],additionalProperties:!1}}},required:["sessionId","prompts"],additionalProperties:!1}},refresh:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},syncedMs:{type:"integer"}},required:["indexedSessions","indexedPrompts","syncedMs"],additionalProperties:!1}},findUnfinished:{input:{type:"object",properties:{excludeSessionIds:{type:"array",items:{type:"string"}},directory:{type:"string"},includeArchived:{type:"boolean"},limit:{type:"integer"}},additionalProperties:!1},output:{type:"object",properties:{scanned:{type:"integer"},model:{type:"string"},matches:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},reason:{type:"string"}},required:["sessionId","reason"],additionalProperties:!1}}},required:["scanned","model","matches"],additionalProperties:!1}}},events:{}});var Eo=e.template("<button type=button class=oss-ctx-item><span>Add to new label…"),sn=e.template("<div class=oss-ctx-sep>"),Po=e.template("<div class=oss-ctx-label>Add to label"),Mo=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px;overflow:hidden><span class=oss-dot></span><span style=overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span></span><span style=opacity:0.7;font-size:11px;flex-shrink:0>"),zo=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Find in session</span></span><span class=oss-kbd>Ctrl+F"),Lo=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Search all sessions…</span></span><span class=oss-kbd>Ctrl+Shift+K"),Bo=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Inspect session prompts</span></span><span class=oss-kbd>Alt+I"),Ko=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Copy Markdown"),No=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Copy"),Ro=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label>"),Oo=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Open in VLC"),Fo=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px><span>Copy video link"),qo=e.template("<button type=button class=oss-ctx-item><span>Open "),Uo=e.template("<button type=button class=oss-ctx-item><span>Close <!> open tab(s)"),Ho=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label> <!> selected</div><div class=oss-ctx-sep></div><button type=button class=oss-ctx-item><span>"),jo=e.template("<span class=oss-gchip><span class=oss-dot></span><span>"),Go=e.template("<span class=oss-kbd>Alt+1"),Wo=e.template("<span class=oss-kbd>Alt+2"),Yo=e.template("<span class=oss-kbd>Alt+3"),Vo=e.template("<span class=oss-kbd>Alt+B"),Is=e.template("<span class=oss-kbd>Alt+U"),Xo=e.template("<span class=oss-kbd>Alt+S"),Qo=e.template("<span class=oss-kbd>Alt+P"),Zo=e.template("<span class=oss-kbd>Alt+H"),Jo=e.template("<span class=oss-kbd>Alt+E"),er=e.template("<span class=oss-kbd>Ctrl+R"),tr=e.template("<div class=oss-toolbar><div class=oss-search-wrap></div><div class=oss-controls>"),vt=e.template("<span class=oss-kbd>Enter"),Ts=e.template("<span class=oss-kbd>Alt+G"),nr=e.template("<span class=oss-kbd>Alt+M"),sr=e.template("<span class=oss-kbd>Alt+T"),Ds=e.template("<span class=oss-kbd>Alt+0"),As=e.template("<div class=oss-bulk-bar><span><strong></strong> selected"),Es=e.template("<span class=oss-kbd>Ctrl+A"),or=e.template("<div class=oss-meta-bar><span></span><div style=display:flex;align-items:center;gap:6px>"),rr=e.template("<span class=oss-kbd>Alt+L"),ir=e.template("<div class=oss-footer-row>"),ar=e.template("<div class=oss-preview-list>"),lr=e.template("<div class=oss-preview><div style=display:flex;align-items:center;justify-content:space-between;gap:6px><span style=font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap>"),cr=e.template("<div class=oss-body><div class=oss-list tabindex=-1>"),dr=e.template("<div class=oss-meta-bar><span>Select multiple &amp; <strong>right-click</strong> to bookmark into a group."),Ps=e.template("<span class=oss-kbd>Alt+C"),Ms=e.template("<div class=oss-list tabindex=-1>"),Lt=e.template("<span class=oss-kbd>Esc"),pr=e.template('<div class=oss-toolbar><div class="oss-search-wrap oss-bookmark-search-wrap"></div><div class=oss-controls>'),ur=e.template("<div tabindex=-1><div class=oss-nav-tabs><div class=oss-nav-pills>"),mr=e.template("<div class=oss-inline-box><span style=font-size:12px;font-weight:600>Save <!> session(s):</span><div class=oss-inline-input-wrap>"),fr=e.template("<div class=oss-llm-bar><span>LLM: <strong></strong> unfinished (<!> scanned)"),hr=e.template("<div class=oss-empty>Failed: "),on=e.template("<div class=oss-empty>"),gr=e.template("<div class=oss-empty>No sessions matched the current filter."),zn=e.template("<div class=oss-tree-children>"),zs=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label>/</span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),vr=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><input type=checkbox class=oss-check><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label></span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),Ls=e.template('<span class=oss-active-icon title="Running right now"><span class="oss-dot oss-dot-running">'),br=e.template('<span class=oss-active-icon title="Needs approval or input"><span class="oss-dot oss-dot-attention">'),Bs=e.template('<span class=oss-active-icon title="Current active tab"><span class="oss-dot oss-dot-open">'),yr=e.template('<span class=oss-active-icon title="Open in a tab"><span class="oss-dot oss-dot-open">'),wr=e.template('<span class="oss-badge oss-badge-running">running'),kr=e.template('<span class="oss-badge oss-badge-attention">needs input'),Ks=e.template('<span class="oss-badge oss-badge-model">'),Cr=e.template("<span class=oss-badge>archived"),xr=e.template("<span class=oss-badge>failed"),$r=e.template("<div class=oss-snippet>"),Sr=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div><span class=oss-row-date></span></div><div class=oss-row-sub><span class=oss-dir></span><span class=oss-badge>p</span></div></button><div class=oss-row-actions><button type=button><span>"),_r=e.template('<span class="oss-badge oss-badge-llm">LLM: '),Ir=e.template("<div class=oss-empty>No user prompts recorded."),Tr=e.template("<div class=oss-prompt-card><div class=oss-prompt-time></div><div>"),Dr=e.template("<div class=oss-empty>No session tabs currently open."),Ar=e.template('<span class="oss-badge oss-badge-open">current'),Er=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div></div><div class=oss-row-sub><span class=oss-dir></span></div></button><div class=oss-row-actions><button type=button><span>"),Pr=e.template("<span class=oss-row-date>"),Mr=e.template("<span class=oss-kbd>Shift+Enter"),zr=e.template("<span class=oss-kbd>Alt+="),Lr=e.template("<span class=oss-kbd>F2"),Br=e.template("<span class=oss-kbd>Del"),Kr=e.template("<div class=oss-inline-box><div class=oss-inline-input-wrap>"),Nr=e.template('<div class=oss-group-card><div class=oss-group-hdr><div class=oss-group-title-row><button type=button class=oss-group-pill title="Cycle group color"></button><strong style=font-size:13px></strong><span class=oss-badge></span></div><div style=display:flex;gap:4px;flex-wrap:wrap></div></div><div class=oss-group-items>'),Rr=e.template("<div class=oss-group-item><button type=button class=oss-group-item-btn><span style=font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span><span class=oss-dir style=font-size:10.5px;opacity:0.65>"),Or=e.template("<span class=oss-row-date style=margin-left:auto>"),Fr=e.template("<div class=oss-root tabindex=-1><div class=oss-toolbar><div class=oss-search-wrap></div><span style=font-size:12px;opacity:0.7> / <!> prompts</span></div><div class=oss-preview-list>"),qr=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><div style=display:flex;gap:6px>"),Ur=e.template("<div class=oss-empty>Failed to load prompts: "),Hr=e.template("<div class=oss-empty>No matching prompts in this session."),jr=e.template("<div class=oss-prompt-card><div class=oss-prompt-time style=display:flex;justify-content:space-between;align-items:center><span>#<!> · </span></div><div>"),Gr=e.template("<span class=oss-kbd>Alt+I"),Wr=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><span style=font-size:12px;opacity:0.68>↑/↓ navigate · Ctrl+Tab tabs · Space check · Enter open · Ctrl+F find · Esc clear</span><div style=display:flex;gap:8px>"),Yr=e.template("<span style=display:inline-flex;align-items:center>"),Vr=e.template('<aside class=oss-explorer-aside><div class=oss-explorer-inner><div class=oss-explorer-hdr><span class=oss-explorer-title><span>Session Explorer</span></span><div style=display:flex;align-items:center;gap:2px></div></div></div><div class=oss-explorer-resizer title="Drag to resize">'),Xr=e.template('<button type=button class=oss-explorer-rail title="Expand left Session Explorer (Ctrl+Shift+E)">');const Qr=`
[data-titlebar-tab-slot][data-oss-tab-selected="true"] {
  outline: 2px solid #3b82f6 !important;
  outline-offset: -2px !important;
  border-radius: 6px !important;
  background: color-mix(in oklch, #3b82f6 14%, transparent) !important;
}
.oss-portal-left {
  order: -1;
  display: flex;
  flex-shrink: 0;
  min-height: 0;
  height: 100%;
}
.oss-explorer-aside {
  flex-shrink: 0;
  display: flex;
  flex-direction: row;
  min-height: 0;
  height: 100%;
  border-right: 1px solid color-mix(in oklch, currentColor 14%, transparent);
  background: var(--v2-background-bg-base, transparent);
  position: relative;
  z-index: 5;
}
.oss-explorer-inner {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 8px 8px 6px 10px;
  gap: 6px;
}
.oss-explorer-hdr {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding-bottom: 4px;
  border-bottom: 1px solid color-mix(in oklch, currentColor 12%, transparent);
  flex-shrink: 0;
}
.oss-explorer-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.oss-explorer-resizer {
  width: 5px;
  cursor: col-resize;
  flex-shrink: 0;
  background: transparent;
  transition: background 120ms ease;
}
.oss-explorer-resizer:hover {
  background: color-mix(in oklch, #3b82f6 45%, transparent);
}
.oss-explorer-rail {
  width: 24px;
  height: 100%;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 8px;
  border-right: 1px solid color-mix(in oklch, currentColor 12%, transparent);
  background: transparent;
  color: inherit;
  cursor: pointer;
  opacity: 0.72;
}
.oss-explorer-rail:hover {
  opacity: 1;
  background: color-mix(in oklch, currentColor 6%, transparent);
}
.oss-ctx-menu {
  position: fixed;
  z-index: 99999;
  min-width: 230px;
  max-width: 300px;
  max-height: min(70vh, 460px);
  overflow-y: auto;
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
[data-slot="dialog-body"] > [data-scrollable]:has(> .oss-root) {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.oss-root {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1 1 auto;
  height: 100%;
  min-height: 0;
  overflow: hidden;
  outline: none;
}
.oss-pane-root {
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1 1 auto;
  min-height: 0;
  outline: none;
}
.oss-pane-root .oss-kbd {
  display: none;
}
.oss-nav-tabs {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  border-bottom: 1px solid color-mix(in oklch, currentColor 12%, transparent);
  padding-bottom: 6px;
  flex-wrap: wrap;
  flex-shrink: 0;
}
.oss-nav-pills {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
}
.oss-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}
.oss-search-wrap {
  flex: 1 1 200px;
  min-width: 150px;
}
.oss-controls {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
}
.oss-meta-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 11.5px;
  opacity: 0.74;
  flex-wrap: wrap;
  flex-shrink: 0;
}
.oss-bulk-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 8px;
  border-radius: 8px;
  border: 1px solid color-mix(in oklch, #3b82f6 35%, transparent);
  background: color-mix(in oklch, #3b82f6 10%, transparent);
  font-size: 12px;
  flex-wrap: wrap;
  flex-shrink: 0;
}
.oss-llm-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 6px 8px;
  border-radius: 8px;
  border: 1px solid color-mix(in oklch, #f59e0b 38%, transparent);
  background: color-mix(in oklch, #f59e0b 10%, transparent);
  font-size: 12px;
  flex-wrap: wrap;
  flex-shrink: 0;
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
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding-right: 4px;
  outline: none;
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
  min-height: 0;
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
  align-items: center;
  gap: 4px;
  padding: 1px 4px;
  border-radius: 6px;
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
  padding-top: 0;
  padding-left: 1px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
}
.oss-check {
  width: 12px;
  height: 12px;
  cursor: pointer;
  accent-color: #3b82f6;
}
.oss-row {
  display: flex;
  flex-direction: column;
  gap: 0;
  padding: 1px 3px;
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
  padding-top: 0;
  flex-shrink: 0;
}
.oss-status-btn {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 0 5px;
  border-radius: 999px;
  font-size: 10px;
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
  gap: 8px;
}
.oss-row-title-wrap {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex: 1 1 auto;
}
.oss-active-icon {
  display: inline-flex;
  align-items: center;
  gap: 3px;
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
  font-size: 10px;
  opacity: 0.9;
}
.oss-badge-llm {
  color: #d97706;
  border-color: color-mix(in oklch, #f59e0b 42%, transparent);
  background: color-mix(in oklch, #f59e0b 12%, transparent);
}
.oss-row-title {
  font-size: 12.5px;
  line-height: 1.3;
  font-weight: 550;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1 1 auto;
}
.oss-row-date {
  font-size: 11px;
  opacity: 0.65;
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;
}
.oss-row-sub {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: nowrap;
  overflow: hidden;
  font-size: 10.5px;
  line-height: 1.3;
  opacity: 0.82;
  min-width: 0;
}
.oss-row-sub > * {
  flex-shrink: 0;
}
.oss-row-sub > .oss-dir {
  flex-shrink: 1;
  min-width: 0;
}
.oss-gchip {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  max-width: 110px;
  padding: 0 5px;
  border-radius: 999px;
  font-size: 10px;
  line-height: 1.35;
  border: 1px solid color-mix(in oklch, var(--oss-gcolor, currentColor) 50%, transparent);
  background: color-mix(in oklch, var(--oss-gcolor, currentColor) 14%, transparent);
  white-space: nowrap;
}
.oss-gchip > span:last-child {
  overflow: hidden;
  text-overflow: ellipsis;
}
.oss-dir {
  font-family: monospace;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 150px;
}
.oss-badge {
  display: inline-flex;
  align-items: center;
  padding: 0 4px;
  border-radius: 999px;
  font-size: 9.5px;
  border: 1px solid color-mix(in oklch, currentColor 18%, transparent);
  background: color-mix(in oklch, currentColor 6%, transparent);
}
.oss-snippet {
  font-size: 11px;
  line-height: 1.3;
  opacity: 0.85;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: break-word;
}
.oss-empty {
  padding: 28px 14px;
  text-align: center;
  opacity: 0.68;
  font-size: 12.5px;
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
  gap: 0;
  padding-left: 9px;
  margin-left: 5px;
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
  gap: 5px;
  padding: 2px 6px;
  border-radius: 6px;
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  text-align: left;
  flex: 1 1 auto;
  font-size: 12px;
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
  font-size: 12px;
}
.oss-tree-hdr-sub {
  font-size: 11px;
  font-weight: 400;
  opacity: 0.65;
}
.oss-tree-count {
  margin-left: auto;
  font-size: 10.5px;
  font-weight: 500;
  opacity: 0.65;
  font-variant-numeric: tabular-nums;
}
.oss-group-card {
  border: 1px solid color-mix(in oklch, currentColor 14%, transparent);
  border-radius: 10px;
  padding: 9px 10px;
  display: flex;
  flex-direction: column;
  gap: 7px;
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
  gap: 6px;
  flex-wrap: wrap;
}
.oss-group-title-row {
  display: flex;
  align-items: center;
  gap: 7px;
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
  gap: 3px;
  padding-left: 12px;
  border-left: 2px solid color-mix(in oklch, currentColor 14%, transparent);
}
.oss-group-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 3px 5px;
  border-radius: 6px;
}
.oss-group-item:hover {
  background: color-mix(in oklch, currentColor 5%, transparent);
}
.oss-group-item-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1 1 auto;
  min-width: 0;
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  text-align: left;
  padding: 0;
}
.oss-inline-box {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 8px;
  border-radius: 8px;
  border: 1px solid color-mix(in oklch, #22c55e 40%, transparent);
  background: color-mix(in oklch, #22c55e 8%, transparent);
  flex-wrap: wrap;
  flex-shrink: 0;
}
.oss-inline-input-wrap {
  flex: 1 1 160px;
  min-width: 140px;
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
`,tt=[{id:"blue",label:"Steel",hex:"#3b82f6"},{id:"green",label:"Sage",hex:"#22c55e"},{id:"orange",label:"Copper",hex:"#f97316"},{id:"purple",label:"Iris",hex:"#8b5cf6"},{id:"pink",label:"Rose",hex:"#ec4899"},{id:"amber",label:"Amber",hex:"#eab308"}];function Bt(n){var c;return((c=tt.find(m=>m.id===n))==null?void 0:c.hex)??tt[0].hex}function Zr(n){const c=tt.findIndex(m=>m.id===n);return tt[(c+1)%tt.length].id}const Ns=pe.Ipc.define({id:"opencode-san.vlc",methods:{open:{input:Y.Schema.Struct({target:Y.Schema.String,cwd:Y.Schema.optional(Y.Schema.String)})}}}),Rs=pe.Ipc.define({id:"opencode-san.zoom",methods:{step:{input:Y.Schema.Struct({zoomIn:Y.Schema.Boolean}),output:Y.Schema.Number}}}),et=[.5,.67,.75,.8,.9,1,1.1,1.25,1.5,1.75,2,2.25,2.5,3];function Jr(n,c){if(c)return et.find(h=>h>n+.015)??et[et.length-1];for(let h=et.length-1;h>=0;h--)if(et[h]<n-.015)return et[h];return et[0]}const ei=/\.(?:mp4|mkv|webm|mov|avi|m4v|flv|wmv|mpg|mpeg|m2v|3gp|3g2|ts|m2ts|mts|ogv|vob|rm|rmvb|divx|asf|m3u|m3u8|pls|mpd)(?:[?#].*)?$/i;function Kt(n){const c=n.trim();if(!c||/\s/.test(c))return!1;if(ei.test(c))return!0;if(/^https?:\/\//i.test(c))try{const m=new URL(c),h=m.hostname.toLowerCase();if((h==="youtube.com"||h==="www.youtube.com"||h==="m.youtube.com"||h==="music.youtube.com")&&(m.pathname==="/watch"||m.pathname.startsWith("/shorts/")||m.pathname.startsWith("/live/")||m.pathname.startsWith("/embed/"))||h==="youtu.be"&&m.pathname.length>1||(h==="vimeo.com"||h==="www.vimeo.com")&&/^\/\d+/.test(m.pathname)||h==="www.twitch.tv"&&m.pathname.startsWith("/videos/")||h==="clips.twitch.tv"||(h==="dailymotion.com"||h==="www.dailymotion.com")&&m.pathname.startsWith("/video/")||h==="streamable.com"&&m.pathname.length>1||/mime=video/i.test(m.search))return!0}catch{return!1}return!1}function Os(n){return/^(?:file:\/\/|https?:\/\/|~\/|\/|\.\.?\/|[^/\s]+\/)/i.test(n.trim())}function ti(n,c){var N,w,T,H;if(!n)return;const m=n.closest("video");if(m){const Q=m.currentSrc||m.getAttribute("src")||((N=m.querySelector("source"))==null?void 0:N.getAttribute("src"))||"";if(Q.trim())return Q.trim()}const h=n.closest("a");if(h){const U=(h.dataset.localLink||h.getAttribute("href")||h.href||"").trim();if(U&&(Kt(U)||Kt(((w=h.textContent)==null?void 0:w.trim())??"")))return U}const E=n.closest("[data-local-link]");if(E){const Q=((T=E.getAttribute("data-local-link"))==null?void 0:T.trim())??"";if(Q&&Kt(Q))return Q}const K=n.closest("code");if(K){const Q=((H=K.textContent)==null?void 0:H.trim())??"";if(Q&&!Q.includes(`
`)&&Os(Q)&&Kt(Q))return Q}const x=c.trim();if(x&&!x.includes(`
`)&&Os(x)&&Kt(x))return x}const ni=Y.Schema.Struct({server:Y.Schema.String,id:Y.Schema.String}),si=Y.Schema.Struct({server:Y.Schema.String,id:Y.Schema.String,title:Y.Schema.String,directory:Y.Schema.String}),oi=Y.Schema.Struct({id:Y.Schema.String,name:Y.Schema.String,color:Y.Schema.String,updatedAt:Y.Schema.Number,sessions:Y.Schema.Array(si)}),ri=pe.Plugin.define({stores:{sessionTabs:pe.Store.global(Y.Schema.Struct({open:Y.Schema.Array(ni),activeId:Y.Schema.String}),{open:[],activeId:""}),bookmarks:pe.Store.global(Y.Schema.Struct({groups:Y.Schema.Array(oi)}),{groups:[]}),doneSessions:pe.Store.global(Y.Schema.Struct({ids:Y.Schema.Array(Y.Schema.String)}),{ids:[]}),explorer:pe.Store.global(Y.Schema.Struct({open:Y.Schema.Boolean,width:Y.Schema.Number}),{open:!0,width:360})}});function cn(n){return String(n).padStart(2,"0")}function ii(n){const c=new Map;for(const h of n){const E=new Date(h.timeUpdated||h.timeCreated),K=String(E.getFullYear()),x=K.slice(-2),N=cn(E.getMonth()+1),w=cn(E.getDate()),T=x,H=`${x}/${N}`,Q=`${x}/${N}/${w}`;let U=c.get(T);U||(U={yy:x,fullYear:K,months:new Map,count:0},c.set(T,U)),U.count++;let le=U.months.get(H);if(!le){const He=E.toLocaleDateString(void 0,{month:"short"});le={mm:N,monthName:He,days:new Map,count:0},U.months.set(H,le)}le.count++;let _e=le.days.get(Q);if(!_e){const He=E.toLocaleDateString(void 0,{weekday:"short"});_e={dd:w,weekday:He,items:[]},le.days.set(Q,_e)}_e.items.push(h)}const m=[];for(const[h,E]of c){const K=[];for(const[x,N]of E.months){const w=[];for(const[T,H]of N.days)w.push({key:T,dd:H.dd,weekday:H.weekday,items:H.items});K.push({key:x,mm:N.mm,monthName:N.monthName,days:w,count:N.count})}m.push({key:h,yy:E.yy,fullYear:E.fullYear,months:K,count:E.count})}return m}function rn(n){if(!n)return"";const c=new Date(n),m=new Date;return c.getFullYear()===m.getFullYear()&&c.getMonth()===m.getMonth()&&c.getDate()===m.getDate()?c.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):c.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function Fs(n){if(!n)return"";const c=new Date(n),m=new Date,h=c.getFullYear()===m.getFullYear();return c.toLocaleString(void 0,{month:"short",day:"numeric",...h?{}:{year:"numeric"},hour:"2-digit",minute:"2-digit"})}function an(n){return n.replace(/^\/home\/[^/]+/,"~")}function qs(n){if(!n)return"";const c=n.indexOf("/");return c>=0?n.slice(c+1):n}function ai(n,c,m){const h=c.trim().toLowerCase().split(/\s+/).filter(Boolean);if(h.length===0)return!0;const E=m?`${n.name} ${n.sessions.map(K=>K.title).join(" ")}`.toLowerCase():n.name.toLowerCase();return h.every(K=>E.includes(K))}function Us(n){return[...n].sort((c,m)=>(m.updatedAt??0)-(c.updatedAt??0))}const li=pe.Plugin.define({...ri,setup(n){n.add(pe.Style,Qr);const c=n.main(Ns),m=n.main(Rs);let h=0,E;const K=s=>{if(!s.ctrlKey||s.altKey||s.metaKey||s.target instanceof Element&&s.target.closest('[data-component="image-preview"], [data-component="diagram-preview"]'))return;const o=s.deltaMode===WheelEvent.DOM_DELTA_LINE?s.deltaY*16:s.deltaMode===WheelEvent.DOM_DELTA_PAGE?s.deltaY*window.innerHeight:s.deltaY;if(o){if(s.preventDefault(),s.stopPropagation(),Math.abs(o)>=20){h=0,clearTimeout(E),m.step({zoomIn:o<0}).catch(()=>{});return}if(h+=o,clearTimeout(E),E=setTimeout(()=>{h=0},160),Math.abs(h)>=24){const d=h<0;h=0,m.step({zoomIn:d}).catch(()=>{})}}};window.addEventListener("wheel",K,{capture:!0,passive:!1}),r.onCleanup(()=>{clearTimeout(E),window.removeEventListener("wheel",K,{capture:!0})});const x=()=>n.servers.list().find(s=>{var o;return(o=n.servers.get(s))==null?void 0:o.builtin})??"sidecar",N=r.createMemo(()=>new Set(n.stores.doneSessions.value.ids)),w=s=>N().has(s),T=(s,o)=>{s.length!==0&&n.stores.doneSessions.update(d=>{const f=new Set(d.ids);for(const b of s)o?f.add(b):f.delete(b);d.ids=[...f]})};let H=!1,Q="";r.createEffect(()=>{if(!n.layout.ready()||!n.stores.sessionTabs.ready()||n.servers.list().length===0)return;const o=n.tabs.list();if(!H){H=!0;const C=n.stores.sessionTabs.value;if(C.open.length>0){const P=new Set(o.map(A=>{var B;return(B=A.session)==null?void 0:B.id}).filter(A=>!!A)),L=x();for(const A of C.open){if(P.has(A.id))continue;const B=n.servers.get(A.server)?A.server:L;n.tabs.open({server:B,id:A.id},{focus:C.activeId===A.id})}return}}const d=[];let f="";for(const C of o)C.session&&(d.push({server:C.session.server.id,id:C.session.id}),C.active&&(f=C.session.id));const b=JSON.stringify({open:d,activeId:f});b!==Q&&(Q=b,n.stores.sessionTabs.set({open:d,activeId:f}))});const U=(s,o=!1)=>{if(s.length===0)return;const d=x();if(o){const f=new Set(s.map(b=>b.id));for(const b of n.tabs.list())b.session&&!f.has(b.session.id)&&n.tabs.close(b.key)}s.forEach((f,b)=>{const C=f.server&&n.servers.get(f.server)?f.server:d;n.tabs.open({server:C,id:f.id},{focus:b===s.length-1})})},le=r.createMemo(()=>{const s=new Set;for(const o of n.tabs.list())o.session&&s.add(o.session.id);return s}),_e=s=>{const o=le();let d=0;for(const f of s)o.has(f.id)&&d++;return d},He=s=>{const o=new Set(s.sessions.map(f=>f.id));let d=0;for(const f of n.tabs.list())f.session&&o.has(f.session.id)&&(n.tabs.close(f.key),d++);n.toast.show({variant:d>0?"success":"default",title:d>0?`Closed ${d} tab(s) from "${s.name}"`:`No open tabs in "${s.name}"`})},nt=s=>{var f,b,C,P,L;if(!s.session)return;const o=((f=n.servers.get(s.session.server.id))==null?void 0:f.data)??((b=n.servers.get(x()))==null?void 0:b.data),d=o==null?void 0:o.session.get(s.session.id);return{server:s.session.server.id,id:s.session.id,title:((C=d==null?void 0:d.title)==null?void 0:C.trim())||s.session.id,directory:((P=s.session.location)==null?void 0:P.directory)||((L=d==null?void 0:d.location)==null?void 0:L.directory)||""}},Ot=()=>{var f,b,C,P;const s=n.sessions.current();if(!s)return;const o=((f=n.servers.get(s.server.id))==null?void 0:f.data)??((b=n.servers.get(x()))==null?void 0:b.data),d=o==null?void 0:o.session.get(s.id);return{server:s.server.id,id:s.id,title:((C=d==null?void 0:d.title)==null?void 0:C.trim())||s.id,directory:s.directory||((P=d==null?void 0:d.location)==null?void 0:P.directory)||""}},Ie=()=>{const s=[],o=new Set;for(const d of n.tabs.list()){const f=nt(d);!f||o.has(f.id)||(o.add(f.id),s.push(f))}return s},Pe=s=>{if(s.length===0)return"Tab group";const o=new Set(s.map(d=>d.directory).filter(Boolean));if(o.size===1){const f=[...o][0].split("/").filter(Boolean).pop();if(f)return f}return s[0].title.slice(0,40)||"Tab group"},Ln=(s,o)=>{const d=s.trim();if(!d||o.length===0)return!1;const f=tt[n.stores.bookmarks.value.groups.length%tt.length].id,b={id:`grp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:d,color:f,updatedAt:Date.now(),sessions:o.map(C=>({...C}))};return n.stores.bookmarks.update(C=>{C.groups.unshift(b)}),n.toast.show({variant:"success",title:`Saved tab group "${b.name}"`,description:`${o.length} session${o.length===1?"":"s"}`}),!0},dn=(s,o)=>{if(o.length===0)return;let d="",f=0;n.stores.bookmarks.update(b=>{const C=b.groups.find(L=>L.id===s);if(!C)return;d=C.name;const P=new Set(C.sessions.map(L=>L.id));for(const L of o)P.has(L.id)||(C.sessions.push({...L}),P.add(L.id),f++);C.updatedAt=Date.now()}),d&&n.toast.show({variant:"success",title:`Updated "${d}"`,description:f>0?`Added ${f} session(s)`:"All selected sessions were already in this group"})},[bt,Ft]=r.createSignal(null),ge=()=>Ft(null);let st,ot,yt;const Bn=s=>{const o=Us(n.stores.bookmarks.value.groups),d=Math.min(s.x,Math.max(8,window.innerWidth-270)),f=Math.min(460,Math.round(window.innerHeight*.7)),b=Math.min(s.y,Math.max(8,window.innerHeight-f-12)),C=(B,R,S)=>{B==="dialog"&&n.dialogs.active()&&ot?ot(R,S):(B==="pane"||n.stores.explorer.value.open)&&yt?yt(R,S):(Ge("bookmarks",R),S==null||S())},P=(B,R,S)=>{const Z=new Set(R.map(te=>te.id));return[(()=>{var te=Eo();return te.firstChild,te.$$click=()=>{ge(),C(B,R,S)},e.insert(te,e.createComponent(n.ui.Icon,{name:"plus",size:"small"}),null),te})(),e.createComponent(r.Show,{get when(){return o.length>0},get children(){return[sn(),Po(),e.createComponent(r.For,{each:o,children:te=>{const z=R.length>0&&R.every(O=>te.sessions.some(j=>j.id===O.id)),V=!z&&te.sessions.some(O=>Z.has(O.id));return(()=>{var O=Mo(),j=O.firstChild,ye=j.firstChild,we=ye.nextSibling,ue=j.nextSibling;return O.$$click=()=>{dn(te.id,R),S==null||S(),ge()},e.insert(we,()=>te.name),e.insert(ue,z?"✓ ":V?"• ":"",null),e.insert(ue,()=>te.sessions.length,null),e.effect(We=>e.setStyleProperty(ye,"background",Bt(te.color))),O})()}})]}})]};if(s.source==="main"){const B=s.selectedText?s.selectedText.length>26?`${s.selectedText.slice(0,26)}…`:s.selectedText:"",R=s.videoTarget?s.videoTarget.length>30?`…${s.videoTarget.slice(-29)}`:s.videoTarget:"",S=(Z,te=0)=>{const z=document.querySelector('[data-component="timeline-search-bar"] input');z?(z.value=Z,z.dispatchEvent(new Event("input",{bubbles:!0})),z.focus(),z.select()):te<6&&requestAnimationFrame(()=>S(Z,te+1))};return(()=>{var Z=Ro(),te=Z.firstChild;return Z.$$contextmenu=z=>z.preventDefault(),e.setStyleProperty(Z,"left",`${d}px`),e.setStyleProperty(Z,"top",`${b}px`),e.insert(te,R?`Video: ${R}`:B?`Search “${B}”`:"Main pane"),e.insert(Z,e.createComponent(r.Show,{get when(){return s.videoTarget},children:z=>[(()=>{var V=Oo(),O=V.firstChild,j=O.firstChild;return V.$$click=()=>{const ye=z(),we=s.cwd;ge(),c.open({target:ye,cwd:we}).catch(ue=>{n.toast.show({variant:"error",title:"Failed to open in VLC",description:ue instanceof Error?ue.message:String(ue)})})},e.insert(O,e.createComponent(n.ui.Icon,{name:"outline-video",size:"small"}),j),V})(),(()=>{var V=Fo(),O=V.firstChild,j=O.firstChild;return V.$$click=()=>{n.system.copy(z()),ge()},e.insert(O,e.createComponent(n.ui.Icon,{name:"copy",size:"small"}),j),V})(),e.createComponent(r.Show,{get when(){return s.inMainPane},get children(){return sn()}})]}),null),e.insert(Z,e.createComponent(r.Show,{get when(){return s.inMainPane},get children(){return[e.createComponent(r.Show,{get when(){return s.hasCurrentSession},get children(){var z=zo(),V=z.firstChild,O=V.firstChild;return z.$$click=()=>{const j=s.selectedText;ge(),n.commands.run("session.search"),j&&requestAnimationFrame(()=>S(j))},e.insert(V,e.createComponent(n.ui.Icon,{name:"magnifying-glass",size:"small"}),O),z}}),(()=>{var z=Lo(),V=z.firstChild,O=V.firstChild;return z.$$click=()=>{const j=s.selectedText;ge(),Ge("sessions",void 0,j||void 0)},e.insert(V,e.createComponent(n.ui.Icon,{name:"magnifying-glass",size:"small"}),O),z})(),e.createComponent(r.Show,{get when(){return s.hasCurrentSession},get children(){var z=Bo(),V=z.firstChild,O=V.firstChild;return z.$$click=()=>{const j=s.selectedText;ge(),pn(void 0,j||void 0)},e.insert(V,e.createComponent(n.ui.Icon,{name:"comment",size:"small"}),O),z}}),e.createComponent(r.Show,{get when(){return s.currentSession},children:z=>[sn(),e.memo(()=>P("main",[z()]))]})]}}),null),e.insert(Z,e.createComponent(r.Show,{get when(){return s.selectedText},get children(){return[e.createComponent(r.Show,{get when(){return s.inMainPane},get children(){return sn()}}),(()=>{var z=Ko(),V=z.firstChild,O=V.firstChild;return z.$$click=()=>{const j=s.selectedMarkdown||s.selectedText;n.system.copy(j),ge()},e.insert(V,e.createComponent(n.ui.Icon,{name:"code",size:"small"}),O),z})(),(()=>{var z=No(),V=z.firstChild,O=V.firstChild;return z.$$click=()=>{n.system.copy(s.selectedText),ge()},e.insert(V,e.createComponent(n.ui.Icon,{name:"copy",size:"small"}),O),z})()]}}),null),Z})()}const L=s.sessions.length,A=s.sessions.every(B=>w(B.id));return(()=>{var B=Ho(),R=B.firstChild,S=R.firstChild,Z=S.nextSibling;Z.nextSibling;var te=R.nextSibling,z=te.nextSibling,V=z.firstChild;return B.$$contextmenu=O=>O.preventDefault(),e.setStyleProperty(B,"left",`${d}px`),e.setStyleProperty(B,"top",`${b}px`),e.insert(R,L,S),e.insert(R,L===1?"session":"sessions",Z),e.insert(B,()=>P(s.source,s.sessions,s.onDone),te),e.insert(B,e.createComponent(r.Show,{get when(){return s.showOpenAction},get children(){var O=qo(),j=O.firstChild;return j.firstChild,O.$$click=()=>{var ye;U(s.sessions,!1),(ye=s.onDone)==null||ye.call(s),ge()},e.insert(j,L>1?`${L} sessions`:"session",null),O}}),z),e.insert(B,e.createComponent(r.Show,{get when(){return e.memo(()=>!!(s.showCloseTabsAction&&s.tabKeys))()&&s.tabKeys.length>0},get children(){var O=Uo(),j=O.firstChild,ye=j.firstChild,we=ye.nextSibling;return we.nextSibling,O.$$click=()=>{var ue;for(const We of s.tabKeys??[])n.tabs.close(We);(ue=s.onDone)==null||ue.call(s),ge()},e.insert(j,()=>s.tabKeys.length,we),O}}),z),z.$$click=()=>{T(s.sessions.map(O=>O.id),!A),ge()},e.insert(V,A?"Mark as To be continued":"Mark as Done"),B})()},[je,rt]=r.createSignal(new Set);let wt;r.createEffect(()=>{const s=je();document.querySelectorAll("[data-titlebar-tab-slot][data-tab-key]").forEach(d=>{const f=d.dataset.tabKey;f&&s.has(f)?d.setAttribute("data-oss-tab-selected","true"):d.removeAttribute("data-oss-tab-selected")})});const Kn=s=>{var d;const o=s.target;bt()&&!((d=o==null?void 0:o.closest)!=null&&d.call(o,".oss-ctx-menu"))&&ge()},Nn=s=>{var b,C,P;if(s.button!==0)return;const o=s.target,d=(b=o==null?void 0:o.closest)==null?void 0:b.call(o,"[data-titlebar-tab-slot][data-tab-key]");if(!d){je().size>0&&!((C=o==null?void 0:o.closest)!=null&&C.call(o,".oss-ctx-menu"))&&rt(new Set);return}const f=d.dataset.tabKey;if(f)if(s.ctrlKey||s.metaKey)s.preventDefault(),s.stopPropagation(),rt(L=>{const A=new Set(L);return A.has(f)?A.delete(f):A.add(f),A}),wt=f;else if(s.shiftKey){s.preventDefault(),s.stopPropagation();const L=n.tabs.list().map(S=>S.key),A=wt??((P=n.tabs.list().find(S=>S.active))==null?void 0:P.key)??f,B=L.indexOf(A),R=L.indexOf(f);if(B!==-1&&R!==-1){const[S,Z]=B<=R?[B,R]:[R,B];rt(new Set(L.slice(S,Z+1)))}else rt(new Set([f]));wt=f}else je().size>0&&rt(new Set),wt=f},Rn=s=>{var B;const o=s.target,d=(B=o==null?void 0:o.closest)==null?void 0:B.call(o,"[data-titlebar-tab-slot][data-tab-key]");if(!d)return;const f=d.dataset.tabKey;if(!f)return;const b=je(),C=b.size>0&&b.has(f)?[...b]:s.ctrlKey||s.metaKey||s.shiftKey?[f]:[];if(C.length===0)return;const P=new Map(n.tabs.list().map(R=>[R.key,R])),L=[],A=[];for(const R of C){const S=P.get(R),Z=S?nt(S):void 0;Z&&(L.push(Z),A.push(R))}L.length!==0&&(s.preventDefault(),s.stopPropagation(),Ft({x:s.clientX,y:s.clientY,source:"tabbar",sessions:L,tabKeys:A,showCloseTabsAction:!0,onDone:()=>rt(new Set)}))},On=s=>{var R,S;if(s.defaultPrevented)return;const o=s.target;if(!o||o.closest('.oss-ctx-menu, .oss-explorer-aside, [data-slot="dialog-content"], [data-corvu-menu-content], [role="menu"], [data-component="terminal"], #browser-panel')||o.isContentEditable||o.closest('input, textarea, select, [contenteditable="true"], [contenteditable=""]'))return;const d=window.getSelection(),f=((R=d==null?void 0:d.toString())==null?void 0:R.trim())??"",b=ti(o,f),C=!!o.closest("main"),P=!!o.closest("#review-panel");if(!C&&!(P&&(b||f))||!b&&!f&&o.closest("img, video, a[href]"))return;const L=f?Ao(d):"",A=Ot(),B=(S=n.sessions.current())==null?void 0:S.directory;s.preventDefault(),s.stopPropagation(),Ft({x:s.clientX,y:s.clientY,source:"main",selectedText:f,selectedMarkdown:L,hasCurrentSession:!!A,currentSession:A,videoTarget:b,cwd:B,inMainPane:C})},Fn=s=>{s.key==="Escape"&&bt()&&ge()};document.addEventListener("pointerdown",Kn,!0),document.addEventListener("click",Nn,!0),document.addEventListener("contextmenu",Rn,!0),document.addEventListener("contextmenu",On,!1),document.addEventListener("keydown",Fn,!0),r.onCleanup(()=>{document.removeEventListener("pointerdown",Kn,!0),document.removeEventListener("click",Nn,!0),document.removeEventListener("contextmenu",Rn,!0),document.removeEventListener("contextmenu",On,!1),document.removeEventListener("keydown",Fn,!0)});function qn(s){var cs,ds,ps;const o=n.ui,d=s.variant==="dialog",f=()=>{var t;return(t=n.sessions.current())==null?void 0:t.directory},[b,C]=r.createSignal(s.initialView??"sessions"),[P,L]=r.createSignal(s.initialQuery??""),[A,B]=r.createSignal(""),[R,S]=r.createSignal(!1),[Z,te]=r.createSignal(!1),[z,V]=r.createSignal(!1),[O,j]=r.createSignal("tbc"),[ye,we]=r.createSignal(500),[ue,We]=r.createSignal(null),[it,Ye]=r.createSignal(!0),[ke,kt]=r.createSignal(!1),[Ht,re]=r.createSignal(!1),[oe,Me]=r.createSignal(null),[Re,Ce]=r.createSignal(null),[Te,Oe]=r.createSignal(void 0),[Be,ie]=r.createSignal(void 0),[Fe,Ct]=r.createSignal(void 0),[G,ne]=r.createSignal(new Set),[mn,xt]=r.createSignal(void 0),[$t,Gn]=r.createSignal(!1),[Wn,Yn]=r.createSignal(!1),[Vn,fn]=r.createSignal([]),[to,no]=r.createSignal(0),[so,Ve]=r.createSignal({}),[hn,Xn]=r.createSignal("auto"),[Qn,St]=r.createSignal(s.initialBookmarkDraft&&s.initialBookmarkDraft.length>0?{sessions:s.initialBookmarkDraft}:null),[gn,Zn]=r.createSignal(s.initialBookmarkDraft&&s.initialBookmarkDraft.length>0?Pe(s.initialBookmarkDraft):""),[Jn,at]=r.createSignal(null),[vn,bn]=r.createSignal("");let ve,q,_t,Xe=null,jt=0,Gt=0;const oo=()=>{queueMicrotask(()=>{const t=_t==null?void 0:_t.querySelector("input");t==null||t.focus({preventScroll:!0}),t==null||t.select()})},lt=(t,i)=>{if(t.length===0){n.toast.show({variant:"default",title:"No sessions selected to bookmark"});return}Zn(Pe(t)),St({sessions:t,onSaved:i}),oo()};(cs=s.registerInlineTrigger)==null||cs.call(s,lt),r.onCleanup(()=>{d&&ot===lt?ot=void 0:!d&&yt===lt&&(yt=void 0)});const es=r.createMemo(()=>{var l;const t=n.servers.get(x()),i=t==null?void 0:t.data,v=new Set,k=new Set;if(i){for(const p of i.session.active())v.add(i.session.root(p));for(const p of i.session.permission.sessions())k.add(i.session.root(p));for(const p of i.session.form.sessions())k.add(i.session.root(p))}const a=new Set;let u;for(const p of n.tabs.list()){const $=(l=p.session)==null?void 0:l.id;if(!$)continue;const D=i?i.session.root($):$;a.add(D),p.active&&(u=D)}return{runningRoots:v,attentionRoots:k,openTabs:a,focusedSessionId:u}}),ts=t=>{const i=es();return i.attentionRoots.has(t)?"attention":i.runningRoots.has(t)?"running":i.focusedSessionId===t?"focused":i.openTabs.has(t)?"open":"idle"},ze=r.createMemo(()=>{var t;return((t=ue())==null?void 0:t.items)??[]}),Wt=r.createMemo(()=>ii(ze())),Yt=r.createMemo(()=>Us(n.stores.bookmarks.value.groups)),ro=r.createMemo(()=>{const t=new Map;for(const i of ze())t.set(i.sessionId,i.timeUpdated||i.timeCreated||0);return t}),ns=t=>{var l,p,$,D,F;const i=ro(),v=x(),k=(l=n.servers.get(v))==null?void 0:l.data,a=($=((p=n.servers.get(t.server))==null?void 0:p.data)??k)==null?void 0:$.session.get(t.id),u=((D=a==null?void 0:a.time)==null?void 0:D.updated)??((F=a==null?void 0:a.time)==null?void 0:F.created)??0;return Math.max(u,i.get(t.id)??0)},io=t=>t.map((i,v)=>({s:i,idx:v,ts:ns(i)})).sort((i,v)=>v.ts!==i.ts?v.ts-i.ts:v.idx-i.idx).map(i=>i.s),ao=r.createMemo(()=>{const t=new Map;for(const i of Yt())for(const v of i.sessions){const k=t.get(v.id)??[];k.push({id:i.id,name:i.name,color:i.color}),t.set(v.id,k)}return t}),ss=t=>e.createComponent(r.For,{get each(){return ao().get(t.sessionId)??[]},children:i=>(()=>{var v=jo(),k=v.firstChild,a=k.nextSibling;return e.insert(a,()=>i.name),e.effect(u=>{var l=Bt(i.color),p=`Tab group: ${i.name}`,$=Bt(i.color);return l!==u.e&&e.setStyleProperty(v,"--oss-gcolor",u.e=l),p!==u.t&&e.setAttribute(v,"title",u.t=p),$!==u.a&&e.setStyleProperty(k,"background",u.a=$),u},{e:void 0,t:void 0,a:void 0}),v})()}),Vt=r.createMemo(()=>Yt().filter(t=>ai(t,A(),R()))),ct=()=>{const t=Vt(),i=Fe();return(i?t.find(v=>v.id===i):void 0)??t[0]};let Xt;r.createEffect(()=>{if(d)return;const t=es().focusedSessionId;if(!t){Xt=void 0;return}if(Xt===t)return;const i=ze().find($=>$.sessionId===t);if(!i)return;Xt=t;const v=new Date(i.timeUpdated||i.timeCreated),k=String(v.getFullYear()).slice(-2),a=cn(v.getMonth()+1),u=cn(v.getDate()),l=[k,`${k}/${a}`,`${k}/${a}/${u}`];Ve($=>{const D={...$};for(const F of l)D[F]=!0;return D}),Oe(t),ie(`ses:${t}`);const p=$=>{const D=q==null?void 0:q.querySelector(`[data-nav-id="ses:${t}"]`);D?D.scrollIntoView({block:"nearest"}):$<5&&requestAnimationFrame(()=>p($+1))};requestAnimationFrame(()=>p(0))});const me=r.createMemo(()=>{var k;const t=x(),i=(k=n.servers.get(t))==null?void 0:k.data,v=[];for(const a of n.tabs.list()){const u=nt(a);if(!u)continue;const l=i==null?void 0:i.session.get(u.id),p=l==null?void 0:l.model,$=p?`${p.providerID}/${p.id}`:"";v.push({tabKey:a.key,session:u,active:a.active,lastModel:$})}return v}),lo=r.createMemo(()=>{const t=new Set,i=Wt();if(i.length===0)return t;const v=i[0];if(t.add(v.key),v.months.length>0){const k=v.months[0];t.add(k.key);for(const a of k.days.slice(0,2))t.add(a.key)}return t}),xe=t=>{const i=so()[t];if(i!==void 0)return i;if(P().trim().length>0||oe()!==null)return!0;const v=hn();return v==="expanded"?!0:v==="collapsed"?!1:lo().has(t)},Qt=t=>{const i=!xe(t);Ve(v=>({...v,[t]:i}))},Qe=r.createMemo(()=>{const t=[];for(const i of Wt())if(xe(i.key)){for(const v of i.months)if(xe(v.key))for(const k of v.days)xe(k.key)&&t.push(...k.items)}return t}),dt=r.createMemo(()=>{const t=Te(),i=Qe();return(t?i.find(v=>v.sessionId===t):void 0)??i[0]??ze()[0]}),yn=r.createMemo(()=>{const t=G(),i=x();return b()==="openTabs"?me().filter(v=>t.has(v.session.id)).map(v=>v.session):ze().filter(v=>t.has(v.sessionId)).map(v=>({server:i,id:v.sessionId,title:v.title,directory:v.directory}))}),pt=(t,i=!1)=>{const v=b()==="openTabs"?me().map(a=>a.session.id):Qe().map(a=>a.sessionId),k=mn();if(i&&k&&k!==t){const a=v.indexOf(k),u=v.indexOf(t);if(a!==-1&&u!==-1){const[l,p]=a<=u?[a,u]:[u,a];ne($=>{const D=new Set($);for(const F of v.slice(l,p+1))D.add(F);return D}),xt(t);return}}ne(a=>{const u=new Set(a);return u.has(t)?u.delete(t):u.add(t),u}),xt(t)},It=t=>{t.length!==0&&ne(i=>{const v=new Set(i);if(t.every(a=>v.has(a)))for(const a of t)v.delete(a);else for(const a of t)v.add(a);return v})},os=async(t,i,v,k,a,u,l)=>{var $;const p=++jt;Ye(!0),Ce(null);try{const D=f(),F=u?[...u.reasons.keys()]:k==="done"?a:void 0,se=!u&&k==="tbc"?a:void 0,ee=await n.client.rpc(Je).search({query:t,directory:i&&D?D:void 0,includeArchived:v,onlySessionIds:F,excludeSessionIds:se,limit:l,offset:0});if(p!==jt)return;We(ee),(!Te()||!ee.items.some(g=>g.sessionId===Te()))&&Oe(($=ee.items[0])==null?void 0:$.sessionId)}catch(D){if(p!==jt)return;Ce(D instanceof Error?D.message:String(D))}finally{p===jt&&Ye(!1)}};let wn;r.createEffect(()=>{const t=P(),i=Z(),v=z(),k=O(),a=n.stores.doneSessions.value.ids,u=oe(),l=ye();n.tabs.list().length,clearTimeout(wn),wn=setTimeout(()=>{os(t,i,v,k,a,u,l)},t?110:0)}),r.onCleanup(()=>clearTimeout(wn));let kn=!1;r.createEffect(()=>{const t=$t(),i=dt();if(to(),!t||!i||b()!=="sessions"){fn([]);return}const v=kn;kn=!1;const k=++Gt;Yn(!0),(v?n.client.rpc(Je).refresh({}):Promise.resolve(null)).then(()=>n.client.rpc(Je).prompts({sessionId:i.sessionId})).then(a=>{if(k!==Gt)return;fn(a.prompts)}).catch(a=>{k===Gt&&(fn([]),Ce(a instanceof Error?a.message:String(a)))}).finally(()=>{k===Gt&&Yn(!1)})});const co=()=>{kn=!0,no(t=>t+1)},Cn=t=>{var v;const i=t??dt();i&&(U([{id:i.sessionId}]),(v=s.onRequestClose)==null||v.call(s))},xn=()=>{var i;const t=yn();t.length!==0&&(U(t),d||ne(new Set),(i=s.onRequestClose)==null||i.call(s))},$n=()=>{const t=yn();t.length!==0&&lt(t,()=>ne(new Set))},Sn=async()=>{kt(!0),Ce(null);try{await n.client.rpc(Je).refresh({}),Xt=void 0,await os(P(),Z(),z(),O(),n.stores.doneSessions.value.ids,oe(),ye())}catch(t){Ce(t instanceof Error?t.message:String(t))}finally{kt(!1)}};(ds=s.registerRefresh)==null||ds.call(s,Sn),r.createEffect(()=>{var t;return(t=s.onRefreshingChange)==null?void 0:t.call(s,ke())}),r.onCleanup(()=>{var t;return(t=s.onRefreshingChange)==null?void 0:t.call(s,!1)});const rs=async()=>{re(!0),Ce(null);try{const t=f(),i=await n.client.rpc(Je).findUnfinished({excludeSessionIds:n.stores.doneSessions.value.ids,directory:Z()&&t?t:void 0,includeArchived:z(),limit:120}),v=new Map;for(const k of i.matches)v.set(k.sessionId,k.reason);Me({scanned:i.scanned,model:i.model,reasons:v}),C("sessions")}catch(t){Ce(t instanceof Error?t.message:String(t))}finally{re(!1)}},_n=(t,i,v)=>{t.preventDefault(),t.stopPropagation();const k=G();let a,u;k.size>0&&k.has(i.id)?(a=yn(),b()==="openTabs"&&(u=me().filter(l=>k.has(l.session.id)).map(l=>l.tabKey))):(a=[i],v&&(u=[v])),Ft({x:t.clientX,y:t.clientY,source:d?"dialog":"pane",sessions:a,tabKeys:u,showOpenAction:b()==="sessions",showCloseTabsAction:b()==="openTabs",onDone:()=>ne(new Set)})},is=r.createMemo(()=>{const t=[];for(const i of Wt()){const v=`node:${i.key}`,k=i.months.flatMap(u=>u.days.flatMap(l=>l.items.map(p=>p.sessionId))),a=i.months[0]?`node:${i.months[0].key}`:void 0;if(t.push({navId:v,kind:"node",nodeKey:i.key,parentNavId:void 0,firstChildNavId:a,sessionIds:k}),!!xe(i.key))for(const u of i.months){const l=`node:${u.key}`,p=u.days.flatMap(D=>D.items.map(F=>F.sessionId)),$=u.days[0]?`node:${u.days[0].key}`:void 0;if(t.push({navId:l,kind:"node",nodeKey:u.key,parentNavId:v,firstChildNavId:$,sessionIds:p}),!!xe(u.key))for(const D of u.days){const F=`node:${D.key}`,se=D.items.map(g=>g.sessionId),ee=D.items[0]?`ses:${D.items[0].sessionId}`:void 0;if(t.push({navId:F,kind:"node",nodeKey:D.key,parentNavId:l,firstChildNavId:ee,sessionIds:se}),!!xe(D.key))for(const g of D.items)t.push({navId:`ses:${g.sessionId}`,kind:"session",sessionId:g.sessionId,parentNavId:F,sessionIds:[g.sessionId]})}}}return t}),Zt=r.createMemo(()=>new Map(is().map(t=>[t.navId,t]))),Jt=r.createMemo(()=>b()==="sessions"?is().map(t=>t.navId):b()==="openTabs"?me().map(t=>`ses:${t.session.id}`):b()==="bookmarks"?Vt().map(t=>`grp:${t.id}`):[]),Ze=t=>{var i;ie(t),t.startsWith("ses:")?Oe(t.slice(4)):t.startsWith("grp:")&&Ct(t.slice(4)),(i=q==null?void 0:q.querySelector(`[data-nav-id="${t}"]`))==null||i.scrollIntoView({block:"nearest"})},ut=()=>{const t=Be(),i=Jt();if(t&&i.includes(t))return t;if(b()==="bookmarks"){const k=Fe();return k&&i.includes(`grp:${k}`)?`grp:${k}`:void 0}const v=Te();return v&&i.includes(`ses:${v}`)?`ses:${v}`:void 0},po=t=>{if(!q)return;const i=q.getBoundingClientRect(),k=Array.from(q.querySelectorAll("[data-nav-id]")).filter(p=>{const $=p.getBoundingClientRect();return $.bottom>i.top+6&&$.top<i.bottom-6});if(k.length===0)return;const a=k.filter(p=>{const $=p.getBoundingClientRect();return $.top>=i.top-2&&$.bottom<=i.bottom+2}),u=a.length>0?a:k,l=t==="first"?u[0]:u[u.length-1];return(l==null?void 0:l.getAttribute("data-nav-id"))??void 0},as=t=>{if(!t||!q)return!1;const i=q.querySelector(`[data-nav-id="${t}"]`);if(!i)return!1;const v=q.getBoundingClientRect(),k=i.getBoundingClientRect();return k.bottom>v.top+4&&k.top<v.bottom-4},ls=t=>{const i=Jt();if(i.length===0)return;const v=document.activeElement;v&&(v.tagName==="INPUT"||v.tagName==="TEXTAREA")&&(q==null||q.focus({preventScroll:!0}));const k=ut(),a=t>0&&Xe==="down"||t>0&&!as(k)?"first":t<0&&Xe==="up"||t<0&&!as(k)?"last":null;if(Xe=null,a){const p=po(a);if(p){Ze(p);return}}const u=k?i.indexOf(k):-1,l=u===-1?t>0?0:i.length-1:(u+t+i.length)%i.length;Ze(i[l])},In=t=>{var u,l,p,$,D,F,se,ee;const i=t.target,v=(i==null?void 0:i.tagName)==="INPUT"&&i.type!=="checkbox"&&i.type!=="button",k=(i==null?void 0:i.tagName)==="TEXTAREA",a=v||k;if(t.key==="Escape"){if(bt()){t.preventDefault(),t.stopPropagation(),ge();return}if(Qn()){t.preventDefault(),t.stopPropagation(),St(null);return}if(Jn()){t.preventDefault(),t.stopPropagation(),at(null);return}if(b()==="bookmarks"&&A().trim().length>0){t.preventDefault(),t.stopPropagation(),B("");return}if(P().trim().length>0){t.preventDefault(),t.stopPropagation(),L("");return}return}if(!((u=i==null?void 0:i.closest)!=null&&u.call(i,".oss-inline-box"))){if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="f"){t.preventDefault(),t.stopPropagation();const g=ve==null?void 0:ve.querySelector(".oss-search-wrap input");g==null||g.focus(),g==null||g.select();return}if(t.ctrlKey&&!t.altKey&&!t.metaKey&&t.key==="Tab"){t.preventDefault(),t.stopPropagation(),(l=t.stopImmediatePropagation)==null||l.call(t);const g=["sessions","openTabs","bookmarks"],y=g.indexOf(b()),_=g[(y+(t.shiftKey?-1:1)+g.length)%g.length];ne(new Set),C(_),queueMicrotask(()=>{if(!ve)return;const J=document.activeElement;(!J||!ve.contains(J))&&(q??ve).focus({preventScroll:!0})});return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="r"){t.preventDefault(),t.stopPropagation(),Sn();return}if(t.altKey&&!t.ctrlKey&&!t.metaKey){const g=t.key.toLowerCase();if(g==="1"){t.preventDefault(),t.stopPropagation(),ne(new Set),C("sessions");return}if(g==="2"){t.preventDefault(),t.stopPropagation(),ne(new Set),C("openTabs");return}if(g==="3"){t.preventDefault(),t.stopPropagation(),ne(new Set),C("bookmarks");return}if(g==="w"){t.preventDefault(),t.stopPropagation(),ne(new Set),C(y=>y==="sessions"?"openTabs":y==="openTabs"?"bookmarks":"sessions");return}if(g==="b"){t.preventDefault(),t.stopPropagation(),lt(Ie());return}if(g==="u"){t.preventDefault(),t.stopPropagation(),oe()?Me(null):rs();return}if(g==="l"&&b()==="sessions"){(((p=ue())==null?void 0:p.total)??0)>ze().length&&(t.preventDefault(),t.stopPropagation(),we(y=>y+500));return}if(g==="s"){t.preventDefault(),t.stopPropagation(),j(y=>y==="tbc"?"all":y==="all"?"done":"tbc");return}if(g==="p"&&f()){t.preventDefault(),t.stopPropagation(),te(y=>!y);return}if(g==="h"){t.preventDefault(),t.stopPropagation(),V(y=>!y);return}if(g==="e"){t.preventDefault(),t.stopPropagation(),Ve({}),Xn(y=>y==="expanded"?"collapsed":"expanded");return}if(g==="i"&&b()==="sessions"){if(t.preventDefault(),t.stopPropagation(),d)Gn(y=>!y);else{const y=dt();y&&pn({id:y.sessionId,title:y.title,directory:y.directory})}return}if(g==="g"&&G().size>0){t.preventDefault(),t.stopPropagation(),$n();return}if(g==="m"&&G().size>0){t.preventDefault(),t.stopPropagation(),T([...G()],!0),ne(new Set);return}if(g==="t"&&G().size>0){t.preventDefault(),t.stopPropagation(),T([...G()],!1),ne(new Set);return}if(g==="c"){if(b()==="bookmarks"){const y=ct();y&&(t.preventDefault(),t.stopPropagation(),He(y));return}if(b()==="openTabs"&&G().size>0){t.preventDefault(),t.stopPropagation();const y=G();for(const _ of me())y.has(_.session.id)&&n.tabs.close(_.tabKey);ne(new Set);return}}if((g==="="||g==="+")&&b()==="bookmarks"){const y=ct();y&&(t.preventDefault(),t.stopPropagation(),dn(y.id,Ie()));return}if(g==="0"&&G().size>0){t.preventDefault(),t.stopPropagation(),ne(new Set);return}}if(t.key==="F2"&&b()==="bookmarks"){const g=ct();g&&(t.preventDefault(),t.stopPropagation(),at(g.id),bn(g.name));return}if(t.key==="Delete"&&!a&&b()==="bookmarks"){const g=ct();g&&(t.preventDefault(),t.stopPropagation(),n.stores.bookmarks.update(y=>{y.groups=y.groups.filter(_=>_.id!==g.id)}));return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="a"&&!a){const g=b()==="sessions"?Qe().map(y=>y.sessionId):b()==="openTabs"?me().map(y=>y.session.id):[];g.length>0&&(t.preventDefault(),t.stopPropagation(),It(g));return}if(t.key==="ArrowLeft"&&!a&&b()==="sessions"){const g=ut(),y=g?Zt().get(g):void 0;if(!y)return;t.preventDefault(),t.stopPropagation(),y.kind==="node"&&y.nodeKey&&xe(y.nodeKey)?Ve(_=>({..._,[y.nodeKey]:!1})):y.parentNavId&&Ze(y.parentNavId);return}if(t.key==="ArrowRight"&&!a&&b()==="sessions"){const g=ut(),y=g?Zt().get(g):void 0;if(!y)return;t.preventDefault(),t.stopPropagation(),y.kind==="node"&&y.nodeKey&&(xe(y.nodeKey)?y.firstChildNavId&&Ze(y.firstChildNavId):Ve(_=>({..._,[y.nodeKey]:!0})));return}if(t.key==="PageDown"){if(q){t.preventDefault(),t.stopPropagation();const g=Math.max(100,q.clientHeight-40);q.scrollTop=Math.min(q.scrollHeight-q.clientHeight,q.scrollTop+g),Xe="down";const y=document.activeElement;y&&(y.tagName==="INPUT"||y.tagName==="TEXTAREA")&&q.focus({preventScroll:!0})}return}if(t.key==="PageUp"){if(q){t.preventDefault(),t.stopPropagation();const g=Math.max(100,q.clientHeight-40);q.scrollTop=Math.max(0,q.scrollTop-g),Xe="up";const y=document.activeElement;y&&(y.tagName==="INPUT"||y.tagName==="TEXTAREA")&&q.focus({preventScroll:!0})}return}if(t.key==="ArrowDown"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="n"){t.preventDefault(),t.stopPropagation(),ls(1);return}if(t.key==="ArrowUp"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="p"){t.preventDefault(),t.stopPropagation(),ls(-1);return}if(t.key==="Home"&&!a){const g=Jt();g.length>0&&(t.preventDefault(),t.stopPropagation(),Xe=null,Ze(g[0]));return}if(t.key==="End"&&!a){const g=Jt();g.length>0&&(t.preventDefault(),t.stopPropagation(),Xe=null,Ze(g[g.length-1]));return}if(t.code==="Space"&&(!a||t.ctrlKey||t.metaKey)){if(b()==="sessions"){const g=ut(),y=g?Zt().get(g):void 0;if((y==null?void 0:y.kind)==="node"){t.preventDefault(),t.stopPropagation(),It(y.sessionIds);return}const _=(y==null?void 0:y.sessionId)??Te()??(($=Qe()[0])==null?void 0:$.sessionId);_&&(t.preventDefault(),t.stopPropagation(),pt(_,t.shiftKey));return}if(b()==="openTabs"){const g=ut(),y=g!=null&&g.startsWith("ses:")?g.slice(4):Te()??((D=me()[0])==null?void 0:D.session.id);y&&(t.preventDefault(),t.stopPropagation(),pt(y,t.shiftKey))}return}if(t.key==="Enter"&&!t.isComposing){if(t.preventDefault(),t.stopPropagation(),b()==="bookmarks"){const g=ct();g&&(U(g.sessions,t.shiftKey),(F=s.onRequestClose)==null||F.call(s));return}if(b()==="sessions"){const g=ut(),y=g?Zt().get(g):void 0;if((y==null?void 0:y.kind)==="node"&&y.nodeKey&&G().size===0){Qt(y.nodeKey);return}}if(G().size>0)xn();else if(b()==="openTabs"){const g=Te()??((se=me()[0])==null?void 0:se.session.id),y=me().find(_=>_.session.id===g);y&&(n.tabs.focus(y.tabKey),(ee=s.onRequestClose)==null||ee.call(s))}else Cn()}}};if(d){document.addEventListener("keydown",In,!0),r.onCleanup(()=>document.removeEventListener("keydown",In,!0));const t=()=>{if(!ve||!ve.isConnected)return!1;const k=ve.closest("[data-dialog-layer]");if(!k)return!1;const a=document.querySelectorAll("[data-dialog-layer]");return a.length>0&&a[a.length-1]===k},i=k=>{if(!t())return;const a=ve==null?void 0:ve.closest('[data-slot="dialog-content"]');if(!a)return;const u=k.target;u instanceof Node&&(a.contains(u)||u instanceof Element&&u.closest(".oss-ctx-menu"))||(k.stopImmediatePropagation(),queueMicrotask(()=>{if(!t())return;const l=(q&&q.isConnected?q:ve)??a.querySelector("input, button");l==null||l.focus({preventScroll:!0})}))},v=k=>{t()&&(k.preventDefault(),k.stopImmediatePropagation())};document.addEventListener("focusin",i,!0),document.addEventListener("interactOutside.focusOutside",v,!0),r.onCleanup(()=>{document.removeEventListener("focusin",i,!0),document.removeEventListener("interactOutside.focusOutside",v,!0)})}return(ps=s.renderFooterActions)==null||ps.call(s,{viewMode:b,checkedCount:()=>G().size,selectedItem:dt,showPrompts:$t,togglePrompts:()=>Gn(t=>!t),openSelected:()=>Cn(),openChecked:xn}),(()=>{var t=ur(),i=t.firstChild,v=i.firstChild;e.addEventListener(t,"keydown",d?void 0:In,!0);var k=ve;return typeof k=="function"?e.use(k,t):ve=t,e.className(t,d?"oss-root":"oss-pane-root"),e.insert(v,e.createComponent(o.Button,{size:"small",get variant(){return b()==="sessions"?"contrast":"ghost"},icon:"calendar",onClick:()=>{ne(new Set),C("sessions")},get children(){return[d?"Sessions (YY/MM/DD)":"Sessions",Go()]}}),null),e.insert(v,e.createComponent(o.Button,{size:"small",get variant(){return b()==="openTabs"?"contrast":"ghost"},icon:"sessions-stack",onClick:()=>{ne(new Set),C("openTabs")},get children(){return[e.memo(()=>d?`Open tabs (${me().length})`:`Open (${me().length})`),Wo()]}}),null),e.insert(v,e.createComponent(o.Button,{size:"small",get variant(){return b()==="bookmarks"?"contrast":"ghost"},icon:"pin",onClick:()=>{ne(new Set),C("bookmarks")},get children(){return[e.memo(()=>`Labels (${Yt().length})`),Yo()]}}),null),e.insert(i,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"plus",onClick:()=>lt(Ie()),get children(){return[e.memo(()=>d?`Bookmark all open (${Ie().length})`:`Bookmark (${Ie().length})`),Vo()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return Qn()},children:a=>(()=>{var u=mr(),l=u.firstChild,p=l.firstChild,$=p.nextSibling;$.nextSibling;var D=l.nextSibling,F=_t;return typeof F=="function"?e.use(F,u):_t=u,e.insert(l,()=>a().sessions.length,$),e.insert(D,e.createComponent(o.TextInput,{label:"Tab group name",placeholder:"Group name (e.g. vedAH-svara)",get value(){return gn()},onInput:Zn,onSubmit:se=>{var ee,g;Ln(se,a().sessions)&&((g=(ee=a()).onSaved)==null||g.call(ee),St(null))},autofocus:!0})),e.insert(u,e.createComponent(o.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!gn().trim()},onClick:()=>{var se,ee;Ln(gn(),a().sessions)&&((ee=(se=a()).onSaved)==null||ee.call(se),St(null))},get children(){return["Save",vt()]}}),null),e.insert(u,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>St(null),get children(){return["Cancel",Lt()]}}),null),u})()}),null),e.insert(t,e.createComponent(r.Show,{get when(){return b()==="sessions"},get children(){return[(()=>{var a=tr(),u=a.firstChild,l=u.nextSibling;return e.insert(u,e.createComponent(o.TextInput,{label:"Search sessions and prompts",placeholder:d?"Search titles, prompts, folder, or ses_... ID (Ctrl+F)":"Search titles & prompts… (Ctrl+F)",type:"search",get value(){return P()},onInput:p=>{Ve({}),we(500),L(p)},autofocus:d})),e.insert(l,e.createComponent(o.Button,{size:"small",get variant(){return oe()?"contrast":"neutral"},icon:"bolt",get busy(){return Ht()},onClick:()=>void rs(),get children(){return[d?"Find unfinished (LLM)":"Unfinished",Is()]}}),null),e.insert(l,e.createComponent(o.Button,{size:"small",get variant(){return O()==="tbc"?"contrast":"neutral"},icon:"checklist",onClick:()=>j(p=>p==="tbc"?"all":p==="all"?"done":"tbc"),get children(){return[e.memo(()=>e.memo(()=>O()==="tbc")()?"TBC":O()==="done"?"Done":"All"),Xo()]}}),null),e.insert(l,e.createComponent(r.Show,{get when(){return f()},get children(){return e.createComponent(o.Button,{size:"small",get variant(){return Z()?"contrast":"neutral"},icon:"folder",onClick:()=>te(p=>!p),get children(){return[e.memo(()=>Z()?"Folder":"All dirs"),Qo()]}})}}),null),e.insert(l,e.createComponent(o.Button,{size:"small",get variant(){return z()?"contrast":"neutral"},icon:"archive",onClick:()=>V(p=>!p),get children(){return[e.memo(()=>z()?"Arch: on":"Arch: off"),Zo()]}}),null),e.insert(l,e.createComponent(o.Button,{size:"small",variant:"ghost",get icon(){return hn()==="expanded"?"collapse":"expand"},onClick:()=>{Ve({}),Xn(p=>p==="expanded"?"collapsed":"expanded")},get children(){return[e.memo(()=>hn()==="expanded"?"Collapse":"Expand"),Jo()]}}),null),e.insert(l,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"refresh",get busy(){return ke()},onClick:()=>void Sn(),get children(){return[d?"Refresh":"",er()]}}),null),a})(),e.createComponent(r.Show,{get when(){return oe()},children:a=>(()=>{var u=fr(),l=u.firstChild,p=l.firstChild,$=p.nextSibling,D=$.nextSibling,F=D.nextSibling;return F.nextSibling,e.insert($,()=>a().reasons.size),e.insert(l,()=>a().scanned,F),e.insert(u,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Me(null),get children(){return["Clear",Is()]}}),null),u})()}),e.createComponent(r.Show,{get when(){return G().size>0},get children(){var a=As(),u=a.firstChild,l=u.firstChild;return e.insert(l,()=>G().size),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:xn,get children(){return["Open ",e.memo(()=>G().size),vt()]}}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"pin",onClick:$n,get children(){return["Group",Ts()]}}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"circle-check",onClick:()=>{T([...G()],!0),ne(new Set)},get children(){return["Done",nr()]}}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"clock",onClick:()=>{T([...G()],!1),ne(new Set)},get children(){return["TBC",sr()]}}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>ne(new Set),get children(){return["Clear",Ds()]}}),null),a}}),(()=>{var a=or(),u=a.firstChild,l=u.nextSibling;return e.insert(u,e.createComponent(r.Show,{get when(){return ue()},fallback:"Indexing…",children:p=>d?`Showing ${p().items.length} of ${p().total} matches (${p().indexedSessions} sessions · ${p().indexedPrompts} user prompts · ${N().size} done)`:`${p().items.length}/${p().total} · ${p().indexedPrompts} prompts · ${N().size} done`})),e.insert(l,e.createComponent(r.Show,{get when(){return Qe().length>0},get children(){return e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>It(Qe().map(p=>p.sessionId)),get children(){return[e.memo(()=>Qe().every(p=>G().has(p.sessionId))?"None":"Select all"),Es()]}})}}),null),e.insert(l,e.createComponent(r.Show,{get when(){return it()},get children(){return e.createComponent(o.Loader,{size:"small"})}}),null),a})(),e.createComponent(r.Show,{get when(){return Re()},children:a=>(()=>{var u=hr();return u.firstChild,e.insert(u,a,null),u})()}),(()=>{var a=cr(),u=a.firstChild,l=q;return typeof l=="function"?e.use(l,u):q=u,e.insert(u,e.createComponent(r.Show,{get when(){return!it()||ze().length>0},get fallback(){return(()=>{var p=on();return e.insert(p,e.createComponent(o.Loader,{size:"normal"})),p})()},get children(){return e.createComponent(r.Show,{get when(){return ze().length>0},get fallback(){return gr()},get children(){return[e.createComponent(r.For,{get each(){return Wt()},children:p=>{const $=()=>xe(p.key);return(()=>{var D=zs(),F=D.firstChild,se=F.firstChild,ee=se.firstChild,g=ee.firstChild,y=ee.nextSibling,_=y.nextSibling;return se.$$click=()=>{ie(`node:${p.key}`),Qt(p.key)},se.addEventListener("mouseenter",()=>ie(`node:${p.key}`)),e.insert(se,e.createComponent(o.Icon,{get name(){return $()?"chevron-down":"chevron-right"},size:"small"}),ee),e.insert(ee,()=>p.yy,g),e.insert(y,()=>p.fullYear),e.insert(_,()=>p.count),e.insert(D,e.createComponent(r.Show,{get when(){return $()},get children(){var J=zn();return e.insert(J,e.createComponent(r.For,{get each(){return p.months},children:X=>{const ce=()=>xe(X.key);return(()=>{var ae=zs(),be=ae.firstChild,I=be.firstChild,de=I.firstChild,qe=de.firstChild,Tt=de.nextSibling,en=Tt.nextSibling;return I.$$click=()=>{ie(`node:${X.key}`),Qt(X.key)},I.addEventListener("mouseenter",()=>ie(`node:${X.key}`)),e.insert(I,e.createComponent(o.Icon,{get name(){return ce()?"chevron-down":"chevron-right"},size:"small"}),de),e.insert(de,()=>X.key,qe),e.insert(Tt,()=>X.monthName),e.insert(en,()=>X.count),e.insert(ae,e.createComponent(r.Show,{get when(){return ce()},get children(){var De=zn();return e.insert(De,e.createComponent(r.For,{get each(){return X.days},children:fe=>{const Dt=()=>xe(fe.key),Tn=()=>fe.items.map(At=>At.sessionId);return(()=>{var At=vr(),uo=At.firstChild,tn=uo.firstChild,mt=tn.nextSibling,Dn=mt.firstChild,us=Dn.nextSibling,mo=us.nextSibling;return tn.addEventListener("change",()=>It(Tn())),mt.$$click=()=>{ie(`node:${fe.key}`),Qt(fe.key)},mt.addEventListener("mouseenter",()=>ie(`node:${fe.key}`)),e.insert(mt,e.createComponent(o.Icon,{get name(){return Dt()?"chevron-down":"chevron-right"},size:"small"}),Dn),e.insert(Dn,()=>fe.key),e.insert(us,()=>fe.weekday),e.insert(mo,()=>fe.items.length),e.insert(At,e.createComponent(r.Show,{get when(){return Dt()},get children(){var $e=zn();return e.insert($e,e.createComponent(r.For,{get each(){return fe.items},children:W=>{const Ke=()=>ts(W.sessionId),Et=()=>qs(W.lastModel),Pt=()=>w(W.sessionId),fo=()=>{var Ae;return(Ae=oe())==null?void 0:Ae.reasons.get(W.sessionId)},ho=()=>({server:x(),id:W.sessionId,title:W.title,directory:W.directory});return(()=>{var Ae=Sr(),ms=Ae.firstChild,fs=ms.firstChild,nn=ms.nextSibling,hs=nn.firstChild,ft=hs.firstChild,Mt=ft.firstChild,go=ft.nextSibling,Ue=hs.nextSibling,An=Ue.firstChild,ht=An.nextSibling,vo=ht.firstChild,bo=nn.nextSibling,zt=bo.firstChild,gs=zt.firstChild;return Ae.$$contextmenu=M=>_n(M,ho()),Ae.addEventListener("mouseenter",()=>{ie(`ses:${W.sessionId}`),Oe(W.sessionId)}),fs.$$click=M=>{M.stopPropagation(),pt(W.sessionId,M.shiftKey)},nn.$$click=M=>{if(M.shiftKey||M.ctrlKey||M.metaKey){M.preventDefault(),pt(W.sessionId,M.shiftKey);return}Cn(W)},e.insert(ft,e.createComponent(r.Show,{get when(){return Ke()==="running"},get children(){var M=Ls();return M.firstChild,e.insert(M,e.createComponent(o.Icon,{name:"bolt",size:"small"}),null),M}}),Mt),e.insert(ft,e.createComponent(r.Show,{get when(){return Ke()==="attention"},get children(){var M=br();return M.firstChild,e.insert(M,e.createComponent(o.Icon,{name:"circle-exclamation",size:"small"}),null),M}}),Mt),e.insert(ft,e.createComponent(r.Show,{get when(){return Ke()==="focused"},get children(){var M=Bs();return M.firstChild,e.insert(M,e.createComponent(o.Icon,{name:"status-active",size:"small"}),null),M}}),Mt),e.insert(ft,e.createComponent(r.Show,{get when(){return Ke()==="open"},get children(){var M=yr();return M.firstChild,e.insert(M,e.createComponent(o.Icon,{name:"eye",size:"small"}),null),M}}),Mt),e.insert(Mt,()=>W.title),e.insert(go,()=>rn(W.timeUpdated)),e.insert(Ue,e.createComponent(ss,{get sessionId(){return W.sessionId}}),An),e.insert(An,()=>an(W.directory)),e.insert(Ue,e.createComponent(r.Show,{get when(){return Ke()==="running"},get children(){return wr()}}),ht),e.insert(Ue,e.createComponent(r.Show,{get when(){return Ke()==="attention"},get children(){return kr()}}),ht),e.insert(Ue,e.createComponent(r.Show,{get when(){return fo()},children:M=>(()=>{var gt=_r();return gt.firstChild,e.insert(gt,M,null),gt})()}),ht),e.insert(Ue,e.createComponent(r.Show,{get when(){return Et()},get children(){var M=Ks();return e.insert(M,Et),e.effect(()=>e.setAttribute(M,"title",W.lastModel)),M}}),ht),e.insert(ht,()=>W.promptCount,vo),e.insert(Ue,e.createComponent(r.Show,{get when(){return W.archived},get children(){return Cr()}}),null),e.insert(Ue,e.createComponent(r.Show,{get when(){return W.outcome==="failed"},get children(){return xr()}}),null),e.insert(nn,e.createComponent(r.Show,{get when(){return e.memo(()=>!!W.snippet)()&&P().trim().length>0},get children(){var M=$r();return e.insert(M,()=>W.snippet),M}}),null),zt.$$click=M=>{M.stopPropagation(),T([W.sessionId],!Pt())},e.insert(zt,e.createComponent(o.Icon,{get name(){return Pt()?"circle-check":"clock"},size:"small"}),gs),e.insert(gs,()=>Pt()?"Done":"TBC"),e.effect(M=>{var Cs,xs;var gt=`ses:${W.sessionId}`,vs=W.sessionId,bs=Be()===`ses:${W.sessionId}`||!((Cs=Be())!=null&&Cs.startsWith("node:"))&&((xs=dt())==null?void 0:xs.sessionId)===W.sessionId?"true":"false",ys=G().has(W.sessionId)?"true":"false",ws=`oss-status-btn ${Pt()?"oss-status-done":""}`,ks=Pt()?"Marked Done — click to set To be continued":"To be continued — click to mark Done";return gt!==M.e&&e.setAttribute(Ae,"data-nav-id",M.e=gt),vs!==M.t&&e.setAttribute(Ae,"data-session-id",M.t=vs),bs!==M.a&&e.setAttribute(Ae,"data-active",M.a=bs),ys!==M.o&&e.setAttribute(Ae,"data-checked",M.o=ys),ws!==M.i&&e.className(zt,M.i=ws),ks!==M.n&&e.setAttribute(zt,"title",M.n=ks),M},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),e.effect(()=>fs.checked=G().has(W.sessionId)),Ae})()}})),$e}}),null),e.effect($e=>{var W=`Select all ${fe.items.length} sessions on ${fe.key}`,Ke=`node:${fe.key}`,Et=Be()===`node:${fe.key}`?"true":"false";return W!==$e.e&&e.setAttribute(tn,"title",$e.e=W),Ke!==$e.t&&e.setAttribute(mt,"data-nav-id",$e.t=Ke),Et!==$e.a&&e.setAttribute(mt,"data-active",$e.a=Et),$e},{e:void 0,t:void 0,a:void 0}),e.effect(()=>tn.checked=Tn().length>0&&Tn().every($e=>G().has($e))),At})()}})),De}}),null),e.effect(De=>{var fe=`node:${X.key}`,Dt=Be()===`node:${X.key}`?"true":"false";return fe!==De.e&&e.setAttribute(I,"data-nav-id",De.e=fe),Dt!==De.t&&e.setAttribute(I,"data-active",De.t=Dt),De},{e:void 0,t:void 0}),ae})()}})),J}}),null),e.effect(J=>{var X=`node:${p.key}`,ce=Be()===`node:${p.key}`?"true":"false";return X!==J.e&&e.setAttribute(se,"data-nav-id",J.e=X),ce!==J.t&&e.setAttribute(se,"data-active",J.t=ce),J},{e:void 0,t:void 0}),D})()}}),e.createComponent(r.Show,{get when(){var p;return(((p=ue())==null?void 0:p.total)??0)>ze().length},get children(){var p=ir();return e.insert(p,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"arrow-down-to-line",onClick:()=>we($=>$+500),get children(){return["Load 500 more (",e.memo(()=>{var $;return((($=ue())==null?void 0:$.total)??0)-ze().length})," remaining)",rr()]}})),p}})]}})}})),e.insert(a,e.createComponent(r.Show,{get when(){return d&&$t()},get children(){var p=lr(),$=p.firstChild,D=$.firstChild;return e.insert(D,()=>{var F;return((F=dt())==null?void 0:F.title)??"Prompts"}),e.insert($,e.createComponent(o.Tooltip,{value:"Refresh prompts preview",get children(){return e.createComponent(o.IconButton,{icon:"refresh",label:"Refresh prompts preview",size:"small",variant:"ghost",get busy(){return Wn()},onClick:co})}}),null),e.insert(p,e.createComponent(r.Show,{get when(){return!Wn()},get fallback(){return(()=>{var F=on();return e.insert(F,e.createComponent(o.Loader,{size:"small"})),F})()},get children(){var F=ar();return e.insert(F,e.createComponent(r.Show,{get when(){return Vn().length>0},get fallback(){return Ir()},get children(){return e.createComponent(r.For,{get each(){return Vn()},children:se=>(()=>{var ee=Tr(),g=ee.firstChild,y=g.nextSibling;return e.insert(g,()=>rn(se.timeCreated)),e.insert(y,()=>se.text),ee})()})}})),F}}),null),p}}),null),a})()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return b()==="openTabs"},get children(){return[(()=>{var a=dr();return a.firstChild,e.insert(a,e.createComponent(r.Show,{get when(){return me().length>0},get children(){return e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>It(me().map(u=>u.session.id)),get children(){return[e.memo(()=>me().every(u=>G().has(u.session.id))?"Unselect all":"Select all"),Es()]}})}}),null),a})(),e.createComponent(r.Show,{get when(){return G().size>0},get children(){var a=As(),u=a.firstChild,l=u.firstChild;return e.insert(l,()=>G().size),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"contrast",icon:"pin",onClick:$n,get children(){return["Bookmark group…",Ts()]}}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"danger",icon:"close",onClick:()=>{const p=G();for(const $ of me())p.has($.session.id)&&n.tabs.close($.tabKey);ne(new Set)},get children(){return["Close tabs",Ps()]}}),null),e.insert(a,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"close-small",onClick:()=>ne(new Set),get children(){return["Clear",Ds()]}}),null),a}}),(()=>{var a=Ms(),u=q;return typeof u=="function"?e.use(u,a):q=a,e.insert(a,e.createComponent(r.Show,{get when(){return me().length>0},get fallback(){return Dr()},get children(){return e.createComponent(r.For,{get each(){return me()},children:l=>{const p=()=>ts(l.session.id),$=()=>w(l.session.id);return(()=>{var D=Er(),F=D.firstChild,se=F.firstChild,ee=F.nextSibling,g=ee.firstChild,y=g.firstChild,_=y.firstChild,J=g.nextSibling,X=J.firstChild,ce=ee.nextSibling,ae=ce.firstChild,be=ae.firstChild;return D.$$contextmenu=I=>_n(I,l.session,l.tabKey),D.addEventListener("mouseenter",()=>{ie(`ses:${l.session.id}`),Oe(l.session.id)}),se.$$click=I=>{I.stopPropagation(),pt(l.session.id,I.shiftKey)},ee.$$click=I=>{var de;if(I.shiftKey||I.ctrlKey||I.metaKey){I.preventDefault(),pt(l.session.id,I.shiftKey);return}n.tabs.focus(l.tabKey),(de=s.onRequestClose)==null||de.call(s)},e.insert(y,e.createComponent(r.Show,{get when(){return p()==="running"},get children(){var I=Ls();return I.firstChild,e.insert(I,e.createComponent(o.Icon,{name:"bolt",size:"small"}),null),I}}),_),e.insert(y,e.createComponent(r.Show,{get when(){return l.active},get children(){var I=Bs();return I.firstChild,e.insert(I,e.createComponent(o.Icon,{name:"status-active",size:"small"}),null),I}}),_),e.insert(_,()=>l.session.title),e.insert(J,e.createComponent(ss,{get sessionId(){return l.session.id}}),X),e.insert(X,()=>an(l.session.directory)),e.insert(J,e.createComponent(r.Show,{get when(){return l.active},get children(){return Ar()}}),null),e.insert(J,e.createComponent(r.Show,{get when(){return l.lastModel},get children(){var I=Ks();return e.insert(I,()=>qs(l.lastModel)),e.effect(()=>e.setAttribute(I,"title",l.lastModel)),I}}),null),ae.$$click=I=>{I.stopPropagation(),T([l.session.id],!$())},e.insert(ae,e.createComponent(o.Icon,{get name(){return $()?"circle-check":"clock"},size:"small"}),be),e.insert(be,()=>$()?"Done":"TBC"),e.effect(I=>{var de=`ses:${l.session.id}`,qe=l.session.id,Tt=Te()===l.session.id?"true":"false",en=G().has(l.session.id)?"true":"false",De=`oss-status-btn ${$()?"oss-status-done":""}`;return de!==I.e&&e.setAttribute(D,"data-nav-id",I.e=de),qe!==I.t&&e.setAttribute(D,"data-session-id",I.t=qe),Tt!==I.a&&e.setAttribute(D,"data-active",I.a=Tt),en!==I.o&&e.setAttribute(D,"data-checked",I.o=en),De!==I.i&&e.className(ae,I.i=De),I},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),e.effect(()=>se.checked=G().has(l.session.id)),D})()}})}})),a})()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return b()==="bookmarks"},get children(){return[(()=>{var a=pr(),u=a.firstChild,l=u.nextSibling;return e.insert(u,e.createComponent(o.TextInput,{label:"Filter labels",placeholder:d?"Filter labels by words in title… (Ctrl+F)":"Filter labels by title…",type:"search",get value(){return A()},onInput:B,get autofocus(){return d&&b()==="bookmarks"}})),e.insert(l,e.createComponent(o.Button,{size:"small",get variant(){return R()?"contrast":"neutral"},icon:"magnifying-glass",onClick:()=>S(p=>!p),get children(){return R()?"Title + sessions":"Title only"}}),null),e.insert(l,e.createComponent(r.Show,{get when(){return A().trim().length>0},get children(){return e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>B(""),get children(){return["Clear",Lt()]}})}}),null),a})(),(()=>{var a=Ms(),u=q;return typeof u=="function"?e.use(u,a):q=a,e.insert(a,e.createComponent(r.Show,{get when(){return Vt().length>0},get fallback(){return(()=>{var l=on();return e.insert(l,(()=>{var p=e.memo(()=>Yt().length===0);return()=>p()?'No labels yet. Click "Bookmark" above, or select rows and right-click.':`No labels match "${A().trim()}".`})()),l})()},get children(){return e.createComponent(r.For,{get each(){return Vt()},children:l=>(()=>{var p=Nr(),$=p.firstChild,D=$.firstChild,F=D.firstChild,se=F.nextSibling,ee=se.nextSibling,g=D.nextSibling,y=$.nextSibling;return p.addEventListener("mouseenter",()=>{ie(`grp:${l.id}`),Ct(l.id)}),F.$$click=()=>{n.stores.bookmarks.update(_=>{const J=_.groups.find(X=>X.id===l.id);J&&(J.color=Zr(J.color))})},e.insert(se,()=>l.name),e.insert(ee,()=>l.sessions.length),e.insert(D,e.createComponent(r.Show,{get when(){return l.updatedAt},get children(){var _=Pr();return e.insert(_,()=>Fs(l.updatedAt)),e.effect(()=>e.setAttribute(_,"title",new Date(l.updatedAt).toLocaleString())),_}}),null),e.insert(g,e.createComponent(o.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:()=>{var _;U(l.sessions,!1),(_=s.onRequestClose)==null||_.call(s)},get children(){return["Open",vt()]}}),null),e.insert(g,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"repeat",onClick:()=>{var _;U(l.sessions,!0),(_=s.onRequestClose)==null||_.call(s)},get children(){return["Replace",Mr()]}}),null),e.insert(g,e.createComponent(o.Button,{size:"small",variant:"neutral",icon:"close",get disabled(){return _e(l.sessions)===0},onClick:()=>He(l),get children(){return["Close (",e.memo(()=>_e(l.sessions)),")",Ps()]}}),null),e.insert(g,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"plus",onClick:()=>dn(l.id,Ie()),get children(){return["Add open",zr()]}}),null),e.insert(g,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"pencil-line",onClick:()=>{at(l.id),bn(l.name)},get children(){return["Rename",Lr()]}}),null),e.insert(g,e.createComponent(o.Button,{size:"small",variant:"danger",icon:"trash",onClick:()=>{n.stores.bookmarks.update(_=>{_.groups=_.groups.filter(J=>J.id!==l.id)})},get children(){return["Delete",Br()]}}),null),e.insert(p,e.createComponent(r.Show,{get when(){return Jn()===l.id},get children(){var _=Kr(),J=_.firstChild;return e.insert(J,e.createComponent(o.TextInput,{label:"New group name",get value(){return vn()},onInput:bn,onSubmit:X=>{const ce=X.trim();ce&&(n.stores.bookmarks.update(ae=>{const be=ae.groups.find(I=>I.id===l.id);be&&(be.name=ce,be.updatedAt=Date.now())}),at(null))},autofocus:!0})),e.insert(_,e.createComponent(o.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!vn().trim()},onClick:()=>{const X=vn().trim();X&&(n.stores.bookmarks.update(ce=>{const ae=ce.groups.find(be=>be.id===l.id);ae&&(ae.name=X,ae.updatedAt=Date.now())}),at(null))},get children(){return["Save",vt()]}}),null),e.insert(_,e.createComponent(o.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>at(null),get children(){return["Cancel",Lt()]}}),null),_}}),y),e.insert(y,e.createComponent(r.For,{get each(){return io(l.sessions)},children:_=>{const J=()=>ns(_);return(()=>{var X=Rr(),ce=X.firstChild,ae=ce.firstChild,be=ae.nextSibling;return X.$$contextmenu=I=>_n(I,_),ce.$$click=()=>{var I;U([_],!1),(I=s.onRequestClose)==null||I.call(s)},e.insert(ae,()=>_.title),e.insert(be,()=>an(_.directory)),e.insert(ce,e.createComponent(r.Show,{get when(){return J()},children:I=>(()=>{var de=Or();return e.insert(de,()=>Fs(I())),e.effect(()=>e.setAttribute(de,"title",new Date(I()).toLocaleString())),de})()}),null),e.insert(X,e.createComponent(o.IconButton,{icon:"close-small",label:"Remove from group",size:"small",variant:"ghost",onClick:()=>{n.stores.bookmarks.update(I=>{const de=I.groups.find(qe=>qe.id===l.id);de&&(de.sessions=de.sessions.filter(qe=>qe.id!==_.id),de.updatedAt=Date.now())})}}),null),X})()}})),e.effect(_=>{var I;var J=`grp:${l.id}`,X=l.id,ce=((I=ct())==null?void 0:I.id)===l.id?"true":"false",ae=Bt(l.color),be=Bt(l.color);return J!==_.e&&e.setAttribute(p,"data-nav-id",_.e=J),X!==_.t&&e.setAttribute(p,"data-group-id",_.t=X),ce!==_.a&&e.setAttribute(p,"data-active",_.a=ce),ae!==_.o&&e.setStyleProperty(F,"background",_.o=ae),be!==_.i&&e.setStyleProperty(y,"border-left-color",_.i=be),_},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),p})()})}})),a})()]}}),null),e.insert(t,e.createComponent(r.Show,{get when(){return d?bt():null},keyed:!0,children:a=>Bn(a)}),null),t})()}const pn=(s,o)=>{var B,R,S;const d=n.sessions.current(),f=(s==null?void 0:s.id)??(d==null?void 0:d.id);if(!f){n.toast.show({variant:"default",title:"No active session to inspect"});return}const b=(B=n.servers.get(x()))==null?void 0:B.data,C=b==null?void 0:b.session.get(f),P=(s==null?void 0:s.title)??((R=C==null?void 0:C.title)==null?void 0:R.trim())??f,L=(s==null?void 0:s.directory)??(d==null?void 0:d.directory)??((S=C==null?void 0:C.location)==null?void 0:S.directory)??"",A=n.ui;n.dialogs.open(Z=>{const[te,z]=r.createSignal(!0),[V,O]=r.createSignal(null),[j,ye]=r.createSignal([]),[we,ue]=r.createSignal(o??""),We=async re=>{z(!0),O(null);try{re&&await n.client.rpc(Je).refresh({});const oe=await n.client.rpc(Je).prompts({sessionId:f});ye(oe.prompts)}catch(oe){O(oe instanceof Error?oe.message:String(oe))}finally{z(!1)}};We(!1);const it=r.createMemo(()=>{const re=we().trim().toLowerCase(),oe=j();return re?oe.filter(Me=>Me.text.toLowerCase().includes(re)):oe}),Ye=()=>w(f);let ke;const kt=re=>{if(!ke||!ke.isConnected)return;const oe=ke.closest('[data-slot="dialog-content"]');!oe||!(re.target instanceof Node)||oe.contains(re.target)||(re.stopImmediatePropagation(),queueMicrotask(()=>ke==null?void 0:ke.focus({preventScroll:!0})))},Ht=re=>{!ke||!ke.isConnected||(re.preventDefault(),re.stopImmediatePropagation())};return document.addEventListener("focusin",kt,!0),document.addEventListener("interactOutside.focusOutside",Ht,!0),r.onCleanup(()=>{document.removeEventListener("focusin",kt,!0),document.removeEventListener("interactOutside.focusOutside",Ht,!0)}),e.createComponent(A.Dialog,{title:`Prompts: ${P}`,get description(){return L?`${an(L)} · ${f}`:f},size:"large",get footer(){return(()=>{var re=qr(),oe=re.firstChild;return e.insert(oe,e.createComponent(A.Button,{size:"small",get variant(){return Ye()?"contrast":"neutral"},get icon(){return Ye()?"circle-check":"clock"},onClick:()=>T([f],!Ye()),get children(){return Ye()?"Marked Done":"To be continued"}}),null),e.insert(oe,e.createComponent(A.Button,{size:"small",variant:"ghost",icon:"copy",get disabled(){return j().length===0},onClick:()=>{const Me=j().map((Re,Ce)=>`[#${Ce+1} ${rn(Re.timeCreated)}]
${Re.text}`).join(`

---

`);n.system.copy(Me),n.toast.show({variant:"success",title:"Copied all prompts"})},get children(){return["Copy all (",e.memo(()=>j().length),")"]}}),null),e.insert(re,e.createComponent(A.Button,{variant:"neutral",icon:"close",get onClick(){return Z.close},get children(){return["Close",Lt()]}}),null),re})()},get children(){var re=Fr(),oe=re.firstChild,Me=oe.firstChild,Re=Me.nextSibling,Ce=Re.firstChild,Te=Ce.nextSibling;Te.nextSibling;var Oe=oe.nextSibling,Be=ke;return typeof Be=="function"?e.use(Be,re):ke=re,e.insert(Me,e.createComponent(A.TextInput,{label:"Filter prompts",placeholder:"Filter user prompts in this session…",type:"search",get value(){return we()},onInput:ue,autofocus:!0})),e.insert(Re,()=>it().length,Ce),e.insert(Re,()=>j().length,Te),e.insert(oe,e.createComponent(A.Tooltip,{value:"Refresh prompts",get children(){return e.createComponent(A.IconButton,{icon:"refresh",label:"Refresh prompts",size:"small",variant:"ghost",get busy(){return te()},onClick:()=>void We(!0)})}}),null),e.insert(re,e.createComponent(r.Show,{get when(){return V()},children:ie=>(()=>{var Fe=Ur();return Fe.firstChild,e.insert(Fe,ie,null),Fe})()}),Oe),e.insert(Oe,e.createComponent(r.Show,{get when(){return!te()},get fallback(){return(()=>{var ie=on();return e.insert(ie,e.createComponent(A.Loader,{size:"normal"})),ie})()},get children(){return e.createComponent(r.Show,{get when(){return it().length>0},get fallback(){return Hr()},get children(){return e.createComponent(r.For,{get each(){return it()},children:(ie,Fe)=>(()=>{var Ct=jr(),G=Ct.firstChild,ne=G.firstChild,mn=ne.firstChild,xt=mn.nextSibling;xt.nextSibling;var $t=G.nextSibling;return e.insert(ne,()=>Fe()+1,xt),e.insert(ne,()=>rn(ie.timeCreated),null),e.insert(G,e.createComponent(A.IconButton,{icon:"copy",label:"Copy prompt",size:"small",variant:"ghost",onClick:()=>{n.system.copy(ie.text),n.toast.show({variant:"success",title:"Copied prompt"})}}),null),e.insert($t,()=>ie.text),Ct})()})}})}})),re}})})},Ge=(s="sessions",o,d)=>{st&&(st.close(),st=void 0);const f=n.ui,b=n.dialogs.open(C=>{const[P,L]=r.createSignal(null);return r.onCleanup(()=>{st===b&&(st=void 0),ot=void 0}),e.createComponent(f.Dialog,{title:"All sessions, prompts & tab groups",description:"Browse YY/MM/DD history, mark Done/TBC, find unfinished sessions with an LLM, or right-click multi-selected tabs to bookmark into Chrome-style groups.",size:"x-large",get footer(){return(()=>{var A=Wr(),B=A.firstChild,R=B.nextSibling;return e.insert(R,e.createComponent(r.Show,{get when(){var S;return((S=P())==null?void 0:S.viewMode())==="sessions"},get children(){return e.createComponent(f.Button,{variant:"ghost",icon:"comment",onClick:()=>{var S;return(S=P())==null?void 0:S.togglePrompts()},get children(){return[e.memo(()=>{var S;return(S=P())!=null&&S.showPrompts()?"Hide prompts":"Inspect prompts"}),Gr()]}})}}),null),e.insert(R,e.createComponent(f.Button,{variant:"neutral",icon:"close",get onClick(){return C.close},get children(){return["Close",Lt()]}}),null),e.insert(R,e.createComponent(r.Show,{get when(){var S;return(((S=P())==null?void 0:S.checkedCount())??0)>0},get fallback(){return e.createComponent(r.Show,{get when(){var S;return((S=P())==null?void 0:S.viewMode())==="sessions"},get children(){return e.createComponent(f.Button,{variant:"contrast",icon:"arrow-up-right",get disabled(){var S;return!((S=P())!=null&&S.selectedItem())},onClick:()=>{var S;return(S=P())==null?void 0:S.openSelected()},get children(){return["Open session",vt()]}})}})},get children(){return e.createComponent(f.Button,{variant:"contrast",icon:"arrow-up-right",onClick:()=>{var S;return(S=P())==null?void 0:S.openChecked()},get children(){return["Open ",e.memo(()=>{var S;return(S=P())==null?void 0:S.checkedCount()})," selected",vt()]}})}}),null),A})()},get children(){return e.createComponent(qn,{variant:"dialog",initialView:s,initialBookmarkDraft:o,initialQuery:d,get onRequestClose(){return C.close},registerInlineTrigger:A=>{ot=A},renderFooterActions:A=>L(()=>A)})}})});st=b},[un,Un]=r.createSignal(null),Hn=()=>{var d;const s=document.querySelectorAll("main");for(const f of s){const b=f.parentElement;if(b&&b.classList.contains("flex-row")){b!==un()&&Un(b);return}}const o=(d=s[0])==null?void 0:d.parentElement;o&&o!==un()&&Un(o)},jn=new MutationObserver(()=>Hn());jn.observe(document.body,{childList:!0,subtree:!0}),Hn(),r.onCleanup(()=>jn.disconnect());const Qs=s=>{s.preventDefault();const o=s.clientX,d=n.stores.explorer.value.width,f=C=>{const P=Math.min(640,Math.max(260,d+(C.clientX-o)));n.stores.explorer.update(L=>{L.width=P})},b=()=>{window.removeEventListener("mousemove",f,!0),window.removeEventListener("mouseup",b,!0)};window.addEventListener("mousemove",f,!0),window.addEventListener("mouseup",b,!0)},[Zs,Js]=r.createSignal(!1);let qt;const Ut=()=>{n.stores.explorer.update(s=>{s.open=!s.open})},eo=n.use(Co.Changes);n.add(pe.Slot,{at:"session.panel.end",order:90,render:s=>{const[o,d]=r.createSignal(!1);let f;const b=async()=>{if(!o()){d(!0);try{const C=f==null?void 0:f.closest('[data-component="tabs"]'),P=C==null?void 0:C.querySelector('[data-slot="tabs-trigger"][data-selected]'),L=(P==null?void 0:P.dataset.value)??"";if(L.startsWith("browser:")){n.commands.run("browser.reload");return}if(L==="file:open"||L.startsWith("file:open:")){await s.screen.file.tree.sync("",{force:!0});return}if(L.startsWith("file:")){const R=s.screen.file.resolve(L);await s.screen.file.sync(R,{force:!0});return}const A=eo(),B=A.status==="active"?A.value.active(s.session):void 0;B&&await s.screen.file.sync(B,{force:!0}),await s.screen.file.tree.sync("",{force:!0})}catch(C){n.toast.show({variant:"error",title:"Refresh failed",description:C instanceof Error?C.message:String(C)})}finally{d(!1)}}};return(()=>{var C=Yr(),P=f;return typeof P=="function"?e.use(P,C):f=C,e.insert(C,e.createComponent(n.ui.Tooltip,{value:"Force refresh preview",get children(){return e.createComponent(n.ui.IconButton,{icon:"refresh",label:"Force refresh preview",size:"small",variant:"ghost",get busy(){return o()},onClick:()=>void b()})}})),C})()}}),n.add(pe.Slot,{at:"window.bottom",render:()=>[e.createComponent(r.Show,{get when(){return e.memo(()=>!n.dialogs.active())()?bt():null},keyed:!0,children:s=>Bn(s)}),e.createComponent(r.Show,{get when(){return un()},keyed:!0,children:s=>e.createComponent(e.Portal,{mount:s,ref:o=>{o.className="oss-portal-left"},get children(){return e.createComponent(r.Show,{get when(){return n.stores.explorer.value.open},get fallback(){return(()=>{var o=Xr();return o.$$click=Ut,e.insert(o,e.createComponent(n.ui.Icon,{name:"chevron-double-right",size:"small"})),o})()},get children(){var o=Vr(),d=o.firstChild,f=d.firstChild,b=f.firstChild,C=b.firstChild,P=b.nextSibling,L=d.nextSibling;return e.insert(b,e.createComponent(n.ui.Icon,{name:"calendar",size:"small"}),C),e.insert(P,e.createComponent(n.ui.Tooltip,{value:"Force refresh session outline (Ctrl+R)",get children(){return e.createComponent(n.ui.IconButton,{icon:"refresh",label:"Force refresh session outline (Ctrl+R)",size:"small",variant:"ghost",get busy(){return Zs()},onClick:()=>void(qt==null?void 0:qt())})}}),null),e.insert(P,e.createComponent(n.ui.IconButton,{icon:"outline-expand",label:"Open full dialog (Ctrl+Shift+K)",size:"small",variant:"ghost",onClick:()=>Ge("sessions")}),null),e.insert(P,e.createComponent(n.ui.IconButton,{icon:"chevron-left",label:"Collapse explorer (Ctrl+Shift+E)",size:"small",variant:"ghost",onClick:Ut}),null),e.insert(d,e.createComponent(qn,{variant:"pane",registerInlineTrigger:A=>{yt=A},registerRefresh:A=>{qt=A},onRefreshingChange:Js}),null),L.$$mousedown=Qs,e.effect(A=>e.setStyleProperty(o,"width",`${Math.min(640,Math.max(260,n.stores.explorer.value.width))}px`)),o}})}})})]}),n.add(pe.Command,()=>({id:"inspect-current-session",title:"Inspect prompts of current session",description:"View and search all user prompts sent in the active session",keywords:"prompts inspect current session history",section:"session",bind:"alt+i",editable:!0,enabled:!!n.sessions.current(),run:()=>pn()})),n.add(pe.Command,()=>({id:"toggle-explorer",title:"Toggle left session explorer",description:"Show or collapse the persistent left YY/MM/DD session explorer pane",keywords:"sidebar explorer left pane tree sessions",section:"navigation",bind:"mod+shift+e",featured:!0,run:Ut})),n.add(pe.Command,()=>({id:"search",title:"Search all sessions & prompts",description:"Full-text search across all past sessions, user prompts, and bookmarked tab groups",keywords:"history past sessions prompts search fts unfinished",section:"navigation",bind:"mod+shift+k",slash:{name:"history"},featured:!0,run:()=>Ge("sessions")})),n.add(pe.Command,()=>({id:"bookmark-open-tabs",title:"Bookmark open sessions as tab group",description:"Save all currently open session tabs into a named Chrome-style tab group",keywords:"bookmark tab group save open sessions",section:"navigation",run:()=>Ge("bookmarks",Ie())})),n.add(pe.Command,()=>({id:"open-bookmark-group",title:"Bookmarked tab groups (open or create)",description:"Open, create, rename, or manage saved Chrome-style tab groups",keywords:"bookmark tab group open create restore",section:"navigation",bind:"mod+shift+b",run:()=>{const s=n.stores.bookmarks.value.groups;Ge("bookmarks",s.length===0?Ie():void 0)}})),n.add(pe.TitlebarItem,()=>({id:"explorer",icon:"layout-left",label:n.stores.explorer.value.open?"Hide explorer":"Explorer",title:"Toggle left session explorer pane (Ctrl+Shift+E)",pressed:n.stores.explorer.value.open,run:Ut})),n.add(pe.TitlebarItem,()=>({id:"search",icon:"magnifying-glass",label:je().size>0?`All sessions (${je().size} tabs)`:"All sessions",title:"Search all past sessions, prompts & bookmarked tab groups (Ctrl+Shift+K)",run:()=>Ge(je().size>0?"openTabs":"sessions")}))},main(n){if(n.provide(Ns,{open:async({target:x,cwd:N})=>{let w=x.trim();if(/^file:\/\//i.test(w))try{w=ko.fileURLToPath(w)}catch{}else w.startsWith("~/")?w=En.join(wo.homedir(),w.slice(2)):!/^[a-z][a-z0-9+.-]*:\/\//i.test(w)&&!En.isAbsolute(w)&&N&&(w=En.resolve(N,w));const T=process.platform==="darwin"?"open":"vlc",H=process.platform==="darwin"?["-a","VLC",w]:[w];await new Promise((Q,U)=>{const le=yo.spawn(T,H,{detached:!0,stdio:"ignore"});le.once("error",U),le.once("spawn",()=>{le.unref(),Q()})})}}),n.provide(Rs,{step:({zoomIn:x},N)=>{const w=n.windows.get(N.window)??Ne.BrowserWindow.getFocusedWindow()??Ne.BrowserWindow.getAllWindows().find(Q=>!Q.isDestroyed());if(!w||w.isDestroyed())return 1;const T=w.webContents.getZoomFactor(),H=Jr(T,x);return w.webContents.setZoomFactor(H),H}}),process.platform==="darwin")return;const c=Ne.Menu.getApplicationMenu(),m=Ne.Menu.buildFromTemplate([{label:"View",submenu:[{role:"reload",accelerator:"Ctrl+R"},{role:"toggleDevTools",accelerator:"Ctrl+Shift+I"},{role:"togglefullscreen",accelerator:"F11"}]}]);Ne.Menu.setApplicationMenu(m);const h=new Map,E=x=>{if(x.isDestroyed()||h.has(x))return;x.setMenuBarVisibility(!1);const N=(w,T)=>{T.control&&!T.meta&&!T.alt&&!T.shift&&T.key.toLowerCase()==="w"&&x.webContents.setIgnoreMenuShortcuts(!0)};x.webContents.on("before-input-event",N),h.set(x,()=>{x.isDestroyed()||x.webContents.off("before-input-event",N)})};for(const x of Ne.BrowserWindow.getAllWindows())E(x);const K=(x,N)=>E(N);Ne.app.on("browser-window-created",K),n.log.write("info","opencode-san main: disabled Electron default Ctrl+W window-close accelerator"),n.onCleanup(()=>{Ne.app.off("browser-window-created",K);for(const x of h.values())x();h.clear(),Ne.Menu.setApplicationMenu(c)})}});e.delegateEvents(["click","contextmenu","keydown","mousedown"]);exports.default=li;
