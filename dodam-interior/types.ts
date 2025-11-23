
export interface PortfolioItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  category: string;
  tag: string;
}

export interface StoryItem {
  id: number;
  category: string;
  title: string;
  description: string;
  date: string;
  views: number;
  imageUrl: string;
}

export interface SocialLink {
  id: string;
  title: string;
  subtitle: string;
  iconUrl: string;
  url: string;
}

export interface ServiceItem {
  title: string;
  desc: string;
}

export interface HeroSection {
  title: string;
  subtitle: string;
  imageUrl: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  addressSub: string;
}

export interface AppData {
  home: {
    hero: HeroSection;
    services: ServiceItem[];
  };
  social: SocialLink[];
  portfolio: PortfolioItem[];
  story: StoryItem[];
  contact: ContactInfo;
}
