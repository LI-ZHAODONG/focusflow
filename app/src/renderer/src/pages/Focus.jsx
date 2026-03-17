import { useState, useEffect, useRef } from 'react'
import { Play, Pause, Square, Check, Coffee, Target, Zap, ChevronRight } from 'lucide-react'
import { formatDuration } from '../utils'

const MODES = [
  { id: 'focus', label: 'Focus', minutes: 25, color: '#7C3AED', icon: Zap },
  { id: 'short', label: 'Short Break', minutes: 5, color: '#06B6D4', icon: Coffee },
  { id: 'long', label: 'Long Break', minutes: 15, color: '#10B981', icon: Coffee }
]

function CircleTimer({ progress, size = 240, color }) {
  const radius = (size - 16) / 2
  const circumference = 2 * Math.PI * radius
  const dash = progress * circumference

  return (
    <svg width={size} height={size} className="-rotate-90">
      {/* Background track */}
      <circle
        cx={size / 2} cy={size / 2} r={radius}
        fill="none"
        stroke="rgba(42,42,85,0.5)"
        strokeWidth="8"
      />
      {/* Progress arc */}
      <circle
        cx={size / 2} cy={size / 2} r={radius}
        fill="none"
        stroke={color}
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={`${dash} ${circumference}`}
        style={{ transition: 'stroke-dasharray 0.5s ease', filter: `drop-shadow(0 0 8px ${color}60)` }}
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

  // Load today's focus sessions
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
    if (timeLeft === 0) {
      setTimeLeft(mode.minutes * 60)
    }
    if (!sessionId && window.focusflow) {
      const session = await window.focusflow.focus.start(goal, mode.minutes)
      setSessionId(session.id)
    }
    setRunning(true)
  }

  const handlePause = () => setRunning(false)

  const handleStop = async () => {
    setRunning(false)
    if (sessionId && window.focusflow) {
      await window.focusflow.focus.complete(sessionId, false)
    }
    setSessionId(null)
    setTimeLeft(mode.minutes * 60)
    // Reload sessions
    window.focusflow?.data.today().then((data) => {
      setCompletedSessions(data?.focusSessions || [])
    })
  }

  const handleComplete = async (auto = false) => {
    if (sessionId && window.focusflow) {
      await window.focusflow.focus.complete(sessionId, true)
      setPomodoroCount((c) => c + 1)
    }
    setSessionId(null)
    setTimeLeft(mode.minutes * 60)
    window.focusflow?.data.today().then((data) => {
      setCompletedSessions(data?.focusSessions || [])
    })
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
    <div className="flex flex-col gap-6 animate-fade-in">
      <div>
        <h1 className="text-xl font-bold text-text-primary">Focus Timer</h1>
        <p className="text-sm text-text-secondary mt-0.5">Pomodoro-style deep work sessions</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Timer */}
        <div className="col-span-2 glass-card p-8 flex flex-col items-center gap-6">
          {/* Mode switcher */}
          <div className="flex items-center gap-2 bg-bg-card rounded-2xl p-1 border border-border-subtle">
            {MODES.map((m) => (
              <button
                key={m.id}
                onClick={() => switchMode(m)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  mode.id === m.id
                    ? 'text-white'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
                style={mode.id === m.id ? { background: m.color } : {}}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Circle timer */}
          <div className="relative">
            <CircleTimer progress={progress} size={240} color={mode.color} />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span
                className="text-5xl font-bold font-mono tracking-tighter"
                style={{ color: mode.color }}
              >
                {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
              </span>
              <span className="text-xs text-text-muted mt-1 uppercase tracking-wider">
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
                className="w-full bg-bg-card border border-border-subtle rounded-xl px-4 py-2.5 text-sm text-text-primary placeholder-text-muted outline-none focus:border-accent-violet transition-colors text-center"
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
                className="flex items-center gap-2 px-8 py-3 rounded-2xl text-white font-semibold text-sm transition-all hover:scale-105 active:scale-95 glow-violet"
                style={{ background: `linear-gradient(135deg, ${mode.color}, ${mode.color}CC)` }}
              >
                <Play size={16} fill="white" />
                {timeLeft === totalSeconds ? 'Start' : 'Resume'}
              </button>
            ) : (
              <button
                onClick={handlePause}
                className="flex items-center gap-2 px-8 py-3 rounded-2xl bg-bg-card border border-border text-text-primary font-semibold text-sm transition-all hover:bg-bg-hover"
              >
                <Pause size={16} />
                Pause
              </button>
            )}
            {(running || sessionId) && (
              <button
                onClick={handleStop}
                className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 font-medium text-sm hover:bg-red-500/20 transition-colors"
              >
                <Square size={14} />
                Stop
              </button>
            )}
          </div>

          {/* Pomodoro dots */}
          <div className="flex items-center gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="w-2.5 h-2.5 rounded-full transition-all"
                style={{
                  background:
                    i < pomodoroCount % 4
                      ? mode.color
                      : 'rgba(42,42,85,0.6)',
                  boxShadow: i < pomodoroCount % 4 ? `0 0 6px ${mode.color}` : 'none'
                }}
              />
            ))}
            <span className="text-xs text-text-muted ml-1">
              {pomodoroCount} pomodoro{pomodoroCount !== 1 ? 's' : ''} today
            </span>
          </div>
        </div>

        {/* Session history */}
        <div className="glass-card p-5 flex flex-col gap-4">
          <div>
            <h2 className="text-sm font-semibold text-text-primary">Today's Sessions</h2>
            <div className="grid grid-cols-2 gap-2 mt-3">
              <div className="bg-bg-card rounded-xl p-3 border border-border-subtle">
                <p className="text-lg font-bold" style={{ color: MODES[0].color }}>
                  {completedFocus.length}
                </p>
                <p className="text-[10px] text-text-muted mt-0.5">Completed</p>
              </div>
              <div className="bg-bg-card rounded-xl p-3 border border-border-subtle">
                <p className="text-lg font-bold text-text-primary">{formatDuration(totalFocusTime)}</p>
                <p className="text-[10px] text-text-muted mt-0.5">Total focus</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 overflow-y-auto flex-1">
            {completedSessions.length > 0 ? (
              [...completedSessions].reverse().map((s) => {
                const startTime = new Date(s.startTime)
                const timeStr = startTime.toLocaleTimeString('en-US', {
                  hour: 'numeric',
                  minute: '2-digit'
                })
                return (
                  <div
                    key={s.id}
                    className="flex items-start gap-2 px-3 py-2.5 rounded-xl bg-bg-card border border-border-subtle"
                  >
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                        s.completed ? 'bg-emerald-500/20' : 'bg-red-500/20'
                      }`}
                    >
                      {s.completed ? (
                        <Check size={10} className="text-emerald-400" />
                      ) : (
                        <Square size={10} className="text-red-400" />
                      )}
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
              <div className="flex flex-col items-center justify-center flex-1 text-text-muted py-8">
                <Target size={20} className="mb-2 opacity-40" />
                <p className="text-xs text-center">No focus sessions yet.<br />Start your first one!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
