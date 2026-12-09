import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  return (
    <aside className="w-full shrink-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:sticky md:top-6 md:w-60">
      <div className="mb-4 border-b border-slate-100 px-2 pb-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Workspace
        </p>
        <h2 className="mt-1 text-lg font-bold text-slate-800">Menu</h2>
      </div>

      <nav aria-label="Sidebar" className="flex flex-col gap-1.5">
        <NavLink
          end
          to="/"
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
              isActive
                ? 'bg-indigo-50 text-indigo-700'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`
          }
        >
          <span className="h-2 w-2 rounded-full bg-current" aria-hidden="true" />
          Dashboard
        </NavLink>
        <NavLink
          to="/students"
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
              isActive
                ? 'bg-indigo-50 text-indigo-700'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`
          }
        >
          <span className="h-2 w-2 rounded-full bg-current" aria-hidden="true" />
          Students
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
              isActive
                ? 'bg-indigo-50 text-indigo-700'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`
          }
        >
          <span className="h-2 w-2 rounded-full bg-current" aria-hidden="true" />
          About
        </NavLink>
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
              isActive
                ? 'bg-indigo-50 text-indigo-700'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`
          }
        >
          <span className="h-2 w-2 rounded-full bg-current" aria-hidden="true" />
          Settings
        </NavLink>
        <NavLink to="/crash" className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
              isActive
                ? 'bg-indigo-50 text-indigo-700'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`
          }>
          <span className="h-2 w-2 rounded-full bg-current" aria-hidden="true" />
          Crash Test
        </NavLink>
      </nav>
    </aside>
  )
}

export default Sidebar;