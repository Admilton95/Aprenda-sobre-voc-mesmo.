import React from 'react';
import { Home, Dumbbell, User } from 'lucide-react';

type TabScreen = 'home' | 'train' | 'profile';

interface TabBarProps {
  activeTab: TabScreen;
  onTabChange: (tab: TabScreen) => void;
}

const TABS: { id: TabScreen; label: string; icon: React.FC<any> }[] = [
  { id: 'home', label: 'Início', icon: Home },
  { id: 'train', label: 'Treino', icon: Dumbbell },
  { id: 'profile', label: 'Perfil', icon: User },
];

const TabBar: React.FC<TabBarProps> = ({ activeTab, onTabChange }) => {
  return (
    <nav className="sticky bottom-4 w-full z-50 flex justify-center">
      <div className="flex justify-around items-center w-11/12 max-w-xs h-16 bg-white/70 backdrop-blur-xl rounded-2xl shadow-lg border border-slate-200/80">
        {TABS.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => onTabChange(id)}
              className={`relative flex flex-col items-center justify-center w-full h-full transition-colors duration-300 rounded-lg ${
                isActive ? 'text-indigo-600' : 'text-slate-500 hover:text-indigo-500'
              }`}
            >
              <Icon className={`w-6 h-6 mb-1 transition-transform duration-300 ${isActive ? 'scale-110 -translate-y-1' : ''}`} />
              <span className={`text-xs font-semibold`}>
                {label}
              </span>
              {isActive && <div className="absolute bottom-1 w-1.5 h-1.5 bg-indigo-600 rounded-full animate-fade-in"></div>}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default TabBar;