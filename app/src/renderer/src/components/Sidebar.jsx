import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Clock,
  AppWindow,
  Focus,
  BarChart3,
  Settings,
  Zap
} from 'lucide-react'

const NAV_ITEMS = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/timeline', icon: Clock, label: 'Timeline' },
  { to: '/apps', icon: AppWindow, label: 'Apps' },
  { to: '/focus', icon: Focus, label: 'Focus' },
  { to: '/reports', icon: BarChart3, label: 'Reports' }
]

export default function Sidebar() {
  return (
    <aside className="w-[200px] shrink-0 flex flex-col bg-bg-secondary border-r border-border-subtle overflow-hidden">
      {/* Nav items */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
        {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group ${
                isActive
                  ? 'bg-gradient-to-r from-accent-violet/20 to-accent-cyan/5 text-text-primary border border-accent-violet/30'
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover border border-transparent'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={16}
                  className={
                    isActive
                      ? 'text-accent-violet-light'
                      : 'text-text-muted group-hover:text-text-secondary'
                  }
                />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom settings */}
      <div className="px-3 pb-4 border-t border-border-subtle pt-3">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group ${
              isActive
                ? 'bg-gradient-to-r from-accent-violet/20 to-accent-cyan/5 text-text-primary border border-accent-violet/30'
                : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover border border-transparent'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <Settings
                size={16}
                className={
                  isActive
                    ? 'text-accent-violet-light'
                    : 'text-text-muted group-hover:text-text-secondary'
                }
              />
              Settings
            </>
          )}
        </NavLink>

        <div className="mt-3 px-3 py-2 rounded-xl bg-bg-card border border-border-subtle">
          <p className="text-[10px] text-text-muted font-medium uppercase tracking-wider mb-1">
            FocusFlow
          </p>
          <p className="text-[10px] text-text-muted">v1.0.0 — Pro</p>
        </div>
      </div>
    </aside>
  )
}
