
import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppData, PortfolioItem, StoryItem, SocialLink } from '../types';

// Initial Data with requested changes (Facebook -> Kakao)
const INITIAL_DATA: AppData = {
  home: {
    hero: {
      title: '편안하고 아름다운 공간,\n도담이 만듭니다',
      subtitle: '당신의 일상을 바꾸는 프리미엄 욕실 인테리어 솔루션',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBeG9K7TEcYYHHiCDAl3QZDxSQvAlmmXuhFXxU-S32wyaIz3bVQT0m0ku6TiiojZtLiLILuvbZbh-Q70Rg7BxRdfxnOuylWR8sczgQdY3eZg7Ad-imLNkNaUfGCNwWmIx_QQlSWh4lCwUS1NDtCt9O460SUZNmxf-fdZ2q4RLpJmnfQTRPXkaj_x4n_p0DA6CRIBVFzGUMR-EtIaRiE7mA5D6mGyKnS_q-fqnZcvcquc18FjWD9lr4wSPOp4vyApMnq_vclDgIlX3I'
    },
    services: [
      { title: '전체 욕실 리모델링', desc: '상담부터 디자인, 시공, 사후관리까지 원스톱으로 제공하는 토탈 인테리어 서비스입니다. 고객님의 꿈의 욕실을 완벽하게 구현해 드립니다.' },
      { title: '부분 시공 및 교체', desc: '타일, 도기, 수전, 욕조, 샤워부스 등 특정 부분만 교체하거나 시공하여 합리적인 비용으로 새로운 분위기를 연출할 수 있습니다.' },
      { title: '맞춤 디자인 컨설팅', desc: '전문 디자이너가 고객의 라이프스타일과 취향을 반영하여 최적의 공간 디자인, 자재, 컬러 등을 제안하는 1:1 맞춤 컨설팅을 제공합니다.' }
    ]
  },
  social: [
    {
      id: 'insta',
      title: "인스타그램",
      subtitle: "#감성욕실 #시공사례",
      iconUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBk7-w0UXWl7tCDgx_xtMF1pvcjBzFctmT0Zs0CyIcV5FeI8MKI2REh_3lZuPWVdr_qQRkp0jE0zHqLZ_fPgdm63f-GpAMl05IbxB0_sAPccHVxGA7oA-2cgAgsJ__eq-xM5foRWCLNgPG7B8eMlpvSOtn2oBzbH7mk9lkzsiWMNNHYmJ-FLe3PzURK7n0YmPDH806bxVwssdDKgkHzsxdlEiwhlmhJfrw8c5gT1C4IN9V75Z8Z7yUkUNcwLbMCtby2QEqwAJgj54Q",
      url: "#"
    },
    {
      id: 'kakao',
      title: "카카오톡 채널",
      subtitle: "실시간 상담 및 예약",
      iconUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e3/KakaoTalk_logo.svg", 
      url: "#"
    },
    {
      id: 'blog',
      title: "블로그",
      subtitle: "상세한 인테리어 정보",
      iconUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCUa3QwAIjk6IQKsjws3N4wkR2kZcWnitD2Ywl9_2lFuBRX2WkP0TLpFQBEAFMN5v534YXZ6Oa8oIY0wKAiCEGvLN3fRnbl8Lr_kiVg_aKl7Yyb8eohhdsq8eGoC0sLxjVvkZgQJHCzkOs_Nt8Co_G3cE_jDymm4Ipkk6-C8RDPn5N7yKuCZvUpE8kyGQPUWZShrlS-zx6d-2Hz_x7xuBklVgx9RG5YRWnSo0ank554fcLmp9TO27uuqCNpS688zlwJtoqMMfPoPpY",
      url: "#"
    }
  ],
  portfolio: [
    {
      id: '1',
      title: '화이트톤 미니멀 호텔식 욕실',
      subtitle: '24평 아파트, 모던 스타일',
      description: '깨끗하고 정돈된 느낌을 주는 화이트 타일과 모던한 수전으로 완성된 호텔 스타일의 욕실입니다. 컴팩트한 공간을 넓어 보이게 하는 디자인이 특징입니다.',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDDU_KLNKtV7vbOUttqeyAq8RFTbTgzxWGXdS2QGnnNuOQ2VwtUpqHBwdGm8HHOp8n05E2zvUW6LuZWr8fDWAIhziaM87JgKqOP9pA76Ej3zgUatVcdAaLNGQHM25df1JefOcSsJMs9zSrVeCyxe4f8HzP3LM5gEZHjAV9j4rFuxUuj4fnWrbUlQ5q3Q71tJDoUty_TMa7AhIOrZdeArRMuGUWN7Vq0yXdDhVPfxeMmDk3SOEyY1lo8Y4tBbJj3l6kjZnPeyvriOiA',
      category: '모던',
      tag: '모던'
    },
    {
      id: '2',
      title: '강남 자이 내추럴 우드 욕실',
      subtitle: '34평 아파트, 내추럴 스타일',
      description: '따뜻한 우드 소재와 차분한 톤의 타일이 어우러져 편안하고 아늑한 분위기를 연출합니다. 자연의 감성을 담은 힐링 공간입니다.',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA5dOUfLgdGmskLsBGQIPeG2XoZDhO_mQYX_p31AHcNTjZZ1fcjtHY6NAOoKU3Kn4MuGR5mr1FVFuEa41XYgQQ-tTELwQkyYdXCYKD-0o14dAxRmvEp8yLwjtGITDKMtbmcxsL2WYI-mR3lVSZ9gyemYoE5wRyIO_sVfZyZnCmXdr27RMXi_7H277n3ARHfLuaBp7E2zkcVCw2RaW3f7dvIXBxVVWd2uN2bSE1NmfxV991POw4htaZrI6-DSS7Mwb7JF0LXl8nDY3c',
      category: '내추럴',
      tag: '내추럴'
    },
    {
      id: '3',
      title: '클래식 무드의 골드 포인트 욕실',
      subtitle: '45평 빌라, 클래식 스타일',
      description: '고급스러운 대리석과 은은한 골드 포인트가 조화를 이루어 우아하고 클래식한 분위기를 자아냅니다. 시간이 지나도 변치 않는 품격을 선사합니다.',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNlt9MN9kZb4FSGl-c4NZDEzJy4XKTjB-HmVBCQMxZ89NBnUGjK5DWqXi3mgqUQqjy6_OHtSXIPgBoZHAOwcVVF6j37Iw5LhEK5fvc7Ud93kKJ43QeBzKJc3lreaylQLFTCGCHOKAoTF3Aud13JTJw0bZg7EAMFWVATdsTyaKwX0ga17p2d1Do9xmQEERwr4kgJiWIXb6P2aZLwbAPJg5ye_6WbEXdp3fsQsx6Nia4wAwa5R2gu8XyGARqm5Wl9WEKyVqFye8YQ8Y',
      category: '클래식',
      tag: '클래식'
    },
    {
      id: '4',
      title: '모던 그레이 톤의 건식 욕실',
      subtitle: '32평 아파트, 모던 스타일',
      description: '세련된 그레이 톤 타일로 마감하여 시크하고 도시적인 느낌을 주는 건식 욕실입니다. 실용성과 디자인을 모두 만족시키는 공간입니다.',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBhLTpElGzcf2y2bqc8mDCN63rAqV70FU0LaYdMiTwSBdFBWr8C-6vX6_HYe9LDqFwT54310RH9912nYPefWQ44Jn1TBmHup8YHyLvRytbVYWTlqEkuCuDQdK_Ge0tLBVplXfbP5SZ-5shtd0Vb_-I96bm5NMR-0ZZrCgczM-w6kT5RkDdPpjq2uZmi16K5lzNTlVigOdaToFx0vvnJ2Q8ivUZt-EKOHmo28uinMmtzmxR9ufhW_ZWXXxqIkKAb0D4Rktw7TItD944',
      category: '모던',
      tag: '모던'
    }
  ],
  story: [
    {
      id: 1,
      category: '디자인 트렌드',
      title: '2024년 욕실 타일 트렌드, 도담이 알려드려요!',
      description: '올해 가장 인기 있는 욕실 타일 디자인과 소재를 만나보세요. 미니멀리즘부터 과감한 패턴까지...',
      date: '2024. 07. 26.',
      views: 1234,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCiEeQhnMWYrbSSdN4s3sP3T9mIwKbEG0xrEBK_pYLETuQt1rsrwpZWbppdhS80l7Gt9Az80Ug7sgRPPVXr4p9JVHCX2hQ1VcGtC-xe6G3NODZM-Ol9qCQMI9_8RauUqP2Uj6Z5YjniVktVpKQlsbfaNAkEcsNQv-RXHYPTXxaEYYa7IEL2klqRn-zxL_OPIFM7UDJYklG9RxFed2dWI6YJyIkW-IxE8sEC3fSG4tcQyy6e8fJSwePq52wq7r-zulTmQfiYURrD4Ik'
    },
    {
      id: 2,
      category: '도담 소식',
      title: '도담 인테리어, 새로운 쇼룸 오픈!',
      description: '도담 인테리어의 새로운 쇼룸이 문을 엽니다. 최신 디자인 트렌드를 직접 경험하고 전문가와 상담하세요.',
      date: '2024. 07. 22.',
      views: 560,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCiesp-CgDXF0Rr5SLDeWHFsIhuBlLND-T29YuUKyDNRtppjEpOOdMfltPlnSJz5RnzTteYsyYn9_JZKAoWjLDV_FAACISL_l2SAxDnrNGvi4HPVdblY1BGje3jnZZCH1M9pe5YCkvWj9IVxLfioJcO-NtWdtJ4zdW2BWvu-9Ijj0bo58al27BFUzKFMVS8Dv3ARhdzAq66TDOk8Wh5galaMKM0ni_yKkQu9kaPdgEPXmQOYsPVTaUMZsP-bwe2pM5r4cKn0P3foiA'
    },
    {
      id: 3,
      category: '인테리어 팁',
      title: '좁은 화장실을 위한 수납 아이디어',
      description: '공간은 작아도 수납은 최대로! 도담과 함께 좁은 화장실을 더 넓고 효율적으로 사용하는 실용적인 팁을 공유합니다.',
      date: '2024. 07. 18.',
      views: 987,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5m9LpBPnv9EQycpEq1ACs1L1x26Ap67jHuj5V8eLu7tcGjd4_CHRASML_D6tJJj4uTEy-tixeUJB5muDFiy8YEvJ7cr7whzz1VQmuXgxDg-9MRzU-cA5qKZPCv-EYqflI6Lmv03jMVAnvfVEdfVxVHo2MOkbI5sRwO6rzmgBGZa7qvDchKcDo3lU03vu7WCndo8ddqVDpuxSfOPJBdMuKOA6yv6rP0kClv5imTJHiMUN195XiOsSyAxEUaM0qu2vochE32TDK7dc'
    }
  ],
  contact: {
    phone: '010-9118-9315',
    email: 'inco_knit@gmail.com',
    address: '서울시 광진구 뚝섬로 36길 69',
    addressSub: '평일 09:00 - 18:00'
  }
};

interface DataContextType {
  data: AppData;
  updateData: (newData: Partial<AppData>) => void;
  resetData: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<AppData>(() => {
    const saved = localStorage.getItem('dodam_app_data');
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });

  useEffect(() => {
    localStorage.setItem('dodam_app_data', JSON.stringify(data));
  }, [data]);

  const updateData = (newData: Partial<AppData>) => {
    setData(prev => ({ ...prev, ...newData }));
  };

  const resetData = () => {
    setData(INITIAL_DATA);
  };

  return (
    <DataContext.Provider value={{ data, updateData, resetData }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
