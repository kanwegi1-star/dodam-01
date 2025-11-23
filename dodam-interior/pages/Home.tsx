
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { useData } from '../context/DataContext';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { data } = useData();
  const { hero, services } = data.home;

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-white dark:bg-dodam-dark overflow-x-hidden">
      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center bg-white/80 dark:bg-dodam-dark/80 backdrop-blur-sm p-4 justify-between border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <Icon name="home" className="text-dodam-blue text-2xl" filled />
          <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight flex-1">
            도담
          </h2>
        </div>
        <div className="flex items-center justify-end gap-3">
          <button 
            onClick={() => navigate('/admin')}
            className="flex cursor-pointer items-center justify-center rounded-lg h-10 w-10 text-slate-500 hover:text-dodam-blue dark:text-slate-400 dark:hover:text-white transition-colors"
            aria-label="관리자 페이지"
          >
            <Icon name="admin_panel_settings" className="text-2xl" />
          </button>
          <button 
            onClick={() => navigate('/social')}
            className="flex cursor-pointer items-center justify-center rounded-lg h-10 w-10 text-slate-900 dark:text-white p-0 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="메뉴"
          >
            <Icon name="menu" className="text-2xl" />
          </button>
        </div>
      </header>

      <main className="pb-20">
        {/* Hero Section */}
        <div className="@container">
          <div className="@[480px]:p-4">
            <div 
              className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat items-center justify-center p-4 relative"
              style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.5) 100%), url("${hero.imageUrl}")`
              }}
            >
              <div className="flex flex-col gap-2 text-center max-w-lg z-10">
                <h1 className="text-white text-4xl font-black leading-tight tracking-tight drop-shadow-lg whitespace-pre-line">
                  {hero.title}
                </h1>
                <h2 className="text-slate-100 text-sm font-medium leading-normal drop-shadow-md mt-2">
                  {hero.subtitle}
                </h2>
              </div>
              <button 
                onClick={() => navigate('/portfolio')}
                className="z-10 flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-6 bg-dodam-blue hover:bg-blue-600 transition-colors text-white text-base font-bold leading-normal tracking-wide shadow-lg active:scale-95 transform"
              >
                <span className="truncate">시공사례 보기</span>
              </button>
            </div>
          </div>
        </div>

        {/* Spacer */}
        <div className="h-3 bg-slate-50 dark:bg-slate-900/50"></div>

        {/* Philosophy Section */}
        <section>
          <h2 className="text-slate-900 dark:text-white text-[22px] font-bold leading-tight tracking-tight px-4 pb-3 pt-6">
            도담의 철학
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 pt-0">
            {[
              { icon: 'mood', title: '고객 만족', desc: '고객의 만족을 최우선으로 생각하며 소통합니다.' },
              { icon: 'verified', title: '정직한 자재', desc: '안전하고 오래가는 공간을 위해 검증된 자재만 사용합니다.' },
              { icon: 'engineering', title: '전문 시공', desc: '다년간의 노하우를 가진 전문 시공팀이 책임집니다.' }
            ].map((item, idx) => (
              <div key={idx} className="flex flex-1 gap-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex-col shadow-sm hover:shadow-md transition-shadow">
                <Icon name={item.icon} className="text-dodam-blue text-3xl" />
                <div className="flex flex-col gap-1">
                  <h2 className="text-slate-900 dark:text-white text-base font-bold leading-tight">{item.title}</h2>
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="h-3 bg-slate-50 dark:bg-slate-900/50"></div>

        {/* Services Section */}
        <section>
          <h2 className="text-slate-900 dark:text-white text-[22px] font-bold leading-tight tracking-tight px-4 pb-3 pt-6">
            주요 서비스
          </h2>
          <div className="px-4 space-y-3">
            {services.map((service, idx) => (
              <details key={idx} className="group rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between p-4 font-bold text-slate-900 dark:text-white select-none">
                  <span>{service.title}</span>
                  <Icon name="expand_more" className="transition-transform duration-300 group-open:rotate-180 text-slate-400" />
                </summary>
                <div className="px-4 pb-4 text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {service.desc}
                </div>
              </details>
            ))}
          </div>
        </section>

        <div className="h-3 bg-slate-50 dark:bg-slate-900/50"></div>

        {/* Process Section */}
        <section>
          <h2 className="text-slate-900 dark:text-white text-[22px] font-bold leading-tight tracking-tight px-4 pb-3 pt-6">
            시공 과정
          </h2>
          <div className="px-4 py-2">
            <div className="relative space-y-8 pl-2">
              <div className="absolute left-[1.65rem] top-4 h-[85%] w-0.5 bg-slate-200 dark:bg-slate-800 -z-10"></div>
              {[
                { icon: 'support_agent', title: '상담 및 문의', desc: '고객님의 요구사항과 예산을 파악합니다.' },
                { icon: 'square_foot', title: '현장 실측', desc: '정확한 시공을 위해 현장을 방문하여 실측합니다.' },
                { icon: 'design_services', title: '디자인 제안', desc: '3D 시뮬레이션을 통해 디자인을 제안하고 확정합니다.' },
                { icon: 'construction', title: '책임 시공', desc: '전문 시공팀이 책임감을 가지고 시공을 진행합니다.' },
                { icon: 'thumb_up', title: '사후 관리', desc: '시공 후에도 철저한 A/S로 최상의 품질을 보장합니다.' }
              ].map((step, idx) => (
                <div key={idx} className="relative flex items-start space-x-4 bg-white dark:bg-dodam-dark">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-dodam-blue text-white shadow-sm ring-4 ring-white dark:ring-dodam-dark z-10">
                    <Icon name={step.icon} className="text-xl" />
                  </div>
                  <div className="pt-1">
                    <h3 className="font-bold text-slate-900 dark:text-white text-base">{step.title}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        <div className="h-10"></div>
      </main>

      {/* Footer CTA */}
      <footer className="sticky bottom-0 p-4 bg-white/90 dark:bg-dodam-dark/90 backdrop-blur-md border-t border-slate-100 dark:border-slate-800 z-50">
        <button 
          onClick={() => navigate('/contact')}
          className="w-full flex cursor-pointer items-center justify-center rounded-xl h-14 bg-dodam-blue text-white text-lg font-bold shadow-lg hover:bg-blue-600 active:scale-[0.98] transition-all"
        >
          무료 견적 상담
        </button>
      </footer>
    </div>
  );
};

export default Home;
