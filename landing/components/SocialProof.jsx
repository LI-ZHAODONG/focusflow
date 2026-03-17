const STATS = [
  { value: '50,000+', label: 'Active users' },
  { value: '2.4M hrs', label: 'Time tracked' },
  { value: '31%', label: 'Avg. focus gain' },
  { value: '4.9 / 5', label: 'User rating' }
]

export default function SocialProof() {
  return (
    <section className="py-12 border-y border-border" style={{ background: '#F3F1EC' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-1.5">
              <span className="text-3xl font-black gradient-text">{s.value}</span>
              <span className="text-sm text-ink-muted">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
