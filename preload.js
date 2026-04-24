const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  applyCursorWindows:  (packId) => ipcRenderer.invoke('cursor:apply-windows', packId),
  removeCursorWindows: ()       => ipcRenderer.invoke('cursor:remove-windows'),
  getAppPath:          ()       => ipcRenderer.invoke('cursor:get-app-path'),
});
