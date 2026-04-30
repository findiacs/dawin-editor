import { app as s, BrowserWindow as c, ipcMain as l, dialog as w } from "electron";
import { createRequire as h } from "node:module";
import { fileURLToPath as _ } from "node:url";
import n from "node:path";
import d from "node:fs/promises";
h(import.meta.url);
const p = n.dirname(_(import.meta.url));
process.env.APP_ROOT = n.join(p, "..");
const i = process.env.VITE_DEV_SERVER_URL, I = n.join(process.env.APP_ROOT, "dist-electron"), u = n.join(process.env.APP_ROOT, "dist");
process.env.VITE_PUBLIC = i ? n.join(process.env.APP_ROOT, "public") : u;
let e, a = null;
if (process.argv.length >= 2) {
  const t = process.argv[1];
  t && t !== "." && t.endsWith(".md") && (a = t);
}
function f() {
  e = new c({
    icon: n.join(process.env.VITE_PUBLIC || "", "pwa-192x192.png"),
    width: 1200,
    height: 800,
    webPreferences: {
      preload: n.join(p, "preload.mjs"),
      // Important to keep contextIsolation true for security
      contextIsolation: !0,
      nodeIntegration: !1
    }
  }), e.setMenuBarVisibility(!1), e.autoHideMenuBar = !0, e.webContents.on("did-finish-load", () => {
    a && e?.webContents.send("open-file", a);
  }), i ? e.loadURL(i) : e.loadFile(n.join(u, "index.html"));
}
s.on("window-all-closed", () => {
  process.platform !== "darwin" && (s.quit(), e = null);
});
s.on("activate", () => {
  c.getAllWindows().length === 0 && f();
});
s.whenReady().then(f);
l.handle("show-save-dialog", async (t, r) => e ? await w.showSaveDialog(e, r) : null);
l.handle("read-file", async (t, r) => {
  try {
    return { success: !0, content: await d.readFile(r, "utf-8") };
  } catch (o) {
    return { success: !1, error: o.message };
  }
});
l.handle("write-file", async (t, r, o) => {
  try {
    return await d.writeFile(r, o, "utf-8"), { success: !0 };
  } catch (m) {
    return { success: !1, error: m.message };
  }
});
export {
  I as MAIN_DIST,
  u as RENDERER_DIST,
  i as VITE_DEV_SERVER_URL
};
