export type ThemeMode = 'dark' | 'light';

export type AudienceMode = 'client' | 'researcher';

export type ProjectCategory =
  | 'all'
  | 'mobile'
  | 'backend'
  | 'wordpress'
  | 'edtech'
  | 'games'
  | 'tools';

export type Currency = 'RM' | 'USD';
export type DemoEmbed = 'web' | 'flutter' | 'unity' | 'playground';

export type EstimatorProjectType =
  | 'api-stripe'
  | 'store-publish'
  | 'flutter-app'
  | 'edtech-unity'
  | 'web-laravel'
  | 'bot-tool';

export type EstimatorTier = 'quick' | 'mvp' | 'full';

export type DesignReadiness = 'ready-specs' | 'need-prototype';

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  featuredInReel?: boolean;
  reelLabel?: string;
  durationBadge?: string;
  posterUrl?: string;
  loopVideoUrl?: string;
  videoUrl?: string;
  gallery?: { src: string; caption: string }[];
  visualVariant?: 'hujan' | 'betternotes' | 'appointly' | 'auto';
  primaryLanguage?: string;
  updatedAt?: string;
  stack: string[];
  problem: string;
  solution: string;
  highlights: string[];
  disclosureNote?: string;
  repoUrl?: string;
  releaseUrl?: string;
  releaseTag?: string;
  liveUrl?: string;
  liveLabel?: string;
  extraLinks?: { label: string; url: string }[];
  embedType?: DemoEmbed;
  mobileOk?: boolean;
  aiDirectedNote?: string;
}

export interface AudiencePreset {
  id: AudienceMode;
  label: string;
  headline: string;
  subcopy: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  highlightPoints: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  starterRm: number;
  starterUsd: number;
  turnaround: string;
  deliverables: string[];
  estimateType: EstimatorProjectType;
}

export interface CommercialHighlightItem {
  id: string;
  title: string;
  roleMeta: string;
  summary: string;
  stack: string[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  org: string;
  meta: string;
  detail: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  school: string;
  years: string;
}

export interface EstimatorOption {
  id: EstimatorProjectType;
  label: string;
  shortLabel: string;
  description: string;
  tiers: Record<
    EstimatorTier,
    {
      rmMin: number;
      rmMax: number;
      usdMin: number;
      usdMax: number;
      timeline: string;
      deliverableHint: string;
    }
  >;
}
