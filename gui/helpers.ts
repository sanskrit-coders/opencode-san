export interface BookmarkedSession {
  readonly server: string;
  readonly id: string;
  readonly title: string;
  readonly directory: string;
}

export interface BookmarkGroup {
  id: string;
  name: string;
  color: string;
  updatedAt: number;
  sessions: BookmarkedSession[];
}

export interface SessionSearchItem {
  readonly sessionId: string;
  readonly title: string;
  readonly directory: string;
  readonly timeCreated: number;
  readonly timeUpdated: number;
  readonly promptCount: number;
  readonly archived: boolean;
  readonly outcome: string;
  readonly lastModel: string;
  readonly snippet: string;
}

export interface TreeDay {
  readonly key: string;
  readonly dd: string;
  readonly weekday: string;
  readonly items: readonly SessionSearchItem[];
}

export interface TreeMonth {
  readonly key: string;
  readonly mm: string;
  readonly monthName: string;
  readonly days: readonly TreeDay[];
  readonly count: number;
}

export interface TreeYear {
  readonly key: string;
  readonly yy: string;
  readonly fullYear: string;
  readonly months: readonly TreeMonth[];
  readonly count: number;
}

export const GROUP_COLORS = [
  { id: "blue", label: "Steel", hex: "#3b82f6" },
  { id: "green", label: "Sage", hex: "#22c55e" },
  { id: "orange", label: "Copper", hex: "#f97316" },
  { id: "purple", label: "Iris", hex: "#8b5cf6" },
  { id: "pink", label: "Rose", hex: "#ec4899" },
  { id: "amber", label: "Amber", hex: "#eab308" },
] as const;

export function colorHex(id: string): string {
  const found = GROUP_COLORS.find((c) => c.id === id);
  return found ? found.hex : GROUP_COLORS[0].hex;
}

export function nextColor(id: string): string {
  const idx = GROUP_COLORS.findIndex((c) => c.id === id);
  return GROUP_COLORS[(idx + 1) % GROUP_COLORS.length].id;
}

export function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

export function buildDateTree(items: readonly SessionSearchItem[]): TreeYear[] {
  const years = new Map<
    string,
    {
      yy: string;
      fullYear: string;
      months: Map<
        string,
        {
          mm: string;
          monthName: string;
          days: Map<string, { dd: string; weekday: string; items: SessionSearchItem[] }>;
          count: number;
        }
      >;
      count: number;
    }
  >();

  for (const item of items) {
    const d = new Date(item.timeUpdated || item.timeCreated);
    const fullYear = String(d.getFullYear());
    const yy = fullYear.slice(-2);
    const mm = pad2(d.getMonth() + 1);
    const dd = pad2(d.getDate());
    const yKey = yy;
    const mKey = `${yy}/${mm}`;
    const dKey = `${yy}/${mm}/${dd}`;

    let yNode = years.get(yKey);
    if (!yNode) {
      yNode = { yy, fullYear, months: new Map(), count: 0 };
      years.set(yKey, yNode);
    }
    yNode.count++;

    let mNode = yNode.months.get(mKey);
    if (!mNode) {
      const monthName = d.toLocaleDateString(undefined, { month: "short" });
      mNode = { mm, monthName, days: new Map(), count: 0 };
      yNode.months.set(mKey, mNode);
    }
    mNode.count++;

    let dNode = mNode.days.get(dKey);
    if (!dNode) {
      const weekday = d.toLocaleDateString(undefined, { weekday: "short" });
      dNode = { dd, weekday, items: [] };
      mNode.days.set(dKey, dNode);
    }
    dNode.items.push(item);
  }

  const out: TreeYear[] = [];
  for (const [yKey, yNode] of years) {
    const months: TreeMonth[] = [];
    for (const [mKey, mNode] of yNode.months) {
      const days: TreeDay[] = [];
      for (const [dKey, dNode] of mNode.days) {
        days.push({
          key: dKey,
          dd: dNode.dd,
          weekday: dNode.weekday,
          items: dNode.items,
        });
      }
      months.push({
        key: mKey,
        mm: mNode.mm,
        monthName: mNode.monthName,
        days,
        count: mNode.count,
      });
    }
    out.push({
      key: yKey,
      yy: yNode.yy,
      fullYear: yNode.fullYear,
      months,
      count: yNode.count,
    });
  }
  return out;
}

export function formatDate(ms: number): string {
  if (!ms) return "";
  const d = new Date(ms);
  const now = new Date();
  const sameDay =
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate();
  if (sameDay) {
    return d.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
  }
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

export function formatDateTime(ms: number): string {
  if (!ms) return "";
  const d = new Date(ms);
  const now = new Date();
  const sameYear = d.getFullYear() === now.getFullYear();
  return d.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    ...(sameYear ? {} : { year: "numeric" }),
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function shortDir(dir: string): string {
  return dir.replace(/^\/home\/[^/]+/, "~");
}

export function shortModel(model: string): string {
  if (!model) return "";
  const slash = model.indexOf("/");
  return slash >= 0 ? model.slice(slash + 1) : model;
}

export function matchesBookmarkFilter(
  group: { readonly name: string; readonly sessions: readonly { readonly title: string }[] },
  query: string,
  includeSessions: boolean,
): boolean {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const haystack = includeSessions
    ? `${group.name} ${group.sessions.map((s) => s.title).join(" ")}`.toLowerCase()
    : group.name.toLowerCase();
  return words.every((w) => haystack.includes(w));
}

export function sortGroupsReverseChronological<T extends { readonly updatedAt?: number }>(
  groups: readonly T[],
): T[] {
  return [...groups].sort((a, b) => (b.updatedAt ?? 0) - (a.updatedAt ?? 0));
}

export function suggestGroupName(sessions: readonly BookmarkedSession[]): string {
  if (sessions.length === 0) return "Label";
  const dirs = new Set(sessions.map((s) => s.directory).filter(Boolean));
  if (dirs.size === 1) {
    const only = [...dirs][0];
    const base = only.split("/").filter(Boolean).pop();
    if (base) return base;
  }
  return sessions[0].title.slice(0, 40) || "Label";
}

const VIDEO_EXT_RE =
  /\.(?:mp4|mkv|webm|mov|avi|m4v|flv|wmv|mpg|mpeg|m2v|3gp|3g2|ts|m2ts|mts|ogv|vob|rm|rmvb|divx|asf|m3u|m3u8|pls|mpd)(?:[?#].*)?$/i;

export function isVideoLink(raw: string): boolean {
  const s = raw.trim();
  if (!s || /\s/.test(s)) return false;
  if (VIDEO_EXT_RE.test(s)) return true;
  const httpMatch = s.match(/^https?:\/\/([^/?#]+)([^?#]*)(?:\?([^#]*))?/i);
  if (httpMatch) {
    const host = httpMatch[1].toLowerCase();
    const pathname = httpMatch[2] || "/";
    const search = httpMatch[3] || "";
    if (
      ((host === "youtube.com" ||
        host === "www.youtube.com" ||
        host === "m.youtube.com" ||
        host === "music.youtube.com") &&
        (pathname === "/watch" ||
          pathname.startsWith("/shorts/") ||
          pathname.startsWith("/live/") ||
          pathname.startsWith("/embed/"))) ||
      (host === "youtu.be" && pathname.length > 1) ||
      ((host === "vimeo.com" || host === "www.vimeo.com") && /^\/\d+/.test(pathname)) ||
      (host === "www.twitch.tv" && pathname.startsWith("/videos/")) ||
      host === "clips.twitch.tv" ||
      ((host === "dailymotion.com" || host === "www.dailymotion.com") &&
        pathname.startsWith("/video/")) ||
      (host === "streamable.com" && pathname.length > 1)
    ) {
      return true;
    }
    if (/mime=video/i.test(search)) return true;
  }
  return false;
}

export function resolveVlcTarget(rawHref: string, baseDir?: string, homeDir?: string): string {
  let target = rawHref.trim();
  if (/^file:\/\//i.test(target)) {
    const stripped = target.replace(/^file:\/\//i, "").replace(/^localhost(?=\/)/i, "");
    try {
      target = decodeURIComponent(stripped);
    } catch {
      target = stripped;
    }
  } else if (target.startsWith("~/")) {
    const inferredHome =
      homeDir ||
      baseDir?.match(/^(\/home\/[^/]+|\/Users\/[^/]+|[A-Za-z]:\\Users\\[^\\]+)/)?.[1];
    if (inferredHome) {
      target = `${inferredHome.replace(/\/+$/, "")}/${target.slice(2)}`;
    }
  } else if (
    !/^[a-z][a-z0-9+.-]*:\/\//i.test(target) &&
    !target.startsWith("/") &&
    !target.startsWith("~/") &&
    baseDir
  ) {
    const cleanBase = baseDir.replace(/\/+$/, "");
    const cleanRel = target.replace(/^\.\//, "");
    target = `${cleanBase}/${cleanRel}`;
  }
  return target;
}

export function extractVideoTargetsFromText(text: string): string[] {
  if (!text) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  const push = (raw: string) => {
    const cleaned = raw.trim().replace(/[),.;:'"!?]+$/, "");
    if (!cleaned || seen.has(cleaned)) return;
    if (isVideoLink(cleaned)) {
      seen.add(cleaned);
      out.push(cleaned);
    }
  };

  // 1. Markdown links [label](target)
  const mdRe = /\[[^\]]*\]\(([^)\s]+)\)/g;
  const stripped = text.replace(mdRe, (_full, target: string) => {
    if (target) push(target);
    return " ";
  });
  // 2. Angle-bracketed links <target>
  const angleRe = /<([^>\s]+)>/g;
  const stripped2 = stripped.replace(angleRe, (_full, target: string) => {
    if (target) push(target);
    return " ";
  });
  // 3. Bare URLs / paths / filenames
  const tokenRe = /[^\s`"')<>]+/g;
  for (const m of stripped2.matchAll(tokenRe)) {
    if (m[0]) push(m[0]);
  }
  return out;
}

function collectMessageParts(payload: unknown): unknown[] | undefined {
  if (!payload || typeof payload !== "object") return undefined;
  const obj = payload as Record<string, unknown>;
  const inner =
    obj.data && typeof obj.data === "object" ? (obj.data as Record<string, unknown>) : obj;
  if (Array.isArray(inner.content)) return inner.content;
  if (Array.isArray(inner.parts)) return inner.parts;
  return undefined;
}

export function extractMessageMarkdown(payload: unknown, fallbackText = ""): string {
  if (!payload || typeof payload !== "object") return fallbackText;
  const obj = payload as Record<string, unknown>;
  const inner =
    obj.data && typeof obj.data === "object" ? (obj.data as Record<string, unknown>) : obj;
  const parts = collectMessageParts(payload);

  if (parts) {
    const chunks: string[] = [];
    for (const part of parts) {
      if (!part || typeof part !== "object") continue;
      const p = part as Record<string, unknown>;
      if (p.type === "text" && p.synthetic !== true && typeof p.text === "string" && p.text.trim()) {
        chunks.push(p.text);
      }
    }
    if (chunks.length > 0) return chunks.join("\n\n").trim();
  }

  if (
    inner.content &&
    typeof inner.content === "object" &&
    !Array.isArray(inner.content) &&
    typeof (inner.content as Record<string, unknown>).text === "string"
  ) {
    const t = ((inner.content as Record<string, unknown>).text as string).trim();
    if (t) return t;
  }

  if (typeof inner.text === "string" && inner.text.trim()) return inner.text.trim();
  return fallbackText;
}

export function extractVideoTargetsFromMessage(payload: unknown, fallbackText = ""): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  const addFrom = (s: string) => {
    for (const t of extractVideoTargetsFromText(s)) {
      if (!seen.has(t)) {
        seen.add(t);
        out.push(t);
      }
    }
  };
  const md = extractMessageMarkdown(payload, "");
  if (md) addFrom(md);
  const parts = collectMessageParts(payload);
  if (parts) {
    for (const part of parts) {
      if (!part || typeof part !== "object") continue;
      const p = part as Record<string, unknown>;
      for (const field of ["url", "uri", "path", "src", "href"]) {
        if (typeof p[field] === "string" && isVideoLink(p[field] as string)) {
          const val = (p[field] as string).trim();
          if (!seen.has(val)) {
            seen.add(val);
            out.push(val);
          }
        }
      }
    }
  }
  if (fallbackText) addFrom(fallbackText);
  return out;
}

export interface InboxPromptMention {
  start: number;
  end: number;
  text: string;
}

export interface InboxFileAttachment {
  uri?: string;
  data?: string;
  mime?: string;
  source?: { type: string; uri?: string };
  name?: string;
  description?: string;
  mention?: InboxPromptMention;
}

export interface InboxAgentAttachment {
  name: string;
  mention?: InboxPromptMention;
}

export interface InboxSkillAttachment {
  id: string;
  name?: string;
  text?: string;
  mention?: InboxPromptMention;
}

export interface InboxUserItem {
  readonly id: string;
  readonly type: "user";
  readonly delivery: "queue" | "steer";
  readonly payload: {
    readonly text: string;
    readonly files?: readonly InboxFileAttachment[];
    readonly agents?: readonly InboxAgentAttachment[];
    readonly skills?: readonly InboxSkillAttachment[];
    readonly metadata?: Record<string, unknown>;
  };
}

export interface InboxRawItem {
  readonly id?: string;
  readonly type?: string;
  readonly delivery?: string;
  readonly payload?: Record<string, unknown>;
}

export interface ConcatenatedPromptPayload {
  text: string;
  files?: Array<{
    uri: string;
    source?: { type: string; uri?: string };
    name?: string;
    description?: string;
    mention?: InboxPromptMention;
  }>;
  agents?: InboxAgentAttachment[];
  skills?: Array<{ id: string; mention?: InboxPromptMention }>;
}

export function extractInboxList(raw: unknown): InboxRawItem[] {
  if (Array.isArray(raw)) return raw as InboxRawItem[];
  if (!raw || typeof raw !== "object") return [];
  const data = (raw as { data?: unknown }).data;
  return Array.isArray(data) ? (data as InboxRawItem[]) : [];
}

export function hasQueuedControlItems(raw: unknown): boolean {
  return extractInboxList(raw).some(
    (item) => item && item.delivery === "queue" && item.type !== "user",
  );
}

export function extractQueuedUserItems(raw: unknown): InboxUserItem[] {
  return extractInboxList(raw).filter(
    (item): item is InboxUserItem =>
      Boolean(
        item &&
          typeof item.id === "string" &&
          item.type === "user" &&
          item.delivery === "queue" &&
          item.payload &&
          typeof item.payload.text === "string",
      ),
  );
}

export function buildConcatenatedPromptPayload(
  items: readonly InboxUserItem[],
): ConcatenatedPromptPayload {
  const parts: string[] = [];
  const files: NonNullable<ConcatenatedPromptPayload["files"]> = [];
  const agents: InboxAgentAttachment[] = [];
  const skills: NonNullable<ConcatenatedPromptPayload["skills"]> = [];

  let cursor = 0;
  for (const item of items) {
    const rawText = item.payload.text ?? "";
    const hasText = rawText.trim().length > 0;
    const sep = parts.length > 0 && hasText ? "\n\n" : "";
    const offset = cursor + sep.length;
    if (hasText) {
      parts.push(sep + rawText);
      cursor += sep.length + rawText.length;
    }

    const shiftMention = (m?: InboxPromptMention): InboxPromptMention | undefined => {
      if (!m || typeof m.start !== "number" || typeof m.end !== "number") return undefined;
      return { start: m.start + offset, end: m.end + offset, text: m.text };
    };

    for (const f of item.payload.files ?? []) {
      const uri =
        f.uri ??
        (f.source?.type === "uri" && f.source.uri ? f.source.uri : undefined) ??
        (f.data && f.mime ? `data:${f.mime};base64,${f.data}` : undefined);
      if (!uri) continue;
      files.push({
        uri,
        ...(f.source ? { source: f.source } : {}),
        ...(f.name !== undefined ? { name: f.name } : {}),
        ...(f.description !== undefined ? { description: f.description } : {}),
        ...(f.mention ? { mention: shiftMention(f.mention) } : {}),
      });
    }

    for (const a of item.payload.agents ?? []) {
      agents.push({
        name: a.name,
        ...(a.mention ? { mention: shiftMention(a.mention) } : {}),
      });
    }

    for (const s of item.payload.skills ?? []) {
      skills.push({
        id: s.id,
        ...(s.mention ? { mention: shiftMention(s.mention) } : {}),
      });
    }
  }

  const out: ConcatenatedPromptPayload = { text: parts.join("") };
  if (files.length > 0) out.files = files;
  if (agents.length > 0) out.agents = agents;
  if (skills.length > 0) out.skills = skills;
  return out;
}

export interface RunningJobInfo {
  readonly id: string;
  readonly sessionID: string;
  readonly kind: "shell" | "subagent" | "image" | "video" | "codemode" | string;
  readonly status: string;
  readonly title: string;
  readonly command?: string;
  readonly startedAt?: number;
}

function toRunningJobInfo(raw: unknown): RunningJobInfo | null {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as Record<string, unknown>;
  if (typeof obj.id !== "string" || typeof obj.sessionID !== "string") return null;
  const status = typeof obj.status === "string" ? obj.status : "";
  const kind = typeof obj.kind === "string" ? obj.kind : "shell";
  const command = typeof obj.command === "string" ? obj.command : undefined;
  const rawTitle =
    typeof obj.title === "string" && obj.title.trim()
      ? obj.title.trim()
      : typeof obj.description === "string" && obj.description.trim()
        ? obj.description.trim()
        : command?.trim() || "";
  const timeObj = obj.time as Record<string, unknown> | undefined;
  const startedAt = timeObj && typeof timeObj.started === "number" ? timeObj.started : undefined;
  return {
    id: obj.id,
    sessionID: obj.sessionID,
    kind,
    status,
    title: rawTitle.replace(/\s+/g, " ").slice(0, 140),
    command,
    startedAt,
  };
}

export function parseRunningJobsResponse(raw: unknown): RunningJobInfo[] {
  const list = extractInboxList(raw);
  const out: RunningJobInfo[] = [];
  for (const item of list) {
    const job = toRunningJobInfo(item);
    if (job && job.status === "running") out.push(job);
  }
  return out;
}

export function applyJobUpdatedEvent(
  bySession: Map<string, RunningJobInfo[]>,
  eventData: unknown,
): boolean {
  if (!eventData || typeof eventData !== "object") return false;
  const infoRaw = (eventData as { info?: unknown }).info ?? eventData;
  const job = toRunningJobInfo(infoRaw);
  if (!job) return false;
  const existing = bySession.get(job.sessionID) ?? [];
  const filtered = existing.filter((j) => j.id !== job.id);
  if (job.status === "running") {
    filtered.push(job);
    bySession.set(job.sessionID, filtered);
    return true;
  }
  if (filtered.length > 0) {
    bySession.set(job.sessionID, filtered);
    return true;
  }
  return bySession.delete(job.sessionID);
}

export function summarizeRunningJobs(jobs: readonly RunningJobInfo[]): {
  hasShell: boolean;
  shellCount: number;
  primaryKind: string | null;
  otherKinds: string[];
  tooltip: string;
} {
  if (jobs.length === 0) {
    return { hasShell: false, shellCount: 0, primaryKind: null, otherKinds: [], tooltip: "" };
  }
  let shellCount = 0;
  const others: string[] = [];
  const previews: string[] = [];
  for (const j of jobs) {
    if (j.kind === "shell") {
      shellCount += 1;
    } else if (!others.includes(j.kind)) {
      others.push(j.kind);
    }
    const label = j.title ? `${j.kind}: ${j.title}` : j.kind;
    previews.push(label);
  }
  const primaryKind = shellCount > 0 ? "shell" : jobs[0].kind;
  return {
    hasShell: shellCount > 0,
    shellCount,
    primaryKind,
    otherKinds: others,
    tooltip: `Running in background:\n${previews.slice(0, 4).join("\n")}`,
  };
}

export interface TomlProperty {
  readonly key: string;
  readonly value: string;
  readonly code: boolean;
}

export interface TomlFrontmatterSplit {
  readonly rawToml: string;
  readonly properties: TomlProperty[] | null;
  readonly body: string;
}

function stripTomlComment(line: string): string {
  let quote: '"' | "'" | null = null;
  let escape = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quote === '"') {
      if (escape) {
        escape = false;
      } else if (ch === "\\") {
        escape = true;
      } else if (ch === '"') {
        quote = null;
      }
      continue;
    }
    if (quote === "'") {
      if (ch === "'") quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === "#") {
      return line.slice(0, i).trimEnd();
    }
  }
  return line.trimEnd();
}

function bracketBalanceDelta(line: string): number {
  let delta = 0;
  let quote: '"' | "'" | null = null;
  let escape = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quote === '"') {
      if (escape) escape = false;
      else if (ch === "\\") escape = true;
      else if (ch === '"') quote = null;
      continue;
    }
    if (quote === "'") {
      if (ch === "'") quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") quote = ch;
    else if (ch === "#") break;
    else if (ch === "[" || ch === "{") delta++;
    else if (ch === "]" || ch === "}") delta--;
  }
  return delta;
}

function unescapeTomlBasicString(inner: string): string {
  return inner.replace(/\\(["\\ntr])/g, (_m, ch: string) => {
    if (ch === "n") return "\n";
    if (ch === "t") return "\t";
    if (ch === "r") return "\r";
    return ch;
  });
}

function formatTomlValue(raw: string): { value: string; code: boolean } {
  const v = raw.trim();
  if (v.startsWith('"""') && v.endsWith('"""') && v.length >= 6) {
    const inner = v.slice(3, -3).replace(/^\r?\n/, "");
    const decoded = unescapeTomlBasicString(inner);
    return { value: decoded, code: decoded.includes("\n") };
  }
  if (v.startsWith("'''") && v.endsWith("'''") && v.length >= 6) {
    const inner = v.slice(3, -3).replace(/^\r?\n/, "");
    return { value: inner, code: inner.includes("\n") };
  }
  if (v.startsWith('"') && v.endsWith('"') && v.length >= 2) {
    const decoded = unescapeTomlBasicString(v.slice(1, -1));
    return { value: decoded, code: decoded.includes("\n") };
  }
  if (v.startsWith("'") && v.endsWith("'") && v.length >= 2) {
    return { value: v.slice(1, -1), code: false };
  }
  if (v.startsWith("[") || v.startsWith("{")) {
    return { value: v.replace(/\s+/g, " "), code: true };
  }
  return { value: v, code: false };
}

function cleanTomlKey(raw: string): string {
  const t = raw.trim();
  if (t.startsWith('"') && t.endsWith('"') && t.length >= 2) return t.slice(1, -1);
  if (t.startsWith("'") && t.endsWith("'") && t.length >= 2) return t.slice(1, -1);
  return t;
}

export function parseTomlFrontmatterProperties(toml: string): TomlProperty[] | null {
  const lines = toml.replace(/\r\n?/g, "\n").split("\n");
  const out: TomlProperty[] = [];
  let sectionPrefix = "";

  for (let i = 0; i < lines.length; i++) {
    const stripped = stripTomlComment(lines[i]).trim();
    if (!stripped) continue;

    // [section] or [[array_section]]
    const secMatch = stripped.match(/^\[{1,2}\s*([^\]]+?)\s*\]{1,2}$/);
    if (secMatch) {
      sectionPrefix = secMatch[1]
        .split(".")
        .map((seg) => cleanTomlKey(seg))
        .filter(Boolean)
        .join(".");
      continue;
    }

    const eqIdx = stripped.indexOf("=");
    if (eqIdx <= 0) return null;
    const rawKey = stripped.slice(0, eqIdx).trim();
    if (!rawKey) return null;
    const keyParts = rawKey
      .split(".")
      .map((seg) => cleanTomlKey(seg))
      .filter(Boolean);
    if (keyParts.length === 0) return null;
    const fullKey = sectionPrefix ? `${sectionPrefix}.${keyParts.join(".")}` : keyParts.join(".");

    let rawVal = stripped.slice(eqIdx + 1).trim();
    if (
      (rawVal.startsWith('"""') && !(rawVal.length >= 6 && rawVal.endsWith('"""'))) ||
      (rawVal.startsWith("'''") && !(rawVal.length >= 6 && rawVal.endsWith("'''")))
    ) {
      const delim = rawVal.slice(0, 3);
      const chunks = [lines[i].slice(lines[i].indexOf("=") + 1).trimStart()];
      let closed = false;
      while (++i < lines.length) {
        chunks.push(lines[i]);
        const endIdx = lines[i].indexOf(delim);
        if (endIdx >= 0) {
          closed = true;
          break;
        }
      }
      if (!closed) return null;
      rawVal = stripTomlComment(chunks.join("\n")).trim();
    } else if ((rawVal.startsWith("[") || rawVal.startsWith("{")) && bracketBalanceDelta(rawVal) > 0) {
      let balance = bracketBalanceDelta(rawVal);
      const chunks = [rawVal];
      while (balance > 0 && ++i < lines.length) {
        const part = stripTomlComment(lines[i]).trim();
        if (!part) continue;
        chunks.push(part);
        balance += bracketBalanceDelta(part);
      }
      if (balance !== 0) return null;
      rawVal = chunks.join(" ");
    }

    const formatted = formatTomlValue(rawVal);
    out.push({ key: fullKey, value: formatted.value, code: formatted.code });
  }

  return out;
}

export function splitTomlFrontmatter(text: string): TomlFrontmatterSplit | null {
  const norm = (text.startsWith("\uFEFF") ? text.slice(1) : text).replace(/\r\n?/g, "\n");
  const openMatch = norm.match(/^\+\+\+[ \t]*\n/);
  if (!openMatch) return null;

  const restStart = openMatch[0].length;
  const lines = norm.slice(restStart).split("\n");
  let multilineDelim: '"""' | "'''" | null = null;
  let closeLineIdx = -1;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (multilineDelim) {
      if (line.includes(multilineDelim)) multilineDelim = null;
      continue;
    }
    if (/^\+\+\+[ \t]*$/.test(line)) {
      closeLineIdx = i;
      break;
    }
    const eqIdx = line.indexOf("=");
    if (eqIdx > 0) {
      const val = line.slice(eqIdx + 1).trim();
      if (val.startsWith('"""') && !(val.length >= 6 && val.endsWith('"""'))) {
        multilineDelim = '"""';
      } else if (val.startsWith("'''") && !(val.length >= 6 && val.endsWith("'''"))) {
        multilineDelim = "'''";
      }
    }
  }

  if (closeLineIdx < 0) return null;
  const rawToml = lines.slice(0, closeLineIdx).join("\n");
  const body = lines.slice(closeLineIdx + 1).join("\n");
  const properties = rawToml.trim() ? parseTomlFrontmatterProperties(rawToml) : [];
  return { rawToml, properties, body };
}

export function buildFsReadRequest(
  rawPath: string,
  directory: string,
): { relPath: string; directory: string; urlPath: string } {
  const normPath = rawPath.trim().replace(/\\/g, "/");
  const normDir = directory.trim().replace(/\\/g, "/").replace(/\/+$/, "");

  let relPath = normPath.replace(/^\.\//, "");
  let targetDir = normDir;

  if (normPath.startsWith("/")) {
    if (normDir && (normPath === normDir || normPath.startsWith(`${normDir}/`))) {
      relPath = normPath.slice(normDir.length + 1);
      targetDir = normDir;
    } else {
      const slash = normPath.lastIndexOf("/");
      targetDir = slash > 0 ? normPath.slice(0, slash) : "/";
      relPath = normPath.slice(slash + 1);
    }
  }

  const encodedRel = relPath
    .split("/")
    .filter(Boolean)
    .map((s) => encodeURIComponent(s))
    .join("/");
  const dirQuery = targetDir ? `?location%5Bdirectory%5D=${encodeURIComponent(targetDir)}` : "";
  return {
    relPath,
    directory: targetDir,
    urlPath: `/api/fs/read/${encodedRel}${dirQuery}`,
  };
}

export interface ParsedLinkTarget {
  readonly cleanPath: string;
  readonly hadTrailingSlash: boolean;
  readonly isExternal: boolean;
  readonly isHashOnly: boolean;
  readonly lines?: [number, number];
  readonly heading?: string;
}

export function parseLinkTarget(rawHref: string): ParsedLinkTarget {
  const trimmed = rawHref.trim();
  if (trimmed.startsWith("#")) {
    let h = trimmed.slice(1);
    try {
      h = decodeURIComponent(h);
    } catch {
      // Keep raw fragment if invalid percent-encoding.
    }
    return {
      cleanPath: "",
      hadTrailingSlash: false,
      isExternal: false,
      isHashOnly: true,
      heading: h || undefined,
    };
  }

  const schemeMatch = trimmed.match(/^([a-z][a-z0-9+.-]*):/i);
  if (schemeMatch && schemeMatch[1].toLowerCase() !== "file") {
    return {
      cleanPath: trimmed,
      hadTrailingSlash: false,
      isExternal: true,
      isHashOnly: false,
    };
  }

  let body = trimmed;
  if (/^file:\/\//i.test(body)) {
    body = body.replace(/^file:\/\//i, "").replace(/^localhost(?=\/)/i, "");
    body = body.split("?")[0] ?? body;
  } else {
    body = body.split("?")[0] ?? body;
  }

  let heading: string | undefined;
  let lines: [number, number] | undefined;
  const hashIdx = body.indexOf("#");
  if (hashIdx >= 0) {
    const frag = body.slice(hashIdx + 1);
    body = body.slice(0, hashIdx);
    const lMatch = frag.match(/^L(\d+)(?:-L?(\d+))?$/i);
    if (lMatch) {
      const a = Number(lMatch[1]);
      const b = lMatch[2] ? Number(lMatch[2]) : a;
      lines = [a, Math.max(a, b)];
    } else if (frag) {
      try {
        heading = decodeURIComponent(frag);
      } catch {
        heading = frag;
      }
    }
  }

  const lineSuffix = body.match(/^(.*?):(\d+)(?:-(\d+))?$/);
  if (lineSuffix && !lines) {
    body = lineSuffix[1];
    const a = Number(lineSuffix[2]);
    const b = lineSuffix[3] ? Number(lineSuffix[3]) : a;
    lines = [a, Math.max(a, b)];
  }

  try {
    body = decodeURIComponent(body);
  } catch {
    // Keep as-is if invalid percent-encoding.
  }
  body = body.replace(/\\/g, "/");
  const hadTrailingSlash = body.endsWith("/") && body !== "/";
  return {
    cleanPath: body,
    hadTrailingSlash,
    isExternal: false,
    isHashOnly: false,
    lines,
    heading,
  };
}

export function looksLikeHugoLink(rawHref: string): boolean {
  const parsed = parseLinkTarget(rawHref);
  if (parsed.isExternal || parsed.isHashOnly || !parsed.cleanPath) return false;
  return parsed.hadTrailingSlash;
}

function collapseRelPath(raw: string): string | null {
  const parts: string[] = [];
  for (const seg of raw.split("/")) {
    if (!seg || seg === ".") continue;
    if (seg === "..") {
      if (parts.length === 0) return null;
      parts.pop();
    } else {
      parts.push(seg);
    }
  }
  return parts.join("/");
}

function joinAndCollapse(base: string, rel: string): string | null {
  const cleanRel = rel.replace(/^\/+/, "");
  const joined = base ? (cleanRel ? `${base}/${cleanRel}` : base) : cleanRel;
  return collapseRelPath(joined);
}

export function buildHugoLinkCandidates(
  rawHref: string,
  fromPath?: string,
  directory?: string,
): string[] {
  const parsed = parseLinkTarget(rawHref);
  if (parsed.isExternal || parsed.isHashOnly || !parsed.cleanPath) return [];

  const normDir = (directory ?? "").trim().replace(/\\/g, "/").replace(/\/+$/, "");
  let fromRel = (fromPath ?? "").trim().replace(/\\/g, "/").replace(/^\.\//, "");
  if (fromRel.startsWith("/") && normDir && fromRel.startsWith(`${normDir}/`)) {
    fromRel = fromRel.slice(normDir.length + 1);
  } else if (fromRel.startsWith("/")) {
    fromRel = fromRel.replace(/^\/+/, "");
  }

  const slashIdx = fromRel.lastIndexOf("/");
  const fsDir = slashIdx >= 0 ? fromRel.slice(0, slashIdx) : "";
  const isHugoIndex =
    /(?:^|\/)_?index\.(?:md|markdown)$/i.test(fromRel);
  const isMdLeaf =
    !isHugoIndex && /\.(?:md|markdown)$/i.test(fromRel);
  const hugoUrlDir = isMdLeaf
    ? fromRel.replace(/\.(?:md|markdown)$/i, "")
    : fsDir;

  // Locate `<siteRoot>/content` from `fromRel`.
  let contentRoot: string | null = null;
  let siteRoot = "";
  const contentMatch = fromRel.match(/^(.*?)(?:^|\/)content(?:\/|$)/);
  if (contentMatch) {
    siteRoot = contentMatch[1].replace(/\/+$/, "");
    contentRoot = siteRoot ? `${siteRoot}/content` : "content";
  }
  const staticRoot = siteRoot ? `${siteRoot}/static` : "static";
  const siteName = siteRoot
    ? siteRoot.split("/").filter(Boolean).pop() ?? ""
    : normDir.split("/").filter(Boolean).pop() ?? "";
  const sitesParent = siteRoot.includes("/")
    ? siteRoot.slice(0, siteRoot.lastIndexOf("/"))
    : "";

  const out: string[] = [];
  const seen = new Set<string>();
  const add = (p: string | null) => {
    if (!p || seen.has(p)) return;
    seen.add(p);
    out.push(p);
  };

  const expand = (baseTarget: string | null) => {
    if (baseTarget === null) return;
    const clean = baseTarget.replace(/\/+$/, "");
    if (!clean) {
      add("_index.md");
      add("index.md");
      add("README.md");
      return;
    }
    const last = clean.split("/").pop() ?? "";
    const hasExt = /\.[a-z0-9]{1,8}$/i.test(last);
    if (hasExt && !parsed.hadTrailingSlash) {
      add(clean);
      return;
    }
    add(`${clean}.md`);
    add(`${clean}/_index.md`);
    add(`${clean}/index.md`);
    add(`${clean}.markdown`);
    add(`${clean}/_index.markdown`);
    add(`${clean}/index.markdown`);
    add(`${clean}/README.md`);
    if (!parsed.hadTrailingSlash) add(clean);
  };

  let target = parsed.cleanPath;
  if (target.startsWith("/") && normDir && target.startsWith(`${normDir}/`)) {
    target = target.slice(normDir.length + 1);
    expand(collapseRelPath(target));
    return out;
  }

  if (target.startsWith("/")) {
    const noLead = target.replace(/^\/+/, "");
    const cleanNoLead = noLead.replace(/\/+$/, "");
    const parts = cleanNoLead.split("/").filter(Boolean);
    if (contentRoot !== null) {
      expand(joinAndCollapse(contentRoot, cleanNoLead));
      if (cleanNoLead) add(joinAndCollapse(staticRoot, cleanNoLead));
    }
    if (parts.length >= 2) {
      const first = parts[0];
      const rest = parts.slice(1).join("/");
      if (contentRoot !== null && siteName && first === siteName) {
        expand(joinAndCollapse(contentRoot, rest));
        add(joinAndCollapse(staticRoot, rest));
      }
      if (sitesParent) {
        expand(joinAndCollapse(`${sitesParent}/${first}/content`, rest));
        add(joinAndCollapse(`${sitesParent}/${first}/static`, rest));
      }
      expand(joinAndCollapse(`${first}/content`, rest));
      add(joinAndCollapse(`${first}/static`, rest));
    }
    expand(collapseRelPath(cleanNoLead));
    return out;
  }

  if (hugoUrlDir && hugoUrlDir !== fsDir) {
    expand(joinAndCollapse(hugoUrlDir, target));
  }
  if (fsDir) {
    expand(joinAndCollapse(fsDir, target));
  }
  if (contentRoot !== null) {
    expand(joinAndCollapse(contentRoot, target));
  }
  expand(collapseRelPath(target));
  return out;
}

export type MarkdownSegment =
  | { readonly kind: "markdown"; readonly source: string }
  | {
      readonly kind: "details";
      readonly id: string;
      readonly summary: string;
      readonly open: boolean;
      readonly children: MarkdownSegment[];
    };

function decodeBasicEntities(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function cleanSummaryHtml(raw: string): string {
  return decodeBasicEntities(raw.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

interface DetailsToken {
  readonly kind: "open" | "close";
  readonly start: number;
  readonly end: number;
  readonly openAttr: boolean;
}

function findDetailsTokensOutsideCode(src: string): DetailsToken[] {
  const tokens: DetailsToken[] = [];
  let i = 0;
  let atLineStart = true;
  let fenceChar: string | null = null;
  let fenceLen = 0;

  while (i < src.length) {
    if (atLineStart) {
      const lineEndIdx = src.indexOf("\n", i);
      const lineEnd = lineEndIdx >= 0 ? lineEndIdx : src.length;
      const line = src.slice(i, lineEnd);
      const trimmed = line.trimStart();
      const first = trimmed[0];
      if (fenceChar) {
        if (first === fenceChar) {
          let run = 0;
          while (run < trimmed.length && trimmed[run] === fenceChar) run++;
          if (run >= fenceLen && trimmed.slice(run).trim() === "") {
            fenceChar = null;
            fenceLen = 0;
          }
        }
        i = lineEndIdx >= 0 ? lineEndIdx + 1 : src.length;
        atLineStart = true;
        continue;
      }
      if (first === "`" || first === "~") {
        let run = 0;
        while (run < trimmed.length && trimmed[run] === first) run++;
        if (run >= 3 && (first === "~" || !trimmed.slice(run).includes("`"))) {
          fenceChar = first;
          fenceLen = run;
          i = lineEndIdx >= 0 ? lineEndIdx + 1 : src.length;
          atLineStart = true;
          continue;
        }
      }
    }

    const ch = src[i];
    if (ch === "\n") {
      atLineStart = true;
      i++;
      continue;
    }
    atLineStart = false;

    if (ch === "`") {
      let ticks = 0;
      while (i + ticks < src.length && src[i + ticks] === "`") ticks++;
      const closeIdx = src.indexOf("`".repeat(ticks), i + ticks);
      if (closeIdx >= 0) {
        i = closeIdx + ticks;
        continue;
      }
    }

    if (ch === "<") {
      const next = src.charCodeAt(i + 1);
      // Fast reject unless `<d` / `<D` or `</`
      if (next === 100 || next === 68) {
        const gt = src.indexOf(">", i + 8);
        if (gt > i && src.slice(i, i + 8).toLowerCase() === "<details") {
          const after = src.charCodeAt(i + 8);
          if (after === 62 || after === 32 || after === 9 || after === 10 || after === 13) {
            const attrs = src.slice(i + 8, gt);
            const openAttr = /(?:^|\s)open(?:\s*=\s*(?:"(?:true|open|)"|'(?:true|open|)'|true|open))?(?:\s|$)/i.test(
              attrs,
            );
            tokens.push({ kind: "open", start: i, end: gt + 1, openAttr });
            i = gt + 1;
            continue;
          }
        }
      } else if (next === 47) {
        const gt = src.indexOf(">", i + 9);
        if (
          gt > i &&
          src.slice(i, i + 9).toLowerCase() === "</details" &&
          src.slice(i + 9, gt).trim() === ""
        ) {
          tokens.push({ kind: "close", start: i, end: gt + 1, openAttr: false });
          i = gt + 1;
          continue;
        }
      }
    }
    i++;
  }
  return tokens;
}

export function hasDetailsTags(md: string): boolean {
  const tokens = findDetailsTokensOutsideCode(md);
  return tokens.some((t) => t.kind === "open");
}

function splitDetailsRecursive(
  src: string,
  tokens: readonly DetailsToken[],
  tStart: number,
  tEnd: number,
  sStart: number,
  sEnd: number,
  counter: { next: number },
): MarkdownSegment[] {
  const out: MarkdownSegment[] = [];
  const pushMarkdown = (from: number, to: number) => {
    const chunk = src.slice(from, to);
    if (chunk.trim()) {
      out.push({ kind: "markdown", source: chunk });
    }
  };

  let cursor = sStart;
  let idx = tStart;

  while (idx < tEnd) {
    const tok = tokens[idx];
    if (tok.kind !== "open") {
      idx++;
      continue;
    }

    if (tok.start > cursor) {
      pushMarkdown(cursor, tok.start);
    }

    // Find matching </details> token.
    let depth = 1;
    let closeIdx = idx + 1;
    while (closeIdx < tEnd && depth > 0) {
      if (tokens[closeIdx].kind === "open") depth++;
      else depth--;
      if (depth === 0) break;
      closeIdx++;
    }

    const innerStart = tok.end;
    const innerEnd = closeIdx < tEnd ? tokens[closeIdx].start : sEnd;
    const blockEnd = closeIdx < tEnd ? tokens[closeIdx].end : sEnd;

    // Extract optional <summary>...</summary> near the start of inner content (before first nested token).
    const firstChildStart = closeIdx > idx + 1 ? tokens[idx + 1].start : innerEnd;
    const headSlice = src.slice(innerStart, firstChildStart);
    const summaryMatch = headSlice.match(/^\s*<summary\b[^>]*>([\s\S]*?)<\/summary\s*>/i);

    let summary = "Details";
    let bodyStart = innerStart;
    if (summaryMatch) {
      const cleaned = cleanSummaryHtml(summaryMatch[1]);
      if (cleaned) summary = cleaned;
      bodyStart = innerStart + summaryMatch[0].length;
    }

    const id = `d${counter.next++}`;
    const children = splitDetailsRecursive(
      src,
      tokens,
      idx + 1,
      closeIdx < tEnd ? closeIdx : tEnd,
      bodyStart,
      innerEnd,
      counter,
    );

    out.push({
      kind: "details",
      id,
      summary,
      open: tok.openAttr,
      children,
    });

    cursor = blockEnd;
    idx = closeIdx < tEnd ? closeIdx + 1 : tEnd;
  }

  if (cursor < sEnd) {
    pushMarkdown(cursor, sEnd);
  }
  return out;
}

export function parseMarkdownDetailsSegments(md: string): MarkdownSegment[] {
  const tokens = findDetailsTokensOutsideCode(md);
  if (!tokens.some((t) => t.kind === "open")) {
    return md.trim() ? [{ kind: "markdown", source: md }] : [];
  }
  return splitDetailsRecursive(md, tokens, 0, tokens.length, 0, md.length, { next: 0 });
}

export function collectDetailsIds(segments: readonly MarkdownSegment[]): string[] {
  const out: string[] = [];
  for (const seg of segments) {
    if (seg.kind === "details") {
      out.push(seg.id);
      out.push(...collectDetailsIds(seg.children));
    }
  }
  return out;
}
