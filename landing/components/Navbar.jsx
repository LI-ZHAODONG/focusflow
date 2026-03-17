'use client'
import { useState, useEffect } from 'react'
import { Zap, Menu, X, Download } from 'lucide-react'

const LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Preview', href: '#preview' },
  { label: 'Pricing', href: '#pricing' }
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass border-b border-border py-3' : 'py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet to-cyan-brand flex items-center justify-center shadow-lg">
            <Zap size={15} className="text-white" fill="white" />
          </div>
          <span className="font-bold text-lg tracking-tight">
            Focus<span className="gradient-text">Flow</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="px-4 py-2 rounded-xl text-sm text-slate-400 hover:text-white hover:bg-white/5 transition-all"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a href="#pricing" className="btn-secondary py-2.5 px-5 text-sm">
            Sign in
          </a>
          <a href="#download" className="btn-primary py-2.5 px-5 text-sm">
            <Download size={14} />
            Download Free
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-lg glass text-slate-400"
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden glass border-t border-border mt-2 px-6 py-4 flex flex-col gap-2">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 text-sm text-slate-300 hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
          <div className="pt-3 border-t border-border flex flex-col gap-2">
            <a href="#download" className="btn-primary justify-center">
              <Download size={14} />
              Download Free
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
