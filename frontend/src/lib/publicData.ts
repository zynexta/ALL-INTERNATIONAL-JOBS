import { serverFetch } from '@/lib/api';
import { Category, Country, Job, WebsiteSettings } from '@/types';

export const DEFAULT_SETTINGS: WebsiteSettings = {
  siteName: 'ALL INTERNATIONAL JOBS',
  siteTagline: 'Your Gateway to Global Career Opportunities',
  logoUrl: '/images/logo.png',
  heroBadge: 'International Recruitment',
  heroHeading: 'Your Gateway to Global Career Opportunities',
  heroDescription:
    'Explore the latest overseas job vacancies, find the right opportunity and take the next step towards your international career.',
  heroImage: '/images/hero-workforce.jpg',
  heroTrustIndicators: [
    'Verified Vacancies',
    'Regular Updates',
    'Easy Application via WhatsApp',
  ],
  stats: {
    showJobSeekers: true,
    jobSeekersCount: '10,000+',
    platformLabel: 'Trusted',
  },
  howToApplySteps: [
    {
      stepNumber: 1,
      title: 'Explore Jobs',
      description: 'Browse the latest overseas job vacancies.',
      icon: 'Search',
    },
    {
      stepNumber: 2,
      title: 'Check Details',
      description: 'Review job requirements, salary, benefits, and other information.',
      icon: 'FileCheck',
    },
    {
      stepNumber: 3,
      title: 'Send Your Documents',
      description:
        'Send your CV, licence copy, full-size photo, and passport copy in a single PDF through WhatsApp.',
      icon: 'Send',
    },
  ],
  whyChooseUsItems: [
    {
      title: 'Regular Vacancy Updates',
      description: 'Fresh overseas openings added and reviewed consistently.',
      icon: 'RefreshCw',
    },
    {
      title: 'Multiple International Destinations',
      description: 'Opportunities across Saudi Arabia, UAE, Qatar, Kuwait, Oman, and Bahrain.',
      icon: 'Globe',
    },
    {
      title: 'Easy WhatsApp Application',
      description: 'Submit your documents directly via WhatsApp with zero complicated portals.',
      icon: 'MessageCircle',
    },
    {
      title: 'Clear Job Information',
      description: 'Transparent salary, duty hours, accommodation, and benefit breakdowns.',
      icon: 'ClipboardList',
    },
    {
      title: 'Dedicated Recruitment Support',
      description: 'Guided assistance from initial application through mobilization.',
      icon: 'Headphones',
    },
    {
      title: 'Simple Application Process',
      description: 'Three straightforward steps to connect with international employers.',
      icon: 'CheckCircle2',
    },
  ],
  whatsappCtaHeading: 'Apply Now via WhatsApp',
  whatsappCtaDescription:
    'Ready for your next international career opportunity? Explore vacancies and send your documents through WhatsApp.',
  whatsappApplicationNote:
    'Send your CV, licence copy, full-size photo, and passport copy in a single PDF through WhatsApp.',
  contactPhone: '+91 8301067734',
  whatsappNumber: '8301067734',
  email: 'info@allinternationaljobs.com',
  address: 'International Recruitment Center, Kerala, India',
  googleMapsEmbedUrl: '',
  footerDescription:
    'ALL INTERNATIONAL JOBS connects skilled professionals and tradespeople with verified overseas employment opportunities across the Gulf and beyond.',
  socialLinks: {},
  aboutContent: {
    intro:
      'ALL INTERNATIONAL JOBS is a dedicated international recruitment portal connecting skilled workers, technicians, drivers, engineers, and healthcare professionals with reputable overseas employers.',
    mission:
      'To provide transparent, accessible, and verified overseas career opportunities while making the application process simple and direct.',
    vision:
      'To be a trusted bridge between global employers and talented professionals seeking rewarding international careers.',
    approach:
      'We verify vacancy details, present clear compensation and benefit breakdowns, and enable fast document submission directly through WhatsApp.',
  },
  defaultCurrency: 'SAR',
  showExpiredJobs: false,
  defaultSeoTitle: 'ALL INTERNATIONAL JOBS | Overseas Job Vacancies & International Recruitment',
  defaultSeoDescription:
    'Explore verified overseas job vacancies across Saudi Arabia, UAE, Qatar, Kuwait, Oman, and Bahrain. Apply easily via WhatsApp.',
};

export async function getPublicShellData() {
  const [settings, countries, categories] = await Promise.all([
    serverFetch<WebsiteSettings>('/settings', { revalidate: 60 }),
    serverFetch<Country[]>('/countries', { revalidate: 60 }),
    serverFetch<Category[]>('/categories', { revalidate: 60 }),
  ]);

  return {
    settings: settings || DEFAULT_SETTINGS,
    countries: countries || [],
    categories: categories || [],
  };
}

export async function getHomepageData() {
  const [shell, latestJobs] = await Promise.all([
    getPublicShellData(),
    serverFetch<Job[]>('/jobs/latest?limit=8', { revalidate: 30 }),
  ]);

  return {
    ...shell,
    latestJobs: latestJobs || [],
  };
}

