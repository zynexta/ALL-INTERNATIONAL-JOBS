export interface Country {
  _id: string;
  name: string;
  slug: string;
  flag: string;
  isoCode?: string;
  flagImage?: string;
  image: string;
  description: string;
  isActive: boolean;
  displayOrder: number;
  jobCount?: number;
  totalJobs?: number;
  createdAt?: string;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  icon: string;
  image?: string;
  description: string;
  isActive: boolean;
  displayOrder: number;
  jobCount?: number;
  totalJobs?: number;
  createdAt?: string;
}

export interface JobBenefits {
  accommodation?: string;
  food?: string;
  transportation?: string;
  medicalInsurance?: string;
  annualLeave?: string;
  otherBenefits?: string[];
}

export type JobStatus = 'draft' | 'published' | 'expired';

export interface Job {
  _id: string;
  title: string;
  slug: string;
  companyName: string;
  country: Country;
  city: string;
  category: Category;
  categories?: Category[];
  jobRoles?: string[];
  jobType: string;
  recruitmentType: string;
  salaryMin?: number;
  salaryMax?: number;
  salaryCurrency: string;
  salaryPeriod?: 'Monthly' | 'Daily' | 'Hourly';
  salaryDescription?: string;
  shortDescription: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  experience?: string;
  qualification?: string;
  ageMin?: number;
  ageMax?: number;
  ageLimit?: string;
  languageRequirements?: string;
  gender?: string;
  dutyHours?: string;
  vacancies?: number;
  benefits: JobBenefits;
  whatsappNumber?: string;
  posterImage?: string;
  thumbnailImage?: string;
  status: JobStatus;
  isFeatured: boolean;
  isUrgent: boolean;
  isFreeRecruitment: boolean;
  displayOrder: number;
  featuredStartDate?: string;
  featuredEndDate?: string;
  applicationDeadline?: string;
  seoTitle?: string;
  seoDescription?: string;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface HowToApplyStep {
  stepNumber: number;
  title: string;
  description: string;
  icon: string;
}

export interface WhyChooseUsItem {
  title: string;
  description: string;
  icon: string;
}

export interface WebsiteSettings {
  _id?: string;
  siteName: string;
  siteTagline: string;
  logoUrl: string;
  heroBadge: string;
  heroHeading: string;
  heroDescription: string;
  heroImage: string;
  heroTrustIndicators: string[];
  stats: {
    showJobSeekers: boolean;
    jobSeekersCount: string;
    platformLabel: string;
  };
  howToApplySteps: HowToApplyStep[];
  whyChooseUsItems: WhyChooseUsItem[];
  whatsappCtaHeading: string;
  whatsappCtaDescription: string;
  whatsappApplicationNote: string;
  contactPhone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  googleMapsEmbedUrl: string;
  footerDescription: string;
  socialLinks: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
    youtube?: string;
  };
  aboutContent: {
    intro: string;
    mission: string;
    vision: string;
    approach: string;
  };
  defaultCurrency: string;
  showExpiredJobs: boolean;
  defaultSeoTitle: string;
  defaultSeoDescription: string;
  liveStats?: {
    publishedJobsCount: number;
    activeCountriesCount: number;
  };
}

export interface ContactMessage {
  _id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'unread' | 'read' | 'resolved';
  createdAt: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'super_admin' | 'admin';
  lastLoginAt?: string;
}

export interface DashboardStats {
  counts: {
    totalJobs: number;
    publishedJobs: number;
    draftJobs: number;
    expiredJobs: number;
    featuredJobs: number;
    totalCountries: number;
    totalCategories: number;
    unreadMessages: number;
    totalMessages: number;
  };
  recentJobs: Job[];
  jobsByCountry: {
    _id: string;
    name: string;
    slug?: string;
    flag: string;
    isoCode?: string;
    flagImage?: string;
    count: number;
  }[];
}

