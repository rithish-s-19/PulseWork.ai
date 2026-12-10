import { NavLink } from "react-router-dom";

const links = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/students", label: "Students" },
  { to: "/about", label: "About" },
  { to: "/settings", label: "Settings" },
];

const Sidebar = () => {
  return (
    <aside className="w-full shrink-0 rounded-lg border border-gray-200 bg-white p-3 md:w-48">
      <p className="mb-2 px-2 text-xs font-medium uppercase text-gray-400">
        Menu
      </p>
      <nav aria-label="Sidebar" className="flex flex-col gap-1">
        {links.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `rounded px-3 py-2 text-sm ${
                isActive
                  ? "bg-gray-900 font-medium text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
