import { contextBridge as r, ipcRenderer as i } from "electron";
r.exposeInMainWorld("ipcRenderer", {
  on(...e) {
    const [n, o] = e;
    return i.on(n, (t, ...l) => o(t, ...l));
  },
  off(...e) {
    const [n, ...o] = e;
    return i.off(n, ...o);
  },
  send(...e) {
    const [n, ...o] = e;
    return i.send(n, ...o);
  },
  invoke(...e) {
    const [n, ...o] = e;
    return i.invoke(n, ...o);
  }
});
r.exposeInMainWorld("electronAPI", {
  showSaveDialog: (e) => i.invoke("show-save-dialog", e),
  readFile: (e) => i.invoke("read-file", e),
  writeFile: (e, n) => i.invoke("write-file", e, n),
  onOpenFile: (e) => {
    i.on("open-file", (n, o) => e(o));
  }
});
