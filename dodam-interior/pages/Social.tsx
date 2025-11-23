
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { useData } from '../context/DataContext';

const Social: React.FC = () => {
  const navigate = useNavigate();
  const { data } = useData();
  const socialLinks = data.social;

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-[#F7F8F9] dark:bg-dodam-dark overflow-x-hidden">
      <header className="flex items-center p-4 sticky top-0 bg-[#F7F8F9]/90 dark:bg-dodam-dark/90 backdrop-blur-sm z-10">
        <button 
          onClick={() => navigate(-1)}
          className="flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
        >
          <Icon name="arrow_back" className="text-slate-800 dark:text-gray-200" />
        </button>
        <h1 className="flex-1 text-center text-lg font-bold tracking-tight text-slate-800 dark:text-gray-50 pr-12">
          소셜 채널
        </h1>
      </header>

      <main className="flex flex-col px-5 pt-4 pb-8 flex-grow">
        <div className="flex flex-col items-center text-center animate-fade-in-up">
          <img 
            alt="도담 로고" 
            className="h-24 w-24 rounded-full mb-6 shadow-md border-4 border-white dark:border-slate-700" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1qsY9xbyaDW490NJSvNP9-zB6f_1JvM_sr-cWmbxmtAewdCthn85T8k0mn1Jd22oiwlfaiz8dX10epnEAcQmw5mP5vVCEWsnCCwZQ89e8jLshP3vo0eu9pGeXjAqVFGp1Qs5l4qux_tPbG_tNEXVp6fDKWNbwTPq0RVK6fXMDFZjUOmJJNQgJobrXilJBy8gXrEyX4_OGtA5L0wJq5WM-DuIMJb4gwGdQLuZ8xw_QHKKNfZvmy5Tb4ZUF_cfXr8Z2kgP16fYEX80"
          />
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">도담 디자인</h2>
          <p className="mt-3 text-base text-slate-500 dark:text-gray-300 leading-relaxed">
            당신만의 특별한 욕실을 만드는<br/>도담의 디자인 이야기를 만나보세요.
          </p>
        </div>

        <div className="mt-10 flex flex-col space-y-4">
          {socialLinks.map((link, idx) => (
            <a 
              key={idx}
              href={link.url}
              className="flex items-center gap-4 rounded-2xl bg-white dark:bg-slate-800 p-5 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 active:translate-y-0 active:shadow-sm border border-slate-100 dark:border-slate-700"
            >
              <img alt={`${link.title} icon`} className="h-12 w-12 object-contain" src={link.iconUrl} />
              <div className="flex-1">
                <h3 className="text-lg font-bold text-slate-800 dark:text-white">{link.title}</h3>
                <p className="text-sm text-slate-500 dark:text-gray-400">{link.subtitle}</p>
              </div>
              <Icon name="arrow_forward_ios" className="text-gray-300 dark:text-gray-600 text-lg" />
            </a>
          ))}
        </div>
      </main>

      <footer className="flex flex-col items-center gap-2 px-5 py-8 text-center text-xs text-gray-400 dark:text-gray-500 bg-[#F7F8F9] dark:bg-dodam-dark">
        <p>도담 디자인 | 대표: 김도담</p>
        <p>사업자등록번호: 123-45-67890</p>
        <p>© 2023 DODAM DESIGN Inc.</p>
        <button 
          onClick={() => navigate('/admin')}
          className="mt-4 p-2 text-slate-300 hover:text-dodam-blue transition-colors"
          aria-label="관리자 로그인"
        >
          <Icon name="admin_panel_settings" className="text-xl" />
        </button>
      </footer>
    </div>
  );
};

export default Social;
