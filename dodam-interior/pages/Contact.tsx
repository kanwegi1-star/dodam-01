
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { BottomNav } from '../components/BottomNav';
import { useData } from '../context/DataContext';

const Contact: React.FC = () => {
  const navigate = useNavigate();
  const { data } = useData();
  const { contact } = data;

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
    agreement: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('문의가 접수되었습니다. 빠르게 답변 드리겠습니다.');
    setFormData({ name: '', phone: '', message: '', agreement: false });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-[#f6f7f8] dark:bg-dodam-dark overflow-x-hidden">
      <header className="flex items-center bg-[#f6f7f8] dark:bg-dodam-dark p-4 justify-between border-b border-slate-200 dark:border-slate-800 sticky top-0 z-10">
        <button onClick={() => navigate('/')} className="text-slate-900 dark:text-slate-100">
          <Icon name="arrow_back" className="text-3xl" />
        </button>
        <h1 className="text-slate-900 dark:text-slate-100 text-lg font-bold">도담 인테리어</h1>
        <div className="w-8"></div>
      </header>

      <main className="flex-grow pb-24">
        <div className="px-4 pt-8 pb-4">
          <h1 className="text-slate-900 dark:text-slate-100 tracking-tight text-[32px] font-bold leading-tight text-left">
            문의하기
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-base font-normal leading-normal pt-2">
            궁금한 점이 있으신가요? 도담 전문가와 상담해보세요.
          </p>
        </div>

        <div className="flex flex-col gap-3 px-4 py-4">
          {[
            { icon: 'call', text: contact.phone, action: '전화걸기' },
            { icon: 'mail', text: contact.email, action: '이메일 보내기' },
            { icon: 'location_on', text: contact.address, subtext: contact.addressSub, action: '지도보기' }
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-xl min-h-14 justify-between shadow-sm border border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-4 overflow-hidden">
                <div className="text-dodam-bright-blue flex items-center justify-center rounded-full bg-blue-50 dark:bg-blue-900/20 shrink-0 size-12">
                  <Icon name={item.icon} className="text-xl" filled />
                </div>
                <div className="flex flex-col truncate">
                  <p className="text-slate-900 dark:text-slate-200 text-base font-medium leading-normal truncate">
                    {item.text}
                  </p>
                  {item.subtext && (
                    <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">{item.subtext}</p>
                  )}
                </div>
              </div>
              <button className="shrink-0 text-dodam-bright-blue text-sm font-bold leading-normal px-2 py-1 rounded hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors">
                {item.action}
              </button>
            </div>
          ))}
        </div>

        <div className="h-4"></div>

        <div className="px-4 py-4 bg-white dark:bg-slate-900 mx-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
          <h2 className="text-slate-900 dark:text-slate-100 text-xl font-bold tracking-tight pb-6">간편 상담 신청</h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2" htmlFor="name">
                이름
              </label>
              <input
                className="block w-full rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-dodam-bright-blue focus:ring-dodam-bright-blue py-3 px-4 transition-all"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="이름을 입력하세요"
                type="text"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2" htmlFor="phone">
                연락처
              </label>
              <input
                className="block w-full rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-dodam-bright-blue focus:ring-dodam-bright-blue py-3 px-4 transition-all"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="연락처를 입력하세요"
                type="tel"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2" htmlFor="message">
                문의 내용
              </label>
              <textarea
                className="block w-full rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-dodam-bright-blue focus:ring-dodam-bright-blue py-3 px-4 min-h-[120px] transition-all"
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="문의하실 내용을 자유롭게 작성해주세요."
                rows={4}
                required
              ></textarea>
            </div>
            <div className="flex items-center py-2">
              <input
                className="h-5 w-5 rounded border-slate-300 text-dodam-bright-blue focus:ring-dodam-bright-blue bg-white dark:bg-slate-800 cursor-pointer"
                id="privacy-policy"
                name="agreement"
                type="checkbox"
                checked={formData.agreement}
                onChange={(e) => setFormData(prev => ({ ...prev, agreement: e.target.checked }))}
                required
              />
              <label className="ml-3 block text-sm text-slate-600 dark:text-slate-400 cursor-pointer" htmlFor="privacy-policy">
                개인정보 수집 및 이용 동의
              </label>
              <a className="ml-auto text-sm text-dodam-bright-blue font-medium underline" href="#">자세히보기</a>
            </div>
            <div className="pt-2">
              <button
                className="w-full bg-dodam-bright-blue text-white font-bold py-4 px-4 rounded-xl hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-dodam-bright-blue shadow-lg shadow-blue-500/20 transition-all active:scale-[0.98]"
                type="submit"
              >
                상담 신청하기
              </button>
            </div>
          </form>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default Contact;
