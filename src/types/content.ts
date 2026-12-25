export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  caption?: string;
}

export interface CompanyProfile {
  name: string;
  legalName?: string;
  description?: string;
  establishedYear?: number;
}

export interface NavigationItem {
  id: string;
  label: string;
  href: string;
}

export interface HeroAction {
  label: string;
  targetSectionId: string;
}

export interface HeroContent {
  eyebrow?: string;
  heading?: string;
  description?: string;
  image?: ImageAsset;
  primaryAction?: HeroAction;
}

export interface AboutContent {
  heading?: string;
  paragraphs: readonly string[];
  image?: ImageAsset;
}

export interface Service {
  id: string;
  title: string;
  description?: string;
  image?: ImageAsset;
}

export interface Facility {
  id: string;
  name: string;
  description?: string;
  image?: ImageAsset;
}

export interface Strength {
  id: string;
  title: string;
  description?: string;
}

export interface Project {
  id: string;
  title: string;
  location?: string;
  year?: number;
  description?: string;
  image?: ImageAsset;
}

export interface CommitmentItem {
  id: string;
  title: string;
  description?: string;
}

export interface HseMetric {
  id: string;
  label: string;
  value: string;
}

export interface CommitmentContent {
  heading?: string;
  summary?: string;
  items: readonly CommitmentItem[];
  metrics: readonly HseMetric[];
}

export interface Client {
  id: string;
  name: string;
  logo?: ImageAsset;
}

export interface Certification {
  id: string;
  name: string;
  issuer?: string;
  description?: string;
  image?: ImageAsset;
}

export interface NewsItem {
  id: string;
  title: string;
  publishedAt?: string;
  summary?: string;
  image?: ImageAsset;
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
}

export interface ContactInfo {
  email?: string;
  phone?: string;
  address?: string;
  socialLinks: readonly SocialLink[];
}
