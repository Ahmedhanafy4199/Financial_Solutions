export interface ServiceItem {
  id: string;
  title: string;
  category: 'accounting' | 'audit' | 'tax' | 'formation' | 'advisory';
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  features: string[];
  benefits: string[];
}

export interface CompanyTypeInfo {
  id: string;
  name: string;
  minPartners: string;
  minCapital: string;
  liability: string;
  timeframe: string;
  bestFor: string;
  requirements: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  company: string;
  text: string;
  rating: number;
}

export interface SocialLinkItem {
  id: 'facebook' | 'instagram' | 'linkedin' | 'tiktok' | 'google';
  name: string;
  url: string;
  ariaLabel: string;
}
