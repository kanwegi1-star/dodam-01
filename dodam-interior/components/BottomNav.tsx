import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Icon } from './Icon';

export const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { label: '홈', icon: 'home', path: '/' },
    { label: '포트폴리오', icon: 'space_dashboard', path: '/portfolio' },
    { label: '스토리', icon: 'article', path: '/story' }, // Mapped 'Inquiry' to Story for demo flow
    { label: '문의하기', icon: 'chat_bubble', path: '/contact' }, // Mapped to contact
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-20 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 pb-safe">
      <div className="flex justify-around h-16">
        {navItems.map((item) => (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center justify-center w-full transition-colors duration-200 ${
              isActive(item.path)
                ? 'text-dodam-slate dark:text-white font-bold'
                : 'text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 font-medium'
            }`}
          >
            <Icon 
              name={item.icon} 
              className={`mb-0.5 text-2xl ${isActive(item.path) ? 'text-dodam-slate dark:text-white' : ''}`} 
              filled={isActive(item.path)}
            />
            <span className="text-[10px]">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};