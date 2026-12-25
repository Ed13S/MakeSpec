const { app, BrowserWindow, shell, protocol, net, ipcMain, safeStorage } = require('electron');
const fs = require('fs'), path = require('path'), http = require('http'), crypto = require('crypto'), { pathToFileURL } = require('url');

// ---- Google Drive sign-in (OAuth "Desktop app" client, loopback + PKCE) ----
// Paste the Desktop app client ID and secret from Google Cloud Console. Google does not treat a desktop client secret as confidential.
const G_CLIENT_ID = '536914040280-ph5n0g86b8nrgreidene5n5tshvshgf7.apps.googleusercontent.com';
const G_CLIENT_SECRET = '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';
const G_SCOPE = 'https://www.googleapis.com/auth/drive.file';
const tokFile = () => path.join(app.getPath('userData'), 'drive-refresh.bin');
let access = null, accessExp = 0;
const saveRefresh = t => { try { fs.writeFileSync(tokFile(), safeStorage.isEncryptionAvailable() ? safeStorage.encryptString(t) : Buffer.from(t)); } catch (e) {} };
const loadRefresh = () => { try { const b = fs.readFileSync(tokFile()); return safeStorage.isEncryptionAvailable() ? safeStorage.decryptString(b) : b.toString(); } catch (e) { return null; } };
async function tokenCall(params) {
  const r = await net.fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ client_id: G_CLIENT_ID, client_secret: G_CLIENT_SECRET, ...params }).toString() });
  const j = await r.json(); if (!r.ok) throw new Error(j.error_description || j.error || 'token error'); return j;
}
function interactiveSignIn() {
  return new Promise((resolve, reject) => {
    const verifier = crypto.randomBytes(32).toString('base64url');
    const challenge = crypto.createHash('sha256').update(verifier).digest('base64url');
    const state = crypto.randomBytes(16).toString('hex');
    const srv = http.createServer(async (req, res) => {
      const u = new URL(req.url, 'http://127.0.0.1');
      if (u.pathname !== '/cb') { res.writeHead(404).end(); return; }
      res.writeHead(200, { 'Content-Type': 'text/html' }).end('<body style="font-family:sans-serif;padding:40px">Signed in. You can close this tab and return to MakeSpec.</body>');
      clearTimeout(timer); srv.close();
      try {
        if (u.searchParams.get('state') !== state || !u.searchParams.get('code')) throw new Error('Google sign-in was cancelled');
        const j = await tokenCall({ code: u.searchParams.get('code'), code_verifier: verifier, grant_type: 'authorization_code', redirect_uri: `http://127.0.0.1:${srv.address().port}/cb` });
        if (j.refresh_token) saveRefresh(j.refresh_token);
        resolve(j);
      } catch (e) { reject(e); }
    });
    const timer = setTimeout(() => { srv.close(); reject(new Error('Google sign-in timed out')); }, 300000);
    srv.listen(0, '127.0.0.1', () => {
      const q = new URLSearchParams({ client_id: G_CLIENT_ID, redirect_uri: `http://127.0.0.1:${srv.address().port}/cb`, response_type: 'code', scope: G_SCOPE, code_challenge: challenge, code_challenge_method: 'S256', state, access_type: 'offline', prompt: 'consent' });
      shell.openExternal('https://accounts.google.com/o/oauth2/v2/auth?' + q);
    });
  });
}
ipcMain.handle('drive-token', async (e, interactive) => {
  if (G_CLIENT_ID.startsWith('YOUR_DESKTOP')) throw new Error('Google Drive is not set up in this build yet.');
  if (access && Date.now() < accessExp - 30000) return access;
  const rt = loadRefresh();
  let j = null;
  if (rt) { try { j = await tokenCall({ grant_type: 'refresh_token', refresh_token: rt }); } catch (err) { j = null; } }
  if (!j) { if (!interactive) throw new Error('not signed in'); j = await interactiveSignIn(); }
  access = j.access_token; accessExp = Date.now() + (j.expires_in || 3600) * 1000;
  return access;
});
ipcMain.handle('drive-signout', () => { access = null; try { fs.unlinkSync(tokFile()); } catch (e) {} });

// Serve the web app from an app:// address so localStorage (your API key, saved profiles) is stable between launches.
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true } }]);

function openWindow() {
  const w = new BrowserWindow({ width: 1440, height: 920, title: 'MakeSpec', backgroundColor: '#f4efe6', webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false } });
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
