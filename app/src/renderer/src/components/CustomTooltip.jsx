import { formatDuration } from '../utils'

export function TimeTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="glass-card px-3 py-2 text-xs">
      <p className="text-text-secondary mb-1">{label}</p>
      {payload.map((entry, i) => (
        <div key={i} className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
          <span className="text-text-primary font-medium">{formatDuration(entry.value)}</span>
        </div>
      ))}
    </div>
  )
}

export function CategoryTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const { name, value, payload: data } = payload[0]
  return (
    <div className="glass-card px-3 py-2 text-xs">
      <p className="text-text-primary font-medium">{name}</p>
      <p className="text-text-secondary mt-0.5">{formatDuration(value)}</p>
    </div>
  )
}
