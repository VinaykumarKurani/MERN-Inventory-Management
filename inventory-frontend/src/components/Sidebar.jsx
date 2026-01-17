import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, Boxes, ArrowLeftRight, LogOut } from "lucide-react";

const Sidebar = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const linkBase =
    "flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition";

  const linkInactive = "text-gray-600 hover:bg-gray-100 hover:text-black";

  const linkActive = "bg-black text-white shadow";

  return (
    <aside className="w-64 bg-white border-r h-screen flex flex-col">
      {/* Logo / Title */}
      <div className="px-6 py-5 border-b">
        <h1 className="text-lg font-bold tracking-tight">Inventory Admin</h1>
        <p className="text-xs text-gray-500 mt-1">Stock & movement control</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        <NavLink
          to="/app/dashboard"
          className={({ isActive }) =>
            `${linkBase} ${isActive ? linkActive : linkInactive}`
          }
        >
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>

        <NavLink
          to="/app/inventory"
          className={({ isActive }) =>
            `${linkBase} ${isActive ? linkActive : linkInactive}`
          }
        >
          <Boxes size={18} />
          Inventory
        </NavLink>

        <NavLink
          to="/app/inventory-movements"
          className={({ isActive }) =>
            `${linkBase} ${isActive ? linkActive : linkInactive}`
          }
        >
          <ArrowLeftRight size={18} />
          Movements
        </NavLink>
      </nav>

      {/* Logout */}
      <div className="px-3 py-4 border-t">
        <button
          onClick={logout}
          className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm text-red-600 hover:bg-red-50 transition"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
