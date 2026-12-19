export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideReference {
  label: string;
  url: string;
}

export interface CareerGuide {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  categoryLabel: string;
  summary: string;
  sections: GuideSection[];
  references: GuideReference[];
}

export const CAREER_GUIDES: CareerGuide[] = [
  {
    slug: 'how-to-find-overseas-jobs-from-india',
    title: 'How to Find Overseas Jobs from India',
    seoTitle: 'How to Find Overseas Jobs from India | Career Guide',
    metaDescription:
      'Step-by-step guide on finding overseas jobs from India safely, preparing required documents, and verifying international recruitment agencies.',
    categoryLabel: 'Overseas Job Search',
    summary:
      'A practical checklist for Indian skilled workers, technicians, drivers, and professionals looking to explore international employment safely.',
    sections: [
      {
        heading: '1. Identify Roles Matching Your Trade and Experience',
        paragraphs: [
          'International employers commonly recruit across construction, MEP trades, heavy and light driving, hospitality, healthcare, facility management, and engineering. Before applying, list your exact trade skills, years of experience, and valid certifications or driving licenses.',
        ],
        bullets: [
          'Match your experience to specific roles rather than sending generic applications.',
          'Keep digital copies of trade certificates, educational documents, and previous Gulf or overseas experience letters ready.',
        ],
      },
      {
        heading: '2. Prepare Standard Application Documents in One PDF',
        paragraphs: [
          'Most overseas recruitment desks review candidates quickly when documents are organized cleanly. Combining your updated CV, passport copy, relevant license copy, and a clear full-size photograph into one readable PDF helps recruiters screen your profile faster.',
        ],
      },
      {
        heading: '3. Verify Recruitment Agencies via Official Government Portals',
        paragraphs: [
          'Before paying any service fee or handing over your original passport, always verify whether a recruiting agent in India holds an active registration with the Ministry of External Affairs (MEA) through the official eMigrate portal.',
        ],
      },
    ],
    references: [
      {
        label: 'eMigrate Portal — Ministry of External Affairs (India)',
        url: 'https://emigrate.gov.in/',
      },
      {
        label: 'Ministry of External Affairs — Overseas Employment Guidance',
        url: 'https://www.mea.gov.in/',
      },
    ],
  },
  {
    slug: 'how-to-apply-for-gulf-jobs',
    title: 'How to Apply for Gulf Jobs',
    seoTitle: 'How to Apply for Gulf Jobs | GCC Recruitment Guide',
    metaDescription:
      'Learn how to apply for Gulf jobs across Saudi Arabia, UAE, Qatar, Kuwait, Oman, and Bahrain, including interview formats and document readiness.',
    categoryLabel: 'Gulf Careers',
    summary:
      'Understand how Gulf recruitment works—from reviewing job posters and checking duty hours to attending telephonic or Zoom interviews.',
    sections: [
      {
        heading: '1. Review Full Vacancy Details Carefully',
        paragraphs: [
          'Gulf recruitment posters typically specify the destination country, job roles, required years of experience, duty hours, contract duration, and whether accommodation or transportation is provided by the employer.',
        ],
        bullets: [
          'Check whether a valid GCC or home-country license is required (especially for driver roles).',
          'Note whether the interview is telephonic, online (Zoom), or client walk-in.',
        ],
      },
      {
        heading: '2. Understand Offer Terms Before Mobilization',
        paragraphs: [
          'Always review your written employment contract—covering basic salary, overtime rules, working hours, medical insurance, and annual leave—before traveling abroad. Official labor portals in destination countries publish employee rights and contract verification tools.',
        ],
      },
    ],
    references: [
      {
        label: 'UAE Ministry of Human Resources and Emiratisation (MOHRE)',
        url: 'https://www.mohre.gov.ae/',
      },
      {
        label: 'Saudi Ministry of Human Resources and Social Development (HRSD)',
        url: 'https://www.hrsd.gov.sa/',
      },
    ],
  },
  {
    slug: 'how-to-identify-overseas-recruitment-scams',
    title: 'How to Identify Overseas Recruitment Scams',
    seoTitle: 'How to Identify Overseas Recruitment Scams | Safety Guide',
    metaDescription:
      'Protect yourself from fake overseas job offers and unauthorized agents. Learn the warning signs and official verification steps.',
    categoryLabel: 'Recruitment Safety',
    summary:
      'Key red flags every international job seeker should watch for before paying money or sharing sensitive identity documents.',
    sections: [
      {
        heading: 'Common Warning Signs of Fraudulent Job Offers',
        paragraphs: [
          'Genuine international recruitment follows verifiable employer hiring steps, interviews, and official visa processing. Be cautious whenever an individual pressures you for immediate cash transfers without verifiable documentation.',
        ],
        bullets: [
          'Requests for upfront payments to personal bank accounts or unverified wallets for "guaranteed visas" without an interview.',
          'Unregistered agents who cannot provide a valid MEA registration number or verifiable company details.',
          'Visa copies that cannot be verified on the destination country’s official immigration portal.',
        ],
      },
      {
        heading: 'How to Protect Yourself',
        paragraphs: [
          'Independently verify the employer’s existence, check recruiting agent credentials on eMigrate (for Indian applicants), and confirm visa authenticity directly on official government websites before traveling.',
        ],
      },
    ],
    references: [
      {
        label: 'eMigrate (MEA India) — Registered Recruiting Agents List',
        url: 'https://emigrate.gov.in/',
      },
    ],
  },
  {
    slug: 'how-to-prepare-cv-for-international-jobs',
    title: 'How to Prepare a CV for International Jobs',
    seoTitle: 'How to Prepare a CV for International Jobs | Resume Guide',
    metaDescription:
      'Create a clear, recruiter-friendly CV for overseas and Gulf jobs. Structure your trade skills, certifications, and work history effectively.',
    categoryLabel: 'CV & Application Tips',
    summary:
      'What international employers and recruitment coordinators look for when shortlisting CVs for overseas vacancies.',
    sections: [
      {
        heading: 'Keep Your CV Clear, Factual, and Easy to Scan',
        paragraphs: [
          'Overseas hiring managers often review dozens of profiles for each trade role. A concise 1-to-2 page CV that highlights your job title, years of experience, and equipment or technical skills immediately stands out.',
        ],
        bullets: [
          'Include a clear header with your full name (matching your passport), active phone/WhatsApp number, and email.',
          'Separate your Home Country experience and any Gulf/International experience clearly with dates and employer names.',
          'List trade certifications (e.g., NEBOSH, 6G Welding, Heavy Driving License) near the top.',
        ],
      },
      {
        heading: 'Save as a Single Clean PDF',
        paragraphs: [
          'Always export your CV as a PDF rather than sending blurry photos of printed pages. When requested, attach your passport front/back copy and license in the same combined PDF.',
        ],
      },
    ],
    references: [
      {
        label: 'eMigrate Portal — Pre-Departure Orientation & Resources',
        url: 'https://emigrate.gov.in/',
      },
    ],
  },
  {
    slug: 'uae-and-saudi-arabia-job-application-guide',
    title: 'UAE and Saudi Arabia Job Application Guide',
    seoTitle: 'UAE and Saudi Arabia Job Application Guide',
    metaDescription:
      'Overview of applying for jobs in UAE and Saudi Arabia, checking employment contracts, and verifying visas through official portals.',
    categoryLabel: 'Country Guides',
    summary:
      'Essential steps for candidates applying to technical, engineering, driving, and hospitality vacancies in Saudi Arabia and the UAE.',
    sections: [
      {
        heading: 'Preparing for Saudi Arabia & UAE Vacancies',
        paragraphs: [
          'Saudi Arabia and the UAE remain major destinations for construction, MEP engineering, oil & gas, logistics, hospitality, and facility management roles. Employers typically shortlist candidates based on relevant project experience, trade certifications, and valid driving licenses.',
        ],
      },
      {
        heading: 'Verify Contracts and Visas Through Official Channels',
        paragraphs: [
          'Both countries maintain official digital labor systems. In the UAE, employment contracts and work permits are regulated by MOHRE; in Saudi Arabia, labor contracts are managed through Qiwa and HRSD. Always verify your official offer and visa status through authorized channels before departure.',
        ],
      },
    ],
    references: [
      {
        label: 'UAE MOHRE Official Portal',
        url: 'https://www.mohre.gov.ae/',
      },
      {
        label: 'Saudi HRSD Official Portal',
        url: 'https://www.hrsd.gov.sa/',
      },
    ],
  },
];

export function getGuideBySlug(slug: string): CareerGuide | undefined {
  return CAREER_GUIDES.find((g) => g.slug === slug);
}

