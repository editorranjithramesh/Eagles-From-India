
export type Platform = 'youtube' | 'instagram' | 'facebook';

export type ServiceCategory = 'Editor' | 'Camera' | 'SEO' | 'Social Media Handler';

export interface ServiceProvider {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  category: ServiceCategory;
  platforms: Platform[];
  yearsExperience: number;
  softwareKnowledge?: string; // For Editors
  applicationKnowledge?: string; // For SEO/Social
  pricing: {
    baseRate: number; // In INR
    cameraPerHour?: number;
    editRates?: {
      shortest?: number;
      '1-3m'?: number;
      '5-10m'?: number;
      '10-30m'?: number;
      '30-60m'?: number;
    };
    seoPerContent?: number;
    socialHandlingPerMonth?: number;
  };
  details: string;
  isApproved: boolean;
}

export interface QuoteRequirements {
  videoLength: string;
  needPromo: boolean;
  promoLength: string;
  shortsPerDay: number;
  postingPreference: 'we_post' | 'you_post';
}

export interface Coupon {
  code: string;
  discountPercentage: number;
}

export type UserRole = 'client' | 'provider' | 'admin' | null;
export type ClientView = 'landing' | 'team_builder' | 'success';

// Add missing types for social channel analysis
export interface ChannelSource {
  title: string;
  uri: string;
}

export interface ChannelStats {
  channelName: string;
  subscriberCount: string;
  videoCount?: string;
  avgEngagementRate?: string;
  description?: string;
  seoScore: number;
  category?: string;
  topPerformingVideos?: Array<{ title: string; views: string }>;
  tags?: string[];
  sources: ChannelSource[];
  platform: Platform;
}
