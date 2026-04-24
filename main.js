const { app, BrowserWindow, shell, ipcMain } = require('electron');
const path = require('path');
const https = require('https');
const fs = require('fs');
const { execSync } = require('child_process');

// ── Auto-actualización desde Firebase Storage ────────────────────
const STORAGE_BUCKET  = 'proyecto-de-estudio-44ac5.firebasestorage.app';
const UPDATES_FOLDER  = 'updates';
const VERSION_FILE    = path.join(__dirname, '.app-version');

function storageUrl(filePath) {
  return (
    'https://firebasestorage.googleapis.com/v0/b/' + STORAGE_BUCKET +
    '/o/' + encodeURIComponent(UPDATES_FOLDER + '/' + filePath) +
    '?alt=media'
  );
}

function fetchText(url) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { timeout: 8000 }, (res) => {
      let data = '';
      res.on('data', (c) => { data += c; });
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) resolve(data);
        else reject(new Error('HTTP ' + res.statusCode));
      });
    });
    req.on('error', reject);
    req.on('timeout', () => { req.destroy(); reject(new Error('timeout')); });
  });
}

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const dir = path.dirname(dest);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    const tmp = dest + '.tmp';
    const file = fs.createWriteStream(tmp);
    const req = https.get(url, { timeout: 30000 }, (res) => {
      if (res.statusCode >= 200 && res.statusCode < 300) {
        res.pipe(file);
        file.on('finish', () => {
          file.close(() => {
            try { fs.renameSync(tmp, dest); resolve(); }
            catch (e) { reject(e); }
          });
        });
      } else {
        file.close(() => { try { fs.unlinkSync(tmp); } catch (_) {} });
        reject(new Error('HTTP ' + res.statusCode));
      }
    });
    req.on('error', (e) => { file.close(); try { fs.unlinkSync(tmp); } catch (_) {} reject(e); });
    req.on('timeout', () => { req.destroy(); reject(new Error('timeout')); });
  });
}

// Devuelve true si se descargaron archivos nuevos (el llamador recarga la ventana)
async function checkForUpdates() {
  try {
    const manifestText = await fetchText(storageUrl('manifest.json'));
    const manifest = JSON.parse(manifestText);
    const remoteVer = (manifest.version || '').trim();

    let localVer = '';
    if (fs.existsSync(VERSION_FILE)) localVer = fs.readFileSync(VERSION_FILE, 'utf8').trim();
    if (remoteVer === localVer) { console.log('[Update] Al día:', localVer); return false; }

    console.log('[Update]', localVer || 'sin versión', '→', remoteVer);
    const files = manifest.files || [];
    let ok = 0;
    for (const f of files) {
      try {
        await downloadFile(storageUrl(f), path.join(__dirname, f));
        console.log('[Update] ✓', f);
        ok++;
      } catch (e) {
        console.warn('[Update] ✗', f, ':', e.message);
      }
    }
    if (ok > 0) fs.writeFileSync(VERSION_FILE, remoteVer, 'utf8');
    return ok > 0;
  } catch (e) {
    console.log('[Update] Sin conexión o sin actualizaciones:', e.message);
    return false;
  }
}

// ── Mapa de archivos de cursor por pack ──────────────────────────
const CURSOR_MAP = {
  'black-redglow': {
    Arrow:       'Black&RedGlow2.ani',
    Hand:        'Black&RedGlow - link seiect2.ani',
    Wait:        'Black&RedGlow - busy2.ani',
    AppStarting: 'Black&RedGlow - working in backround2.ani',
  },
  'embossed': {
    Arrow:       'Embossed.cur',
    Hand:        'Embossed Link Select.cur',
    UpArrow:     'Embossed Alt.Select.cur',
    Wait:        'Embossed Busy.ani',
    AppStarting: 'Embossed Wait.ani',
    Help:        'Embossed Help.ani',
  },
  'fate-hand': {
    Arrow:       'Fate.ani',
    Hand:        'Fate grab.ani',
    Wait:        'Fate wait.ani',
    AppStarting: 'Fate Bakground.ani',
    Help:        'Fate Help.ani',
    Crosshair:   'Fate Precise.ani',
    No:          'Fate Stop.ani',
    IBeam:       'Fate Text.ani',
    NWPen:       'Fatepen.ani',
    UpArrow:     'FateSelect.ani',
  },
  'ghostglow': {
    Arrow:       'GhostGlow.ani',
    Hand:        'GhostGlow - link select.ani',
    Wait:        'GhostGlow - busy.ani',
    AppStarting: 'GhostGlow - working in backround.ani',
  },
  'oneshotcurtheme': {
    Arrow:       'oneshotnormalselect.ani',
    Hand:        'oneshotlinkselect.ani',
    Wait:        'oneshotbusy.ani',
    AppStarting: 'oneshotworkingbackground.ani',
    Help:        'oneshothelpselect.ani',
    IBeam:       'oneshottextselect.ani',
    SizeNWSE:    'oneshotdiagonal1.ani',
    SizeNESW:    'oneshotdiagonal2.ani',
    SizeWE:      'oneshothorizontal.ani',
    SizeNS:      'oneshotvertical.ani',
    SizeAll:     'oneshotmove.ani',
    No:          'oneshotunavalible.ani',
    UpArrow:     'oneshotunavaliblealt.ani',
    NWPen:       'oneshotpen.ani',
  },
  'redglow': {
    Arrow:       'RedGlow.ani',
    Hand:        'RedGlow - link select.ani',
    Wait:        'RedGlow - busy.ani',
    AppStarting: 'RedGlow - working in backround.ani',
  },
  'silksong-stylized': {
    Arrow:       'SilksongNormalCursor.cur',
    Hand:        'SilksongLinkCursor.cur',
    Wait:        'SilksongBusyWeaver.ani',
    AppStarting: 'SilksongBackBusyCursor.ani',
    IBeam:       'SilksongCursorText.cur',
    Help:        'SilksongHelpCursor.cur',
    SizeNWSE:    'SilksongDiagonal1Cursor.cur',
    SizeNESW:    'SilksongDiagonal2Cursor.cur',
    SizeWE:      'SilksongHorizontalCursor.cur',
    SizeNS:      'SilksongVerticalCursor.cur',
    SizeAll:     'SilksongMoveCursor.cur',
    UpArrow:     'SilksongAltCursor.cur',
    Crosshair:   'SilksongPrecisionCursor.cur',
    NWPen:       'SilksongWritingCursor.cur',
    No:          'SilksongUnavalibleCursor.cur',
  },
  'valda-s-sword': {
    Arrow:       "Valda's sword.ani",
    Wait:        'Dragon blade.ani',
    Hand:        "Valda's sword.ani",
    AppStarting: "Valda's Light Saber.ani",
  },
};

function buildPowerShell(packId, appPath) {
  const cursorDir = path.join(appPath, 'assets', 'cursors', packId).replace(/\//g, '\\');
  const map = CURSOR_MAP[packId];
  if (!map) return null;

  const regPath = 'HKCU:\\Control Panel\\Cursors';
  let lines = [`$r = '${regPath}'`];

  for (const [role, file] of Object.entries(map)) {
    const fullPath = path.join(cursorDir, file).replace(/\//g, '\\');
    lines.push(`Set-ItemProperty -Path $r -Name '${role}' -Value '${fullPath}'`);
  }

  // Refresh cursors without rebooting
  lines.push(
    `$sig = '[DllImport("user32.dll")] public static extern bool SystemParametersInfo(uint a, uint b, uint c, uint d);'`,
    `Add-Type -MemberDefinition $sig -Name WinAPI -Namespace WinCursor -ErrorAction SilentlyContinue`,
    `[WinCursor.WinAPI]::SystemParametersInfo(0x0057, 0, 0, 3)`
  );

  return lines.join('\n');
}

function buildPowerShellReset() {
  const regPath = 'HKCU:\\Control Panel\\Cursors';
  const roles = ['Arrow','Help','AppStarting','Wait','Crosshair','IBeam','NWPen','No',
                 'SizeNS','SizeWE','SizeNWSE','SizeNESW','SizeAll','UpArrow','Hand'];
  let lines = [`$r = '${regPath}'`];
  for (const role of roles) {
    lines.push(`Set-ItemProperty -Path $r -Name '${role}' -Value ''`);
  }
  lines.push(
    `$sig = '[DllImport("user32.dll")] public static extern bool SystemParametersInfo(uint a, uint b, uint c, uint d);'`,
    `Add-Type -MemberDefinition $sig -Name WinAPI -Namespace WinCursor -ErrorAction SilentlyContinue`,
    `[WinCursor.WinAPI]::SystemParametersInfo(0x0057, 0, 0, 3)`
  );
  return lines.join('\n');
}

// ── Ventana principal ────────────────────────────────────────────
function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    title: 'EduQuest',
    autoHideMenuBar: true,
    icon: path.join(__dirname, 'assets', 'icon.ico'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: false,
      preload: path.join(__dirname, 'preload.js'),
    }
  });

  win.setMenuBarVisibility(false);
  win.loadFile('index.html');

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://') || url.startsWith('http://')) shell.openExternal(url);
    return { action: 'deny' };
  });

  win.webContents.on('will-navigate', (event, url) => {
    if (url.startsWith('https://') || url.startsWith('http://')) {
      event.preventDefault();
      shell.openExternal(url);
    }
  });

  return win;
}

// ── IPC: cursores Windows ────────────────────────────────────────
ipcMain.handle('cursor:get-app-path', () => __dirname);

ipcMain.handle('cursor:apply-windows', async (event, packId) => {
  try {
    const ps = buildPowerShell(packId, __dirname);
    if (!ps) return { ok: false, error: 'Pack no encontrado: ' + packId };
    execSync(`powershell -NoProfile -NonInteractive -Command "${ps.replace(/"/g, '\\"').replace(/\n/g, '; ')}"`, { timeout: 10000 });
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e.message };
  }
});

ipcMain.handle('cursor:remove-windows', async () => {
  try {
    const ps = buildPowerShellReset();
    execSync(`powershell -NoProfile -NonInteractive -Command "${ps.replace(/"/g, '\\"').replace(/\n/g, '; ')}"`, { timeout: 10000 });
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e.message };
  }
});

// ── App lifecycle ────────────────────────────────────────────────
app.whenReady().then(() => {
  const win = createWindow();
  // Actualización en segundo plano: si hay archivos nuevos, recarga silenciosamente
  checkForUpdates().then((updated) => {
    if (updated && !win.isDestroyed()) win.webContents.reloadIgnoringCache();
  });
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
