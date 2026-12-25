export interface DomNodeLike {
  readonly nodeType: number;
  readonly nodeName: string;
  readonly textContent: string | null;
  readonly childNodes: ArrayLike<DomNodeLike>;
  getAttribute?(name: string): string | null;
  readonly className?: string;
  readonly dataset?: Record<string, string | undefined>;
  readonly checked?: boolean;
}

const ELEMENT_NODE = 1;
const TEXT_NODE = 3;
const DOCUMENT_FRAGMENT_NODE = 11;

const BLOCK_TAGS = new Set([
  "ADDRESS",
  "ARTICLE",
  "ASIDE",
  "BLOCKQUOTE",
  "DD",
  "DIV",
  "DL",
  "DT",
  "FIELDSET",
  "FIGCAPTION",
  "FIGURE",
  "FOOTER",
  "FORM",
  "H1",
  "H2",
  "H3",
  "H4",
  "H5",
  "H6",
  "HEADER",
  "HR",
  "LI",
  "MAIN",
  "NAV",
  "OL",
  "P",
  "PRE",
  "SECTION",
  "TABLE",
  "UL",
]);

const INLINE_ANCESTOR_TAGS = new Set([
  "A",
  "B",
  "CODE",
  "DEL",
  "EM",
  "I",
  "KBD",
  "S",
  "STRONG",
]);

const BLOCK_ANCESTOR_TAGS = new Set([
  "BLOCKQUOTE",
  "H1",
  "H2",
  "H3",
  "H4",
  "H5",
  "H6",
  "LI",
  "OL",
  "PRE",
  "UL",
]);

function getTag(node: DomNodeLike): string {
  return node.nodeName.toUpperCase();
}

function getAttr(node: DomNodeLike, name: string): string {
  return node.getAttribute?.(name) ?? "";
}

function hasClass(node: DomNodeLike, cls: string): boolean {
  const raw = getAttr(node, "class") || (typeof node.className === "string" ? node.className : "");
  if (!raw) return false;
  return raw.split(/\s+/).includes(cls);
}

function findDescendant(
  node: DomNodeLike,
  predicate: (n: DomNodeLike) => boolean,
): DomNodeLike | undefined {
  for (let i = 0; i < node.childNodes.length; i++) {
    const child = node.childNodes[i];
    if (predicate(child)) return child;
    const nested = findDescendant(child, predicate);
    if (nested) return nested;
  }
  return undefined;
}

function findAllDescendants(
  node: DomNodeLike,
  predicate: (n: DomNodeLike) => boolean,
  out: DomNodeLike[] = [],
): DomNodeLike[] {
  for (let i = 0; i < node.childNodes.length; i++) {
    const child = node.childNodes[i];
    if (predicate(child)) out.push(child);
    findAllDescendants(child, predicate, out);
  }
  return out;
}

function isChromeElement(node: DomNodeLike): boolean {
  if (node.nodeType !== ELEMENT_NODE) return false;
  const tag = getTag(node);
  if (
    tag === "BUTTON" ||
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    tag === "SCRIPT" ||
    tag === "STYLE" ||
    tag === "TEMPLATE" ||
    tag === "SVG"
  ) {
    return true;
  }
  if (getAttr(node, "aria-hidden") === "true") return true;
  if (hasClass(node, "sr-only") || hasClass(node, "markdown-link-favicon")) return true;
  const slot = getAttr(node, "data-slot");
  if (
    slot === "markdown-copy-button" ||
    slot === "markdown-code-toolbar" ||
    slot === "markdown-wrap-button" ||
    slot === "markdown-mermaid-maximize" ||
    slot === "markdown-code-actions"
  ) {
    return true;
  }
  if (
    node.getAttribute?.("data-markdown-gallery") !== null &&
    node.getAttribute?.("data-markdown-gallery") !== undefined
  ) {
    return true;
  }
  if (
    node.getAttribute?.("data-markdown-favicon") !== null &&
    node.getAttribute?.("data-markdown-favicon") !== undefined
  ) {
    return true;
  }
  return false;
}

function extractRawText(node: DomNodeLike): string {
  if (node.nodeType === TEXT_NODE) return node.textContent ?? "";
  if (node.nodeType !== ELEMENT_NODE && node.nodeType !== DOCUMENT_FRAGMENT_NODE) return "";
  const tag = getTag(node);
  if (tag === "BR") return "\n";
  if (isChromeElement(node)) return "";
  let out = "";
  for (let i = 0; i < node.childNodes.length; i++) {
    out += extractRawText(node.childNodes[i]);
  }
  return out;
}

function wrapInline(marker: string, inner: string): string {
  if (!inner.trim()) return inner;
  const lead = inner.match(/^\s*/)?.[0] ?? "";
  const trail = inner.match(/\s*$/)?.[0] ?? "";
  const core = inner.slice(lead.length, inner.length - trail.length);
  return `${lead}${marker}${core}${marker}${trail}`;
}

function formatInlineCode(text: string): string {
  const normalized = text.replace(/\r\n?/g, "\n").replace(/\n/g, " ");
  let maxRun = 0;
  for (const m of normalized.matchAll(/`+/g)) {
    if (m[0].length > maxRun) maxRun = m[0].length;
  }
  const fence = "`".repeat(maxRun + 1);
  const needsPad = normalized.startsWith("`") || normalized.endsWith("`");
  return needsPad ? `${fence} ${normalized} ${fence}` : `${fence}${normalized}${fence}`;
}

function extractCodeLanguage(el: DomNodeLike): string {
  const direct = el.dataset?.language || getAttr(el, "data-language");
  if (direct) return direct.trim();
  const cls = getAttr(el, "class") || (typeof el.className === "string" ? el.className : "");
  const m = cls.match(/(?:^|\s)language-([^\s]+)/);
  return m ? m[1] : "";
}

function formatCodeBlock(preEl: DomNodeLike, containerEl?: DomNodeLike): string {
  const codeEl = findDescendant(preEl, (n) => n.nodeType === ELEMENT_NODE && getTag(n) === "CODE");
  const lang =
    (codeEl ? extractCodeLanguage(codeEl) : "") ||
    extractCodeLanguage(preEl) ||
    (containerEl ? extractCodeLanguage(containerEl) : "");
  const raw = (codeEl ? extractRawText(codeEl) : extractRawText(preEl))
    .replace(/\r\n?/g, "\n")
    .replace(/\n+$/, "");
  let maxRun = 2;
  for (const m of raw.matchAll(/`+/g)) {
    if (m[0].length > maxRun) maxRun = m[0].length;
  }
  const fence = "`".repeat(maxRun + 1);
  return `\n\n${fence}${lang}\n${raw}\n${fence}\n\n`;
}

function convertChildren(node: DomNodeLike, ctx: { inPre: boolean; listDepth: number }): string {
  let out = "";
  for (let i = 0; i < node.childNodes.length; i++) {
    out += convertNode(node.childNodes[i], ctx);
  }
  return out;
}

function formatTable(tableEl: DomNodeLike, ctx: { inPre: boolean; listDepth: number }): string {
  const rows = findAllDescendants(tableEl, (n) => n.nodeType === ELEMENT_NODE && getTag(n) === "TR");
  if (rows.length === 0) return "";

  const matrix: Array<{ cells: string[]; isHeader: boolean }> = [];
  for (const tr of rows) {
    const cells: string[] = [];
    let hasTh = false;
    for (let i = 0; i < tr.childNodes.length; i++) {
      const cell = tr.childNodes[i];
      if (cell.nodeType !== ELEMENT_NODE) continue;
      const tag = getTag(cell);
      if (tag !== "TH" && tag !== "TD") continue;
      if (tag === "TH") hasTh = true;
      const cellMd = convertChildren(cell, ctx)
        .trim()
        .replace(/\n{2,}/g, "<br>")
        .replace(/\n/g, " ")
        .replace(/\|/g, "\\|");
      cells.push(cellMd);
    }
    if (cells.length > 0) {
      matrix.push({ cells, isHeader: hasTh });
    }
  }
  if (matrix.length === 0) return "";

  const colCount = Math.max(...matrix.map((r) => r.cells.length));
  const padRow = (cells: string[]) => {
    const padded = [...cells];
    while (padded.length < colCount) padded.push("");
    return `| ${padded.join(" | ")} |`;
  };

  const lines: string[] = [];
  const first = matrix[0];
  lines.push(padRow(first.cells));
  lines.push(`| ${Array.from({ length: colCount }, () => "---").join(" | ")} |`);
  for (let i = 1; i < matrix.length; i++) {
    lines.push(padRow(matrix[i].cells));
  }
  return `\n\n${lines.join("\n")}\n\n`;
}

function formatList(
  listEl: DomNodeLike,
  ordered: boolean,
  ctx: { inPre: boolean; listDepth: number },
): string {
  const startAttr = ordered ? Number.parseInt(getAttr(listEl, "start"), 10) : 1;
  let index = Number.isFinite(startAttr) && startAttr > 0 ? startAttr : 1;
  const lines: string[] = [];

  for (let i = 0; i < listEl.childNodes.length; i++) {
    const child = listEl.childNodes[i];
    if (child.nodeType !== ELEMENT_NODE || getTag(child) !== "LI") continue;

    let checkboxPrefix = "";
    const firstCheckbox = findDescendant(
      child,
      (n) =>
        n.nodeType === ELEMENT_NODE &&
        getTag(n) === "INPUT" &&
        getAttr(n, "type").toLowerCase() === "checkbox",
    );
    if (firstCheckbox) {
      const checked =
        firstCheckbox.checked === true ||
        getAttr(firstCheckbox, "data-oss-checked") === "true" ||
        (firstCheckbox.getAttribute?.("checked") !== null &&
          firstCheckbox.getAttribute?.("checked") !== undefined);
      checkboxPrefix = checked ? "[x] " : "[ ] ";
    }

    const prefix = ordered ? `${index++}. ` : "- ";
    const indent = " ".repeat(prefix.length);
    const body = convertChildren(child, { inPre: false, listDepth: ctx.listDepth + 1 })
      .replace(/^\n+|\n+$/g, "")
      .replace(/\n{3,}/g, "\n\n");

    const itemLines = body.split("\n");
    const firstLine = `${prefix}${checkboxPrefix}${itemLines[0] ?? ""}`;
    const rest = itemLines
      .slice(1)
      .map((l) => (l ? `${indent}${l}` : ""))
      .join("\n");
    lines.push(rest ? `${firstLine}\n${rest}` : firstLine);
  }

  if (lines.length === 0) return "";
  const joined = lines.join("\n");
  return ctx.listDepth > 0 ? `\n${joined}` : `\n\n${joined}\n\n`;
}

function convertNode(node: DomNodeLike, ctx: { inPre: boolean; listDepth: number }): string {
  if (node.nodeType === TEXT_NODE) {
    const raw = node.textContent ?? "";
    if (ctx.inPre) return raw;
    return raw.replace(/\r\n?/g, "\n");
  }

  if (node.nodeType === DOCUMENT_FRAGMENT_NODE) {
    return convertChildren(node, ctx);
  }

  if (node.nodeType !== ELEMENT_NODE) return "";

  const tag = getTag(node);

  // Preserve KaTeX LaTeX annotations before general chrome stripping.
  if (hasClass(node, "katex")) {
    const ann = findDescendant(
      node,
      (n) =>
        n.nodeType === ELEMENT_NODE &&
        getTag(n) === "ANNOTATION" &&
        getAttr(n, "encoding") === "application/x-tex",
    );
    const tex = ann?.textContent?.trim();
    if (tex) {
      return hasClass(node, "katex-display") ? `\n\n$$\n${tex}\n$$\n\n` : `$${tex}$`;
    }
  }

  const sessionRef = node.dataset?.sessionReference ?? getAttr(node, "data-session-reference");
  if (sessionRef) {
    return formatInlineCode(sessionRef);
  }

  if (isChromeElement(node)) return "";

  if (getAttr(node, "data-component") === "markdown-code") {
    const preEl = findDescendant(node, (n) => n.nodeType === ELEMENT_NODE && getTag(n) === "PRE");
    if (preEl) return formatCodeBlock(preEl, node);
  }

  switch (tag) {
    case "BR":
      return "\n";
    case "HR":
      return "\n\n---\n\n";
    case "H1":
    case "H2":
    case "H3":
    case "H4":
    case "H5":
    case "H6": {
      const level = Number(tag.slice(1));
      const text = convertChildren(node, ctx).trim().replace(/\n+/g, " ");
      return text ? `\n\n${"#".repeat(level)} ${text}\n\n` : "";
    }
    case "P": {
      const text = convertChildren(node, ctx).replace(/^\n+|\n+$/g, "");
      return text.trim() ? `\n\n${text}\n\n` : "";
    }
    case "PRE":
      return formatCodeBlock(node);
    case "CODE":
    case "KBD": {
      if (ctx.inPre) return extractRawText(node);
      const raw = extractRawText(node);
      return raw ? formatInlineCode(raw) : "";
    }
    case "STRONG":
    case "B":
      return wrapInline("**", convertChildren(node, ctx));
    case "EM":
    case "I":
      return wrapInline("*", convertChildren(node, ctx));
    case "DEL":
    case "S":
      return wrapInline("~~", convertChildren(node, ctx));
    case "A": {
      const href = (node.dataset?.localLink || getAttr(node, "data-local-link") || getAttr(node, "href")).trim();
      const text = convertChildren(node, ctx).trim();
      if (!href) return text;
      if (!text || text === href) return href;
      return `[${text}](${href})`;
    }
    case "IMG": {
      const src = (node.dataset?.localImage || getAttr(node, "data-local-image") || getAttr(node, "src")).trim();
      const alt = getAttr(node, "alt").trim();
      if (!src) return alt;
      return `![${alt}](${src})`;
    }
    case "BLOCKQUOTE": {
      const inner = convertChildren(node, ctx).trim();
      if (!inner) return "";
      const quoted = inner
        .split("\n")
        .map((line) => (line.trim() ? `> ${line}` : ">"))
        .join("\n");
      return `\n\n${quoted}\n\n`;
    }
    case "UL":
      return formatList(node, false, ctx);
    case "OL":
      return formatList(node, true, ctx);
    case "TABLE":
      return formatTable(node, ctx);
    default: {
      const inner = convertChildren(node, ctx);
      if (BLOCK_TAGS.has(tag)) {
        return inner.trim() ? `\n\n${inner.replace(/^\n+|\n+$/g, "")}\n\n` : "";
      }
      return inner;
    }
  }
}

export function domNodeToMarkdown(root: DomNodeLike): string {
  return convertNode(root, { inPre: false, listDepth: 0 })
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function containsBlockElement(node: Node): boolean {
  if (node.nodeType === ELEMENT_NODE && BLOCK_TAGS.has((node as Element).tagName.toUpperCase())) {
    return true;
  }
  for (let i = 0; i < node.childNodes.length; i++) {
    if (containsBlockElement(node.childNodes[i])) return true;
  }
  return false;
}

function rangeStartsAtElementStart(range: Range, el: Element): boolean {
  try {
    const preRange = el.ownerDocument.createRange();
    preRange.setStart(el, 0);
    preRange.setEnd(range.startContainer, range.startOffset);
    return preRange.toString().trim().length === 0;
  } catch {
    return false;
  }
}

function rangeToMarkdown(range: Range): string {
  const fragment = range.cloneContents();
  let current: Node = fragment;
  const hasBlock = containsBlockElement(fragment);

  const startEl =
    range.commonAncestorContainer.nodeType === ELEMENT_NODE
      ? (range.commonAncestorContainer as Element)
      : range.commonAncestorContainer.parentElement;

  for (let el: Element | null = startEl; el; el = el.parentElement) {
    if (
      el.matches(
        '[data-component="markdown"], [data-markdown-block], main, #review-panel, body',
      )
    ) {
      break;
    }
    const tag = el.tagName.toUpperCase();
    if (INLINE_ANCESTOR_TAGS.has(tag)) {
      const wrapper = el.cloneNode(false) as Element;
      wrapper.appendChild(current);
      current = wrapper;
      continue;
    }
    if (tag === "PRE" || tag === "BLOCKQUOTE") {
      const wrapper = el.cloneNode(false) as Element;
      wrapper.appendChild(current);
      current = wrapper;
      continue;
    }
    if (!hasBlock && BLOCK_ANCESTOR_TAGS.has(tag) && rangeStartsAtElementStart(range, el)) {
      const wrapper = el.cloneNode(false) as Element;
      wrapper.appendChild(current);
      current = wrapper;
    }
  }

  const wrapper = document.createElement("div");
  wrapper.appendChild(current);
  return domNodeToMarkdown(wrapper);
}

export function selectionToMarkdown(selection: Selection | null): string {
  if (!selection || selection.isCollapsed || selection.rangeCount === 0) return "";
  const parts: string[] = [];
  for (let i = 0; i < selection.rangeCount; i++) {
    const md = rangeToMarkdown(selection.getRangeAt(i));
    if (md) parts.push(md);
  }
  return parts.join("\n\n").trim();
}
