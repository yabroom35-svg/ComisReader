const { contextBridge, ipcRenderer: r } = require('electron');
contextBridge.exposeInMainWorld('api', {
  get: () => r.invoke('get'), set: d => r.invoke('set', d),
  http: (u, o) => r.invoke('http', u, o), img: u => r.invoke('img', u)
});
