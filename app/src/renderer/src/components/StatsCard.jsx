export default function StatsCard({ icon: Icon, label, value, sub, color = '#F59E0B', trend }) {
  return (
    <div className="glass-card glass-card-hover p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: `${color}15`, border: `1px solid ${color}25` }}
        >
          <Icon size={15} style={{ color }} />
        </div>
        {trend !== undefined && (
          <span
            className={`text-xs font-medium px-2 py-0.5 rounded-full ${
              trend > 0
                ? 'bg-emerald-500/10 text-emerald-400'
                : trend < 0
                  ? 'bg-red-500/10 text-red-400'
                  : 'bg-white/5 text-text-muted'
            }`}
          >
            {trend > 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>
      <div>
        <p className="text-2xl font-bold text-text-primary tracking-tight">{value}</p>
        <p className="text-xs text-text-secondary mt-0.5">{label}</p>
        {sub && <p className="text-xs text-text-muted mt-1">{sub}</p>}
      </div>
    </div>
  )
}
