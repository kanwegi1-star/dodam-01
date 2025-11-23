
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { BottomNav } from '../components/BottomNav';
import { useData } from '../context/DataContext';

const Portfolio: React.FC = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('전체');
  const { data } = useData();
  const items = data.portfolio;

  // Dynamically generate filters from items, plus '전체'
  const uniqueTags = Array.from(new Set(items.map(item => item.tag).filter(Boolean)));
  const filters = ['전체', ...uniqueTags];

  const filteredItems = activeFilter === '전체' 
    ? items 
    : items.filter(item => item.tag === activeFilter || item.subtitle.includes(activeFilter));

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#F8FAFC] dark:bg-[#0F172A]">
      {/* Header */}
      <header className="sticky top-0 z-20 flex items-center justify-between bg-[#F8FAFC]/90 dark:bg-[#0F172A]/90 p-4 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="flex size-10 items-center justify-start">
          <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
            <Icon name="arrow_back" className="text-2xl text-slate-800 dark:text-white" />
          </button>
        </div>
        <div className="flex flex-col items-center">
          <h1 className="text-lg font-bold text-slate-800 dark:text-white">도담 인테리어</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-medium">우리의 작품들</p>
        </div>
        <div className="flex size-10 items-center justify-end">
          <button 
            onClick={() => navigate('/admin')}
            className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-500"
            aria-label="관리자 페이지"
          >
            <Icon name="admin_panel_settings" className="text-2xl text-slate-800 dark:text-white" />
          </button>
        </div>
      </header>

      <main className="flex-grow px-4 pt-6 pb-24">
        {/* Filter Tabs */}
        <div className="mb-8">
          <div className="flex gap-2.5 overflow-x-auto scrollbar-hide pb-2 -mx-4 px-4">
            {filters.map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`flex h-9 shrink-0 items-center justify-center rounded-full px-5 py-2 text-sm font-medium transition-all duration-200 ${
                  activeFilter === filter
                    ? 'bg-dodam-slate text-white shadow-md'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="space-y-8">
          {filteredItems.map(item => (
            <div key={item.id} className="block group cursor-pointer">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-lg mb-4 bg-slate-200">
                <div 
                  className="absolute inset-0 bg-center bg-no-repeat bg-cover transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url("${item.imageUrl}")` }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <h2 className="text-xl font-bold leading-tight mb-1">{item.title}</h2>
                  <p className="text-sm opacity-90 font-medium">{item.subtitle}</p>
                </div>
              </div>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed line-clamp-2 px-1">
                {item.description}
              </p>
            </div>
          ))}
          {filteredItems.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-slate-400">
              <Icon name="search_off" className="text-4xl mb-2" />
              <p>검색 결과가 없습니다.</p>
            </div>
          )}
        </div>
      </main>
      
      <BottomNav />
    </div>
  );
};

export default Portfolio;
