const { app, BrowserWindow, shell, protocol, net } = require('electron');
const fs = require('fs'), path = require('path'), { pathToFileURL } = require('url');

// Serve the web app from an app:// address so localStorage (your API key, saved profiles) is stable between launches.
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true } }]);

function openWindow() {
  const w = new BrowserWindow({ width: 1440, height: 920, title: 'MakeSpec', backgroundColor: '#f4efe6' });
  w.loadURL('app://makespec/index.html');
  w.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  w.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('app://')) { e.preventDefault(); shell.openExternal(url); } });
}

app.whenReady().then(() => {
  protocol.handle('app', req => {
    const u = new URL(req.url);
    let p = decodeURIComponent(u.pathname);
    if (p === '/' || !p) p = '/index.html';
    const root = path.join(__dirname, 'app');
    const full = path.normalize(path.join(root, p));
    if (!full.startsWith(root)) return new Response('forbidden', { status: 403 });
    return net.fetch(pathToFileURL(full).toString());
  });
  openWindow();
});

// Double-clicking a .spec file opens it in MakeSpec.
const openSpec = (w, f) => {
  try {
    const t = fs.readFileSync(f, 'utf8');
    w.webContents.executeJavaScript('window.openSpecText && window.openSpecText(' + JSON.stringify(t) + ')');
  } catch (e) { /* unreadable file: ignore */ }
};
let pendingFile = process.argv.find(a => /\.spec$/i.test(a)) || null;
app.on('open-file', (e, f) => {
  e.preventDefault();
  const w = BrowserWindow.getAllWindows()[0];
  if (w) openSpec(w, f); else pendingFile = f;
});
app.on('browser-window-created', (e, w) => w.webContents.on('did-finish-load', () => {
  if (pendingFile) { const f = pendingFile; pendingFile = null; setTimeout(() => openSpec(w, f), 800); }
}));
app.on('window-all-closed', () => app.quit());
