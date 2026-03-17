const { execFile } = require('child_process')
const { saveSession, getCurrentDate } = require('./storage')

let trackingInterval = null
let currentSession = null
let mainWindowRef = null
let idleTimeout = null

const POLL_INTERVAL = 3000 // 3 seconds
const IDLE_THRESHOLD = 5 * 60 * 1000 // 5 minutes
const MIN_SESSION_DURATION = 2 // seconds

const APP_CATEGORIES = {
  // Coding / Dev tools
  code: 'coding',
  cursor: 'coding',
  'cursor.exe': 'coding',
  'code.exe': 'coding',
  atom: 'coding',
  sublime_text: 'coding',
  webstorm64: 'coding',
  'idea64': 'coding',
  pycharm64: 'coding',
  'devenv': 'coding',  // Visual Studio
  notepad: 'coding',
  'notepad++': 'coding',
  vim: 'coding',
  nvim: 'coding',
  emacs: 'coding',
  androidstudio64: 'coding',
  xcode: 'coding',
  // Browsers
  chrome: 'browsing',
  firefox: 'browsing',
  msedge: 'browsing',
  opera: 'browsing',
  brave: 'browsing',
  vivaldi: 'browsing',
  arc: 'browsing',
  // Communication
  slack: 'communication',
  teams: 'communication',
  discord: 'communication',
  outlook: 'communication',
  thunderbird: 'communication',
  zoom: 'communication',
  telegram: 'communication',
  whatsapp: 'communication',
  skype: 'communication',
  // Entertainment
  spotify: 'entertainment',
  vlc: 'entertainment',
  'vlc.exe': 'entertainment',
  steam: 'entertainment',
  'steam.exe': 'entertainment',
  epicgameslauncher: 'entertainment',
  netflix: 'entertainment',
  youtube: 'entertainment',
  // Productivity / Office
  winword: 'productivity',
  excel: 'productivity',
  powerpnt: 'productivity',
  onenote: 'productivity',
  notion: 'productivity',
  obsidian: 'productivity',
  figma: 'productivity',
  // Terminal
  cmd: 'terminal',
  powershell: 'terminal',
  powershell_ise: 'terminal',
  windowsterminal: 'terminal',
  wt: 'terminal',
  hyper: 'terminal',
  alacritty: 'terminal',
  'windows terminal': 'terminal',
  // System
  explorer: 'system',
  taskmgr: 'system',
  regedit: 'system',
  mmc: 'system',
  lockapp: 'system'
}

function categorizeApp(appName) {
  if (!appName) return 'other'
  const lower = appName.toLowerCase().replace('.exe', '')
  if (APP_CATEGORIES[lower]) return APP_CATEGORIES[lower]
  if (APP_CATEGORIES[appName.toLowerCase()]) return APP_CATEGORIES[appName.toLowerCase()]
  // Fuzzy match
  for (const [key, cat] of Object.entries(APP_CATEGORIES)) {
    if (lower.includes(key) || key.includes(lower)) return cat
  }
  return 'other'
}

function getAppDisplayName(appName) {
  if (!appName) return 'Unknown'
  const nameMap = {
    code: 'VS Code',
    cursor: 'Cursor',
    chrome: 'Google Chrome',
    msedge: 'Microsoft Edge',
    firefox: 'Firefox',
    slack: 'Slack',
    teams: 'Microsoft Teams',
    discord: 'Discord',
    explorer: 'File Explorer',
    windowsterminal: 'Windows Terminal',
    powershell: 'PowerShell',
    cmd: 'Command Prompt',
    winword: 'Microsoft Word',
    excel: 'Microsoft Excel',
    powerpnt: 'PowerPoint',
    spotify: 'Spotify',
    steam: 'Steam',
    zoom: 'Zoom',
    notion: 'Notion',
    obsidian: 'Obsidian',
    figma: 'Figma'
  }
  const lower = appName.toLowerCase().replace('.exe', '')
  return nameMap[lower] || appName.charAt(0).toUpperCase() + appName.slice(1)
}

const WIN32_SCRIPT = [
  'Add-Type -TypeDefinition \'using System;using System.Runtime.InteropServices;public class FF{[DllImport("user32.dll")]public static extern IntPtr GetForegroundWindow();[DllImport("user32.dll")]public static extern uint GetWindowThreadProcessId(IntPtr h,out uint p);}\'',
  '$h=[FF]::GetForegroundWindow()',
  '$p=0',
  '[FF]::GetWindowThreadProcessId($h,[ref]$p)|Out-Null',
  '$r=Get-Process -Id $p -EA SilentlyContinue',
  'if($r){$r.ProcessName+"|"+$r.MainWindowTitle}'
].join(';')

function getActiveWindowSafe() {
  return new Promise((resolve) => {
    execFile('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', WIN32_SCRIPT],
      { timeout: 2500, windowsHide: true },
      (err, stdout) => {
        if (err || !stdout.trim()) return resolve(null)
        const line = stdout.trim().split('\n')[0]
        const sep = line.indexOf('|')
        if (sep === -1) return resolve({ name: line.trim(), title: '', path: '' })
        resolve({
          name: line.substring(0, sep).trim(),
          title: line.substring(sep + 1).trim(),
          path: ''
        })
      }
    )
  })
}

function endCurrentSession() {
  if (!currentSession) return null

  const endTime = new Date()
  const duration = Math.floor((endTime - new Date(currentSession.startTime)) / 1000)

  if (duration < MIN_SESSION_DURATION) {
    currentSession = null
    return null
  }

  const session = {
    ...currentSession,
    endTime: endTime.toISOString(),
    duration
  }

  saveSession(session).catch(() => {})
  currentSession = null
  return session
}

function startSession(appInfo) {
  const now = new Date()
  currentSession = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    appName: appInfo.name,
    displayName: getAppDisplayName(appInfo.name),
    windowTitle: appInfo.title,
    appPath: appInfo.path,
    category: categorizeApp(appInfo.name),
    startTime: now.toISOString(),
    date: getCurrentDate()
  }
}

async function poll() {
  const win = await getActiveWindowSafe()

  // Handle idle / lock screen
  if (!win || win.name === 'lockapp' || win.name === 'ScreenSaverApp') {
    endCurrentSession()
    resetIdleTimer()
    return
  }

  // Reset idle timer on activity
  resetIdleTimer()

  const sessionChanged =
    !currentSession ||
    currentSession.appName.toLowerCase() !== win.name.toLowerCase() ||
    Math.abs(currentSession.windowTitle?.length - win.title?.length) > 30

  if (sessionChanged) {
    const ended = endCurrentSession()
    startSession(win)

    if (ended && mainWindowRef) {
      mainWindowRef.webContents.send('tracking:session-ended', ended)
    }

    if (mainWindowRef) {
      mainWindowRef.webContents.send('tracking:current', {
        appName: win.name,
        displayName: getAppDisplayName(win.name),
        windowTitle: win.title,
        category: categorizeApp(win.name),
        startTime: currentSession.startTime
      })
    }
  }
}

function resetIdleTimer() {
  if (idleTimeout) clearTimeout(idleTimeout)
  idleTimeout = setTimeout(() => {
    endCurrentSession()
  }, IDLE_THRESHOLD)
}

function setupTracker(mainWindow) {
  mainWindowRef = mainWindow
  if (trackingInterval) clearInterval(trackingInterval)
  trackingInterval = setInterval(poll, POLL_INTERVAL)
  poll() // immediate first poll
}

function stopTracker() {
  if (trackingInterval) {
    clearInterval(trackingInterval)
    trackingInterval = null
  }
  if (idleTimeout) {
    clearTimeout(idleTimeout)
    idleTimeout = null
  }
  endCurrentSession()
}

function getTrackingStatus() {
  return {
    isTracking: trackingInterval !== null,
    currentSession: currentSession
      ? {
          ...currentSession,
          elapsed: Math.floor((Date.now() - new Date(currentSession.startTime)) / 1000)
        }
      : null
  }
}

module.exports = { setupTracker, stopTracker, getTrackingStatus }
