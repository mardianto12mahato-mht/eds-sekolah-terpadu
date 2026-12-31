'use strict';

const { app, BrowserWindow, shell, dialog, Menu } = require('electron');
const path = require('path');

const APP_URL = 'https://mardianto12mahato-mht.github.io/eds-sekolah-terpadu/';
const ALLOWED_ORIGIN = 'https://mardianto12mahato-mht.github.io';

let mainWindow = null;

function createMenu() {
  const tpl = [
    {
      label: 'Aplikasi',
      submenu: [
        {
          label: 'Muat Ulang (Ctrl+R)',
          accelerator: 'CmdOrCtrl+R',
          click: () => { if (mainWindow) mainWindow.loadURL(APP_URL); }
        },
        {
          label: 'Muat Ulang Paksa (Bersihkan Cache)',
          accelerator: 'CmdOrCtrl+Shift+R',
          click: async () => {
            if (!mainWindow) return;
            await mainWindow.webContents.session.clearCache();
            mainWindow.loadURL(APP_URL);
          }
        },
        { type: 'separator' },
        {
          label: 'Cetak / Simpan PDF',
          accelerator: 'CmdOrCtrl+P',
          click: () => { if (mainWindow) mainWindow.webContents.print(); }
        },
        {
          label: 'Buka di Browser Biasa',
          click: () => shell.openExternal(APP_URL)
        },
        { type: 'separator' },
        { role: 'quit', label: 'Keluar' }
      ]
    },
    {
      label: 'Tampilan',
      submenu: [
        { role: 'resetZoom', label: 'Ukuran Normal' },
        { role: 'zoomIn', label: 'Perbesar' },
        { role: 'zoomOut', label: 'Perkecil' },
        { type: 'separator' },
        { role: 'togglefullscreen', label: 'Layar Penuh (F11)' }
      ]
    }
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(tpl));
}

function createWindow() {
  createMenu();

  mainWindow = new BrowserWindow({
    width: 1320,
    height: 840,
    minWidth: 920,
    minHeight: 620,
    title: 'EDS Sekolah Terpadu — 8 SNP, Rapor/PBD & BAN-PDM',
    icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false
    }
  });

  // Tautan eksternal (Google Drive bukti, dsb.) dibuka di browser bawaan Windows
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url) && !url.startsWith(ALLOWED_ORIGIN)) {
      shell.openExternal(url);
      return { action: 'deny' };
    }
    return { action: 'allow' };
  });

  mainWindow.webContents.on('will-navigate', (event, url) => {
    if (/^https?:\/\//i.test(url) && !url.startsWith(ALLOWED_ORIGIN) && !url.startsWith('file://')) {
      event.preventDefault();
      shell.openExternal(url);
    }
  });

  // Tampilkan halaman offline ramah bila internet terputus
  mainWindow.webContents.on('did-fail-load', (_event, errorCode, _desc, _url, isMainFrame) => {
    if (!isMainFrame || errorCode === -3) return;
    mainWindow.loadFile(path.join(__dirname, 'offline.html'));
  });

  // Beri umpan balik saat unduhan CSV / Backup JSON selesai
  mainWindow.webContents.session.on('will-download', (_event, item) => {
    item.once('done', (_e, state) => {
      if (state === 'completed' && mainWindow) {
        dialog.showMessageBox(mainWindow, {
          type: 'info',
          title: 'Unduhan Selesai',
          message: 'Berkas berhasil disimpan:\n' + item.getFilename()
        }).catch(() => {});
      }
    });
  });

  mainWindow.loadURL(APP_URL);
  mainWindow.on('closed', () => { mainWindow = null; });
}

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });
  app.whenReady().then(createWindow);
}

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
