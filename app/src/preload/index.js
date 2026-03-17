const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('focusflow', {
  // Window controls
  window: {
    minimize: () => ipcRenderer.send('window:minimize'),
    maximize: () => ipcRenderer.send('window:maximize'),
    close: () => ipcRenderer.send('window:close')
  },

  // Tracking
  tracking: {
    status: () => ipcRenderer.invoke('tracking:status'),
    toggle: (enable) => ipcRenderer.invoke('tracking:toggle', enable),
    onCurrent: (cb) => {
      ipcRenderer.on('tracking:current', (_, data) => cb(data))
      return () => ipcRenderer.removeListener('tracking:current', cb)
    },
    onSessionEnded: (cb) => {
      ipcRenderer.on('tracking:session-ended', (_, data) => cb(data))
      return () => ipcRenderer.removeListener('tracking:session-ended', cb)
    }
  },

  // Data
  data: {
    today: () => ipcRenderer.invoke('data:today'),
    date: (date) => ipcRenderer.invoke('data:date', date),
    range: (startDate, endDate) => ipcRenderer.invoke('data:range', { startDate, endDate }),
    availableDates: () => ipcRenderer.invoke('data:available-dates')
  },

  // Focus sessions
  focus: {
    start: (goal, duration) => ipcRenderer.invoke('focus:start', { goal, duration }),
    complete: (id, completed) => ipcRenderer.invoke('focus:complete', { id, completed })
  },

  // Settings
  settings: {
    get: () => ipcRenderer.invoke('settings:get'),
    set: (key, value) => ipcRenderer.invoke('settings:set', { key, value })
  },

  // App events
  on: (channel, cb) => {
    const allowedChannels = ['app:ready', 'tracking:current', 'tracking:session-ended']
    if (allowedChannels.includes(channel)) {
      ipcRenderer.on(channel, (_, ...args) => cb(...args))
    }
  },
  off: (channel, cb) => ipcRenderer.removeListener(channel, cb)
})
