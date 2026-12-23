const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('makespecDesktop', {
  driveToken: (interactive) => ipcRenderer.invoke('drive-token', !!interactive),
  driveSignOut: () => ipcRenderer.invoke('drive-signout')
});
