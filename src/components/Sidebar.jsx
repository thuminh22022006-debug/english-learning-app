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
  onOpenHelpCenter,
  themeColor = '#2F6F6D',
  onBackHome,
  isMobileMode = false,
  displayLang = 'en',
}) {
  const isVI = displayLang === 'vi';

  const menuItems = [
    {
      id: 'dashboard',
      label: isVI ? 'Trang chủ' : 'Home',
      fullLabel: isVI ? 'Bảng điều khiển' : 'Dashboard',
      icon: LayoutDashboard,
    },
    {
      id: 'vocabulary',
      label: isVI ? 'Từ vựng' : 'Vocab',
      fullLabel: isVI ? 'Kho từ vựng' : 'Vocabulary',
      icon: BookOpen,
    },
    {
      id: 'games',
      label: isVI ? 'Trò chơi' : 'Games',
      fullLabel: isVI ? 'Luyện tập Game' : 'Games',
      icon: Gamepad2,
    },
    {
      id: 'streak',
      label: 'Streak',
      fullLabel: isVI ? 'Chuỗi ngày học' : 'Streak',
      icon: Flame,
    },
    {
      id: 'shop',
      label: isVI ? 'Cửa hàng' : 'Shop',
      fullLabel: isVI ? 'Cửa hàng giao diện' : 'Shop',
      icon: ShoppingCart,
    },
  ];

  // Thanh điều hướng dưới đáy cho điện thoại
  if (isMobileMode) {
    return (
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 px-1 py-1.5 flex items-center justify-around shadow-[0_-4px_12px_rgba(0,0,0,0.05)] max-w-[480px] mx-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={isActive ? { color: themeColor } : {}}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl text-[10px] font-bold transition-all cursor-pointer ${
                isActive ? 'scale-105' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
        <button
          onClick={onOpenSettings}
          className="flex flex-col items-center justify-center py-1 px-2 rounded-xl text-[10px] font-bold text-slate-400 hover:text-slate-600 cursor-pointer"
        >
          <Settings className="w-5 h-5 mb-0.5" />
          <span>{isVI ? 'Cài đặt' : 'Settings'}</span>
        </button>
      </nav>
    );
  }

  // Sidebar dọc cho máy tính
  return (
    <aside
      style={{ backgroundColor: themeColor }}
      className="w-64 min-h-screen text-white flex flex-col justify-between p-5 transition-colors duration-300 shrink-0"
    >
      <div>
        <div
          onClick={onBackHome}
          className="flex items-center gap-3 px-2 py-2 mb-6 cursor-pointer hover:opacity-90"
        >
          <img
            src="/logo.png"
            alt="4sTheCase Logo"
            className="w-12 h-12 object-contain brightness-110 contrast-125 shrink-0"
          />
          <span className="text-xl font-extrabold tracking-tight">4sTheCase</span>
        </div>

        <p className="text-xs uppercase tracking-wider text-white/60 px-3 mb-2 font-semibold">
          {isVI ? 'Danh mục' : 'Menu'}
        </p>
        <nav className="space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-white/20 text-white shadow-sm'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.fullLabel}</span>
              </button>
            );
          })}
        </nav>

        <hr className="my-6 border-white/15" />

        <p className="text-xs uppercase tracking-wider text-white/60 px-3 mb-2 font-semibold">
          {isVI ? 'Hệ thống' : 'Settings'}
        </p>
        <nav className="space-y-1.5">
          <button
            onClick={onOpenSettings}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white transition-all cursor-pointer"
          >
            <Settings className="w-5 h-5" />
            <span>{isVI ? 'Cài đặt' : 'Settings'}</span>
          </button>
          <button
            onClick={onOpenHelpCenter}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white transition-all cursor-pointer"
          >
            <HelpCircle className="w-5 h-5" />
            <span>{isVI ? 'Trung tâm hỗ trợ' : 'Help center'}</span>
          </button>
        </nav>
      </div>
    </aside>
  );
}