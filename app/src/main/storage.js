const path = require('path')
const fs = require('fs')
const { app } = require('electron')

let dataDir = null
let settingsStore = null

function getCurrentDate() {
  return new Date().toISOString().split('T')[0]
}

function getDataDir() {
  if (!dataDir) {
    dataDir = path.join(app.getPath('userData'), 'data')
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true })
    }
  }
  return dataDir
}

function getDayFilePath(date) {
  return path.join(getDataDir(), `${date}.json`)
}

function readDayData(date) {
  const filePath = getDayFilePath(date)
  if (!fs.existsSync(filePath)) {
    return { date, sessions: [], focusSessions: [] }
  }
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'))
  } catch {
    return { date, sessions: [], focusSessions: [] }
  }
}

function writeDayData(date, data) {
  const filePath = getDayFilePath(date)
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8')
}

async function saveSession(session) {
  const date = session.date || session.startTime.split('T')[0]
  const data = readDayData(date)
  data.sessions.push(session)
  writeDayData(date, data)
}

async function saveFocusSession(session) {
  const date = session.date || getCurrentDate()
  const data = readDayData(date)
  if (!data.focusSessions) data.focusSessions = []

  const idx = data.focusSessions.findIndex((s) => s.id === session.id)
  if (idx >= 0) {
    data.focusSessions[idx] = session
  } else {
    data.focusSessions.push(session)
  }
  writeDayData(date, data)
}

function getSessionsForDate(date) {
  return readDayData(date).sessions || []
}

function getFocusSessionsForDate(date) {
  return readDayData(date).focusSessions || []
}

function getSessionsForRange(startDate, endDate) {
  const dates = []
  let current = new Date(startDate)
  const end = new Date(endDate)
  while (current <= end) {
    dates.push(current.toISOString().split('T')[0])
    current.setDate(current.getDate() + 1)
  }
  return dates.flatMap((d) => getSessionsForDate(d))
}

function getTopApps(sessions, limit = 10) {
  const appMap = {}
  for (const s of sessions) {
    const key = s.displayName || s.appName
    if (!appMap[key]) {
      appMap[key] = {
        appName: s.appName,
        displayName: s.displayName || s.appName,
        category: s.category || 'other',
        totalTime: 0,
        sessionCount: 0
      }
    }
    appMap[key].totalTime += s.duration || 0
    appMap[key].sessionCount += 1
  }
  return Object.values(appMap)
    .sort((a, b) => b.totalTime - a.totalTime)
    .slice(0, limit)
}

function getCategoryBreakdown(sessions) {
  const catMap = {}
  for (const s of sessions) {
    const cat = s.category || 'other'
    catMap[cat] = (catMap[cat] || 0) + (s.duration || 0)
  }
  return catMap
}

function getHourlyBreakdown(sessions) {
  const hours = Array.from({ length: 24 }, (_, i) => ({ hour: i, totalTime: 0 }))
  for (const s of sessions) {
    if (!s.startTime) continue
    const hour = new Date(s.startTime).getHours()
    hours[hour].totalTime += s.duration || 0
  }
  return hours
}

function getAvailableDates() {
  const dir = getDataDir()
  try {
    return fs
      .readdirSync(dir)
      .filter((f) => f.endsWith('.json'))
      .map((f) => f.replace('.json', ''))
      .sort()
      .reverse()
  } catch {
    return []
  }
}

function getSettings() {
  return settingsStore ? settingsStore.store : {}
}

function setSetting(key, value) {
  if (settingsStore) settingsStore.set(key, value)
}

async function initStorage() {
  const Store = require('electron-store')
  settingsStore = new Store({
    name: 'settings',
    defaults: {
      focusDuration: 25,
      breakDuration: 5,
      longBreakDuration: 15,
      longBreakInterval: 4,
      dailyGoalHours: 8,
      focusGoalHours: 4,
      notifications: true,
      autoStart: true,
      theme: 'dark',
      appCategories: {}
    }
  })
}

module.exports = {
  initStorage,
  saveSession,
  saveFocusSession,
  getSessionsForDate,
  getFocusSessionsForDate,
  getSessionsForRange,
  getTopApps,
  getCategoryBreakdown,
  getHourlyBreakdown,
  getAvailableDates,
  getSettings,
  setSetting,
  getCurrentDate
}
