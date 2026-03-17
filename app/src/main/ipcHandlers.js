const {
  getSessionsForDate,
  getSessionsForRange,
  getFocusSessionsForDate,
  getTopApps,
  getCategoryBreakdown,
  getHourlyBreakdown,
  getAvailableDates,
  getSettings,
  setSetting,
  saveFocusSession,
  getCurrentDate
} = require('./storage')
const { getTrackingStatus, stopTracker, setupTracker } = require('./tracker')

function setupIpcHandlers(ipcMain, mainWindow) {
  // --- Tracking ---
  ipcMain.handle('tracking:status', () => getTrackingStatus())

  ipcMain.handle('tracking:toggle', (_, enable) => {
    if (enable) setupTracker(mainWindow)
    else stopTracker()
    return getTrackingStatus()
  })

  // --- Data queries ---
  ipcMain.handle('data:today', () => {
    const date = getCurrentDate()
    const sessions = getSessionsForDate(date)
    const totalTime = sessions.reduce((a, s) => a + (s.duration || 0), 0)
    const topApps = getTopApps(sessions)
    const categoryBreakdown = getCategoryBreakdown(sessions)
    const hourlyBreakdown = getHourlyBreakdown(sessions)
    const focusSessions = getFocusSessionsForDate(date)
    const focusTime = focusSessions
      .filter((s) => s.completed)
      .reduce((a, s) => a + (s.duration || 0), 0)

    return {
      date,
      sessions,
      totalTime,
      topApps,
      categoryBreakdown,
      hourlyBreakdown,
      focusSessions,
      focusTime,
      sessionCount: sessions.length
    }
  })

  ipcMain.handle('data:date', (_, date) => {
    const sessions = getSessionsForDate(date)
    const totalTime = sessions.reduce((a, s) => a + (s.duration || 0), 0)
    const topApps = getTopApps(sessions)
    const categoryBreakdown = getCategoryBreakdown(sessions)
    const hourlyBreakdown = getHourlyBreakdown(sessions)
    const focusSessions = getFocusSessionsForDate(date)
    const focusTime = focusSessions
      .filter((s) => s.completed)
      .reduce((a, s) => a + (s.duration || 0), 0)

    return {
      date,
      sessions,
      totalTime,
      topApps,
      categoryBreakdown,
      hourlyBreakdown,
      focusSessions,
      focusTime
    }
  })

  ipcMain.handle('data:range', (_, { startDate, endDate }) => {
    const sessions = getSessionsForRange(startDate, endDate)
    const byDate = {}

    const current = new Date(startDate)
    const end = new Date(endDate)
    while (current <= end) {
      const d = current.toISOString().split('T')[0]
      const daySessions = sessions.filter((s) => s.date === d)
      byDate[d] = {
        totalTime: daySessions.reduce((a, s) => a + (s.duration || 0), 0),
        sessions: daySessions.length,
        categoryBreakdown: getCategoryBreakdown(daySessions)
      }
      current.setDate(current.getDate() + 1)
    }

    return {
      sessions,
      byDate,
      totalTime: sessions.reduce((a, s) => a + (s.duration || 0), 0),
      topApps: getTopApps(sessions, 15)
    }
  })

  ipcMain.handle('data:available-dates', () => getAvailableDates())

  // --- Focus Sessions ---
  ipcMain.handle('focus:start', (_, { goal, duration }) => {
    const id = `focus-${Date.now()}`
    const session = {
      id,
      goal: goal || '',
      duration: duration * 60, // convert minutes to seconds
      startTime: new Date().toISOString(),
      endTime: null,
      completed: false,
      date: getCurrentDate()
    }
    saveFocusSession(session)
    return session
  })

  ipcMain.handle('focus:complete', (_, { id, completed }) => {
    const date = getCurrentDate()
    const focusSessions = getFocusSessionsForDate(date)
    const session = focusSessions.find((s) => s.id === id)
    if (session) {
      session.endTime = new Date().toISOString()
      session.completed = completed
      const actualDuration = Math.floor(
        (new Date(session.endTime) - new Date(session.startTime)) / 1000
      )
      session.duration = actualDuration
      saveFocusSession(session)
      return session
    }
    return null
  })

  // --- Settings ---
  ipcMain.handle('settings:get', () => getSettings())

  ipcMain.handle('settings:set', (_, { key, value }) => {
    setSetting(key, value)
    return getSettings()
  })
}

module.exports = { setupIpcHandlers }
