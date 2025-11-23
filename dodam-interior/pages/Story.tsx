
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { BottomNav } from '../components/BottomNav';
import { useData } from '../context/DataContext';

const Story: React.FC = () => {
  const navigate = useNavigate();
  const { data } = useData();
  const stories = data.story;

  const categories = ['전체', '디자인 트렌드', '도담 소식', '인테리어 팁', '시공 포트폴리오'];
  
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#f6f7f8] dark:bg-dodam-dark overflow-x-hidden">
      <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-gray-200/80 bg-[#f6f7f8]/80 px-4 backdrop-blur-sm dark:border-gray-800/80 dark:bg-dodam-dark/80">
        <button onClick={() => navigate('/social')} className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-slate-900 dark:text-white hover:bg-black/5 transition-colors">
          <Icon name="menu" className="text-2xl" />
        </button>
        <h1 className="text-lg font-bold text-slate-900 dark:text-white">도담 스토리</h1>
        <button 
          onClick={() => navigate('/admin')}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-slate-900 dark:text-white hover:bg-black/5 transition-colors"
          aria-label="관리자 페이지"
        >
          <Icon name="admin_panel_settings" className="text-2xl" />
        </button>
      </header>

      <main className="flex flex-col gap-2 pb-32">
        <div className="flex gap-2 overflow-x-auto p-4 pb-2 scrollbar-hide">
          {categories.map((cat, idx) => (
            <button 
              key={idx} 
              className={`flex h-9 shrink-0 cursor-pointer items-center justify-center gap-x-2 rounded-full px-4 transition-colors ${
                idx === 0 
                  ? 'bg-dodam-bright-blue text-white font-medium' 
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700'
              }`}
            >
              <p className="text-sm font-medium leading-normal">{cat}</p>
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-6 p-4 pt-0">
          {stories.map((story) => (
            <article key={story.id} className="flex flex-col items-stretch justify-start overflow-hidden rounded-2xl bg-white shadow-sm dark:bg-slate-800 border border-slate-100 dark:border-slate-700 transition-transform hover:translate-y-[-2px]">
              <div 
                className="aspect-video w-full bg-cover bg-center bg-no-repeat" 
                style={{ backgroundImage: `url("${story.imageUrl}")` }}
              />
              <div className="flex w-full grow flex-col items-stretch justify-center gap-2 p-5">
                <p className="text-sm font-bold text-dodam-bright-blue">{story.category}</p>
                <h3 className="text-lg font-bold leading-tight tracking-tight text-slate-900 dark:text-white">
                  {story.title}
                </h3>
                <p className="text-base font-normal leading-relaxed text-slate-500 dark:text-slate-400 line-clamp-2">
                  {story.description}
                </p>
                <p className="mt-2 text-xs font-medium text-slate-400 dark:text-slate-500">
                  {story.date} · 조회수 {story.views.toLocaleString()}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="px-4">
          <button className="flex h-12 w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-white text-sm font-medium leading-normal text-slate-900 shadow-sm hover:bg-gray-50 dark:border-gray-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700 transition-colors">
            <span>더 보기</span>
          </button>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default Story;
