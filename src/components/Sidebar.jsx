
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  BookOpen,
  Gamepad2,
  Flame,
  ShoppingCart,
  Settings,
  CircleHelp
} from "lucide-react";

function Sidebar() {

  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard
    },
    {
      name: "Vocabulary",
      path: "/vocabulary",
      icon: BookOpen
    },
    {
      name: "Games",
      path: "/games",
      icon: Gamepad2
    },
    {
      name: "Streak",
      path: "/streak",
      icon: Flame
    },
    {
      name: "Shop",
      path: "/shop",
      icon: ShoppingCart
    }
  ];

  return (
    <aside className="sidebar">

      <h2 className="logo">4STHECASE</h2>

      <p className="menu-title">Menu</p>

      <nav>
        {menuItems.map((item) => {

          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? "menu-item active" : "menu-item"
              }
            >
              <Icon size={17} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <p className="menu-title settings-title">Settings</p>

      <div className="menu-item">
        <Settings size={17} />
        <span>Settings</span>
      </div>

      <div className="menu-item">
        <CircleHelp size={17} />
        <span>Help center</span>
      </div>

    </aside>
  );
}

export default Sidebar;