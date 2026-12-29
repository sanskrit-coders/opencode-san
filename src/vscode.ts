import fs from "node:fs";
import os from "node:os";
import path from "node:path";

export interface OpenVscodeWindow {
  readonly openArg: string;
  readonly isWorkspace: boolean;
  readonly isLastActive?: boolean;
  readonly folders: readonly string[];
}

export interface ResolveVscodeWindowInput {
  readonly targetPath: string;
}

export interface ResolveVscodeWindowOutput {
  readonly windowTarget?: string;
  readonly resolvedTarget: string;
}

export function decodeFileUri(uri: string): string | null {
  const trimmed = uri.trim();
  if (!/^file:\/\//i.test(trimmed)) return null;
  let rest = trimmed.replace(/^file:\/\//i, "").replace(/^localhost(?=\/)/i, "");
  try {
    rest = decodeURIComponent(rest);
  } catch {
    // Keep undecoded if malformed percent sequences exist.
  }
  if (/^\/[A-Za-z]:\//.test(rest)) {
    rest = rest.slice(1);
  }
  return rest || null;
}

export function stripJsonComments(raw: string): string {
  let out = "";
  let inString = false;
  let escape = false;
  let inLineComment = false;
  let inBlockComment = false;

  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    const next = raw[i + 1];
    if (inLineComment) {
      if (ch === "\n") {
        inLineComment = false;
        out += ch;
      }
      continue;
    }
    if (inBlockComment) {
      if (ch === "*" && next === "/") {
        inBlockComment = false;
        i++;
      }
      continue;
    }
    if (inString) {
      out += ch;
      if (escape) {
        escape = false;
      } else if (ch === "\\") {
        escape = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }
    if (ch === '"') {
      inString = true;
      out += ch;
      continue;
    }
    if (ch === "/" && next === "/") {
      inLineComment = true;
      i++;
      continue;
    }
    if (ch === "/" && next === "*") {
      inBlockComment = true;
      i++;
      continue;
    }
    out += ch;
  }
  return out.replace(/,\s*([}\]])/g, "$1");
}

function normalizeFsPath(p: string): string {
  const resolved = path.resolve(p);
  try {
    return fs.realpathSync(resolved);
  } catch {
    return resolved;
  }
}

export function isPathInsideRoot(targetPath: string, rootPath: string): boolean {
  const normTarget = path.resolve(targetPath);
  const normRoot = path.resolve(rootPath);
  if (normTarget === normRoot) return true;
  const sep = normRoot.endsWith(path.sep) ? "" : path.sep;
  return normTarget.startsWith(`${normRoot}${sep}`);
}

export function findBestOpenVscodeWindow(
  targetPath: string,
  windows: readonly OpenVscodeWindow[],
): string | null {
  const normTarget = path.resolve(targetPath);
  let best: { openArg: string; score: number; isWorkspace: boolean; isLastActive: boolean } | null =
    null;

  for (const win of windows) {
    for (const folder of win.folders) {
      const normFolder = path.resolve(folder);
      if (!isPathInsideRoot(normTarget, normFolder)) continue;
      const score = normFolder.length;
      const isWs = win.isWorkspace;
      const isActive = Boolean(win.isLastActive);
      if (
        !best ||
        score > best.score ||
        (score === best.score && isWs && !best.isWorkspace) ||
        (score === best.score && isWs === best.isWorkspace && isActive && !best.isLastActive)
      ) {
        best = { openArg: win.openArg, score, isWorkspace: isWs, isLastActive: isActive };
      }
    }
  }
  return best ? best.openArg : null;
}

export function defaultVscodeStoragePath(): string {
  if (process.platform === "darwin") {
    return path.join(os.homedir(), "Library", "Application Support", "Code", "User", "globalStorage", "storage.json");
  }
  if (process.platform === "win32") {
    const appData = process.env.APPDATA || path.join(os.homedir(), "AppData", "Roaming");
    return path.join(appData, "Code", "User", "globalStorage", "storage.json");
  }
  const configHome = process.env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config");
  return path.join(configHome, "Code", "User", "globalStorage", "storage.json");
}

function readWorkspaceFolders(wsFilePath: string): string[] {
  try {
    const raw = fs.readFileSync(wsFilePath, "utf8");
    const parsed = JSON.parse(stripJsonComments(raw)) as {
      folders?: Array<{ path?: string; uri?: string }>;
    };
    const baseDir = path.dirname(wsFilePath);
    const out: string[] = [];
    for (const entry of parsed.folders ?? []) {
      if (typeof entry.path === "string" && entry.path.trim()) {
        out.push(normalizeFsPath(path.resolve(baseDir, entry.path.trim())));
      } else if (typeof entry.uri === "string") {
        const decoded = decodeFileUri(entry.uri);
        if (decoded) out.push(normalizeFsPath(decoded));
      }
    }
    return out;
  } catch {
    return [];
  }
}

export function readOpenVscodeWindows(storagePath = defaultVscodeStoragePath()): OpenVscodeWindow[] {
  try {
    if (!fs.existsSync(storagePath)) return [];
    const raw = JSON.parse(fs.readFileSync(storagePath, "utf8")) as {
      windowsState?: {
        lastActiveWindow?: { folder?: string; workspaceIdentifier?: { configURIPath?: string } };
        openedWindows?: Array<{ folder?: string; workspaceIdentifier?: { configURIPath?: string } }>;
      };
    };
    const ws = raw.windowsState;
    if (!ws) return [];
    const lastActiveUri =
      ws.lastActiveWindow?.workspaceIdentifier?.configURIPath ?? ws.lastActiveWindow?.folder ?? "";
    const entries = [...(ws.openedWindows ?? [])];
    if (entries.length === 0 && ws.lastActiveWindow) {
      entries.push(ws.lastActiveWindow);
    }

    const out: OpenVscodeWindow[] = [];
    for (const item of entries) {
      const wsUri = item.workspaceIdentifier?.configURIPath;
      if (typeof wsUri === "string") {
        const wsPath = decodeFileUri(wsUri);
        if (wsPath && fs.existsSync(wsPath)) {
          const folders = readWorkspaceFolders(wsPath);
          if (folders.length > 0) {
            out.push({
              openArg: wsPath,
              isWorkspace: true,
              isLastActive: wsUri === lastActiveUri,
              folders,
            });
          }
        }
        continue;
      }
      if (typeof item.folder === "string") {
        const folderPath = decodeFileUri(item.folder);
        if (folderPath) {
          out.push({
            openArg: folderPath,
            isWorkspace: false,
            isLastActive: item.folder === lastActiveUri,
            folders: [normalizeFsPath(folderPath)],
          });
        }
      }
    }
    return out;
  } catch {
    return [];
  }
}

export function resolveVscodeOpenTarget(
  targetPath: string,
  storagePath = defaultVscodeStoragePath(),
): ResolveVscodeWindowOutput {
  const trimmed = targetPath.trim();
  const expanded = trimmed.startsWith("~/")
    ? path.join(os.homedir(), trimmed.slice(2))
    : trimmed;
  const resolvedTarget = normalizeFsPath(expanded);
  const windows = readOpenVscodeWindows(storagePath);
  const windowTarget = findBestOpenVscodeWindow(resolvedTarget, windows);
  return windowTarget ? { windowTarget, resolvedTarget } : { resolvedTarget };
}
