"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),L=require("effect"),o=require("solid-js"),ae=require("@opencode/plugin/gui"),os=require("@opencode/plugin/rpc"),Ct=os.Rpc.define({id:"opencode-san.session-search",methods:{search:{input:{type:"object",properties:{query:{type:"string"},directory:{type:"string"},includeArchived:{type:"boolean"},includeEphemeral:{type:"boolean"},onlySessionIds:{type:"array",items:{type:"string"}},excludeSessionIds:{type:"array",items:{type:"string"}},limit:{type:"integer"},offset:{type:"integer"}},required:["query"],additionalProperties:!1},output:{type:"object",properties:{total:{type:"integer"},indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},items:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},title:{type:"string"},directory:{type:"string"},timeCreated:{type:"integer"},timeUpdated:{type:"integer"},archived:{type:"boolean"},outcome:{type:"string"},lastModel:{type:"string"},matchSource:{type:"string"},snippet:{type:"string"},promptCount:{type:"integer"}},required:["sessionId","title","directory","timeCreated","timeUpdated","archived","outcome","lastModel","matchSource","snippet","promptCount"],additionalProperties:!1}}},required:["total","indexedSessions","indexedPrompts","items"],additionalProperties:!1}},prompts:{input:{type:"object",properties:{sessionId:{type:"string"}},required:["sessionId"],additionalProperties:!1},output:{type:"object",properties:{sessionId:{type:"string"},prompts:{type:"array",items:{type:"object",properties:{messageId:{type:"string"},timeCreated:{type:"integer"},text:{type:"string"}},required:["messageId","timeCreated","text"],additionalProperties:!1}}},required:["sessionId","prompts"],additionalProperties:!1}},refresh:{input:{type:"object",additionalProperties:!1},output:{type:"object",properties:{indexedSessions:{type:"integer"},indexedPrompts:{type:"integer"},syncedMs:{type:"integer"}},required:["indexedSessions","indexedPrompts","syncedMs"],additionalProperties:!1}},findUnfinished:{input:{type:"object",properties:{excludeSessionIds:{type:"array",items:{type:"string"}},directory:{type:"string"},includeArchived:{type:"boolean"},limit:{type:"integer"}},additionalProperties:!1},output:{type:"object",properties:{scanned:{type:"integer"},model:{type:"string"},matches:{type:"array",items:{type:"object",properties:{sessionId:{type:"string"},reason:{type:"string"}},required:["sessionId","reason"],additionalProperties:!1}}},required:["scanned","model","matches"],additionalProperties:!1}}},events:{}});var rs=e.template("<div class=oss-ctx-sep>"),is=e.template("<div class=oss-ctx-label>Add to tab group"),as=e.template("<button type=button class=oss-ctx-item><span>Open "),ls=e.template("<button type=button class=oss-ctx-item><span>Close <!> open tab(s)"),cs=e.template("<div class=oss-ctx-menu><div class=oss-ctx-label> <!> selected</div><button type=button class=oss-ctx-item><span>Bookmark to new tab group…</span></button><div class=oss-ctx-sep></div><button type=button class=oss-ctx-item><span>"),ds=e.template("<button type=button class=oss-ctx-item><span style=display:flex;align-items:center;gap:7px;overflow:hidden><span class=oss-dot></span><span style=overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span></span><span style=opacity:0.6;font-size:11px>"),ps=e.template("<span class=oss-kbd>Alt+1"),us=e.template("<span class=oss-kbd>Alt+2"),ms=e.template("<span class=oss-kbd>Alt+3"),gs=e.template("<span class=oss-kbd>Alt+B"),Dn=e.template("<span class=oss-kbd>Alt+U"),fs=e.template("<span class=oss-kbd>Alt+S"),hs=e.template("<span class=oss-kbd>Alt+P"),bs=e.template("<span class=oss-kbd>Alt+H"),vs=e.template("<span class=oss-kbd>Alt+E"),ks=e.template("<span class=oss-kbd>Ctrl+R"),ys=e.template("<div class=oss-toolbar><div class=oss-search-wrap></div><div class=oss-controls>"),Xe=e.template("<span class=oss-kbd>Enter"),zn=e.template("<span class=oss-kbd>Alt+G"),xs=e.template("<span class=oss-kbd>Alt+M"),ws=e.template("<span class=oss-kbd>Alt+T"),An=e.template("<span class=oss-kbd>Alt+0"),Cs=e.template("<div class=oss-bulk-bar><span><strong></strong> selected (right-click any row for tab groups)"),Pn=e.template("<span class=oss-kbd>Ctrl+A"),Ss=e.template("<div class=oss-meta-bar><span></span><div style=display:flex;align-items:center;gap:8px>"),$s=e.template("<span class=oss-kbd>Alt+L"),_s=e.template("<div class=oss-footer-row>"),Is=e.template("<div class=oss-preview-list>"),Ds=e.template("<div class=oss-preview><div style=font-size:12px;font-weight:600>"),zs=e.template("<div class=oss-body><div class=oss-list tabindex=-1>"),As=e.template("<div class=oss-meta-bar><span>Select multiple open tabs (checkbox, Shift+click, or Ctrl+click) and <strong>right-click</strong> to bookmark to a tab group."),Kn=e.template("<span class=oss-kbd>Alt+C"),Ps=e.template("<div class=oss-bulk-bar><span><strong></strong> tab(s) selected"),Tn=e.template("<div class=oss-list tabindex=-1>"),Ks=e.template("<div class=oss-root><div class=oss-nav-tabs><div class=oss-nav-pills>"),Ts=e.template("<span class=oss-kbd>Alt+I"),Rt=e.template("<span class=oss-kbd>Esc"),Ms=e.template("<div style=display:flex;gap:8px;width:100%;justify-content:space-between;align-items:center><span style=font-size:12px;opacity:0.68>↑/↓ navigate · ←/→ expand/collapse · Space check · Enter open · Ctrl+F find · Esc clear</span><div style=display:flex;gap:8px>"),Bs=e.template("<div class=oss-inline-box><span style=font-size:12.5px;font-weight:600>Save <!> session(s) as group:</span><div class=oss-inline-input-wrap>"),Ls=e.template("<div class=oss-llm-bar><span>LLM filter active: <strong></strong> unfinished out of <!> checked (<!>)"),Es=e.template("<div class=oss-empty>Failed: "),Mn=e.template("<div class=oss-empty>"),Rs=e.template("<div class=oss-empty>No sessions matched the current filter."),Nt=e.template("<div class=oss-tree-children>"),Bn=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label>/</span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),Ns=e.template("<div class=oss-tree-group><div class=oss-tree-hdr-row><input type=checkbox class=oss-check><button type=button class=oss-tree-hdr><span class=oss-tree-hdr-label></span><span class=oss-tree-hdr-sub></span><span class=oss-tree-count>"),Ln=e.template('<span class=oss-active-icon title="Running right now"><span class="oss-dot oss-dot-running">'),Os=e.template('<span class=oss-active-icon title="Needs approval or input"><span class="oss-dot oss-dot-attention">'),En=e.template('<span class=oss-active-icon title="Current active tab"><span class="oss-dot oss-dot-open">'),qs=e.template('<span class=oss-active-icon title="Open in a tab"><span class="oss-dot oss-dot-open">'),Fs=e.template('<span class="oss-badge oss-badge-running">running'),js=e.template('<span class="oss-badge oss-badge-attention">needs input'),Rn=e.template('<span class="oss-badge oss-badge-open">current tab'),Gs=e.template('<span class="oss-badge oss-badge-open">open tab'),Nn=e.template('<span class="oss-badge oss-badge-model">'),Us=e.template("<span class=oss-badge>matched: "),Ys=e.template("<span class=oss-badge>archived"),Hs=e.template("<span class=oss-badge>failed"),Xs=e.template("<div class=oss-snippet>"),Ws=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div><span class=oss-row-date></span></div><div class=oss-row-sub><span class=oss-dir></span><span class=oss-badge> prompts</span></div></button><div class=oss-row-actions><button type=button><span>"),Vs=e.template('<span class="oss-badge oss-badge-llm">LLM: '),Js=e.template("<div class=oss-empty>No user prompts recorded."),Qs=e.template("<div class=oss-prompt-card><div class=oss-prompt-time></div><div>"),Zs=e.template("<div class=oss-empty>No session tabs currently open."),eo=e.template("<div class=oss-row-wrap><div class=oss-check-wrap><input type=checkbox class=oss-check></div><button type=button class=oss-row><div class=oss-row-top><div class=oss-row-title-wrap><span class=oss-row-title></span></div></div><div class=oss-row-sub><span class=oss-dir></span></div></button><div class=oss-row-actions><button type=button><span>"),to=e.template('<div class=oss-empty>No bookmarked tab groups yet. Click "Bookmark all open" above, select multiple tabs on the tab bar (Ctrl/Shift+Click) and right-click, or select rows in Sessions / Open tabs.'),no=e.template("<span class=oss-kbd>Shift+Enter"),so=e.template("<span class=oss-kbd>Alt+="),oo=e.template("<span class=oss-kbd>F2"),ro=e.template("<span class=oss-kbd>Del"),io=e.template("<div class=oss-inline-box><div class=oss-inline-input-wrap>"),ao=e.template('<div class=oss-group-card><div class=oss-group-hdr><div class=oss-group-title-row><button type=button class=oss-group-pill title="Cycle group color"></button><strong style=font-size:13.5px></strong><span class=oss-badge> sessions</span><span style=font-size:11px;opacity:0.6></span></div><div style=display:flex;gap:6px;flex-wrap:wrap></div></div><div class=oss-group-items>'),lo=e.template("<div class=oss-group-item><button type=button class=oss-group-item-btn><span style=font-size:12.5px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap></span><span class=oss-dir style=font-size:11px;opacity:0.65>");const co=`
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
.oss-tree-hdr[data-active="true"] {
  background: color-mix(in oklch, currentColor 11%, transparent);
  outline: 1px solid color-mix(in oklch, currentColor 24%, transparent);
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
`,Be=[{id:"blue",label:"Steel",hex:"#3b82f6"},{id:"green",label:"Sage",hex:"#22c55e"},{id:"orange",label:"Copper",hex:"#f97316"},{id:"purple",label:"Iris",hex:"#8b5cf6"},{id:"pink",label:"Rose",hex:"#ec4899"},{id:"amber",label:"Amber",hex:"#eab308"}];function Ot(d){var T;return((T=Be.find(Z=>Z.id===d))==null?void 0:T.hex)??Be[0].hex}function po(d){const T=Be.findIndex(Z=>Z.id===d);return Be[(T+1)%Be.length].id}const uo=L.Schema.Struct({server:L.Schema.String,id:L.Schema.String}),mo=L.Schema.Struct({server:L.Schema.String,id:L.Schema.String,title:L.Schema.String,directory:L.Schema.String}),go=L.Schema.Struct({id:L.Schema.String,name:L.Schema.String,color:L.Schema.String,updatedAt:L.Schema.Number,sessions:L.Schema.Array(mo)}),fo=ae.Plugin.define({stores:{sessionTabs:ae.Store.global(L.Schema.Struct({open:L.Schema.Array(uo),activeId:L.Schema.String}),{open:[],activeId:""}),bookmarks:ae.Store.global(L.Schema.Struct({groups:L.Schema.Array(go)}),{groups:[]}),doneSessions:ae.Store.global(L.Schema.Struct({ids:L.Schema.Array(L.Schema.String)}),{ids:[]})}});function On(d){return String(d).padStart(2,"0")}function ho(d){const T=new Map;for(const le of d){const O=new Date(le.timeUpdated||le.timeCreated),ve=String(O.getFullYear()),me=ve.slice(-2),U=On(O.getMonth()+1),Ce=On(O.getDate()),Se=me,ge=`${me}/${U}`,Le=`${me}/${U}/${Ce}`;let J=T.get(Se);J||(J={yy:me,fullYear:ve,months:new Map,count:0},T.set(Se,J)),J.count++;let fe=J.months.get(ge);if(!fe){const _e=O.toLocaleDateString(void 0,{month:"short"});fe={mm:U,monthName:_e,days:new Map,count:0},J.months.set(ge,fe)}fe.count++;let $e=fe.days.get(Le);if(!$e){const _e=O.toLocaleDateString(void 0,{weekday:"short"});$e={dd:Ce,weekday:_e,items:[]},fe.days.set(Le,$e)}$e.items.push(le)}const Z=[];for(const[le,O]of T){const ve=[];for(const[me,U]of O.months){const Ce=[];for(const[Se,ge]of U.days)Ce.push({key:Se,dd:ge.dd,weekday:ge.weekday,items:ge.items});ve.push({key:me,mm:U.mm,monthName:U.monthName,days:Ce,count:U.count})}Z.push({key:le,yy:O.yy,fullYear:O.fullYear,months:ve,count:O.count})}return Z}function qt(d){if(!d)return"";const T=new Date(d),Z=new Date;return T.getFullYear()===Z.getFullYear()&&T.getMonth()===Z.getMonth()&&T.getDate()===Z.getDate()?T.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):T.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function Ft(d){return d.replace(/^\/home\/[^/]+/,"~")}function qn(d){if(!d)return"";const T=d.indexOf("/");return T>=0?d.slice(T+1):d}const bo=ae.Plugin.define({...fo,setup(d){d.add(ae.Style,co);const T=()=>d.servers.list().find(l=>{var h;return(h=d.servers.get(l))==null?void 0:h.builtin})??"sidecar",Z=o.createMemo(()=>new Set(d.stores.doneSessions.value.ids)),le=l=>Z().has(l),O=(l,h)=>{l.length!==0&&d.stores.doneSessions.update(b=>{const n=new Set(b.ids);for(const $ of l)h?n.add($):n.delete($);b.ids=[...n]})};let ve=!1,me="";o.createEffect(()=>{if(!d.layout.ready()||!d.stores.sessionTabs.ready()||d.servers.list().length===0)return;const h=d.tabs.list();if(!ve){ve=!0;const C=d.stores.sessionTabs.value;if(C.open.length>0){const S=new Set(h.map(z=>{var E;return(E=z.session)==null?void 0:E.id}).filter(z=>!!z)),f=T();for(const z of C.open){if(S.has(z.id))continue;const E=d.servers.get(z.server)?z.server:f;d.tabs.open({server:E,id:z.id},{focus:C.activeId===z.id})}return}}const b=[];let n="";for(const C of h)C.session&&(b.push({server:C.session.server.id,id:C.session.id}),C.active&&(n=C.session.id));const $=JSON.stringify({open:b,activeId:n});$!==me&&(me=$,d.stores.sessionTabs.set({open:b,activeId:n}))});const U=(l,h=!1)=>{if(l.length===0)return;const b=T();if(h){const n=new Set(l.map($=>$.id));for(const $ of d.tabs.list())$.session&&!n.has($.session.id)&&d.tabs.close($.key)}l.forEach((n,$)=>{const C=n.server&&d.servers.get(n.server)?n.server:b;d.tabs.open({server:C,id:n.id},{focus:$===l.length-1})})},Ce=o.createMemo(()=>{const l=new Set;for(const h of d.tabs.list())h.session&&l.add(h.session.id);return l}),Se=l=>{const h=Ce();let b=0;for(const n of l)h.has(n.id)&&b++;return b},ge=l=>{const h=new Set(l.sessions.map(n=>n.id));let b=0;for(const n of d.tabs.list())n.session&&h.has(n.session.id)&&(d.tabs.close(n.key),b++);d.toast.show({variant:b>0?"success":"default",title:b>0?`Closed ${b} tab(s) from "${l.name}"`:`No open tabs in "${l.name}"`})},Le=l=>{var n,$,C,S,f;if(!l.session)return;const h=((n=d.servers.get(l.session.server.id))==null?void 0:n.data)??(($=d.servers.get(T()))==null?void 0:$.data),b=h==null?void 0:h.session.get(l.session.id);return{server:l.session.server.id,id:l.session.id,title:((C=b==null?void 0:b.title)==null?void 0:C.trim())||l.session.id,directory:((S=l.session.location)==null?void 0:S.directory)||((f=b==null?void 0:b.location)==null?void 0:f.directory)||""}},J=()=>{const l=[],h=new Set;for(const b of d.tabs.list()){const n=Le(b);!n||h.has(n.id)||(h.add(n.id),l.push(n))}return l},fe=l=>{if(l.length===0)return"Tab group";const h=new Set(l.map(b=>b.directory).filter(Boolean));if(h.size===1){const n=[...h][0].split("/").filter(Boolean).pop();if(n)return n}return l[0].title.slice(0,40)||"Tab group"},$e=(l,h)=>{const b=l.trim();if(!b||h.length===0)return!1;const n=Be[d.stores.bookmarks.value.groups.length%Be.length].id,$={id:`grp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,name:b,color:n,updatedAt:Date.now(),sessions:h.map(C=>({...C}))};return d.stores.bookmarks.update(C=>{C.groups.unshift($)}),d.toast.show({variant:"success",title:`Saved tab group "${$.name}"`,description:`${h.length} session${h.length===1?"":"s"}`}),!0},_e=(l,h)=>{if(h.length===0)return;let b="",n=0;d.stores.bookmarks.update($=>{const C=$.groups.find(f=>f.id===l);if(!C)return;b=C.name;const S=new Set(C.sessions.map(f=>f.id));for(const f of h)S.has(f.id)||(C.sessions.push({...f}),S.add(f.id),n++);C.updatedAt=Date.now()}),b&&d.toast.show({variant:"success",title:`Updated "${b}"`,description:n>0?`Added ${n} session(s)`:"All selected sessions were already in this group"})},[We,St]=o.createSignal(null);let ct;const ke=()=>St(null),jt=l=>{const h=d.stores.bookmarks.value.groups,b=l.sessions.length,n=l.sessions.every(S=>le(S.id)),$=Math.min(l.x,Math.max(8,window.innerWidth-270)),C=Math.min(l.y,Math.max(8,window.innerHeight-320));return(()=>{var S=cs(),f=S.firstChild,z=f.firstChild,E=z.nextSibling;E.nextSibling;var q=f.nextSibling;q.firstChild;var j=q.nextSibling,ee=j.nextSibling,ze=ee.firstChild;S.$$contextmenu=M=>M.preventDefault();var Qe=ct;return typeof Qe=="function"?e.use(Qe,S):ct=S,e.setStyleProperty(S,"left",`${$}px`),e.setStyleProperty(S,"top",`${C}px`),e.insert(f,b,z),e.insert(f,b===1?"session":"sessions",E),q.$$click=()=>{const M=l.sessions,Y=l.onDone;ke(),De&&dt?dt(M):Je("bookmarks",M),Y==null||Y()},e.insert(q,e.createComponent(d.ui.Icon,{name:"plus",size:"small"}),null),e.insert(S,e.createComponent(o.Show,{get when(){return h.length>0},get children(){return[rs(),is(),e.createComponent(o.For,{each:h,children:M=>(()=>{var Y=ds(),ce=Y.firstChild,he=ce.firstChild,de=he.nextSibling,Ze=ce.nextSibling;return Y.$$click=()=>{var Re;_e(M.id,l.sessions),(Re=l.onDone)==null||Re.call(l),ke()},e.insert(de,()=>M.name),e.insert(Ze,()=>M.sessions.length),e.effect(Re=>e.setStyleProperty(he,"background",Ot(M.color))),Y})()})]}}),j),e.insert(S,e.createComponent(o.Show,{get when(){return l.showOpenAction},get children(){var M=as(),Y=M.firstChild;return Y.firstChild,M.$$click=()=>{var ce;U(l.sessions,!1),(ce=l.onDone)==null||ce.call(l),ke()},e.insert(Y,b>1?`${b} sessions`:"session",null),M}}),ee),e.insert(S,e.createComponent(o.Show,{get when(){return e.memo(()=>!!(l.showCloseTabsAction&&l.tabKeys))()&&l.tabKeys.length>0},get children(){var M=ls(),Y=M.firstChild,ce=Y.firstChild,he=ce.nextSibling;return he.nextSibling,M.$$click=()=>{var de;for(const Ze of l.tabKeys??[])d.tabs.close(Ze);(de=l.onDone)==null||de.call(l),ke()},e.insert(Y,()=>l.tabKeys.length,he),M}}),ee),ee.$$click=()=>{O(l.sessions.map(M=>M.id),!n),ke()},e.insert(ze,n?"Mark as To be continued":"Mark as Done"),S})()},[Ie,Ee]=o.createSignal(new Set);let Ve;o.createEffect(()=>{const l=Ie();document.querySelectorAll("[data-titlebar-tab-slot][data-tab-key]").forEach(b=>{const n=b.dataset.tabKey;n&&l.has(n)?b.setAttribute("data-oss-tab-selected","true"):b.removeAttribute("data-oss-tab-selected")})});const Gt=l=>{We()&&ct&&!ct.contains(l.target)&&ke()},Ut=l=>{var $,C,S;if(l.button!==0)return;const h=l.target,b=($=h==null?void 0:h.closest)==null?void 0:$.call(h,"[data-titlebar-tab-slot][data-tab-key]");if(!b){Ie().size>0&&!((C=h==null?void 0:h.closest)!=null&&C.call(h,".oss-ctx-menu"))&&Ee(new Set);return}const n=b.dataset.tabKey;if(n)if(l.ctrlKey||l.metaKey)l.preventDefault(),l.stopPropagation(),Ee(f=>{const z=new Set(f);return z.has(n)?z.delete(n):z.add(n),z}),Ve=n;else if(l.shiftKey){l.preventDefault(),l.stopPropagation();const f=d.tabs.list().map(j=>j.key),z=Ve??((S=d.tabs.list().find(j=>j.active))==null?void 0:S.key)??n,E=f.indexOf(z),q=f.indexOf(n);if(E!==-1&&q!==-1){const[j,ee]=E<=q?[E,q]:[q,E];Ee(new Set(f.slice(j,ee+1)))}else Ee(new Set([n]));Ve=n}else Ie().size>0&&Ee(new Set),Ve=n},Yt=l=>{var E;const h=l.target,b=(E=h==null?void 0:h.closest)==null?void 0:E.call(h,"[data-titlebar-tab-slot][data-tab-key]");if(!b)return;const n=b.dataset.tabKey;if(!n)return;const $=Ie(),C=$.size>0&&$.has(n)?[...$]:l.ctrlKey||l.metaKey||l.shiftKey?[n]:[];if(C.length===0)return;const S=new Map(d.tabs.list().map(q=>[q.key,q])),f=[],z=[];for(const q of C){const j=S.get(q),ee=j?Le(j):void 0;ee&&(f.push(ee),z.push(q))}f.length!==0&&(l.preventDefault(),l.stopPropagation(),St({x:l.clientX,y:l.clientY,sessions:f,tabKeys:z,showCloseTabsAction:!0,onDone:()=>Ee(new Set)}))},Ht=l=>{l.key==="Escape"&&We()&&ke()};document.addEventListener("pointerdown",Gt,!0),document.addEventListener("click",Ut,!0),document.addEventListener("contextmenu",Yt,!0),document.addEventListener("keydown",Ht,!0),o.onCleanup(()=>{document.removeEventListener("pointerdown",Gt,!0),document.removeEventListener("click",Ut,!0),document.removeEventListener("contextmenu",Yt,!0),document.removeEventListener("keydown",Ht,!0)});let De,dt;const Je=(l="sessions",h)=>{var C;De&&(De.close(),De=void 0);const b=(C=d.sessions.current())==null?void 0:C.directory,n=d.ui,$=d.dialogs.open(S=>{const[f,z]=o.createSignal(l),[E,q]=o.createSignal(""),[j,ee]=o.createSignal(!1),[ze,Qe]=o.createSignal(!1),[M,Y]=o.createSignal("tbc"),[ce,he]=o.createSignal(500),[de,Ze]=o.createSignal(null),[Re,Xt]=o.createSignal(!0),[Fn,Wt]=o.createSignal(!1),[jn,Vt]=o.createSignal(!1),[Ae,$t]=o.createSignal(null),[Gn,pt]=o.createSignal(null),[ye,ut]=o.createSignal(void 0),[Ne,pe]=o.createSignal(void 0),[Pe,Jt]=o.createSignal(void 0),[P,R]=o.createSignal(new Set),[Un,Qt]=o.createSignal(void 0),[_t,Zt]=o.createSignal(!1),[Yn,en]=o.createSignal(!1),[tn,It]=o.createSignal([]),[Hn,Oe]=o.createSignal({}),[Dt,nn]=o.createSignal("auto"),[sn,qe]=o.createSignal(h&&h.length>0?{sessions:h,name:fe(h)}:null),[on,Fe]=o.createSignal(null),[zt,At]=o.createSignal("");let et,Ke=null;const mt=(t,r)=>{if(t.length===0){d.toast.show({variant:"default",title:"No sessions selected to bookmark"});return}qe({sessions:t,name:fe(t),onSaved:r})};dt=t=>{mt(t)},o.onCleanup(()=>{De===$&&(De=void 0),dt=void 0});const Xn=o.createMemo(()=>{var i;const t=d.servers.get(T()),r=t==null?void 0:t.data,m=new Set,y=new Set;if(r){for(const c of r.session.active())m.add(r.session.root(c));for(const c of r.session.permission.sessions())y.add(r.session.root(c));for(const c of r.session.form.sessions())y.add(r.session.root(c))}const s=new Set;let p;for(const c of d.tabs.list()){const w=(i=c.session)==null?void 0:i.id;if(!w)continue;const x=r?r.session.root(w):w;s.add(x),c.active&&(p=x)}return{runningRoots:m,attentionRoots:y,openTabs:s,focusedSessionId:p}}),rn=t=>{const r=Xn();return r.attentionRoots.has(t)?"attention":r.runningRoots.has(t)?"running":r.focusedSessionId===t?"focused":r.openTabs.has(t)?"open":"idle"};let A,gt=0,ft=0;const xe=o.createMemo(()=>{var t;return((t=de())==null?void 0:t.items)??[]}),ht=o.createMemo(()=>ho(xe())),W=o.createMemo(()=>d.stores.bookmarks.value.groups),H=o.createMemo(()=>{var y;const t=T(),r=(y=d.servers.get(t))==null?void 0:y.data,m=[];for(const s of d.tabs.list()){const p=Le(s);if(!p)continue;const i=r==null?void 0:r.session.get(p.id),c=i==null?void 0:i.model,w=c?`${c.providerID}/${c.id}`:"";m.push({tabKey:s.key,session:p,active:s.active,lastModel:w})}return m}),Wn=o.createMemo(()=>{const t=new Set,r=ht();if(r.length===0)return t;const m=r[0];if(t.add(m.key),m.months.length>0){const y=m.months[0];t.add(y.key);for(const s of y.days.slice(0,2))t.add(s.key)}return t}),te=t=>{const r=Hn()[t];if(r!==void 0)return r;if(E().trim().length>0||Ae()!==null)return!0;const m=Dt();return m==="expanded"?!0:m==="collapsed"?!1:Wn().has(t)},bt=t=>{const r=!te(t);Oe(m=>({...m,[t]:r}))},Te=o.createMemo(()=>{const t=[];for(const r of ht())if(te(r.key)){for(const m of r.months)if(te(m.key))for(const y of m.days)te(y.key)&&t.push(...y.items)}return t}),tt=o.createMemo(()=>{const t=ye(),r=Te();return(t?r.find(m=>m.sessionId===t):void 0)??r[0]??xe()[0]}),Pt=o.createMemo(()=>{const t=P(),r=T();return f()==="openTabs"?H().filter(m=>t.has(m.session.id)).map(m=>m.session):xe().filter(m=>t.has(m.sessionId)).map(m=>({server:r,id:m.sessionId,title:m.title,directory:m.directory}))}),je=(t,r=!1)=>{const m=f()==="openTabs"?H().map(s=>s.session.id):Te().map(s=>s.sessionId),y=Un();if(r&&y&&y!==t){const s=m.indexOf(y),p=m.indexOf(t);if(s!==-1&&p!==-1){const[i,c]=s<=p?[s,p]:[p,s];R(w=>{const x=new Set(w);for(const _ of m.slice(i,c+1))x.add(_);return x}),Qt(t);return}}R(s=>{const p=new Set(s);return p.has(t)?p.delete(t):p.add(t),p}),Qt(t)},nt=t=>{t.length!==0&&R(r=>{const m=new Set(r);if(t.every(s=>m.has(s)))for(const s of t)m.delete(s);else for(const s of t)m.add(s);return m})},an=async(t,r,m,y,s,p,i)=>{var w;const c=++gt;Xt(!0),pt(null);try{const x=p?[...p.reasons.keys()]:y==="done"?s:void 0,_=!p&&y==="tbc"?s:void 0,D=await d.client.rpc(Ct).search({query:t,directory:r&&b?b:void 0,includeArchived:m,onlySessionIds:x,excludeSessionIds:_,limit:i,offset:0});if(c!==gt)return;Ze(D),(!ye()||!D.items.some(B=>B.sessionId===ye()))&&ut((w=D.items[0])==null?void 0:w.sessionId)}catch(x){if(c!==gt)return;pt(x instanceof Error?x.message:String(x))}finally{c===gt&&Xt(!1)}};let Kt;o.createEffect(()=>{const t=E(),r=j(),m=ze(),y=M(),s=d.stores.doneSessions.value.ids,p=Ae(),i=ce();clearTimeout(Kt),Kt=setTimeout(()=>{an(t,r,m,y,s,p,i)},t?110:0)}),o.onCleanup(()=>clearTimeout(Kt)),o.createEffect(()=>{const t=_t(),r=tt();if(!t||!r||f()!=="sessions"){It([]);return}const m=++ft;en(!0),d.client.rpc(Ct).prompts({sessionId:r.sessionId}).then(y=>{if(m!==ft)return;It(y.prompts)}).catch(()=>{m===ft&&It([])}).finally(()=>{m===ft&&en(!1)})});const Tt=t=>{const r=t??tt();r&&(U([{id:r.sessionId}]),S.close())},Mt=()=>{const t=Pt();t.length!==0&&(U(t),S.close())},Bt=()=>{const t=Pt();t.length!==0&&mt(t,()=>R(new Set))},ln=async()=>{Wt(!0);try{await d.client.rpc(Ct).refresh({}),await an(E(),j(),ze(),M(),d.stores.doneSessions.value.ids,Ae(),ce())}finally{Wt(!1)}},cn=async()=>{Vt(!0),pt(null);try{const t=await d.client.rpc(Ct).findUnfinished({excludeSessionIds:d.stores.doneSessions.value.ids,directory:j()&&b?b:void 0,includeArchived:ze(),limit:120}),r=new Map;for(const m of t.matches)r.set(m.sessionId,m.reason);$t({scanned:t.scanned,model:t.model,reasons:r}),z("sessions")}catch(t){pt(t instanceof Error?t.message:String(t))}finally{Vt(!1)}},dn=(t,r,m)=>{t.preventDefault(),t.stopPropagation();const y=P();let s,p;y.size>0&&y.has(r.id)?(s=Pt(),f()==="openTabs"&&(p=H().filter(i=>y.has(i.session.id)).map(i=>i.tabKey))):(s=[r],m&&(p=[m])),St({x:t.clientX,y:t.clientY,sessions:s,tabKeys:p,showOpenAction:f()==="sessions",showCloseTabsAction:f()==="openTabs",onDone:()=>R(new Set)})},pn=o.createMemo(()=>{const t=[];for(const r of ht()){const m=`node:${r.key}`,y=r.months.flatMap(p=>p.days.flatMap(i=>i.items.map(c=>c.sessionId))),s=r.months[0]?`node:${r.months[0].key}`:void 0;if(t.push({navId:m,kind:"node",nodeKey:r.key,parentNavId:void 0,firstChildNavId:s,sessionIds:y}),!!te(r.key))for(const p of r.months){const i=`node:${p.key}`,c=p.days.flatMap(x=>x.items.map(_=>_.sessionId)),w=p.days[0]?`node:${p.days[0].key}`:void 0;if(t.push({navId:i,kind:"node",nodeKey:p.key,parentNavId:m,firstChildNavId:w,sessionIds:c}),!!te(p.key))for(const x of p.days){const _=`node:${x.key}`,D=x.items.map(G=>G.sessionId),B=x.items[0]?`ses:${x.items[0].sessionId}`:void 0;if(t.push({navId:_,kind:"node",nodeKey:x.key,parentNavId:i,firstChildNavId:B,sessionIds:D}),!!te(x.key))for(const G of x.items)t.push({navId:`ses:${G.sessionId}`,kind:"session",sessionId:G.sessionId,parentNavId:_,sessionIds:[G.sessionId]})}}}return t}),vt=o.createMemo(()=>new Map(pn().map(t=>[t.navId,t]))),kt=o.createMemo(()=>f()==="sessions"?pn().map(t=>t.navId):f()==="openTabs"?H().map(t=>`ses:${t.session.id}`):f()==="bookmarks"?W().map(t=>`grp:${t.id}`):[]),Me=t=>{var r;pe(t),t.startsWith("ses:")?ut(t.slice(4)):t.startsWith("grp:")&&Jt(t.slice(4)),(r=A==null?void 0:A.querySelector(`[data-nav-id="${t}"]`))==null||r.scrollIntoView({block:"nearest"})},Ge=()=>{const t=Ne(),r=kt();if(t&&r.includes(t))return t;if(f()==="bookmarks"){const y=Pe();return y&&r.includes(`grp:${y}`)?`grp:${y}`:void 0}const m=ye();return m&&r.includes(`ses:${m}`)?`ses:${m}`:void 0},Vn=t=>{if(!A)return;const r=A.getBoundingClientRect(),y=Array.from(A.querySelectorAll("[data-nav-id]")).filter(c=>{const w=c.getBoundingClientRect();return w.bottom>r.top+6&&w.top<r.bottom-6});if(y.length===0)return;const s=y.filter(c=>{const w=c.getBoundingClientRect();return w.top>=r.top-2&&w.bottom<=r.bottom+2}),p=s.length>0?s:y,i=t==="first"?p[0]:p[p.length-1];return(i==null?void 0:i.getAttribute("data-nav-id"))??void 0},un=t=>{if(!t||!A)return!1;const r=A.querySelector(`[data-nav-id="${t}"]`);if(!r)return!1;const m=A.getBoundingClientRect(),y=r.getBoundingClientRect();return y.bottom>m.top+4&&y.top<m.bottom-4},mn=t=>{const r=kt();if(r.length===0)return;const m=document.activeElement;m&&(m.tagName==="INPUT"||m.tagName==="TEXTAREA")&&(A==null||A.focus({preventScroll:!0}));const y=Ge(),s=t>0&&Ke==="down"||t>0&&!un(y)?"first":t<0&&Ke==="up"||t<0&&!un(y)?"last":null;if(Ke=null,s){const c=Vn(s);if(c){Me(c);return}}const p=y?r.indexOf(y):-1,i=p===-1?t>0?0:r.length-1:(p+t+r.length)%r.length;Me(r[i])},gn=t=>{var p,i,c,w,x,_,D,B,G,se;const r=t.target,m=(r==null?void 0:r.tagName)==="INPUT"&&r.type!=="checkbox"&&r.type!=="button",y=(r==null?void 0:r.tagName)==="TEXTAREA",s=m||y;if(t.key==="Escape"){if(We()){t.preventDefault(),t.stopPropagation(),ke();return}if(sn()){t.preventDefault(),t.stopPropagation(),qe(null);return}if(on()){t.preventDefault(),t.stopPropagation(),Fe(null);return}if(E().trim().length>0){t.preventDefault(),t.stopPropagation(),q("");return}return}if(!((p=r==null?void 0:r.closest)!=null&&p.call(r,".oss-inline-box"))){if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="f"){t.preventDefault(),t.stopPropagation();const u=et==null?void 0:et.querySelector(".oss-search-wrap input");u==null||u.focus(),u==null||u.select();return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="r"){t.preventDefault(),t.stopPropagation(),ln();return}if(t.altKey&&!t.ctrlKey&&!t.metaKey){const u=t.key.toLowerCase();if(u==="1"){t.preventDefault(),t.stopPropagation(),R(new Set),z("sessions");return}if(u==="2"){t.preventDefault(),t.stopPropagation(),R(new Set),z("openTabs");return}if(u==="3"){t.preventDefault(),t.stopPropagation(),R(new Set),z("bookmarks");return}if(u==="w"){t.preventDefault(),t.stopPropagation(),R(new Set),z(a=>a==="sessions"?"openTabs":a==="openTabs"?"bookmarks":"sessions");return}if(u==="b"){t.preventDefault(),t.stopPropagation(),mt(J());return}if(u==="u"){t.preventDefault(),t.stopPropagation(),Ae()?$t(null):cn();return}if(u==="l"&&f()==="sessions"){(((i=de())==null?void 0:i.total)??0)>xe().length&&(t.preventDefault(),t.stopPropagation(),he(a=>a+500));return}if(u==="s"){t.preventDefault(),t.stopPropagation(),Y(a=>a==="tbc"?"all":a==="all"?"done":"tbc");return}if(u==="p"&&b){t.preventDefault(),t.stopPropagation(),ee(a=>!a);return}if(u==="h"){t.preventDefault(),t.stopPropagation(),Qe(a=>!a);return}if(u==="e"){t.preventDefault(),t.stopPropagation(),Oe({}),nn(a=>a==="expanded"?"collapsed":"expanded");return}if(u==="i"&&f()==="sessions"){t.preventDefault(),t.stopPropagation(),Zt(a=>!a);return}if(u==="g"&&P().size>0){t.preventDefault(),t.stopPropagation(),Bt();return}if(u==="m"&&P().size>0){t.preventDefault(),t.stopPropagation(),O([...P()],!0),R(new Set);return}if(u==="t"&&P().size>0){t.preventDefault(),t.stopPropagation(),O([...P()],!1),R(new Set);return}if(u==="c"){if(f()==="bookmarks"){const a=Pe()??((c=W()[0])==null?void 0:c.id),g=W().find(K=>K.id===a);g&&(t.preventDefault(),t.stopPropagation(),ge(g));return}if(f()==="openTabs"&&P().size>0){t.preventDefault(),t.stopPropagation();const a=P();for(const g of H())a.has(g.session.id)&&d.tabs.close(g.tabKey);R(new Set);return}}if((u==="="||u==="+")&&f()==="bookmarks"){const a=Pe()??((w=W()[0])==null?void 0:w.id),g=W().find(K=>K.id===a);g&&(t.preventDefault(),t.stopPropagation(),_e(g.id,J()));return}if(u==="0"&&P().size>0){t.preventDefault(),t.stopPropagation(),R(new Set);return}}if(t.key==="F2"&&f()==="bookmarks"){const u=Pe()??((x=W()[0])==null?void 0:x.id),a=W().find(g=>g.id===u);a&&(t.preventDefault(),t.stopPropagation(),Fe(a.id),At(a.name));return}if(t.key==="Delete"&&!s&&f()==="bookmarks"){const u=Pe()??((_=W()[0])==null?void 0:_.id),a=W().find(g=>g.id===u);a&&(t.preventDefault(),t.stopPropagation(),d.stores.bookmarks.update(g=>{g.groups=g.groups.filter(K=>K.id!==a.id)}));return}if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="a"&&!s){const u=f()==="sessions"?Te().map(a=>a.sessionId):f()==="openTabs"?H().map(a=>a.session.id):[];u.length>0&&(t.preventDefault(),t.stopPropagation(),nt(u));return}if(t.key==="ArrowLeft"&&!s&&f()==="sessions"){const u=Ge(),a=u?vt().get(u):void 0;if(!a)return;t.preventDefault(),t.stopPropagation(),a.kind==="node"&&a.nodeKey&&te(a.nodeKey)?Oe(g=>({...g,[a.nodeKey]:!1})):a.parentNavId&&Me(a.parentNavId);return}if(t.key==="ArrowRight"&&!s&&f()==="sessions"){const u=Ge(),a=u?vt().get(u):void 0;if(!a)return;t.preventDefault(),t.stopPropagation(),a.kind==="node"&&a.nodeKey&&(te(a.nodeKey)?a.firstChildNavId&&Me(a.firstChildNavId):Oe(g=>({...g,[a.nodeKey]:!0})));return}if(t.key==="PageDown"){if(A){t.preventDefault(),t.stopPropagation();const u=Math.max(100,A.clientHeight-40);A.scrollTop=Math.min(A.scrollHeight-A.clientHeight,A.scrollTop+u),Ke="down";const a=document.activeElement;a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA")&&A.focus({preventScroll:!0})}return}if(t.key==="PageUp"){if(A){t.preventDefault(),t.stopPropagation();const u=Math.max(100,A.clientHeight-40);A.scrollTop=Math.max(0,A.scrollTop-u),Ke="up";const a=document.activeElement;a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA")&&A.focus({preventScroll:!0})}return}if(t.key==="ArrowDown"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="n"){t.preventDefault(),t.stopPropagation(),mn(1);return}if(t.key==="ArrowUp"||(t.ctrlKey||t.metaKey)&&!t.shiftKey&&t.key.toLowerCase()==="p"){t.preventDefault(),t.stopPropagation(),mn(-1);return}if(t.key==="Home"&&!s){const u=kt();u.length>0&&(t.preventDefault(),t.stopPropagation(),Ke=null,Me(u[0]));return}if(t.key==="End"&&!s){const u=kt();u.length>0&&(t.preventDefault(),t.stopPropagation(),Ke=null,Me(u[u.length-1]));return}if(t.code==="Space"&&(!s||t.ctrlKey||t.metaKey)){if(f()==="sessions"){const u=Ge(),a=u?vt().get(u):void 0;if((a==null?void 0:a.kind)==="node"){t.preventDefault(),t.stopPropagation(),nt(a.sessionIds);return}const g=(a==null?void 0:a.sessionId)??ye()??((D=Te()[0])==null?void 0:D.sessionId);g&&(t.preventDefault(),t.stopPropagation(),je(g,t.shiftKey));return}if(f()==="openTabs"){const u=Ge(),a=u!=null&&u.startsWith("ses:")?u.slice(4):ye()??((B=H()[0])==null?void 0:B.session.id);a&&(t.preventDefault(),t.stopPropagation(),je(a,t.shiftKey))}return}if(t.key==="Enter"&&!t.isComposing){if(t.preventDefault(),t.stopPropagation(),f()==="bookmarks"){const u=Pe()??((G=W()[0])==null?void 0:G.id),a=W().find(g=>g.id===u);a&&(U(a.sessions,t.shiftKey),S.close());return}if(f()==="sessions"){const u=Ge(),a=u?vt().get(u):void 0;if((a==null?void 0:a.kind)==="node"&&a.nodeKey&&P().size===0){bt(a.nodeKey);return}}if(P().size>0)Mt();else if(f()==="openTabs"){const u=ye()??((se=H()[0])==null?void 0:se.session.id),a=H().find(g=>g.session.id===u);a&&(d.tabs.focus(a.tabKey),S.close())}else Tt()}}};return document.addEventListener("keydown",gn,!0),o.onCleanup(()=>document.removeEventListener("keydown",gn,!0)),e.createComponent(n.Dialog,{title:"All sessions, prompts & tab groups",description:"Browse YY/MM/DD history, mark Done/TBC, find unfinished sessions with an LLM, or right-click multi-selected tabs to bookmark into Chrome-style groups.",size:"x-large",get footer(){return(()=>{var t=Ms(),r=t.firstChild,m=r.nextSibling;return e.insert(m,e.createComponent(o.Show,{get when(){return f()==="sessions"},get children(){return e.createComponent(n.Button,{variant:"ghost",icon:"comment",onClick:()=>Zt(y=>!y),get children(){return[e.memo(()=>_t()?"Hide prompts":"Inspect prompts"),Ts()]}})}}),null),e.insert(m,e.createComponent(n.Button,{variant:"neutral",icon:"close",get onClick(){return S.close},get children(){return["Close",Rt()]}}),null),e.insert(m,e.createComponent(o.Show,{get when(){return P().size>0},get fallback(){return e.createComponent(o.Show,{get when(){return f()==="sessions"},get children(){return e.createComponent(n.Button,{variant:"contrast",icon:"arrow-up-right",get disabled(){return!tt()},onClick:()=>Tt(),get children(){return["Open session",Xe()]}})}})},get children(){return e.createComponent(n.Button,{variant:"contrast",icon:"arrow-up-right",onClick:Mt,get children(){return["Open ",e.memo(()=>P().size)," selected",Xe()]}})}}),null),t})()},get children(){var t=Ks(),r=t.firstChild,m=r.firstChild,y=et;return typeof y=="function"?e.use(y,t):et=t,e.insert(m,e.createComponent(n.Button,{size:"small",get variant(){return f()==="sessions"?"contrast":"ghost"},icon:"calendar",onClick:()=>{R(new Set),z("sessions")},get children(){return["Sessions (YY/MM/DD)",ps()]}}),null),e.insert(m,e.createComponent(n.Button,{size:"small",get variant(){return f()==="openTabs"?"contrast":"ghost"},icon:"sessions-stack",onClick:()=>{R(new Set),z("openTabs")},get children(){return["Open tabs (",e.memo(()=>H().length),")",us()]}}),null),e.insert(m,e.createComponent(n.Button,{size:"small",get variant(){return f()==="bookmarks"?"contrast":"ghost"},icon:"pin",onClick:()=>{R(new Set),z("bookmarks")},get children(){return["Bookmarked tab groups (",e.memo(()=>W().length),")",ms()]}}),null),e.insert(r,e.createComponent(n.Button,{size:"small",variant:"neutral",icon:"plus",onClick:()=>mt(J()),get children(){return["Bookmark all open (",e.memo(()=>J().length),")",gs()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return sn()},keyed:!0,children:s=>(()=>{var p=Bs(),i=p.firstChild,c=i.firstChild,w=c.nextSibling;w.nextSibling;var x=i.nextSibling;return e.insert(i,()=>s.sessions.length,w),e.insert(x,e.createComponent(n.TextInput,{label:"Tab group name",placeholder:"Group name (e.g. vedAH-svara)",get value(){return s.name},onInput:_=>qe(D=>D?{...D,name:_}:null),onSubmit:_=>{var D;$e(_,s.sessions)&&((D=s.onSaved)==null||D.call(s),qe(null))},autofocus:!0})),e.insert(p,e.createComponent(n.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!s.name.trim()},onClick:()=>{var _;$e(s.name,s.sessions)&&((_=s.onSaved)==null||_.call(s),qe(null))},get children(){return["Save group",Xe()]}}),null),e.insert(p,e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>qe(null),get children(){return["Cancel",Rt()]}}),null),p})()}),null),e.insert(t,e.createComponent(o.Show,{get when(){return f()==="sessions"},get children(){return[(()=>{var s=ys(),p=s.firstChild,i=p.nextSibling;return e.insert(p,e.createComponent(n.TextInput,{label:"Search sessions and prompts",placeholder:"Search titles, prompts, folder, or ses_... ID (Ctrl+F)",type:"search",get value(){return E()},onInput:c=>{Oe({}),he(500),q(c)},autofocus:!0})),e.insert(i,e.createComponent(n.Button,{size:"small",get variant(){return Ae()?"contrast":"neutral"},icon:"bolt",get busy(){return jn()},onClick:()=>void cn(),get children(){return["Find unfinished (LLM)",Dn()]}}),null),e.insert(i,e.createComponent(n.Button,{size:"small",get variant(){return M()==="tbc"?"contrast":"neutral"},icon:"checklist",onClick:()=>Y(c=>c==="tbc"?"all":c==="all"?"done":"tbc"),get children(){return[e.memo(()=>e.memo(()=>M()==="tbc")()?"Status: TBC only":M()==="done"?"Status: Done only":"Status: All"),fs()]}}),null),e.insert(i,e.createComponent(o.Show,{when:b,get children(){return e.createComponent(n.Button,{size:"small",get variant(){return j()?"contrast":"neutral"},icon:"folder",onClick:()=>ee(c=>!c),get children(){return[e.memo(()=>j()?"Current folder":"All projects"),hs()]}})}}),null),e.insert(i,e.createComponent(n.Button,{size:"small",get variant(){return ze()?"contrast":"neutral"},icon:"archive",onClick:()=>Qe(c=>!c),get children(){return[e.memo(()=>ze()?"Archived: shown":"Archived: hidden"),bs()]}}),null),e.insert(i,e.createComponent(n.Button,{size:"small",variant:"ghost",get icon(){return Dt()==="expanded"?"collapse":"expand"},onClick:()=>{Oe({}),nn(c=>c==="expanded"?"collapsed":"expanded")},get children(){return[e.memo(()=>Dt()==="expanded"?"Collapse all":"Expand all"),vs()]}}),null),e.insert(i,e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"refresh",get busy(){return Fn()},onClick:()=>void ln(),get children(){return["Refresh",ks()]}}),null),s})(),e.createComponent(o.Show,{get when(){return Ae()},children:s=>(()=>{var p=Ls(),i=p.firstChild,c=i.firstChild,w=c.nextSibling,x=w.nextSibling,_=x.nextSibling,D=_.nextSibling,B=D.nextSibling;return B.nextSibling,e.insert(w,()=>s().reasons.size),e.insert(i,()=>s().scanned,_),e.insert(i,()=>s().model,B),e.insert(p,e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>$t(null),get children(){return["Clear LLM filter",Dn()]}}),null),p})()}),e.createComponent(o.Show,{get when(){return P().size>0},get children(){var s=Cs(),p=s.firstChild,i=p.firstChild;return e.insert(i,()=>P().size),e.insert(s,e.createComponent(n.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:Mt,get children(){return["Open ",e.memo(()=>P().size)," selected",Xe()]}}),null),e.insert(s,e.createComponent(n.Button,{size:"small",variant:"neutral",icon:"pin",onClick:Bt,get children(){return["Bookmark as group",zn()]}}),null),e.insert(s,e.createComponent(n.Button,{size:"small",variant:"neutral",icon:"circle-check",onClick:()=>{O([...P()],!0),R(new Set)},get children(){return["Mark Done",xs()]}}),null),e.insert(s,e.createComponent(n.Button,{size:"small",variant:"neutral",icon:"clock",onClick:()=>{O([...P()],!1),R(new Set)},get children(){return["Mark TBC",ws()]}}),null),e.insert(s,e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>R(new Set),get children(){return["Clear",An()]}}),null),s}}),(()=>{var s=Ss(),p=s.firstChild,i=p.nextSibling;return e.insert(p,e.createComponent(o.Show,{get when(){return de()},fallback:"Indexing sessions…",children:c=>`Showing ${c().items.length} of ${c().total} matches (${c().indexedSessions} sessions · ${c().indexedPrompts} user prompts · ${Z().size} marked done)`})),e.insert(i,e.createComponent(o.Show,{get when(){return Te().length>0},get children(){return e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>nt(Te().map(c=>c.sessionId)),get children(){return[e.memo(()=>Te().every(c=>P().has(c.sessionId))?"Unselect visible":"Select visible"),Pn()]}})}}),null),e.insert(i,e.createComponent(o.Show,{get when(){return Re()},get children(){return e.createComponent(n.Loader,{size:"small"})}}),null),s})(),e.createComponent(o.Show,{get when(){return Gn()},children:s=>(()=>{var p=Es();return p.firstChild,e.insert(p,s,null),p})()}),(()=>{var s=zs(),p=s.firstChild,i=A;return typeof i=="function"?e.use(i,p):A=p,e.insert(p,e.createComponent(o.Show,{get when(){return!Re()||xe().length>0},get fallback(){return(()=>{var c=Mn();return e.insert(c,e.createComponent(n.Loader,{size:"normal"})),c})()},get children(){return e.createComponent(o.Show,{get when(){return xe().length>0},get fallback(){return Rs()},get children(){return[e.createComponent(o.For,{get each(){return ht()},children:c=>{const w=()=>te(c.key);return(()=>{var x=Bn(),_=x.firstChild,D=_.firstChild,B=D.firstChild,G=B.firstChild,se=B.nextSibling,u=se.nextSibling;return D.$$click=()=>{pe(`node:${c.key}`),bt(c.key)},D.addEventListener("mouseenter",()=>pe(`node:${c.key}`)),e.insert(D,e.createComponent(n.Icon,{get name(){return w()?"chevron-down":"chevron-right"},size:"small"}),B),e.insert(B,()=>c.yy,G),e.insert(se,()=>c.fullYear),e.insert(u,()=>c.count),e.insert(x,e.createComponent(o.Show,{get when(){return w()},get children(){var a=Nt();return e.insert(a,e.createComponent(o.For,{get each(){return c.months},children:g=>{const K=()=>te(g.key);return(()=>{var N=Bn(),V=N.firstChild,k=V.firstChild,F=k.firstChild,Q=F.firstChild,be=F.nextSibling,yt=be.nextSibling;return k.$$click=()=>{pe(`node:${g.key}`),bt(g.key)},k.addEventListener("mouseenter",()=>pe(`node:${g.key}`)),e.insert(k,e.createComponent(n.Icon,{get name(){return K()?"chevron-down":"chevron-right"},size:"small"}),F),e.insert(F,()=>g.key,Q),e.insert(be,()=>g.monthName),e.insert(yt,()=>g.count),e.insert(N,e.createComponent(o.Show,{get when(){return K()},get children(){var oe=Nt();return e.insert(oe,e.createComponent(o.For,{get each(){return g.days},children:X=>{const st=()=>te(X.key),Lt=()=>X.items.map(ot=>ot.sessionId);return(()=>{var ot=Ns(),Jn=ot.firstChild,xt=Jn.firstChild,Ue=xt.nextSibling,Et=Ue.firstChild,fn=Et.nextSibling,Qn=fn.nextSibling;return xt.addEventListener("change",()=>nt(Lt())),Ue.$$click=()=>{pe(`node:${X.key}`),bt(X.key)},Ue.addEventListener("mouseenter",()=>pe(`node:${X.key}`)),e.insert(Ue,e.createComponent(n.Icon,{get name(){return st()?"chevron-down":"chevron-right"},size:"small"}),Et),e.insert(Et,()=>X.key),e.insert(fn,()=>X.weekday),e.insert(Qn,()=>X.items.length),e.insert(ot,e.createComponent(o.Show,{get when(){return st()},get children(){var ne=Nt();return e.insert(ne,e.createComponent(o.For,{get each(){return X.items},children:I=>{const re=()=>rn(I.sessionId),rt=()=>qn(I.lastModel),it=()=>le(I.sessionId),Zn=()=>{var ie;return(ie=Ae())==null?void 0:ie.reasons.get(I.sessionId)},es=()=>({server:T(),id:I.sessionId,title:I.title,directory:I.directory});return(()=>{var ie=Ws(),hn=ie.firstChild,bn=hn.firstChild,wt=hn.nextSibling,vn=wt.firstChild,Ye=vn.firstChild,at=Ye.firstChild,ts=Ye.nextSibling,ue=vn.nextSibling,kn=ue.firstChild,we=kn.nextSibling,ns=we.firstChild,ss=wt.nextSibling,lt=ss.firstChild,yn=lt.firstChild;return ie.$$contextmenu=v=>dn(v,es()),ie.addEventListener("mouseenter",()=>{pe(`ses:${I.sessionId}`),ut(I.sessionId)}),bn.$$click=v=>{v.stopPropagation(),je(I.sessionId,v.shiftKey)},wt.$$click=v=>{if(v.shiftKey||v.ctrlKey||v.metaKey){v.preventDefault(),je(I.sessionId,v.shiftKey);return}Tt(I)},e.insert(Ye,e.createComponent(o.Show,{get when(){return re()==="running"},get children(){var v=Ln();return v.firstChild,e.insert(v,e.createComponent(n.Icon,{name:"bolt",size:"small"}),null),v}}),at),e.insert(Ye,e.createComponent(o.Show,{get when(){return re()==="attention"},get children(){var v=Os();return v.firstChild,e.insert(v,e.createComponent(n.Icon,{name:"circle-exclamation",size:"small"}),null),v}}),at),e.insert(Ye,e.createComponent(o.Show,{get when(){return re()==="focused"},get children(){var v=En();return v.firstChild,e.insert(v,e.createComponent(n.Icon,{name:"status-active",size:"small"}),null),v}}),at),e.insert(Ye,e.createComponent(o.Show,{get when(){return re()==="open"},get children(){var v=qs();return v.firstChild,e.insert(v,e.createComponent(n.Icon,{name:"eye",size:"small"}),null),v}}),at),e.insert(at,()=>I.title),e.insert(ts,()=>qt(I.timeUpdated)),e.insert(kn,()=>Ft(I.directory)),e.insert(ue,e.createComponent(o.Show,{get when(){return re()==="running"},get children(){return Fs()}}),we),e.insert(ue,e.createComponent(o.Show,{get when(){return re()==="attention"},get children(){return js()}}),we),e.insert(ue,e.createComponent(o.Show,{get when(){return re()==="focused"},get children(){return Rn()}}),we),e.insert(ue,e.createComponent(o.Show,{get when(){return re()==="open"},get children(){return Gs()}}),we),e.insert(ue,e.createComponent(o.Show,{get when(){return Zn()},children:v=>(()=>{var He=Vs();return He.firstChild,e.insert(He,v,null),He})()}),we),e.insert(ue,e.createComponent(o.Show,{get when(){return rt()},get children(){var v=Nn();return e.insert(v,rt),e.effect(()=>e.setAttribute(v,"title",I.lastModel)),v}}),we),e.insert(we,()=>I.promptCount,ns),e.insert(ue,e.createComponent(o.Show,{get when(){return I.matchSource!=="browse"},get children(){var v=Us();return v.firstChild,e.insert(v,()=>I.matchSource,null),v}}),null),e.insert(ue,e.createComponent(o.Show,{get when(){return I.archived},get children(){return Ys()}}),null),e.insert(ue,e.createComponent(o.Show,{get when(){return I.outcome==="failed"},get children(){return Hs()}}),null),e.insert(wt,e.createComponent(o.Show,{get when(){return I.snippet},get children(){var v=Xs();return e.insert(v,()=>I.snippet),v}}),null),lt.$$click=v=>{v.stopPropagation(),O([I.sessionId],!it())},e.insert(lt,e.createComponent(n.Icon,{get name(){return it()?"circle-check":"clock"},size:"small"}),yn),e.insert(yn,()=>it()?"Done":"TBC"),e.effect(v=>{var _n,In;var He=`ses:${I.sessionId}`,xn=I.sessionId,wn=Ne()===`ses:${I.sessionId}`||!((_n=Ne())!=null&&_n.startsWith("node:"))&&((In=tt())==null?void 0:In.sessionId)===I.sessionId?"true":"false",Cn=P().has(I.sessionId)?"true":"false",Sn=`oss-status-btn ${it()?"oss-status-done":""}`,$n=it()?"Marked Done — click to set To be continued":"To be continued — click to mark Done";return He!==v.e&&e.setAttribute(ie,"data-nav-id",v.e=He),xn!==v.t&&e.setAttribute(ie,"data-session-id",v.t=xn),wn!==v.a&&e.setAttribute(ie,"data-active",v.a=wn),Cn!==v.o&&e.setAttribute(ie,"data-checked",v.o=Cn),Sn!==v.i&&e.className(lt,v.i=Sn),$n!==v.n&&e.setAttribute(lt,"title",v.n=$n),v},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),e.effect(()=>bn.checked=P().has(I.sessionId)),ie})()}})),ne}}),null),e.effect(ne=>{var I=`Select all ${X.items.length} sessions on ${X.key}`,re=`node:${X.key}`,rt=Ne()===`node:${X.key}`?"true":"false";return I!==ne.e&&e.setAttribute(xt,"title",ne.e=I),re!==ne.t&&e.setAttribute(Ue,"data-nav-id",ne.t=re),rt!==ne.a&&e.setAttribute(Ue,"data-active",ne.a=rt),ne},{e:void 0,t:void 0,a:void 0}),e.effect(()=>xt.checked=Lt().length>0&&Lt().every(ne=>P().has(ne))),ot})()}})),oe}}),null),e.effect(oe=>{var X=`node:${g.key}`,st=Ne()===`node:${g.key}`?"true":"false";return X!==oe.e&&e.setAttribute(k,"data-nav-id",oe.e=X),st!==oe.t&&e.setAttribute(k,"data-active",oe.t=st),oe},{e:void 0,t:void 0}),N})()}})),a}}),null),e.effect(a=>{var g=`node:${c.key}`,K=Ne()===`node:${c.key}`?"true":"false";return g!==a.e&&e.setAttribute(D,"data-nav-id",a.e=g),K!==a.t&&e.setAttribute(D,"data-active",a.t=K),a},{e:void 0,t:void 0}),x})()}}),e.createComponent(o.Show,{get when(){var c;return(((c=de())==null?void 0:c.total)??0)>xe().length},get children(){var c=_s();return e.insert(c,e.createComponent(n.Button,{size:"small",variant:"neutral",icon:"arrow-down-to-line",onClick:()=>he(w=>w+500),get children(){return["Load 500 more (",e.memo(()=>{var w;return(((w=de())==null?void 0:w.total)??0)-xe().length})," remaining)",$s()]}})),c}})]}})}})),e.insert(s,e.createComponent(o.Show,{get when(){return _t()},get children(){var c=Ds(),w=c.firstChild;return e.insert(w,()=>{var x;return((x=tt())==null?void 0:x.title)??"Prompts"}),e.insert(c,e.createComponent(o.Show,{get when(){return!Yn()},get fallback(){return(()=>{var x=Mn();return e.insert(x,e.createComponent(n.Loader,{size:"small"})),x})()},get children(){var x=Is();return e.insert(x,e.createComponent(o.Show,{get when(){return tn().length>0},get fallback(){return Js()},get children(){return e.createComponent(o.For,{get each(){return tn()},children:_=>(()=>{var D=Qs(),B=D.firstChild,G=B.nextSibling;return e.insert(B,()=>qt(_.timeCreated)),e.insert(G,()=>_.text),D})()})}})),x}}),null),c}}),null),s})()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return f()==="openTabs"},get children(){return[(()=>{var s=As();return s.firstChild,e.insert(s,e.createComponent(o.Show,{get when(){return H().length>0},get children(){return e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"checklist",onClick:()=>nt(H().map(p=>p.session.id)),get children(){return[e.memo(()=>H().every(p=>P().has(p.session.id))?"Unselect all":"Select all"),Pn()]}})}}),null),s})(),e.createComponent(o.Show,{get when(){return P().size>0},get children(){var s=Ps(),p=s.firstChild,i=p.firstChild;return e.insert(i,()=>P().size),e.insert(s,e.createComponent(n.Button,{size:"small",variant:"contrast",icon:"pin",onClick:Bt,get children(){return["Bookmark to new group…",zn()]}}),null),e.insert(s,e.createComponent(n.Button,{size:"small",variant:"danger",icon:"close",onClick:()=>{const c=P();for(const w of H())c.has(w.session.id)&&d.tabs.close(w.tabKey);R(new Set)},get children(){return["Close selected tabs",Kn()]}}),null),e.insert(s,e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"close-small",onClick:()=>R(new Set),get children(){return["Clear",An()]}}),null),s}}),(()=>{var s=Tn(),p=A;return typeof p=="function"?e.use(p,s):A=s,e.insert(s,e.createComponent(o.Show,{get when(){return H().length>0},get fallback(){return Zs()},get children(){return e.createComponent(o.For,{get each(){return H()},children:i=>{const c=()=>rn(i.session.id),w=()=>le(i.session.id);return(()=>{var x=eo(),_=x.firstChild,D=_.firstChild,B=_.nextSibling,G=B.firstChild,se=G.firstChild,u=se.firstChild,a=G.nextSibling,g=a.firstChild,K=B.nextSibling,N=K.firstChild,V=N.firstChild;return x.$$contextmenu=k=>dn(k,i.session,i.tabKey),x.addEventListener("mouseenter",()=>{pe(`ses:${i.session.id}`),ut(i.session.id)}),D.$$click=k=>{k.stopPropagation(),je(i.session.id,k.shiftKey)},B.$$click=k=>{if(k.shiftKey||k.ctrlKey||k.metaKey){k.preventDefault(),je(i.session.id,k.shiftKey);return}d.tabs.focus(i.tabKey),S.close()},e.insert(se,e.createComponent(o.Show,{get when(){return c()==="running"},get children(){var k=Ln();return k.firstChild,e.insert(k,e.createComponent(n.Icon,{name:"bolt",size:"small"}),null),k}}),u),e.insert(se,e.createComponent(o.Show,{get when(){return i.active},get children(){var k=En();return k.firstChild,e.insert(k,e.createComponent(n.Icon,{name:"status-active",size:"small"}),null),k}}),u),e.insert(u,()=>i.session.title),e.insert(g,()=>Ft(i.session.directory)),e.insert(a,e.createComponent(o.Show,{get when(){return i.active},get children(){return Rn()}}),null),e.insert(a,e.createComponent(o.Show,{get when(){return i.lastModel},get children(){var k=Nn();return e.insert(k,()=>qn(i.lastModel)),e.effect(()=>e.setAttribute(k,"title",i.lastModel)),k}}),null),N.$$click=k=>{k.stopPropagation(),O([i.session.id],!w())},e.insert(N,e.createComponent(n.Icon,{get name(){return w()?"circle-check":"clock"},size:"small"}),V),e.insert(V,()=>w()?"Done":"TBC"),e.effect(k=>{var F=`ses:${i.session.id}`,Q=i.session.id,be=ye()===i.session.id?"true":"false",yt=P().has(i.session.id)?"true":"false",oe=`oss-status-btn ${w()?"oss-status-done":""}`;return F!==k.e&&e.setAttribute(x,"data-nav-id",k.e=F),Q!==k.t&&e.setAttribute(x,"data-session-id",k.t=Q),be!==k.a&&e.setAttribute(x,"data-active",k.a=be),yt!==k.o&&e.setAttribute(x,"data-checked",k.o=yt),oe!==k.i&&e.className(N,k.i=oe),k},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),e.effect(()=>D.checked=P().has(i.session.id)),x})()}})}})),s})()]}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return f()==="bookmarks"},get children(){var s=Tn(),p=A;return typeof p=="function"?e.use(p,s):A=s,e.insert(s,e.createComponent(o.Show,{get when(){return W().length>0},get fallback(){return to()},get children(){return e.createComponent(o.For,{get each(){return W()},children:i=>(()=>{var c=ao(),w=c.firstChild,x=w.firstChild,_=x.firstChild,D=_.nextSibling,B=D.nextSibling,G=B.firstChild,se=B.nextSibling,u=x.nextSibling,a=w.nextSibling;return c.addEventListener("mouseenter",()=>{pe(`grp:${i.id}`),Jt(i.id)}),_.$$click=()=>{d.stores.bookmarks.update(g=>{const K=g.groups.find(N=>N.id===i.id);K&&(K.color=po(K.color))})},e.insert(D,()=>i.name),e.insert(B,()=>i.sessions.length,G),e.insert(se,()=>qt(i.updatedAt)),e.insert(u,e.createComponent(n.Button,{size:"small",variant:"contrast",icon:"arrow-up-right",onClick:()=>{U(i.sessions,!1),S.close()},get children(){return["Open all",Xe()]}}),null),e.insert(u,e.createComponent(n.Button,{size:"small",variant:"neutral",icon:"repeat",onClick:()=>{U(i.sessions,!0),S.close()},get children(){return["Replace open tabs",no()]}}),null),e.insert(u,e.createComponent(n.Button,{size:"small",variant:"neutral",icon:"close",get disabled(){return Se(i.sessions)===0},onClick:()=>ge(i),get children(){return["Close group (",e.memo(()=>Se(i.sessions)),")",Kn()]}}),null),e.insert(u,e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"plus",onClick:()=>_e(i.id,J()),get children(){return["Add open tabs",so()]}}),null),e.insert(u,e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"pencil-line",onClick:()=>{Fe(i.id),At(i.name)},get children(){return["Rename",oo()]}}),null),e.insert(u,e.createComponent(n.Button,{size:"small",variant:"danger",icon:"trash",onClick:()=>{d.stores.bookmarks.update(g=>{g.groups=g.groups.filter(K=>K.id!==i.id)})},get children(){return["Delete",ro()]}}),null),e.insert(c,e.createComponent(o.Show,{get when(){return on()===i.id},get children(){var g=io(),K=g.firstChild;return e.insert(K,e.createComponent(n.TextInput,{label:"New group name",get value(){return zt()},onInput:At,onSubmit:N=>{const V=N.trim();V&&(d.stores.bookmarks.update(k=>{const F=k.groups.find(Q=>Q.id===i.id);F&&(F.name=V,F.updatedAt=Date.now())}),Fe(null))},autofocus:!0})),e.insert(g,e.createComponent(n.Button,{size:"small",variant:"contrast",icon:"check",get disabled(){return!zt().trim()},onClick:()=>{const N=zt().trim();N&&(d.stores.bookmarks.update(V=>{const k=V.groups.find(F=>F.id===i.id);k&&(k.name=N,k.updatedAt=Date.now())}),Fe(null))},get children(){return["Save",Xe()]}}),null),e.insert(g,e.createComponent(n.Button,{size:"small",variant:"ghost",icon:"close",onClick:()=>Fe(null),get children(){return["Cancel",Rt()]}}),null),g}}),a),e.insert(a,e.createComponent(o.For,{get each(){return i.sessions},children:g=>(()=>{var K=lo(),N=K.firstChild,V=N.firstChild,k=V.nextSibling;return N.$$click=()=>{U([g],!1),S.close()},e.insert(V,()=>g.title),e.insert(k,()=>Ft(g.directory)),e.insert(K,e.createComponent(n.IconButton,{icon:"close-small",label:"Remove from group",size:"small",variant:"ghost",onClick:()=>{d.stores.bookmarks.update(F=>{const Q=F.groups.find(be=>be.id===i.id);Q&&(Q.sessions=Q.sessions.filter(be=>be.id!==g.id),Q.updatedAt=Date.now())})}}),null),K})()})),e.effect(g=>{var Q;var K=`grp:${i.id}`,N=i.id,V=(Pe()??((Q=W()[0])==null?void 0:Q.id))===i.id?"true":"false",k=Ot(i.color),F=Ot(i.color);return K!==g.e&&e.setAttribute(c,"data-nav-id",g.e=K),N!==g.t&&e.setAttribute(c,"data-group-id",g.t=N),V!==g.a&&e.setAttribute(c,"data-active",g.a=V),k!==g.o&&e.setStyleProperty(_,"background",g.o=k),F!==g.i&&e.setStyleProperty(a,"border-left-color",g.i=F),g},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),c})()})}})),s}}),null),e.insert(t,e.createComponent(o.Show,{get when(){return We()},keyed:!0,children:s=>jt(s)}),null),t}})});De=$};d.add(ae.Slot,{at:"window.bottom",render:()=>e.createComponent(o.Show,{get when(){return e.memo(()=>!d.dialogs.active())()?We():null},keyed:!0,children:l=>jt(l)})}),d.add(ae.Command,()=>({id:"search",title:"Search all sessions & prompts",description:"Full-text search across all past sessions, user prompts, and bookmarked tab groups",keywords:"history past sessions prompts search fts unfinished",section:"navigation",bind:"mod+shift+k",slash:{name:"history"},featured:!0,run:()=>Je("sessions")})),d.add(ae.Command,()=>({id:"bookmark-open-tabs",title:"Bookmark open sessions as tab group",description:"Save all currently open session tabs into a named Chrome-style tab group",keywords:"bookmark tab group save open sessions",section:"navigation",run:()=>Je("bookmarks",J())})),d.add(ae.Command,()=>({id:"open-bookmark-group",title:"Bookmarked tab groups (open or create)",description:"Open, create, rename, or manage saved Chrome-style tab groups",keywords:"bookmark tab group open create restore",section:"navigation",bind:"mod+shift+b",run:()=>{const l=d.stores.bookmarks.value.groups;Je("bookmarks",l.length===0?J():void 0)}})),d.add(ae.TitlebarItem,()=>({id:"search",icon:"magnifying-glass",label:Ie().size>0?`All sessions (${Ie().size} tabs)`:"All sessions",title:"Search all past sessions, prompts & bookmarked tab groups",run:()=>Je(Ie().size>0?"openTabs":"sessions")}))}});e.delegateEvents(["contextmenu","click"]);exports.default=bo;
