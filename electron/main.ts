import { app, BrowserWindow, ipcMain, dialog } from 'electron'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs/promises'
import { isValidPath } from './utils'

// Use createRequire to import commonjs modules if needed
const require = createRequire(import.meta.url)
const __dirname = path.dirname(fileURLToPath(import.meta.url))

process.env.APP_ROOT = path.join(__dirname, '..')

// 🚧 Use ['ENV_NAME'] avoid vite:define plugin - Vite@2.x
export const VITE_DEV_SERVER_URL = process.env['VITE_DEV_SERVER_URL']
export const MAIN_DIST = path.join(process.env.APP_ROOT, 'dist-electron')
export const RENDERER_DIST = path.join(process.env.APP_ROOT, 'dist')

process.env.VITE_PUBLIC = VITE_DEV_SERVER_URL ? path.join(process.env.APP_ROOT, 'public') : RENDERER_DIST

let win: BrowserWindow | null

// Check if app was opened with a file (double-click association)
let openedFilePath: string | null = null;
if (process.argv.length >= 2) {
  const filePath = process.argv[1];
  if (filePath && filePath !== '.' && filePath.endsWith('.md')) {
    openedFilePath = filePath;
  }
}

function createWindow() {
  win = new BrowserWindow({
    icon: path.join(process.env.VITE_PUBLIC || '', 'pwa-192x192.png'),
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.mjs'),
      // Important to keep contextIsolation true for security
      contextIsolation: true,
      nodeIntegration: false,
    },
  })

  // Remove native menu for clean look
  win.setMenuBarVisibility(false)
  win.autoHideMenuBar = true

  // Send the opened file path to the renderer when it's ready
  win.webContents.on('did-finish-load', () => {
    if (openedFilePath) {
      win?.webContents.send('open-file', openedFilePath)
    }
  })

  if (VITE_DEV_SERVER_URL) {
    win.loadURL(VITE_DEV_SERVER_URL)
  } else {
    win.loadFile(path.join(RENDERER_DIST, 'index.html'))
  }
}

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
    win = null
  }
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  }
})

app.whenReady().then(createWindow)

// IPC Handlers
ipcMain.handle('show-save-dialog', async (_event: any, options: any) => {
  if (!win) return null;
  const result = await dialog.showSaveDialog(win, options);
  return result;
});

ipcMain.handle('read-file', async (_event: any, filePath: string) => {
  if (!isValidPath(filePath)) {
    return { success: false, error: 'Invalid or unauthorized file path' };
  }
  try {
    const content = await fs.readFile(filePath, 'utf-8');
    return { success: true, content };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('write-file', async (_event: any, filePath: string, content: string) => {
  if (!isValidPath(filePath)) {
    return { success: false, error: 'Invalid or unauthorized file path' };
  }
  try {
    await fs.writeFile(filePath, content, 'utf-8');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
});
