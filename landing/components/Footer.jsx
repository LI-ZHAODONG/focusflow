import { Github, Twitter } from 'lucide-react'

const LINKS = {
  Product: ['Features', 'How it works', 'Pricing', 'Changelog'],
  Company: ['About', 'Blog', 'Privacy Policy', 'Terms'],
  Support: ['Documentation', 'FAQ', 'Contact', 'Status']
}

export default function Footer() {
  return (
    <footer className="border-t border-border py-16 px-6" style={{ background: '#FAFAF8' }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #F59E0B, #EA580C)' }}>
                <svg width="13" height="14" viewBox="0 0 14 15" fill="none">
                  <path d="M7.5 1.5L3 8.5h5L6 13.5l6-8H7.5L8.5 1.5z" fill="white"/>
                </svg>
              </div>
              <span className="font-bold text-lg text-ink">
                Focus<span className="gradient-text">Flow</span>
              </span>
            </div>
            <p className="text-sm text-ink-muted leading-relaxed max-w-xs">
              The privacy-first focus tracker for Windows. Know exactly where your time goes.
            </p>
            <div className="flex gap-3 mt-5">
              <a href="#"
                className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-ink-muted hover:text-ink hover:border-ink-secondary transition-colors">
                <Github size={14} />
              </a>
              <a href="#"
                className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-ink-muted hover:text-ink hover:border-ink-secondary transition-colors">
                <Twitter size={14} />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([section, links]) => (
            <div key={section}>
              <p className="section-label mb-4">{section}</p>
              <ul className="flex flex-col gap-2.5">
                {links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-ink-secondary hover:text-ink transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-ink-muted">© 2025 FocusFlow. All rights reserved.</p>
          <p className="text-sm text-ink-muted">
            Made with focus ⚡ — Built with Electron & Next.js
          </p>
        </div>
      </div>
    </footer>
  )
}
