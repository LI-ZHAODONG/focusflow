import { useState, useEffect, useRef } from 'react'
import { Play, Pause, Square, Check, Coffee, Target, Zap } from 'lucide-react'
import { formatDuration } from '../utils'

const MODES = [
  { id: 'focus',  label: 'Focus',       minutes: 25, color: '#F59E0B', icon: Zap    },
  { id: 'short',  label: 'Short Break', minutes: 5,  color: '#0D9488', icon: Coffee },
  { id: 'long',   label: 'Long Break',  minutes: 15, color: '#3B82F6', icon: Coffee }
]

function CircleTimer({ progress, size = 240, color }) {
  const radius = (size - 16) / 2
  const circumference = 2 * Math.PI * radius
  const dash = progress * circumference

  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle
        cx={size / 2} cy={size / 2} r={radius}
        fill="none"
        stroke="rgba(44,38,32,0.6)"
        strokeWidth="8"
      />
      <circle
        cx={size / 2} cy={size / 2} r={radius}
        fill="none"
        stroke={color}
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={`${dash} ${circumference}`}
        style={{ transition: 'stroke-dasharray 0.5s ease', filter: `drop-shadow(0 0 8px ${color}70)` }}
      />
    </svg>
  )
}

export default function Focus() {
  const [mode, setMode] = useState(MODES[0])
  const [timeLeft, setTimeLeft] = useState(MODES[0].minutes * 60)
  const [running, setRunning] = useState(false)
  const [goal, setGoal] = useState('')
  const [sessionId, setSessionId] = useState(null)
  const [completedSessions, setCompletedSessions] = useState([])
  const [pomodoroCount, setPomodoroCount] = useState(0)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (!window.focusflow) return
    window.focusflow.data.today().then((data) => {
      setCompletedSessions(data?.focusSessions || [])
      const done = (data?.focusSessions || []).filter(
        (s) => s.completed && s.id?.startsWith('focus-')
      ).length
      setPomodoroCount(done)
    })
  }, [])

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current)
            setRunning(false)
            handleComplete(true)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [running])

  const handleStart = async () => {
    if (timeLeft === 0) setTimeLeft(mode.minutes * 60)
    if (!sessionId && window.focusflow) {
      const session = await window.focusflow.focus.start(goal, mode.minutes)
      setSessionId(session.id)
    }
    setRunning(true)
  }

  const handlePause = () => setRunning(false)

  const handleStop = async () => {
    setRunning(false)
    if (sessionId && window.focusflow) await window.focusflow.focus.complete(sessionId, false)
    setSessionId(null)
    setTimeLeft(mode.minutes * 60)
    window.focusflow?.data.today().then((data) => setCompletedSessions(data?.focusSessions || []))
  }

  const handleComplete = async (auto = false) => {
    if (sessionId && window.focusflow) {
      await window.focusflow.focus.complete(sessionId, true)
      setPomodoroCount((c) => c + 1)
    }
    setSessionId(null)
    setTimeLeft(mode.minutes * 60)
    window.focusflow?.data.today().then((data) => setCompletedSessions(data?.focusSessions || []))
  }

  const switchMode = (m) => {
    if (running) {
      if (!confirm('Stop current session and switch mode?')) return
      handleStop()
    }
    setMode(m)
    setTimeLeft(m.minutes * 60)
    setRunning(false)
    setSessionId(null)
  }

  const totalSeconds = mode.minutes * 60
  const progress = timeLeft / totalSeconds
  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  const completedFocus = completedSessions.filter((s) => s.completed)
  const totalFocusTime = completedFocus.reduce((a, s) => a + (s.duration || 0), 0)

  return (
    <div className="flex flex-col gap-5 animate-fade-in">
      <div>
        <h1 className="text-lg font-bold text-text-primary">Focus Timer</h1>
        <p className="text-sm text-text-muted mt-0.5">Pomodoro-style deep work sessions</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Timer card */}
        <div className="col-span-2 glass-card p-8 flex flex-col items-center gap-6">
          {/* Mode switcher */}
          <div className="flex items-center gap-1 p-1 rounded-xl border border-border-subtle"
            style={{ background: 'rgba(26,22,18,0.6)' }}>
            {MODES.map((m) => (
              <button
                key={m.id}
                onClick={() => switchMode(m)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  mode.id === m.id ? 'text-bg-primary' : 'text-text-secondary hover:text-text-primary'
                }`}
                style={mode.id === m.id ? { background: m.color } : {}}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Circle timer */}
          <div className="relative">
            <CircleTimer progress={progress} size={236} color={mode.color} />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span
                className="text-5xl font-bold font-mono tracking-tighter"
                style={{ color: mode.color }}
              >
                {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
              </span>
              <span className="text-xs text-text-muted mt-1.5 uppercase tracking-widest">
                {running ? mode.label : 'Ready'}
              </span>
            </div>
          </div>

          {/* Goal input */}
          {!running && !sessionId && (
            <div className="w-full max-w-xs">
              <input
                type="text"
                placeholder="What are you working on? (optional)"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="w-full border rounded-xl px-4 py-2.5 text-sm text-text-primary placeholder-text-muted outline-none transition-colors text-center"
                style={{
                  background: 'rgba(26,22,18,0.7)',
                  borderColor: 'rgba(44,38,32,0.8)'
                }}
                onFocus={(e) => (e.target.style.borderColor = '#F59E0B80')}
                onBlur={(e) => (e.target.style.borderColor = 'rgba(44,38,32,0.8)')}
              />
            </div>
          )}

          {goal && (running || sessionId) && (
            <div className="flex items-center gap-2 text-sm text-text-secondary">
              <Target size={13} style={{ color: mode.color }} />
              {goal}
            </div>
          )}

          {/* Controls */}
          <div className="flex items-center gap-3">
            {!running ? (
              <button
                onClick={handleStart}
                className="flex items-center gap-2 px-8 py-3 rounded-xl text-bg-primary font-semibold text-sm transition-all hover:scale-105 active:scale-95"
                style={{ background: `linear-gradient(135deg, ${mode.color}, ${mode.color}DD)`,
                  boxShadow: `0 4px 20px ${mode.color}40` }}
              >
                <Play size={15} fill="currentColor" />
                {timeLeft === totalSeconds ? 'Start' : 'Resume'}
              </button>
            ) : (
              <button
                onClick={handlePause}
                className="flex items-center gap-2 px-8 py-3 rounded-xl font-semibold text-sm transition-all hover:bg-bg-hover"
                style={{ background: 'rgba(26,22,18,0.7)', border: '1px solid rgba(44,38,32,0.8)',
                  color: '#FAF9F6' }}
              >
                <Pause size={15} />
                Pause
              </button>
            )}
            {(running || sessionId) && (
              <button
                onClick={handleStop}
                className="flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm transition-colors"
                style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)',
                  color: '#F87171' }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(239,68,68,0.18)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(239,68,68,0.1)')}
              >
                <Square size={13} />
                Stop
              </button>
            )}
          </div>

          {/* Pomodoro dots */}
          <div className="flex items-center gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full transition-all"
                style={{
                  background: i < pomodoroCount % 4 ? mode.color : 'rgba(44,38,32,0.7)',
                  boxShadow: i < pomodoroCount % 4 ? `0 0 6px ${mode.color}80` : 'none'
                }}
              />
            ))}
            <span className="text-xs text-text-muted ml-1">
              {pomodoroCount} session{pomodoroCount !== 1 ? 's' : ''} today
            </span>
          </div>
        </div>

        {/* Session history */}
        <div className="glass-card p-5 flex flex-col gap-4">
          <h2 className="text-sm font-semibold text-text-primary">Today's Sessions</h2>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl p-3 border border-border-subtle"
              style={{ background: 'rgba(245,158,11,0.07)' }}>
              <p className="text-lg font-bold text-accent-amber">{completedFocus.length}</p>
              <p className="text-[10px] text-text-muted mt-0.5">Completed</p>
            </div>
            <div className="rounded-xl p-3 border border-border-subtle"
              style={{ background: 'rgba(26,22,18,0.5)' }}>
              <p className="text-lg font-bold text-text-primary font-mono">{formatDuration(totalFocusTime)}</p>
              <p className="text-[10px] text-text-muted mt-0.5">Total focus</p>
            </div>
          </div>

          <div className="flex flex-col gap-2 overflow-y-auto flex-1">
            {completedSessions.length > 0 ? (
              [...completedSessions].reverse().map((s) => {
                const startTime = new Date(s.startTime)
                const timeStr = startTime.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
                return (
                  <div
                    key={s.id}
                    className="flex items-start gap-2 px-3 py-2.5 rounded-xl border border-border-subtle"
                    style={{ background: 'rgba(26,22,18,0.5)' }}
                  >
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                      style={{
                        background: s.completed ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)'
                      }}
                    >
                      {s.completed
                        ? <Check size={10} className="text-emerald-400" />
                        : <Square size={10} className="text-red-400" />
                      }
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-text-primary truncate">{s.goal || 'Focus session'}</p>
                      <p className="text-[10px] text-text-muted mt-0.5">
                        {timeStr} · {formatDuration(s.duration)}
                      </p>
                    </div>
                  </div>
                )
              })
            ) : (
              <div className="flex flex-col items-center justify-center flex-1 py-8 text-text-muted">
                <Target size={18} className="mb-2 opacity-30" />
                <p className="text-xs text-center">No sessions yet.<br />Start your first one!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
