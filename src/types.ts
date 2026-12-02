export type Language = 'tr' | 'en';
export type Theme = 'light' | 'dark';
export type TabId = 'overview' | 'running' | 'apps' | 'blog';

export interface LocalizedText {
  tr: string;
  en: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  school: string;
  period: string;
}

export interface ProfileData {
  fullName: string;
  kickerTr: string;
  kickerEn: string;
  headlineTr: string;
  headlineEn: string;
  bio1Tr: string;
  bio2Tr: string;
  bio1En: string;
  bio2En: string;
  linkedinUrl: string;
  customPhotoDataUrl: string | null;
  experiences: ExperienceItem[];
  education: EducationItem[];
}

export interface MarathonRecord {
  id: string;
  name: LocalizedText;
  location: LocalizedText;
  date: LocalizedText;
  distanceLabel: LocalizedText;
  category: 'marathon' | 'ultra';
  metricTitle: LocalizedText;
  metricValue: LocalizedText;
  detailTitle: LocalizedText;
  detailValue: LocalizedText;
  note: LocalizedText;
}

export interface TrainingNote {
  id: string;
  weekLabel: string;
  dateRange: string;
  distanceKm: number;
  avgPace: string;
  keySession: string;
  summary: string;
  isCustom?: boolean;
}

export interface PrivacySection {
  heading: LocalizedText;
  body: LocalizedText;
}

export interface FeaturePillar {
  title: LocalizedText;
  detail: LocalizedText;
}

export interface MobileApp {
  id: 'splitandtravel' | 'myrunningassistant';
  name: string;
  platform: string;
  category: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  showcaseLead: LocalizedText;
  highlights: {
    tr: string[];
    en: string[];
  };
  pillars: FeaturePillar[];
  imagePath: string;
  privacyUpdated: LocalizedText;
  privacySections: PrivacySection[];
}

export interface BlogPost {
  id: string;
  title: string;
  category: 'Engineering' | 'Running' | 'Product';
  date: string;
  readTimeMin: number;
  excerpt: string;
  content: string[];
  isCustom?: boolean;
  localized?: {
    tr: {
      title: string;
      date: string;
      excerpt: string;
      content: string[];
    };
    en: {
      title: string;
      date: string;
      excerpt: string;
      content: string[];
    };
  };
}
