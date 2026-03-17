import { Zap, Github, Twitter } from 'lucide-react'

const LINKS = {
  Product: ['Features', 'How it works', 'Pricing', 'Changelog'],
  Company: ['About', 'Blog', 'Privacy Policy', 'Terms'],
  Support: ['Documentation', 'FAQ', 'Contact', 'Status']
}

export default function Footer() {
  return (
    <footer className="border-t border-border py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet to-cyan-brand flex items-center justify-center">
                <Zap size={14} className="text-white" fill="white" />
              </div>
              <span className="font-bold text-lg">
                Focus<span className="gradient-text">Flow</span>
              </span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
              The privacy-first focus tracker for Windows. Know exactly where your time goes.
            </p>
            <div className="flex gap-3 mt-5">
              <a href="#" className="w-8 h-8 rounded-lg glass flex items-center justify-center text-slate-500 hover:text-white transition-colors">
                <Github size={14} />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg glass flex items-center justify-center text-slate-500 hover:text-white transition-colors">
                <Twitter size={14} />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([section, links]) => (
            <div key={section}>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">{section}</p>
              <ul className="flex flex-col gap-2.5">
                {links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-slate-500 hover:text-white transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-600">© 2025 FocusFlow. All rights reserved.</p>
          <p className="text-sm text-slate-600">
            Made with focus ⚡ — Built with Electron & Next.js
          </p>
        </div>
      </div>
    </footer>
  )
}
