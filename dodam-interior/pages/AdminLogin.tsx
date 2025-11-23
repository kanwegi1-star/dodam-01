
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from '../components/Icon';

const AdminLogin: React.FC = () => {
  const navigate = useNavigate();
  const [id, setId] = useState('');
  const [pw, setPw] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (id === 'admin' && pw === '^^0118') {
      localStorage.setItem('isAdmin', 'true');
      navigate('/admin/dashboard');
    } else {
      setError('아이디 또는 비밀번호가 올바르지 않습니다.');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 dark:bg-dodam-dark p-4">
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-800 p-8 shadow-lg">
        <div className="mb-6 text-center">
          <Icon name="admin_panel_settings" className="text-4xl text-dodam-blue mb-2" />
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">관리자 로그인</h1>
        </div>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">아이디</label>
            <input 
              type="text" 
              value={id}
              onChange={(e) => setId(e.target.value)}
              className="w-full rounded-lg border-slate-300 p-3 focus:border-dodam-blue focus:ring-dodam-blue dark:bg-slate-700 dark:border-slate-600 dark:text-white"
              placeholder="admin"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">비밀번호</label>
            <input 
              type="password" 
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              className="w-full rounded-lg border-slate-300 p-3 focus:border-dodam-blue focus:ring-dodam-blue dark:bg-slate-700 dark:border-slate-600 dark:text-white"
              placeholder="****"
            />
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button 
            type="submit"
            className="w-full rounded-lg bg-dodam-blue py-3 text-white font-bold hover:bg-blue-600 transition-colors"
          >
            로그인
          </button>
        </form>
        <div className="mt-4 text-center">
          <button onClick={() => navigate('/')} className="text-sm text-slate-500 hover:text-slate-700">
            홈으로 돌아가기
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
