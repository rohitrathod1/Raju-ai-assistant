const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("pilot", {
  transcript: (fn) => ipcRenderer.on("raju:transcript", (_, text) => fn(text)),
  send: (op, data) => ipcRenderer.invoke("raju:action", op, data),
  watch: (fn) => ipcRenderer.on("raju:event", (_, data) => fn(data)),
});
