import { app, shell, BrowserWindow, ipcMain } from 'electron'
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import { getAllEvents, getSetting, setSetting, seedIfEmpty } from './db'

function createWindow(): void {
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 780,
    show: false,
    autoHideMenuBar: true,
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

// ── IPC 핸들러 등록 ────────────────────────────────────────
// ipcMain.handle: 렌더러의 ipcRenderer.invoke() 호출에 응답
// 채널명 규칙: '도메인:동작' (예: 'events:getAll')

function registerIpcHandlers(): void {
  // 모든 이벤트 가져오기
  ipcMain.handle('events:getAll', () => {
    return getAllEvents()
  })

  // 설정값 가져오기
  ipcMain.handle('settings:get', (_, key: string) => {
    return getSetting(key)
  })

  // 설정값 저장
  ipcMain.handle('settings:set', (_, key: string, value: string) => {
    setSetting(key, value)
  })
}

app.whenReady().then(() => {
  electronApp.setAppUserModelId('com.kjy.calendar')

  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  // DB 초기화 및 샘플 데이터 삽입 (첫 실행 시에만)
  seedIfEmpty()

  // IPC 핸들러 등록
  registerIpcHandlers()

  createWindow()

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
