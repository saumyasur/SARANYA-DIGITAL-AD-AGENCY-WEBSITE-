export type Language = 'en' | 'bn';

export type PortfolioCategory =
  | 'poster-designs'
  | 'promotional-reels'
  | 'video-advertisements'
  | 'social-media-campaigns';

export interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  mediaType: 'image' | 'video';
  mediaUrl: string;
  description: string;
  createdAt: string;
}

export interface EnquiryItem {
  id: string;
  customerName: string;
  businessName: string;
  mobileNumber: string;
  service: string;
  message: string;
  language: Language;
  createdAt: string;
}

export interface BrandConfig {
  hasCustomLogo: boolean;
  logoUrl: string | null;
  updatedAt: string;
}
