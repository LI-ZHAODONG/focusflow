export function formatDuration(seconds) {
  if (!seconds || seconds < 0) return '0m'
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = seconds % 60
  if (h > 0) return `${h}h ${m}m`
  if (m > 0) return `${m}m`
  return `${s}s`
}

export function formatDurationLong(seconds) {
  if (!seconds || seconds < 0) return '0 minutes'
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  if (h > 0 && m > 0) return `${h} hr ${m} min`
  if (h > 0) return `${h} hour${h !== 1 ? 's' : ''}`
  return `${m} minute${m !== 1 ? 's' : ''}`
}

export function formatTime(isoString) {
  if (!isoString) return ''
  return new Date(isoString).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  })
}

export function formatPercent(value, total) {
  if (!total || total === 0) return 0
  return Math.round((value / total) * 100)
}

export function getDateLabel(dateStr) {
  const today = new Date().toISOString().split('T')[0]
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]
  if (dateStr === today) return 'Today'
  if (dateStr === yesterday) return 'Yesterday'
  return new Date(dateStr).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}

export function getLast7Days() {
  const days = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000)
    days.push(d.toISOString().split('T')[0])
  }
  return days
}

export function getLast30Days() {
  const days = []
  for (let i = 29; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000)
    days.push(d.toISOString().split('T')[0])
  }
  return days
}

export const CATEGORY_CONFIG = {
  coding: { label: 'Coding', color: '#F59E0B', emoji: '💻' },
  browsing: { label: 'Browsing', color: '#3B82F6', emoji: '🌐' },
  communication: { label: 'Communication', color: '#0D9488', emoji: '💬' },
  entertainment: { label: 'Entertainment', color: '#EF4444', emoji: '🎮' },
  productivity: { label: 'Productivity', color: '#22C55E', emoji: '📋' },
  terminal: { label: 'Terminal', color: '#A3E635', emoji: '⌨️' },
  system: { label: 'System', color: '#6B7280', emoji: '⚙️' },
  other: { label: 'Other', color: '#78716C', emoji: '📦' }
}

export function getFocusScore(categoryBreakdown) {
  const total = Object.values(categoryBreakdown).reduce((a, b) => a + b, 0)
  if (!total) return 0
  const focusTime =
    (categoryBreakdown.coding || 0) +
    (categoryBreakdown.productivity || 0) +
    (categoryBreakdown.terminal || 0)
  return Math.round((focusTime / total) * 100)
}
