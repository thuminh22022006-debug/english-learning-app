import React from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Gamepad2,
  Flame,
  ShoppingCart,
  Settings,
  HelpCircle,
} from 'lucide-react';

export default function Sidebar({
  activeTab,
  setActiveTab,
  onOpenSettings,
  themeColor = '#2F6F6D',
  onBackHome,
}) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'vocabulary', label: 'Vocabulary', icon: BookOpen },
    { id: 'games', label: 'Games', icon: Gamepad2 },
    { id: 'streak', label: 'Streak', icon: Flame },
    { id: 'shop', label: 'Shop', icon: ShoppingCart },
  ];

  return (
    <aside
      style={{ backgroundColor: themeColor }}
      className="w-64 min-h-screen text-white flex flex-col justify-between p-5 transition-colors duration-300 shrink-0"
    >
      <div>
        {/* Logo 4sTheCase */}
        <div
          onClick={onBackHome}
          className="flex items-center gap-2.5 px-2 py-3 mb-6 cursor-pointer hover:opacity-90"
        >
          <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center font-extrabold text-lg tracking-tighter border border-white/25">
            <span className="text-cyan-200">4</span>
            <span className="text-amber-300">S</span>
          </div>
          <span className="text-xl font-bold tracking-tight">4sTheCase</span>
        </div>

        {/* Menu chính */}
        <p className="text-xs uppercase tracking-wider text-white/60 px-3 mb-2 font-semibold">
          Menu
        </p>
        <nav className="space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-white/20 text-white shadow-sm'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <hr className="my-6 border-white/15" />

        {/* Settings */}
        <p className="text-xs uppercase tracking-wider text-white/60 px-3 mb-2 font-semibold">
          Settings
        </p>
        <nav className="space-y-1.5">
          <button
            onClick={onOpenSettings}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white transition-all"
          >
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </button>
          <button
            onClick={() => alert('Help Center: Liên hệ hỗ trợ 4sTheCase@gmail.com')}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white transition-all"
          >
            <HelpCircle className="w-5 h-5" />
            <span>Help center</span>
          </button>
        </nav>
      </div>
    </aside>
  );
}