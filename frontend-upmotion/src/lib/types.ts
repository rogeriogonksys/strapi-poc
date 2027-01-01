export type MediaFormat = {
  url?: string | null;
};

export type StrapiMedia = {
  url?: string | null;
  alternativeText?: string | null;
  formats?: Record<string, MediaFormat | undefined> | null;
};

export type LinkItem = {
  id?: number;
  label: string;
  url: string;
  openInNewTab?: boolean;
};

export type HighlightItem = {
  id?: number;
  title: string;
  description?: string;
};

export type MetadataItem = {
  id?: number;
  label: string;
  value: string;
};

export type UpMotionHomepage = {
  heroTitle: string;
  heroSubtitle?: string;
  heroImage?: StrapiMedia | null;
  digitalTransformationTitle?: string;
  digitalTransformationDescription?: string;
  digitalTransformationCtaLabel?: string;
  digitalTransformationCtaHref?: string;
  digitalTransformationImage?: StrapiMedia | null;
  whatWeDoTitle?: string;
  projectsTitle?: string;
  newsTitle?: string;
  blogTitle?: string;
  careersTitle?: string;
  careersIntro?: string;
  seoTitle?: string;
  seoDescription?: string;
};

export type UpMotionAbout = {
  title: string;
  foundedLabel?: string;
  foundedYear?: string;
  brandLabel?: string;
  summary?: string;
  content?: string;
  sectors?: HighlightItem[];
  heroImage?: StrapiMedia | null;
  secondaryImage?: StrapiMedia | null;
  seoTitle?: string;
  seoDescription?: string;
};

export type UpMotionSiteSetting = {
  siteName: string;
  domain?: string;
  tagline?: string;
  logo?: StrapiMedia | null;
  favicon?: StrapiMedia | null;
  phone?: string;
  email?: string;
  address?: string;
  linkedinUrl?: string;
  contactHeadline?: string;
  contactSubtitle?: string;
  servicesOverviewTitle?: string;
  servicesOverviewDescription?: string;
  copyrightText?: string;
  headerLinks?: LinkItem[];
  footerGeneralLinks?: LinkItem[];
  footerMenuLinks?: LinkItem[];
  fundingLogosBanner?: StrapiMedia | null;
};

export type UpMotionService = {
  priority?: number;
  title: string;
  slug: string;
  shortDescription?: string;
  content?: string;
  highlightsTitle?: string;
  highlights?: HighlightItem[];
  featuredOnHome?: boolean;
  image?: StrapiMedia | null;
  seoTitle?: string;
  seoDescription?: string;
};

export type UpMotionProject = {
  priority?: number;
  title: string;
  slug: string;
  agendaName?: string;
  projectCode?: string;
  shortDescription?: string;
  description?: string;
  consortiumLeader?: string;
  coPromoters?: string;
  region?: string;
  startDate?: string;
  endDate?: string;
  investment?: string;
  euFunding?: string;
  nationalFunding?: string;
  objectives?: HighlightItem[];
  metadata?: MetadataItem[];
  coverImage?: StrapiMedia | null;
  fundingBanner?: StrapiMedia | null;
  featuredOnHome?: boolean;
  seoTitle?: string;
  seoDescription?: string;
};

export type UpMotionPost = {
  priority?: number;
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  publishedDate?: string;
  category?: string;
  featuredOnHome?: boolean;
  coverImage?: StrapiMedia | null;
  seoTitle?: string;
  seoDescription?: string;
};

export type UpMotionCareer = {
  priority?: number;
  orderNumber?: string;
  title: string;
  slug: string;
  location?: string;
  reference?: string;
  workType?: string;
  summary?: string;
  details?: string;
  active?: boolean;
};

export type UpMotionPage = {
  priority?: number;
  title: string;
  slug: string;
  subtitle?: string;
  content?: string;
  coverImage?: StrapiMedia | null;
  seoTitle?: string;
  seoDescription?: string;
};
