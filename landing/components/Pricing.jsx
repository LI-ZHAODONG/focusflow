'use client'
import { useEffect, useRef } from 'react'
import { Check, Zap, Crown, ArrowRight } from 'lucide-react'

const PLANS = [
  {
    name: 'Free',
    icon: Zap,
    price: '$0',
    period: 'forever',
    desc: 'Everything you need to start tracking your focus.',
    color: '#57534E',
    bg: '#F5F5F4',
    cta: 'Download Free',
    ctaStyle: 'secondary',
    features: [
      'Automatic app tracking',
      'Daily dashboard',
      'Timeline view',
      'App categorization',
      '7-day history',
      'System tray',
      'Focus timer (Pomodoro)',
      'Local data storage'
    ]
  },
  {
    name: 'Pro',
    icon: Crown,
    price: '$7',
    period: 'per month',
    desc: 'Deep insights and unlimited history for power users.',
    color: '#D97706',
    bg: '#FEF3C7',
    cta: 'Start Free Trial',
    ctaStyle: 'amber',
    popular: true,
    features: [
      'Everything in Free',
      'Unlimited history',
      'Weekly & monthly reports',
      'Goal tracking',
      'Productivity trends',
      'Data export (CSV)',
      'App blocking (soon)',
      'Priority support'
    ]
  }
]

export default function Pricing() {
  const ref = useRef(null)

  useEffect(() => {
    const els = ref.current?.querySelectorAll('.reveal')
    if (!els) return
    const io = new IntersectionObserver(
      (e) => e.forEach((entry) => entry.isIntersecting && entry.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="pricing" ref={ref} className="py-24 px-6" style={{ background: '#F3F1EC' }}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className="reveal section-label mb-3">Pricing</p>
          <h2 className="reveal text-4xl md:text-5xl font-black tracking-tight text-ink"
            style={{ transitionDelay: '0.1s' }}>
            Simple, honest
            <br />
            <span className="gradient-text">pricing.</span>
          </h2>
          <p className="reveal text-lg text-ink-secondary mt-4"
            style={{ transitionDelay: '0.2s' }}>
            Start free. Upgrade only when you need more.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {PLANS.map((plan, i) => (
            <div
              key={plan.name}
              className={`reveal relative rounded-2xl p-8 flex flex-col gap-6 transition-all ${
                plan.popular ? '' : 'card'
              }`}
              style={{
                transitionDelay: `${i * 120}ms`,
                ...(plan.popular
                  ? { background: '#FFFFFF', border: '2px solid #F59E0B',
                      boxShadow: '0 8px 48px rgba(245,158,11,0.15)' }
                  : {})
              }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider text-white"
                    style={{ background: 'linear-gradient(135deg, #F59E0B, #EA580C)' }}>
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan header */}
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: plan.bg }}>
                    <plan.icon size={16} style={{ color: plan.color }} />
                  </div>
                  <span className="font-bold text-ink text-lg">{plan.name}</span>
                </div>
                <div className="flex items-baseline gap-1.5 mb-2">
                  <span className="text-5xl font-black text-ink">{plan.price}</span>
                  <span className="text-ink-muted text-sm">/{plan.period}</span>
                </div>
                <p className="text-sm text-ink-secondary">{plan.desc}</p>
              </div>

              {/* Features */}
              <ul className="flex flex-col gap-2.5 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm">
                    <div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0"
                      style={{ background: plan.bg }}>
                      <Check size={10} style={{ color: plan.color }} />
                    </div>
                    <span className="text-ink-secondary">{f}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#download"
                className={`${
                  plan.ctaStyle === 'amber'
                    ? 'btn-amber'
                    : 'btn-secondary'
                } justify-center`}
              >
                {plan.cta}
                {plan.ctaStyle === 'amber' && <ArrowRight size={15} />}
              </a>
            </div>
          ))}
        </div>

        <p className="reveal text-center text-sm text-ink-muted mt-8" style={{ transitionDelay: '0.3s' }}>
          No credit card required for free plan · Cancel anytime · 14-day money-back on Pro
        </p>
      </div>
    </section>
  )
}
