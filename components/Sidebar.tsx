
import React from 'react';
import { NavLink } from 'react-router-dom';
import { Palette, Settings } from 'lucide-react';
import { clsx } from 'clsx';

interface SidebarProps {
  onOpenSettings: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onOpenSettings }) => {
  const navItems = [
    { icon: Palette, label: 'Studio', path: '/' },
  ];

  return (
    <aside className="w-20 md:w-24 h-full border-r border-white/10 bg-white/5 backdrop-blur-md flex flex-col items-center py-8 z-20 shadow-xl">
      <div className="mb-10">
        <div className="w-10 h-10 md:w-12 md:h-12 bg-yellow-400 rounded-sm shadow-[2px_2px_0px_2px_rgba(255,255,255,0.2)] flex items-center justify-center transform -rotate-3">
           <span className="font-permanent-marker text-black text-xl font-bold">A</span>
        </div>
      </div>

      <nav className="flex-1 flex flex-col gap-8 w-full">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            className={({ isActive }) =>
              clsx(
                "group flex flex-col items-center gap-1 p-2 w-full transition-all duration-300 relative",
                isActive ? "text-yellow-400" : "text-neutral-400 hover:text-white"
              )
            }
          >
            {({ isActive }) => (
              <>
                <div className={clsx(
                  "absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-md bg-yellow-400 transition-all duration-300",
                  isActive ? "opacity-100" : "opacity-0 group-hover:opacity-50"
                )} />
                <item.icon 
                  size={28} 
                  strokeWidth={isActive ? 2.5 : 2}
                  className={clsx(
                    "transition-transform duration-300", 
                    isActive ? "scale-110" : "group-hover:scale-105"
                  )} 
                />
                <span className="text-[10px] uppercase tracking-wider font-semibold opacity-80">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Settings button at bottom */}
      <div className="w-full pb-4 px-2">
        <button 
          onClick={onOpenSettings}
          className="group flex flex-col items-center gap-1 p-2 w-full text-neutral-400 hover:text-white transition-all duration-300 hover:bg-white/5 rounded-lg"
          title="Studio Settings"
        >
          <Settings size={22} className="group-hover:rotate-45 transition-transform duration-500" />
          <span className="text-[8px] uppercase tracking-wider font-bold opacity-60 group-hover:opacity-100">Settings</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
