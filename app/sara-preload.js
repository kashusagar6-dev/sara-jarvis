const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("pilot", {
  transcript: (fn) => ipcRenderer.on("sara:transcript", (_, text) => fn(text)),
  send: (op, data) => ipcRenderer.invoke("sara:action", op, data),
  watch: (fn) => ipcRenderer.on("sara:event", (_, data) => fn(data)),
});
