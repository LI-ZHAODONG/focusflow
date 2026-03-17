import { Minus, Maximize2, X, Activity, Zap } from 'lucide-react'

const CATEGORY_COLORS = {
  coding: '#7C3AED',
  browsing: '#F59E0B',
  communication: '#06B6D4',
  entertainment: '#EF4444',
  productivity: '#10B981',
  terminal: '#84CC16',
  other: '#6B7280'
}

export default function TitleBar({ currentApp, isTracking }) {
  const handleMinimize = () => window.focusflow?.window.minimize()
  const handleMaximize = () => window.focusflow?.window.maximize()
  const handleClose = () => window.focusflow?.window.close()

  const dotColor = currentApp
    ? CATEGORY_COLORS[currentApp.category] || '#6B7280'
    : '#6B7280'

  return (
    <div
      className="titlebar-drag flex items-center justify-between px-4 h-11 bg-bg-secondary border-b border-border-subtle select-none shrink-0"
      style={{ zIndex: 100 }}
    >
      {/* Left: Logo */}
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-accent-violet to-accent-cyan flex items-center justify-center">
          <Zap size={12} className="text-white" />
        </div>
        <span className="text-sm font-semibold gradient-text">FocusFlow</span>
      </div>

      {/* Center: Current app indicator */}
      <div className="flex items-center gap-2 text-xs text-text-secondary">
        {isTracking && (
          <>
            <div className="relative">
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: dotColor }}
              />
              <div
                className="absolute inset-0 w-2 h-2 rounded-full pulse-ring"
                style={{ background: dotColor }}
              />
            </div>
            {currentApp ? (
              <span className="text-text-secondary">
                Tracking{' '}
                <span className="text-text-primary font-medium">
                  {currentApp.displayName || currentApp.appName}
                </span>
              </span>
            ) : (
              <span>Tracking active</span>
            )}
          </>
        )}
        {!isTracking && (
          <span className="text-text-muted flex items-center gap-1">
            <Activity size={10} />
            Paused
          </span>
        )}
      </div>

      {/* Right: Window controls */}
      <div className="flex items-center gap-1" style={{ WebkitAppRegion: 'no-drag' }}>
        <button
          onClick={handleMinimize}
          className="w-8 h-7 flex items-center justify-center rounded hover:bg-white/5 text-text-muted hover:text-text-primary transition-colors"
        >
          <Minus size={12} />
        </button>
        <button
          onClick={handleMaximize}
          className="w-8 h-7 flex items-center justify-center rounded hover:bg-white/5 text-text-muted hover:text-text-primary transition-colors"
        >
          <Maximize2 size={12} />
        </button>
        <button
          onClick={handleClose}
          className="w-8 h-7 flex items-center justify-center rounded hover:bg-red-500/20 text-text-muted hover:text-red-400 transition-colors"
        >
          <X size={12} />
        </button>
      </div>
    </div>
  )
}
