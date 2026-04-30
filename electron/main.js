var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
import { app, BrowserWindow, ipcMain, dialog } from 'electron';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs/promises';
// Use createRequire to import commonjs modules if needed
var require = createRequire(import.meta.url);
var __dirname = path.dirname(fileURLToPath(import.meta.url));
process.env.APP_ROOT = path.join(__dirname, '..');
// 🚧 Use ['ENV_NAME'] avoid vite:define plugin - Vite@2.x
export var VITE_DEV_SERVER_URL = process.env['VITE_DEV_SERVER_URL'];
export var MAIN_DIST = path.join(process.env.APP_ROOT, 'dist-electron');
export var RENDERER_DIST = path.join(process.env.APP_ROOT, 'dist');
process.env.VITE_PUBLIC = VITE_DEV_SERVER_URL ? path.join(process.env.APP_ROOT, 'public') : RENDERER_DIST;
var win;
// Check if app was opened with a file (double-click association)
var openedFilePath = null;
if (process.argv.length >= 2) {
    var filePath = process.argv[1];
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
    });
    // Remove native menu for clean look
    win.setMenuBarVisibility(false);
    win.autoHideMenuBar = true;
    // Send the opened file path to the renderer when it's ready
    win.webContents.on('did-finish-load', function () {
        if (openedFilePath) {
            win === null || win === void 0 ? void 0 : win.webContents.send('open-file', openedFilePath);
        }
    });
    if (VITE_DEV_SERVER_URL) {
        win.loadURL(VITE_DEV_SERVER_URL);
    }
    else {
        win.loadFile(path.join(RENDERER_DIST, 'index.html'));
    }
}
app.on('window-all-closed', function () {
    if (process.platform !== 'darwin') {
        app.quit();
        win = null;
    }
});
app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});
app.whenReady().then(createWindow);
// IPC Handlers
ipcMain.handle('show-save-dialog', function (_event, options) { return __awaiter(void 0, void 0, void 0, function () {
    var result;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (!win)
                    return [2 /*return*/, null];
                return [4 /*yield*/, dialog.showSaveDialog(win, options)];
            case 1:
                result = _a.sent();
                return [2 /*return*/, result];
        }
    });
}); });
ipcMain.handle('read-file', function (_event, filePath) { return __awaiter(void 0, void 0, void 0, function () {
    var content, error_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, fs.readFile(filePath, 'utf-8')];
            case 1:
                content = _a.sent();
                return [2 /*return*/, { success: true, content: content }];
            case 2:
                error_1 = _a.sent();
                return [2 /*return*/, { success: false, error: error_1.message }];
            case 3: return [2 /*return*/];
        }
    });
}); });
ipcMain.handle('write-file', function (_event, filePath, content) { return __awaiter(void 0, void 0, void 0, function () {
    var error_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, fs.writeFile(filePath, content, 'utf-8')];
            case 1:
                _a.sent();
                return [2 /*return*/, { success: true }];
            case 2:
                error_2 = _a.sent();
                return [2 /*return*/, { success: false, error: error_2.message }];
            case 3: return [2 /*return*/];
        }
    });
}); });
