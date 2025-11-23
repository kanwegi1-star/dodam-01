
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { Icon } from '../components/Icon';
import { PortfolioItem, SocialLink, StoryItem, ServiceItem } from '../types';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { data, updateData, resetData } = useData();
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    if (localStorage.getItem('isAdmin') !== 'true') {
      navigate('/admin');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    navigate('/');
  };

  const tabs = [
    { id: 'home', label: '홈 화면' },
    { id: 'social', label: '소셜' },
    { id: 'portfolio', label: '포트폴리오' },
    { id: 'story', label: '스토리' },
    { id: 'contact', label: '문의하기' }
  ];

  // Helper: Handle File Upload (Convert to Base64)
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, callback: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      // Limit size to avoid LocalStorage issues (approx 500KB limit recommended for smooth experience)
      if (file.size > 500 * 1024) { 
        alert('이미지 용량이 너무 큽니다. 500KB 이하의 이미지를 권장합니다.\n또는 이미지 URL을 직접 입력해주세요.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          callback(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // --- HOME HANDLERS ---
  const handleHomeChange = (field: string, value: any, subField?: string) => {
    if (subField) {
      updateData({
        home: {
          ...data.home,
          [field]: {
            // @ts-ignore
            ...data.home[field],
            [subField]: value
          }
        }
      });
    }
  };

  const updateService = (index: number, field: keyof ServiceItem, value: string) => {
    const newServices = [...data.home.services];
    newServices[index] = { ...newServices[index], [field]: value };
    updateData({ home: { ...data.home, services: newServices } });
  };

  const addService = () => {
    const newService: ServiceItem = { title: '새로운 서비스', desc: '서비스 설명을 입력해주세요.' };
    updateData({ home: { ...data.home, services: [...data.home.services, newService] } });
  };

  const deleteService = (index: number) => {
    if (!window.confirm('이 서비스를 삭제하시겠습니까?')) return;
    const newServices = data.home.services.filter((_, i) => i !== index);
    updateData({ home: { ...data.home, services: newServices } });
  };

  // --- SOCIAL HANDLERS ---
  const updateSocial = (index: number, field: keyof SocialLink, value: string) => {
    const newSocial = [...data.social];
    newSocial[index] = { ...newSocial[index], [field]: value };
    updateData({ social: newSocial });
  };

  const addSocial = () => {
    const newItem: SocialLink = {
      id: Date.now().toString(),
      title: '새 채널',
      subtitle: '설명',
      iconUrl: 'https://via.placeholder.com/50',
      url: '#'
    };
    updateData({ social: [...data.social, newItem] });
  };

  const deleteSocial = (index: number) => {
    if (!window.confirm('정말 삭제하시겠습니까?')) return;
    const newSocial = data.social.filter((_, i) => i !== index);
    updateData({ social: newSocial });
  };

  // --- PORTFOLIO HANDLERS ---
  const updatePortfolio = (index: number, field: keyof PortfolioItem, value: string) => {
    const newPortfolio = [...data.portfolio];
    // @ts-ignore
    newPortfolio[index] = { ...newPortfolio[index], [field]: value };
    updateData({ portfolio: newPortfolio });
  };

  const addPortfolio = () => {
    const newItem: PortfolioItem = {
      id: Date.now().toString(),
      title: '새 프로젝트',
      subtitle: '30평대 아파트, 모던 스타일',
      description: '프로젝트 설명을 입력해주세요.',
      imageUrl: 'https://via.placeholder.com/600x400',
      category: '모던',
      tag: '모던'
    };
    updateData({ portfolio: [newItem, ...data.portfolio] });
  };

  const deletePortfolio = (index: number) => {
    if (!window.confirm('정말 삭제하시겠습니까?')) return;
    const newPortfolio = data.portfolio.filter((_, i) => i !== index);
    updateData({ portfolio: newPortfolio });
  };

  // --- STORY HANDLERS ---
  const updateStory = (index: number, field: keyof StoryItem, value: any) => {
    const newStory = [...data.story];
    // @ts-ignore
    newStory[index] = { ...newStory[index], [field]: value };
    updateData({ story: newStory });
  };

  const addStory = () => {
    const newItem: StoryItem = {
      id: Date.now(),
      category: '카테고리',
      title: '새로운 스토리',
      description: '내용을 입력해주세요.',
      date: new Date().toLocaleDateString(),
      views: 0,
      imageUrl: 'https://via.placeholder.com/600x400'
    };
    updateData({ story: [newItem, ...data.story] });
  };

  const deleteStory = (index: number) => {
    if (!window.confirm('정말 삭제하시겠습니까?')) return;
    const newStory = data.story.filter((_, i) => i !== index);
    updateData({ story: newStory });
  };

  // --- CONTACT HANDLERS ---
  const updateContact = (field: string, value: string) => {
    updateData({ contact: { ...data.contact, [field]: value } });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-dodam-dark text-slate-900 dark:text-slate-100">
      {/* Admin Header */}
      <header className="bg-white dark:bg-slate-800 shadow-sm sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon name="admin_panel_settings" className="text-dodam-blue text-2xl" />
            <h1 className="font-bold text-lg">관리자 대시보드</h1>
          </div>
          <div className="flex gap-4">
             <button onClick={() => navigate('/')} className="text-slate-500 hover:text-dodam-blue text-sm font-medium">
              앱으로 이동
            </button>
            <button onClick={handleLogout} className="text-red-500 hover:text-red-600 text-sm font-medium">
              로그아웃
            </button>
          </div>
        </div>
        {/* Tabs */}
        <div className="max-w-5xl mx-auto px-4 flex overflow-x-auto scrollbar-hide border-t border-slate-100 dark:border-slate-700">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab.id 
                  ? 'border-dodam-blue text-dodam-blue' 
                  : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-4 pb-20">
        
        {/* HOME TAB */}
        {activeTab === 'home' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-bold mb-4 border-b border-slate-100 dark:border-slate-700 pb-2">메인 배너 (Hero)</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1 text-slate-500">메인 타이틀</label>
                  <textarea 
                    value={data.home.hero.title}
                    onChange={(e) => handleHomeChange('hero', e.target.value, 'title')}
                    className="w-full rounded border-slate-300 dark:bg-slate-700 dark:border-slate-600 p-2"
                    rows={2}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-slate-500">서브 타이틀</label>
                  <input 
                    type="text" 
                    value={data.home.hero.subtitle}
                    onChange={(e) => handleHomeChange('hero', e.target.value, 'subtitle')}
                    className="w-full rounded border-slate-300 dark:bg-slate-700 dark:border-slate-600 p-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-slate-500">배경 이미지</label>
                  <div className="flex flex-col gap-2">
                    <div className="flex gap-2">
                        <input 
                        type="text" 
                        value={data.home.hero.imageUrl}
                        onChange={(e) => handleHomeChange('hero', e.target.value, 'imageUrl')}
                        className="flex-1 rounded border-slate-300 dark:bg-slate-700 dark:border-slate-600 p-2 text-sm"
                        placeholder="이미지 URL"
                        />
                         <div className="w-16 h-10 bg-slate-200 rounded overflow-hidden shrink-0">
                            <img src={data.home.hero.imageUrl} className="w-full h-full object-cover" alt="hero" />
                        </div>
                    </div>
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, (url) => handleHomeChange('hero', url, 'imageUrl'))}
                      className="text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 dark:file:bg-slate-700 dark:file:text-slate-200"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-4 border-b border-slate-100 dark:border-slate-700 pb-2">
                <h3 className="text-lg font-bold">주요 서비스</h3>
                <button onClick={addService} className="text-sm bg-dodam-blue text-white px-3 py-1.5 rounded-lg hover:bg-blue-600">
                    + 서비스 추가
                </button>
              </div>
              <div className="space-y-6">
                {data.home.services.map((service, idx) => (
                  <div key={idx} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 relative group">
                    <button 
                        onClick={() => deleteService(idx)}
                        className="absolute top-2 right-2 text-slate-400 hover:text-red-500 p-1"
                        title="삭제"
                    >
                        <Icon name="delete" />
                    </button>
                    <h4 className="text-xs font-bold text-slate-400 mb-2">서비스 {idx + 1}</h4>
                    <div className="space-y-2">
                      <input 
                        type="text" 
                        value={service.title}
                        onChange={(e) => updateService(idx, 'title', e.target.value)}
                        className="w-full rounded border-slate-300 dark:bg-slate-700 dark:border-slate-600 p-2 font-bold"
                        placeholder="서비스 제목"
                      />
                      <textarea 
                        value={service.desc}
                        onChange={(e) => updateService(idx, 'desc', e.target.value)}
                        className="w-full rounded border-slate-300 dark:bg-slate-700 dark:border-slate-600 p-2 text-sm"
                        rows={2}
                        placeholder="서비스 설명"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SOCIAL TAB */}
        {activeTab === 'social' && (
          <div className="space-y-6">
             <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
                <div className="flex justify-between items-center mb-4 border-b border-slate-100 dark:border-slate-700 pb-2">
                    <h3 className="text-lg font-bold">소셜 링크 관리</h3>
                    <button onClick={addSocial} className="text-sm bg-dodam-blue text-white px-3 py-1.5 rounded-lg hover:bg-blue-600">
                        + 채널 추가
                    </button>
                </div>
              <div className="space-y-6">
                {data.social.map((link, idx) => (
                  <div key={link.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 relative">
                    <button 
                        onClick={() => deleteSocial(idx)}
                        className="absolute top-2 right-2 text-slate-400 hover:text-red-500 p-1"
                        title="삭제"
                    >
                        <Icon name="delete" />
                    </button>
                    <div className="flex gap-4 items-start">
                        <div className="w-16 h-16 bg-slate-100 rounded-lg overflow-hidden shrink-0 border dark:border-slate-600 flex items-center justify-center">
                            <img src={link.iconUrl} className="w-10 h-10 object-contain" alt="icon"/>
                        </div>
                        <div className="flex-1 space-y-3 pr-8">
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-medium text-slate-500 mb-1">제목</label>
                                    <input 
                                        type="text" 
                                        value={link.title}
                                        onChange={(e) => updateSocial(idx, 'title', e.target.value)}
                                        className="w-full rounded border-slate-300 dark:bg-slate-700 dark:border-slate-600 p-2"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-slate-500 mb-1">부제목</label>
                                    <input 
                                        type="text" 
                                        value={link.subtitle}
                                        onChange={(e) => updateSocial(idx, 'subtitle', e.target.value)}
                                        className="w-full rounded border-slate-300 dark:bg-slate-700 dark:border-slate-600 p-2"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-slate-500 mb-1">아이콘 URL / 업로드</label>
                                <div className="flex flex-col gap-2">
                                    <input 
                                        type="text" 
                                        value={link.iconUrl}
                                        onChange={(e) => updateSocial(idx, 'iconUrl', e.target.value)}
                                        className="w-full rounded border-slate-300 dark:bg-slate-700 dark:border-slate-600 p-2 text-xs text-slate-500"
                                    />
                                    <input 
                                      type="file" 
                                      accept="image/*"
                                      onChange={(e) => handleImageUpload(e, (url) => updateSocial(idx, 'iconUrl', url))}
                                      className="text-xs text-slate-500"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-slate-500 mb-1">링크 URL</label>
                                <input 
                                    type="text" 
                                    value={link.url}
                                    onChange={(e) => updateSocial(idx, 'url', e.target.value)}
                                    className="w-full rounded border-slate-300 dark:bg-slate-700 dark:border-slate-600 p-2 text-sm"
                                />
                            </div>
                        </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PORTFOLIO TAB */}
        {activeTab === 'portfolio' && (
            <div className="space-y-6">
                <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
                    <div className="flex justify-between items-center mb-4 border-b border-slate-100 dark:border-slate-700 pb-2">
                        <h3 className="text-lg font-bold">포트폴리오 관리</h3>
                        <button onClick={addPortfolio} className="text-sm bg-dodam-blue text-white px-3 py-1.5 rounded-lg hover:bg-blue-600">
                            + 프로젝트 추가
                        </button>
                    </div>
                    <div className="grid gap-6">
                        {data.portfolio.map((item, idx) => (
                            <div key={item.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 relative">
                                <button 
                                    onClick={() => deletePortfolio(idx)}
                                    className="absolute top-2 right-2 text-slate-400 hover:text-red-500 p-1 z-10"
                                    title="삭제"
                                >
                                    <Icon name="delete" />
                                </button>
                                <div className="flex flex-col md:flex-row gap-4">
                                    <div className="w-full md:w-48 shrink-0 space-y-2">
                                         <div className="h-32 bg-slate-200 rounded-lg overflow-hidden">
                                            <img src={item.imageUrl} className="w-full h-full object-cover" alt="preview"/>
                                         </div>
                                         <input 
                                            type="file" 
                                            accept="image/*"
                                            onChange={(e) => handleImageUpload(e, (url) => updatePortfolio(idx, 'imageUrl', url))}
                                            className="w-full text-xs text-slate-500"
                                        />
                                    </div>
                                    <div className="flex-1 space-y-3 pr-6">
                                        <div className="grid grid-cols-2 gap-3">
                                            <div>
                                                <label className="block text-xs font-medium text-slate-500 mb-1">제목</label>
                                                <input type="text" value={item.title} onChange={(e) => updatePortfolio(idx, 'title', e.target.value)} className="w-full rounded border-slate-300 dark:bg-slate-700 dark:border-slate-600 p-2 text-sm" />
                                            </div>
                                             <div>
                                                <label className="block text-xs font-medium text-slate-500 mb-1">태그 (필터)</label>
                                                <input type="text" value={item.tag} onChange={(e) => updatePortfolio(idx, 'tag', e.target.value)} className="w-full rounded border-slate-300 dark:bg-slate-700 dark:border-slate-600 p-2 text-sm" placeholder="예: 모던, 클래식" />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-slate-500 mb-1">부제목</label>
                                            <input type="text" value={item.subtitle} onChange={(e) => updatePortfolio(idx, 'subtitle', e.target.value)} className="w-full rounded border-slate-300 dark:bg-slate-700 dark:border-slate-600 p-2 text-sm" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-slate-500 mb-1">설명</label>
                                            <textarea value={item.description} onChange={(e) => updatePortfolio(idx, 'description', e.target.value)} className="w-full rounded border-slate-300 dark:bg-slate-700 dark:border-slate-600 p-2 text-sm" rows={2} />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-slate-500 mb-1">이미지 URL (직접 입력)</label>
                                            <input type="text" value={item.imageUrl} onChange={(e) => updatePortfolio(idx, 'imageUrl', e.target.value)} className="w-full rounded border-slate-300 dark:bg-slate-700 dark:border-slate-600 p-2 text-xs text-slate-500" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        )}

        {/* STORY TAB */}
        {activeTab === 'story' && (
            <div className="space-y-6">
                <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
                    <div className="flex justify-between items-center mb-4 border-b border-slate-100 dark:border-slate-700 pb-2">
                        <h3 className="text-lg font-bold">스토리 관리</h3>
                        <button onClick={addStory} className="text-sm bg-dodam-blue text-white px-3 py-1.5 rounded-lg hover:bg-blue-600">
                            + 스토리 추가
                        </button>
                    </div>
                    <div className="grid gap-6">
                        {data.story.map((item, idx) => (
                            <div key={item.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 relative">
                                <button 
                                    onClick={() => deleteStory(idx)}
                                    className="absolute top-2 right-2 text-slate-400 hover:text-red-500 p-1 z-10"
                                    title="삭제"
                                >
                                    <Icon name="delete" />
                                </button>
                                <div className="flex flex-col md:flex-row gap-4">
                                    <div className="w-full md:w-48 shrink-0 space-y-2">
                                         <div className="h-32 bg-slate-200 rounded-lg overflow-hidden">
                                            <img src={item.imageUrl} className="w-full h-full object-cover" alt="preview"/>
                                         </div>
                                         <input 
                                            type="file" 
                                            accept="image/*"
                                            onChange={(e) => handleImageUpload(e, (url) => updateStory(idx, 'imageUrl', url))}
                                            className="w-full text-xs text-slate-500"
                                        />
                                    </div>
                                    <div className="flex-1 space-y-3 pr-6">
                                        <div>
                                            <label className="block text-xs font-medium text-slate-500 mb-1">카테고리</label>
                                            <input type="text" value={item.category} onChange={(e) => updateStory(idx, 'category', e.target.value)} className="w-full rounded border-slate-300 dark:bg-slate-700 dark:border-slate-600 p-2 text-sm" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-slate-500 mb-1">제목</label>
                                            <input type="text" value={item.title} onChange={(e) => updateStory(idx, 'title', e.target.value)} className="w-full rounded border-slate-300 dark:bg-slate-700 dark:border-slate-600 p-2 text-sm" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-slate-500 mb-1">내용</label>
                                            <textarea value={item.description} onChange={(e) => updateStory(idx, 'description', e.target.value)} className="w-full rounded border-slate-300 dark:bg-slate-700 dark:border-slate-600 p-2 text-sm" rows={2} />
                                        </div>
                                        <div className="grid grid-cols-2 gap-3">
                                            <div>
                                                <label className="block text-xs font-medium text-slate-500 mb-1">날짜</label>
                                                <input type="text" value={item.date} onChange={(e) => updateStory(idx, 'date', e.target.value)} className="w-full rounded border-slate-300 dark:bg-slate-700 dark:border-slate-600 p-2 text-sm" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-medium text-slate-500 mb-1">이미지 URL</label>
                                                <input type="text" value={item.imageUrl} onChange={(e) => updateStory(idx, 'imageUrl', e.target.value)} className="w-full rounded border-slate-300 dark:bg-slate-700 dark:border-slate-600 p-2 text-xs text-slate-500" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        )}

        {/* CONTACT TAB */}
        {activeTab === 'contact' && (
           <div className="space-y-6">
             <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm">
               <h3 className="text-lg font-bold mb-4 border-b border-slate-100 dark:border-slate-700 pb-2">연락처 정보</h3>
               <div className="space-y-4">
                 <div>
                   <label className="block text-sm font-medium mb-1 text-slate-500">전화번호</label>
                   <input 
                     type="text" 
                     value={data.contact.phone}
                     onChange={(e) => updateContact('phone', e.target.value)}
                     className="w-full rounded border-slate-300 dark:bg-slate-700 dark:border-slate-600 p-2"
                   />
                 </div>
                 <div>
                   <label className="block text-sm font-medium mb-1 text-slate-500">이메일</label>
                   <input 
                     type="text" 
                     value={data.contact.email}
                     onChange={(e) => updateContact('email', e.target.value)}
                     className="w-full rounded border-slate-300 dark:bg-slate-700 dark:border-slate-600 p-2"
                   />
                 </div>
                 <div>
                   <label className="block text-sm font-medium mb-1 text-slate-500">주소</label>
                   <input 
                     type="text" 
                     value={data.contact.address}
                     onChange={(e) => updateContact('address', e.target.value)}
                     className="w-full rounded border-slate-300 dark:bg-slate-700 dark:border-slate-600 p-2"
                   />
                 </div>
                 <div>
                   <label className="block text-sm font-medium mb-1 text-slate-500">운영 시간</label>
                   <input 
                     type="text" 
                     value={data.contact.addressSub}
                     onChange={(e) => updateContact('addressSub', e.target.value)}
                     className="w-full rounded border-slate-300 dark:bg-slate-700 dark:border-slate-600 p-2"
                   />
                 </div>
               </div>
             </div>
           </div>
        )}

        <div className="mt-8 text-center">
            <button onClick={() => {
                if(window.confirm('모든 데이터가 초기 상태로 돌아갑니다. 계속하시겠습니까?')) {
                    resetData();
                }
            }} className="text-sm text-red-400 underline hover:text-red-500">
                모든 데이터 초기화
            </button>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
