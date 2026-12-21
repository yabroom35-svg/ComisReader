const { app, BrowserWindow, ipcMain, net } = require('electron');
const path = require('path'), fs = require('fs');
const store = () => path.join(app.getPath('userData'), 'store.json');
const okHost = h => ['api.mangadex.org', 'api.anthropic.com', 'api.mymemory.translated.net'].includes(h) || /(^|\.)(mangadex\.(org|network)|archive\.org)$/.test(h);
const check = u => { const x = new URL(u); if (x.protocol !== 'https:' || !okHost(x.hostname)) throw new Error('host not allowed'); };
ipcMain.handle('get', () => { try { return JSON.parse(fs.readFileSync(store(), 'utf8')); } catch { return {}; } });
ipcMain.handle('set', (e, d) => fs.writeFileSync(store(), JSON.stringify(d)));
ipcMain.handle('http', async (e, url, o = {}) => { check(url); const r = await net.fetch(url, o); return { status: r.status, text: await r.text() }; });
ipcMain.handle('img', async (e, url) => {
  check(url); const r = await net.fetch(url);
  return 'data:' + (r.headers.get('content-type') || 'image/jpeg') + ';base64,' + Buffer.from(await r.arrayBuffer()).toString('base64');
});
app.whenReady().then(() => {
  const w = new BrowserWindow({ width: 1100, height: 800, webPreferences: { preload: path.join(__dirname, 'preload.js') } });
  w.setMenuBarVisibility(false);
  w.loadFile('www/index.html');
});
app.on('window-all-closed', () => app.quit());
