import mongoose, { Document, Schema } from 'mongoose';

export interface IHowToApplyStep {
  stepNumber: number;
  title: string;
  description: string;
  icon: string;
}

export interface IWhyChooseUsItem {
  title: string;
  description: string;
  icon: string;
}

export interface IWebsiteSettings extends Document {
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
  howToApplySteps: IHowToApplyStep[];
  whyChooseUsItems: IWhyChooseUsItem[];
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
  updatedAt: Date;
}

const websiteSettingsSchema = new Schema<IWebsiteSettings>(
  {
    siteName: { type: String, default: 'ALL INTERNATIONAL JOBS', trim: true },
    siteTagline: {
      type: String,
      default: 'Your Gateway to Global Career Opportunities',
      trim: true,
    },
    logoUrl: { type: String, default: '/images/logo.png', trim: true },
    heroBadge: { type: String, default: 'International Recruitment', trim: true },
    heroHeading: {
      type: String,
      default: 'Your Gateway to Global Career Opportunities',
      trim: true,
    },
    heroDescription: {
      type: String,
      default:
        'Explore the latest overseas job vacancies, find the right opportunity and take the next step towards your international career.',
      trim: true,
    },
    heroImage: { type: String, default: '/images/hero-workforce.jpg', trim: true },
    heroTrustIndicators: {
      type: [String],
      default: ['Verified Vacancies', 'Regular Updates', 'Easy Application via WhatsApp'],
    },
    stats: {
      showJobSeekers: { type: Boolean, default: true },
      jobSeekersCount: { type: String, default: '10,000+' },
      platformLabel: { type: String, default: 'Trusted' },
    },
    howToApplySteps: {
      type: [
        {
          stepNumber: Number,
          title: String,
          description: String,
          icon: String,
        },
      ],
      default: [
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
    },
    whyChooseUsItems: {
      type: [
        {
          title: String,
          description: String,
          icon: String,
        },
      ],
      default: [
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
    },
    whatsappCtaHeading: { type: String, default: 'Apply Now via WhatsApp', trim: true },
    whatsappCtaDescription: {
      type: String,
      default:
        'Ready for your next international career opportunity? Explore vacancies and send your documents through WhatsApp.',
      trim: true,
    },
    whatsappApplicationNote: {
      type: String,
      default:
        'Send your CV, licence copy, full-size photo, and passport copy in a single PDF through WhatsApp.',
      trim: true,
    },
    contactPhone: { type: String, default: '+91 8301067734', trim: true },
    whatsappNumber: { type: String, default: '8301067734', trim: true },
    email: { type: String, default: 'info@allinternationaljobs.com', trim: true },
    address: {
      type: String,
      default: 'International Recruitment Center, Kerala, India',
      trim: true,
    },
    googleMapsEmbedUrl: { type: String, default: '', trim: true },
    footerDescription: {
      type: String,
      default:
        'ALL INTERNATIONAL JOBS connects skilled professionals and tradespeople with verified overseas employment opportunities across the Gulf and beyond.',
      trim: true,
    },
    socialLinks: {
      facebook: { type: String, default: '' },
      instagram: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      youtube: { type: String, default: '' },
    },
    aboutContent: {
      intro: {
        type: String,
        default:
          'ALL INTERNATIONAL JOBS is a dedicated international recruitment portal connecting skilled workers, technicians, drivers, engineers, and healthcare professionals with reputable overseas employers.',
      },
      mission: {
        type: String,
        default:
          'To provide transparent, accessible, and verified overseas career opportunities while making the application process simple and direct.',
      },
      vision: {
        type: String,
        default:
          'To be a trusted bridge between global employers and talented professionals seeking rewarding international careers.',
      },
      approach: {
        type: String,
        default:
          'We verify vacancy details, present clear compensation and benefit breakdowns, and enable fast document submission directly through WhatsApp.',
      },
    },
    defaultCurrency: { type: String, default: 'SAR', trim: true },
    showExpiredJobs: { type: Boolean, default: false },
    defaultSeoTitle: {
      type: String,
      default: 'ALL INTERNATIONAL JOBS | Overseas Job Vacancies & International Recruitment',
      trim: true,
    },
    defaultSeoDescription: {
      type: String,
      default:
        'Explore verified overseas job vacancies across Saudi Arabia, UAE, Qatar, Kuwait, Oman, and Bahrain. Apply easily via WhatsApp.',
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export const WebsiteSettings = mongoose.model<IWebsiteSettings>(
  'WebsiteSettings',
  websiteSettingsSchema
);

