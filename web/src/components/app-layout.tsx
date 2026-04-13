import { NavLink, Outlet } from 'react-router-dom'
import { clsx } from 'clsx'
import { getDevUserId, setDevUserId } from '../lib/api'

const navItems = [
  { to: '/', label: 'Dashboard' },
  { to: '/search/new', label: 'New Search' },
  { to: '/research/ads', label: 'Ad Research' },
  { to: '/research/pages', label: 'Page Discovery' },
  { to: '/leads/queue', label: 'Review Queue' },
  { to: '/crm/export', label: 'CRM Export' },
  { to: '/admin/audit', label: 'Audit' },
  { to: '/settings', label: 'Settings' },
]

export function AppLayout() {
  const devUserId = getDevUserId()

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <div>
            <p className="text-xs uppercase tracking-wider text-slate-500">
              TrendLead AI
            </p>
            <h1 className="text-lg font-semibold">Compliant Trend-to-Lead Workspace</h1>
            <p className="text-xs text-slate-500">Signed in: {devUserId ?? 'unknown'}</p>
          </div>
          <button
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium"
            onClick={() => {
              setDevUserId('')
              window.location.href = '/login'
            }}
          >
            Switch User
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 py-4 lg:grid-cols-[260px_1fr]">
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
          <nav className="space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  clsx(
                    'block rounded-xl px-3 py-2 text-sm font-medium transition',
                    isActive
                      ? 'bg-sky-100 text-sky-900'
                      : 'text-slate-700 hover:bg-slate-100',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <main className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
