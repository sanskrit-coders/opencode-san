declare module "electron" {
  export interface Input {
    type: string;
    key: string;
    code: string;
    isAutoRepeat: boolean;
    shift: boolean;
    control: boolean;
    alt: boolean;
    meta: boolean;
  }

  export interface WebContents {
    setIgnoreMenuShortcuts(ignore: boolean): void;
    getZoomFactor(): number;
    setZoomFactor(factor: number): void;
    on(event: "before-input-event", listener: (event: unknown, input: Input) => void): this;
    off(event: "before-input-event", listener: (event: unknown, input: Input) => void): this;
  }

  export interface BrowserWindow {
    readonly webContents: WebContents;
    isDestroyed(): boolean;
    setMenuBarVisibility(visible: boolean): void;
  }

  export namespace BrowserWindow {
    function getAllWindows(): BrowserWindow[];
    function getFocusedWindow(): BrowserWindow | null;
  }

  export interface NativeImage {}
  export interface WebContentsView {}

  export interface MenuItemConstructorOptions {
    label?: string;
    role?: string;
    accelerator?: string;
    submenu?: MenuItemConstructorOptions[];
  }

  export interface Menu {}

  export namespace Menu {
    function getApplicationMenu(): Menu | null;
    function setApplicationMenu(menu: Menu | null): void;
    function buildFromTemplate(template: MenuItemConstructorOptions[]): Menu;
  }

  export const app: {
    on(event: "browser-window-created", listener: (event: unknown, window: BrowserWindow) => void): void;
    off(event: "browser-window-created", listener: (event: unknown, window: BrowserWindow) => void): void;
  };
}
