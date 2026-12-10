import { Link } from "react-router-dom";

function Navbar({ user, onLogout }) {
  return (
    <header className="border-b border-gray-200 bg-white px-6 py-3">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4">
        <Link to="/dashboard" className="text-lg font-semibold text-gray-900">
          Student Management
        </Link>
        <nav className="flex items-center gap-4 text-sm text-gray-600">
          <Link to="/dashboard" className="hover:text-gray-900">
            Dashboard
          </Link>
          <Link to="/students" className="hover:text-gray-900">
            Students
          </Link>
          <Link to="/about" className="hover:text-gray-900">
            About
          </Link>
          <Link to="/settings" className="hover:text-gray-900">
            Settings
          </Link>
          {user && (
            <button
              type="button"
              onClick={onLogout}
              className="rounded border border-gray-300 px-3 py-1 text-xs font-medium text-gray-700 hover:bg-gray-100"
            >
              Logout ({user.name})
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
