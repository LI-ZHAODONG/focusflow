import { Minus, Maximize2, X, Activity } from 'lucide-react'

const CATEGORY_COLORS = {
  coding: '#F59E0B',
  browsing: '#3B82F6',
  communication: '#0D9488',
  entertainment: '#EF4444',
  productivity: '#22C55E',
  terminal: '#A3E635',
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
      className="titlebar-drag flex items-center justify-between px-4 h-10 bg-bg-secondary border-b border-border-subtle select-none shrink-0"
      style={{ zIndex: 100 }}
    >
      {/* Left: Logo */}
      <div className="flex items-center gap-2.5">
        {/* Flame/bolt mark */}
        <div className="w-5 h-5 rounded-md flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #F59E0B, #F97316)' }}>
          <svg width="10" height="11" viewBox="0 0 10 11" fill="none">
            <path d="M5.5 1L2 6h3.5L4 10l4-5.5H4.5L5.5 1z" fill="white" strokeLinejoin="round"/>
          </svg>
        </div>
        <span className="text-[13px] font-semibold tracking-tight text-text-primary">
          Focus<span className="gradient-text">Flow</span>
        </span>
      </div>

      {/* Center: Current app indicator */}
      <div className="flex items-center gap-2 text-xs text-text-muted">
        {isTracking && (
          <>
            <div className="relative">
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: dotColor }} />
              <div className="absolute inset-0 w-1.5 h-1.5 rounded-full pulse-ring" style={{ background: dotColor }} />
            </div>
            {currentApp ? (
              <span>
                <span className="text-text-primary font-medium">{currentApp.displayName || currentApp.appName}</span>
                <span className="text-text-muted"> · tracking</span>
              </span>
            ) : (
              <span>Tracking active</span>
            )}
          </>
        )}
        {!isTracking && (
          <span className="flex items-center gap-1 text-text-muted">
            <Activity size={10} />
            Paused
          </span>
        )}
      </div>

      {/* Right: Window controls */}
      <div className="flex items-center gap-0.5" style={{ WebkitAppRegion: 'no-drag' }}>
        <button
          onClick={handleMinimize}
          className="w-8 h-7 flex items-center justify-center rounded text-text-muted hover:text-text-primary hover:bg-white/5 transition-colors"
        >
          <Minus size={11} />
        </button>
        <button
          onClick={handleMaximize}
          className="w-8 h-7 flex items-center justify-center rounded text-text-muted hover:text-text-primary hover:bg-white/5 transition-colors"
        >
          <Maximize2 size={11} />
        </button>
        <button
          onClick={handleClose}
          className="w-8 h-7 flex items-center justify-center rounded text-text-muted hover:text-red-400 hover:bg-red-500/15 transition-colors"
        >
          <X size={11} />
        </button>
      </div>
    </div>
  )
}
