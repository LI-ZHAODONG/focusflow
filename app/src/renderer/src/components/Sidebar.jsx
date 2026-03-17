import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Clock,
  AppWindow,
  Focus,
  BarChart3,
  Settings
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
    <aside className="w-[188px] shrink-0 flex flex-col bg-bg-secondary border-r border-border-subtle overflow-hidden">
      {/* Nav items */}
      <nav className="flex-1 px-2.5 py-4 flex flex-col gap-0.5">
        {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group ${
                isActive
                  ? 'bg-accent-amber/10 text-text-primary border border-accent-amber/25'
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover border border-transparent'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={15}
                  className={isActive ? 'text-accent-amber' : 'text-text-muted group-hover:text-text-secondary'}
                />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom: Settings + version */}
      <div className="px-2.5 pb-4 border-t border-border-subtle pt-3 flex flex-col gap-1">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group ${
              isActive
                ? 'bg-accent-amber/10 text-text-primary border border-accent-amber/25'
                : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover border border-transparent'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <Settings
                size={15}
                className={isActive ? 'text-accent-amber' : 'text-text-muted group-hover:text-text-secondary'}
              />
              Settings
            </>
          )}
        </NavLink>

        <div className="mt-2 mx-1 px-3 py-2 rounded-xl border border-border-subtle"
          style={{ background: 'rgba(245,158,11,0.04)' }}>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-accent-amber" />
            <p className="text-[10px] text-text-muted font-semibold uppercase tracking-wider">FocusFlow</p>
          </div>
          <p className="text-[10px] text-text-muted mt-0.5">v1.0.0</p>
        </div>
      </div>
    </aside>
  )
}
