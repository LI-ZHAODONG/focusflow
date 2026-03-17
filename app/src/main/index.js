const { app, BrowserWindow, Tray, Menu, nativeImage, ipcMain, Notification } = require('electron')
const path = require('path')
const { setupTracker, stopTracker, getTrackingStatus } = require('./tracker')
const { setupIpcHandlers } = require('./ipcHandlers')
const { initStorage } = require('./storage')

let mainWindow = null
let tray = null

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 1024,
    minHeight: 680,
    frame: false,
    titleBarStyle: 'hidden',
    backgroundColor: '#080812',
    webPreferences: {
      preload: path.join(__dirname, '../preload/index.js'),
      contextIsolation: true,
      nodeIntegration: false
    },
    icon: path.join(__dirname, '../../resources/icon.png')
  })

  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
    mainWindow.webContents.openDevTools({ mode: 'detach' })
  } else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'))
  }

  mainWindow.on('close', (e) => {
    e.preventDefault()
    mainWindow.hide()
  })

  mainWindow.webContents.on('did-finish-load', () => {
    mainWindow.webContents.send('app:ready')
  })
}

function createTray() {
  const iconPath = path.join(__dirname, '../../resources/tray-icon.png')
  try {
    tray = new Tray(iconPath)
  } catch {
    tray = new Tray(nativeImage.createEmpty())
  }

  tray.setToolTip('FocusFlow — Tracking active')

  const contextMenu = Menu.buildFromTemplate([
    {
      label: 'Open FocusFlow',
      click: () => {
        mainWindow.show()
        mainWindow.focus()
      }
    },
    { type: 'separator' },
    {
      label: 'Pause Tracking',
      type: 'checkbox',
      checked: false,
      click: (item) => {
        if (item.checked) {
          stopTracker()
          tray.setToolTip('FocusFlow — Paused')
        } else {
          setupTracker(mainWindow)
          tray.setToolTip('FocusFlow — Tracking active')
        }
      }
    },
    { type: 'separator' },
    {
      label: 'Quit',
      click: () => {
        stopTracker()
        app.quit()
      }
    }
  ])

  tray.setContextMenu(contextMenu)

  tray.on('double-click', () => {
    mainWindow.show()
    mainWindow.focus()
  })
}

app.whenReady().then(async () => {
  await initStorage()
  createWindow()
  createTray()
  setupIpcHandlers(ipcMain, mainWindow)
  setupTracker(mainWindow)

  ipcMain.on('window:minimize', () => mainWindow.minimize())
  ipcMain.on('window:maximize', () => {
    if (mainWindow.isMaximized()) mainWindow.restore()
    else mainWindow.maximize()
  })
  ipcMain.on('window:close', () => mainWindow.hide())
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    // Don't quit — stay in tray
  }
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  } else {
    mainWindow.show()
  }
})

app.on('before-quit', () => {
  stopTracker()
  if (mainWindow) mainWindow.removeAllListeners('close')
})
