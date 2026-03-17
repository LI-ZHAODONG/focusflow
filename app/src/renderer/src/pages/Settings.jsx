import { useState, useEffect } from 'react'
import { Settings2, Bell, Target, Clock, Palette, Save, Check } from 'lucide-react'

function Section({ title, icon: Icon, children }) {
  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-border-subtle">
        <Icon size={14} className="text-accent-violet" />
        <h2 className="text-sm font-semibold text-text-primary">{title}</h2>
      </div>
      <div className="flex flex-col gap-4">{children}</div>
    </div>
  )
}

function SettingRow({ label, description, children }) {
  return (
    <div className="flex items-center justify-between gap-6">
      <div className="flex-1 min-w-0">
        <p className="text-sm text-text-primary">{label}</p>
        {description && <p className="text-xs text-text-muted mt-0.5">{description}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  )
}

function Toggle({ value, onChange }) {
  return (
    <button
      onClick={() => onChange(!value)}
      className={`w-10 h-5.5 rounded-full transition-all relative border ${
        value ? 'bg-accent-violet border-accent-violet' : 'bg-bg-card border-border'
      }`}
      style={{ height: '22px', width: '40px' }}
    >
      <div
        className="absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all shadow-sm"
        style={{
          left: value ? 'calc(100% - 18px)' : '2px'
        }}
      />
    </button>
  )
}

function NumberInput({ value, onChange, min, max, suffix }) {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => onChange(Math.max(min, value - 1))}
        className="w-7 h-7 rounded-lg bg-bg-card border border-border-subtle hover:bg-bg-hover text-text-secondary hover:text-text-primary transition-colors text-sm font-bold"
      >
        −
      </button>
      <span className="text-sm font-semibold text-text-primary w-8 text-center">{value}</span>
      <button
        onClick={() => onChange(Math.min(max, value + 1))}
        className="w-7 h-7 rounded-lg bg-bg-card border border-border-subtle hover:bg-bg-hover text-text-secondary hover:text-text-primary transition-colors text-sm font-bold"
      >
        +
      </button>
      {suffix && <span className="text-xs text-text-muted">{suffix}</span>}
    </div>
  )
}

export default function Settings() {
  const [settings, setSettings] = useState({
    focusDuration: 25,
    breakDuration: 5,
    longBreakDuration: 15,
    longBreakInterval: 4,
    dailyGoalHours: 8,
    focusGoalHours: 4,
    notifications: true,
    autoStart: true
  })
  const [saved, setSaved] = useState(false)
  const [dataPath, setDataPath] = useState('')

  useEffect(() => {
    if (!window.focusflow) return
    window.focusflow.settings.get().then((s) => {
      if (s) setSettings((prev) => ({ ...prev, ...s }))
    })
  }, [])

  const update = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  const save = async () => {
    if (!window.focusflow) return
    for (const [key, value] of Object.entries(settings)) {
      await window.focusflow.settings.set(key, value)
    }
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-text-primary">Settings</h1>
          <p className="text-sm text-text-secondary mt-0.5">Customize your FocusFlow experience</p>
        </div>
        <button
          onClick={save}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
            saved
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
              : 'bg-accent-violet text-white hover:opacity-90 active:scale-95'
          }`}
        >
          {saved ? <Check size={14} /> : <Save size={14} />}
          {saved ? 'Saved!' : 'Save Changes'}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Focus timer settings */}
        <Section title="Focus Timer" icon={Clock}>
          <SettingRow
            label="Focus duration"
            description="Length of each focus session"
          >
            <NumberInput
              value={settings.focusDuration}
              onChange={(v) => update('focusDuration', v)}
              min={5}
              max={90}
              suffix="min"
            />
          </SettingRow>
          <SettingRow
            label="Short break"
            description="Break duration after each pomodoro"
          >
            <NumberInput
              value={settings.breakDuration}
              onChange={(v) => update('breakDuration', v)}
              min={1}
              max={30}
              suffix="min"
            />
          </SettingRow>
          <SettingRow
            label="Long break"
            description="Extended break after multiple pomodoros"
          >
            <NumberInput
              value={settings.longBreakDuration}
              onChange={(v) => update('longBreakDuration', v)}
              min={5}
              max={60}
              suffix="min"
            />
          </SettingRow>
          <SettingRow
            label="Long break interval"
            description="Pomodoros before a long break"
          >
            <NumberInput
              value={settings.longBreakInterval}
              onChange={(v) => update('longBreakInterval', v)}
              min={2}
              max={8}
              suffix="sessions"
            />
          </SettingRow>
        </Section>

        {/* Goals */}
        <Section title="Daily Goals" icon={Target}>
          <SettingRow
            label="Daily work goal"
            description="Target total tracked time per day"
          >
            <NumberInput
              value={settings.dailyGoalHours}
              onChange={(v) => update('dailyGoalHours', v)}
              min={1}
              max={16}
              suffix="hrs"
            />
          </SettingRow>
          <SettingRow
            label="Focus time goal"
            description="Target deep focus time per day"
          >
            <NumberInput
              value={settings.focusGoalHours}
              onChange={(v) => update('focusGoalHours', v)}
              min={1}
              max={12}
              suffix="hrs"
            />
          </SettingRow>
        </Section>

        {/* Notifications */}
        <Section title="Notifications" icon={Bell}>
          <SettingRow
            label="Enable notifications"
            description="Break reminders and focus session alerts"
          >
            <Toggle value={settings.notifications} onChange={(v) => update('notifications', v)} />
          </SettingRow>
          <SettingRow
            label="Auto-start on launch"
            description="Begin tracking when app starts"
          >
            <Toggle value={settings.autoStart} onChange={(v) => update('autoStart', v)} />
          </SettingRow>
        </Section>

        {/* About */}
        <Section title="About" icon={Settings2}>
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-text-secondary">Version</span>
              <span className="text-sm text-text-primary font-mono">1.0.0</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-text-secondary">Built with</span>
              <span className="text-sm text-text-primary">Electron + React</span>
            </div>
            <div className="pt-2 border-t border-border-subtle">
              <div
                className="rounded-xl p-3 text-center"
                style={{
                  background: 'linear-gradient(135deg, rgba(124,58,237,0.1), rgba(6,182,212,0.1))',
                  border: '1px solid rgba(124,58,237,0.2)'
                }}
              >
                <p className="text-xs text-text-secondary">
                  Data is stored locally on your machine.
                  <br />
                  Nothing is ever uploaded.
                </p>
              </div>
            </div>
          </div>
        </Section>
      </div>
    </div>
  )
}
