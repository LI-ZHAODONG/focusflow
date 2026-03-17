'use client'
import { useEffect, useRef } from 'react'
import {
  Activity, Clock, BarChart3, Target, Bell, Shield,
  Zap, Eye, TrendingUp, Layout
} from 'lucide-react'

const FEATURES = [
  {
    icon: Activity,
    color: '#7C3AED',
    title: 'Automatic tracking',
    desc: 'Runs silently in the background. No manual timers, no friction. Just use your computer and FocusFlow handles the rest.'
  },
  {
    icon: Target,
    color: '#06B6D4',
    title: 'Focus score',
    desc: 'Get a real-time score based on how deep your work sessions are. See your focus trend over days and weeks.'
  },
  {
    icon: BarChart3,
    color: '#10B981',
    title: 'Rich dashboards',
    desc: 'Beautiful charts showing your hourly activity, category breakdowns, and top apps — all in one glance.'
  },
  {
    icon: Clock,
    color: '#F59E0B',
    title: 'Timeline view',
    desc: 'Scroll through a color-coded hour-by-hour timeline of your entire day. Instantly see where the time went.'
  },
  {
    icon: Zap,
    color: '#8B5CF6',
    title: 'Pomodoro timer',
    desc: 'Built-in focus sessions with customizable work/break intervals and a session history to celebrate your streaks.'
  },
  {
    icon: TrendingUp,
    color: '#EC4899',
    title: 'Weekly reports',
    desc: 'Detailed 7-day and 30-day trend charts. Spot your most productive days and double down on what works.'
  },
  {
    icon: Layout,
    color: '#06B6D4',
    title: 'App categorization',
    desc: 'Apps are auto-tagged as Coding, Browsing, Communication, Entertainment and more. Fully customizable.'
  },
  {
    icon: Shield,
    color: '#10B981',
    title: '100% private',
    desc: 'Everything stays on your machine. No cloud sync, no servers, no accounts. Your data is yours alone.'
  }
]

function FeatureCard({ feature, delay }) {
  return (
    <div
      className="reveal glass rounded-2xl p-6 flex flex-col gap-4 hover:border-violet/30 transition-all duration-300 group"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
        style={{
          background: `${feature.color}15`,
          border: `1px solid ${feature.color}30`
        }}
      >
        <feature.icon size={18} style={{ color: feature.color }} />
      </div>
      <div>
        <h3 className="font-semibold text-white mb-1.5">{feature.title}</h3>
        <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
      </div>
    </div>
  )
}

export default function Features() {
  const ref = useRef(null)

  useEffect(() => {
    const els = ref.current?.querySelectorAll('.reveal')
    if (!els) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="features" ref={ref} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="tag inline-flex mb-4 reveal">Features</div>
          <h2 className="reveal text-4xl md:text-5xl font-black tracking-tight" style={{ transitionDelay: '0.1s' }}>
            Everything you need to
            <br />
            <span className="gradient-text">work with intention</span>
          </h2>
          <p className="reveal text-lg text-slate-500 max-w-xl mx-auto mt-4" style={{ transitionDelay: '0.2s' }}>
            No bloat, no subscriptions required. Just clear, honest insight into how you spend your time.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.title} feature={f} delay={i * 60} />
          ))}
        </div>
      </div>
    </section>
  )
}
