import mongoose from 'mongoose';
import { connectDB } from '../src/config/db';
import { Country } from '../src/models/Country';
import { Category } from '../src/models/Category';
import { Job } from '../src/models/Job';
import { WebsiteSettings } from '../src/models/WebsiteSettings';
import { env } from '../src/config/env';

const countriesData = [
  {
    name: 'Saudi Arabia',
    slug: 'saudi-arabia',
    flag: '🇸🇦',
    image: 'https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?auto=format&fit=crop&w=900&q=80',
    description:
      'Explore high-demand overseas careers across Riyadh, Jeddah, Dammam, and NEOM mega-projects in construction, logistics, and engineering.',
    isActive: true,
    displayOrder: 1,
  },
  {
    name: 'UAE',
    slug: 'uae',
    flag: '🇦🇪',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80',
    description:
      'Discover premier career opportunities in Dubai and Abu Dhabi across hospitality, electrical, facility management, and transport.',
    isActive: true,
    displayOrder: 2,
  },
  {
    name: 'Qatar',
    slug: 'qatar',
    flag: '🇶🇦',
    image: 'https://images.unsplash.com/photo-1549144511-f099e773c147?auto=format&fit=crop&w=900&q=80',
    description:
      'Join leading infrastructure, oil & gas, and commercial organizations in Doha and Lusail with competitive tax-free packages.',
    isActive: true,
    displayOrder: 3,
  },
  {
    name: 'Kuwait',
    slug: 'kuwait',
    flag: '🇰🇼',
    image: 'https://images.unsplash.com/photo-1578895101408-1a36b834405b?auto=format&fit=crop&w=900&q=80',
    description:
      'Find verified vacancies in Kuwait City across healthcare, technical maintenance, heavy driving, and general operations.',
    isActive: true,
    displayOrder: 4,
  },
  {
    name: 'Oman',
    slug: 'oman',
    flag: '🇴🇲',
    image: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&w=900&q=80',
    description:
      'Work in Muscat, Sohar, and Salalah with growing demand for skilled technicians, engineers, and hospitality professionals.',
    isActive: true,
    displayOrder: 5,
  },
  {
    name: 'Bahrain',
    slug: 'bahrain',
    flag: '🇧🇭',
    image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=900&q=80',
    description:
      'Explore career openings in Manama across engineering, facility services, retail hospitality, and commercial driving.',
    isActive: true,
    displayOrder: 6,
  },
  {
    name: 'Malaysia',
    slug: 'malaysia',
    flag: '🇲🇾',
    image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=900&q=80',
    description:
      'Discover opportunities in Kuala Lumpur and Penang across manufacturing, hospitality, and technical operations.',
    isActive: true,
    displayOrder: 7,
  },
  {
    name: 'Singapore',
    slug: 'singapore',
    flag: '🇸🇬',
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=900&q=80',
    description:
      'Find marine, engineering, construction, and logistics careers in Singapore with leading regional employers.',
    isActive: true,
    displayOrder: 8,
  },
  {
    name: 'Japan',
    slug: 'japan',
    flag: '🇯🇵',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80',
    description:
      'Explore technical intern and skilled worker opportunities across manufacturing, caregiving, and hospitality in Japan.',
    isActive: true,
    displayOrder: 9,
  },
  {
    name: 'South Korea',
    slug: 'south-korea',
    flag: '🇰🇷',
    image: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=900&q=80',
    description:
      'Explore industrial, shipbuilding, and technical career openings in South Korea.',
    isActive: true,
    displayOrder: 10,
  },
  {
    name: 'Poland',
    slug: 'poland',
    flag: '🇵🇱',
    image: 'https://images.unsplash.com/photo-1519197924294-4ba991a11128?auto=format&fit=crop&w=900&q=80',
    description:
      'European work permit opportunities in logistics, welding, construction, and warehouse operations across Poland.',
    isActive: true,
    displayOrder: 11,
  },
  {
    name: 'Germany',
    slug: 'germany',
    flag: '🇩🇪',
    image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=900&q=80',
    description:
      'Skilled trade, healthcare, engineering, and technical vacancies across major German cities.',
    isActive: true,
    displayOrder: 12,
  },
  {
    name: 'Romania',
    slug: 'romania',
    flag: '🇷🇴',
    image: 'https://images.unsplash.com/photo-1584646098378-0874589d76b1?auto=format&fit=crop&w=900&q=80',
    description:
      'Growing European employment opportunities in construction, hospitality, and manufacturing in Romania.',
    isActive: true,
    displayOrder: 13,
  },
  {
    name: 'Canada',
    slug: 'canada',
    flag: '🇨🇦',
    image: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&w=900&q=80',
    description:
      'Explore skilled trades, trucking, hospitality, and healthcare pathways across Canada.',
    isActive: true,
    displayOrder: 14,
  },
  {
    name: 'United Kingdom',
    slug: 'united-kingdom',
    flag: '🇬🇧',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=80',
    description:
      'Healthcare, engineering, hospitality, and skilled sponsorship roles across the United Kingdom.',
    isActive: true,
    displayOrder: 15,
  },
];

const categoriesData = [
  {
    name: 'Drivers',
    slug: 'drivers',
    icon: 'Truck',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=400&q=80',
    description: 'Heavy truck, trailer, bus, crane, and light vehicle drivers with Gulf licenses.',
    isActive: true,
    displayOrder: 1,
  },
  {
    name: 'Construction',
    slug: 'construction',
    icon: 'HardHat',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=400&q=80',
    description: 'Masons, steel fixers, scaffolders, carpenters, riggers, and site supervisors.',
    isActive: true,
    displayOrder: 2,
  },
  {
    name: 'Electrical',
    slug: 'electrical',
    icon: 'Zap',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=400&q=80',
    description: 'Industrial, building, and high-voltage electricians and panel technicians.',
    isActive: true,
    displayOrder: 3,
  },
  {
    name: 'Technician',
    slug: 'technician',
    icon: 'Wrench',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=400&q=80',
    description: 'MEP, mechanical, diesel, and facility maintenance technicians.',
    isActive: true,
    displayOrder: 4,
  },
  {
    name: 'Engineers',
    slug: 'engineers',
    icon: 'Compass',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=400&q=80',
    description: 'Civil, mechanical, electrical, QA/QC, and safety engineers.',
    isActive: true,
    displayOrder: 5,
  },
  {
    name: 'Hospitality',
    slug: 'hospitality',
    icon: 'UtensilsCrossed',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=400&q=80',
    description: 'Chefs, waiters, housekeeping, front desk, and catering staff.',
    isActive: true,
    displayOrder: 6,
  },
  {
    name: 'Healthcare',
    slug: 'healthcare',
    icon: 'HeartPulse',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80',
    description: 'Registered nurses, lab technicians, caregivers, and medical support staff.',
    isActive: true,
    displayOrder: 7,
  },
  {
    name: 'General Work',
    slug: 'general-work',
    icon: 'Briefcase',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80',
    description: 'Warehouse helpers, packers, cleaners, loaders, and factory workers.',
    isActive: true,
    displayOrder: 8,
  },
  {
    name: 'Welders',
    slug: 'welders',
    icon: 'Flame',
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=400&q=80',
    description: 'TIG, MIG, ARC, 6G pipe welders, and structural fabricators.',
    isActive: true,
    displayOrder: 9,
  },
  {
    name: 'Plumbers',
    slug: 'plumbers',
    icon: 'Wrench',
    image: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=400&q=80',
    description: 'Pipe fitters, residential and industrial plumbers, and sanitary technicians.',
    isActive: true,
    displayOrder: 10,
  },
  {
    name: 'Painters',
    slug: 'painters',
    icon: 'Paintbrush',
    image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=400&q=80',
    description: 'Spray painters, building painters, and industrial coating specialists.',
    isActive: true,
    displayOrder: 11,
  },
  {
    name: 'Mechanical',
    slug: 'mechanical',
    icon: 'Cog',
    image: 'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&w=400&q=80',
    description: 'Millwrights, diesel mechanics, plant mechanics, and rotating equipment fitters.',
    isActive: true,
    displayOrder: 12,
  },
  {
    name: 'HVAC',
    slug: 'hvac',
    icon: 'Snowflake',
    image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=400&q=80',
    description: 'Chiller, VRF, ducting, and central air-conditioning technicians.',
    isActive: true,
    displayOrder: 13,
  },
  {
    name: 'Heavy Equipment',
    slug: 'heavy-equipment',
    icon: 'Truck',
    image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=400&q=80',
    description: 'Excavator, JCB, loader, bulldozer, and forklift operators.',
    isActive: true,
    displayOrder: 14,
  },
  {
    name: 'Crane Operators',
    slug: 'crane-operators',
    icon: 'Building2',
    image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=400&q=80',
    description: 'Mobile crane, tower crane, and overhead crane certified operators.',
    isActive: true,
    displayOrder: 15,
  },
  {
    name: 'Helpers',
    slug: 'helpers',
    icon: 'Users',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=400&q=80',
    description: 'Construction helpers, kitchen helpers, and general trade assistants.',
    isActive: true,
    displayOrder: 16,
  },
  {
    name: 'Scaffolding',
    slug: 'scaffolding',
    icon: 'Layers',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=400&q=80',
    description: 'Certified scaffolders, scaffolding supervisors, and inspectors.',
    isActive: true,
    displayOrder: 17,
  },
  {
    name: 'Other Trades',
    slug: 'other-trades',
    icon: 'LayoutGrid',
    image: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&w=400&q=80',
    description: 'Security, tailoring, agriculture, retail, and specialized trade roles.',
    isActive: true,
    displayOrder: 18,
  },
];

const seedData = async () => {
  if (env.isProd) {
    console.error('Refusing to run demo seed script in production mode.');
    process.exit(1);
  }

  await connectDB();

  // Upsert default WebsiteSettings
  const existingSettings = await WebsiteSettings.findOne();
  if (!existingSettings) {
    await WebsiteSettings.create({});
    console.log('Default WebsiteSettings created.');
  }

  // Upsert Countries
  const countryMap = new Map<string, mongoose.Types.ObjectId>();
  for (const c of countriesData) {
    const doc = await Country.findOneAndUpdate({ slug: c.slug }, c, {
      upsert: true,
      new: true,
    });
    countryMap.set(c.slug, doc._id as mongoose.Types.ObjectId);
  }
  console.log(`Seeded ${countryMap.size} countries.`);

  // Upsert Categories
  const categoryMap = new Map<string, mongoose.Types.ObjectId>();
  for (const cat of categoriesData) {
    const doc = await Category.findOneAndUpdate({ slug: cat.slug }, cat, {
      upsert: true,
      new: true,
    });
    categoryMap.set(cat.slug, doc._id as mongoose.Types.ObjectId);
  }
  console.log(`Seeded ${categoryMap.size} categories.`);

  const existingJobs = await Job.countDocuments();
  if (existingJobs > 0) {
    console.log(`Database already has ${existingJobs} jobs. Skipping demo job insertion.`);
    await mongoose.disconnect();
    process.exit(0);
  }

  const deadlineFuture = new Date();
  deadlineFuture.setDate(deadlineFuture.getDate() + 45);

  const demoJobs = [
    {
      title: 'Industrial Electrician',
      slug: 'industrial-electrician-uae',
      companyName: 'Al Futtaim Engineering Services (Demo)',
      country: countryMap.get('uae'),
      city: 'Dubai',
      category: categoryMap.get('electrical'),
      jobType: 'Full-Time',
      recruitmentType: 'Free Recruitment',
      salaryMin: 2200,
      salaryMax: 2800,
      salaryCurrency: 'AED',
      salaryDescription: 'AED 2,200 - 2,800 + Overtime',
      shortDescription:
        'Experienced Industrial Electricians required for commercial & industrial MEP projects in Dubai.',
      description:
        'We are hiring qualified Industrial Electricians for ongoing commercial and industrial facility projects in Dubai, UAE. Candidates must be able to read electrical schematics, install distribution boards, perform cable glanding/termination, and maintain industrial machinery.',
      responsibilities: [
        'Install, maintain, and troubleshoot industrial electrical systems and control panels',
        'Read and interpret electrical blueprints, wiring diagrams, and schematics',
        'Perform cable tray installation, glanding, and termination',
        'Ensure full compliance with UAE electrical safety standards',
      ],
      requirements: [
        'ITI / Diploma in Electrical Engineering or equivalent trade certificate',
        'Minimum 3 years of industrial or Gulf electrical experience',
        'Ability to work safely with 3-phase power systems',
        'Valid passport with minimum 1 year validity',
      ],
      experience: '3 - 5 Years',
      qualification: 'ITI / Diploma in Electrical',
      ageLimit: '23 - 42 Years',
      dutyHours: '8 Hours / Day + Overtime',
      vacancies: 25,
      benefits: {
        accommodation: 'Provided by Company',
        food: 'Food Allowance Included',
        transportation: 'Company Transport Provided',
        medicalInsurance: 'Provided as per UAE Law',
        otherBenefits: ['2-Year Renewable Contract', 'Paid Annual Leave & Return Ticket'],
      },
      posterImage:
        'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=80',
      thumbnailImage:
        'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80',
      status: 'published',
      isFeatured: true,
      isUrgent: true,
      isFreeRecruitment: true,
      displayOrder: 1,
      applicationDeadline: deadlineFuture,
      publishedAt: new Date(),
    },
    {
      title: 'Heavy Trailer Driver',
      slug: 'heavy-driver-saudi-arabia',
      companyName: 'Gulf Logistics & Transport Co. (Demo)',
      country: countryMap.get('saudi-arabia'),
      city: 'Dammam',
      category: categoryMap.get('drivers'),
      jobType: 'Full-Time',
      recruitmentType: 'Direct Recruitment',
      salaryMin: 2500,
      salaryMax: 3200,
      salaryCurrency: 'SAR',
      salaryDescription: 'SAR 2,500 - 3,200 + Trip Allowance',
      shortDescription:
        'Urgent requirement for Heavy Trailer Drivers with valid or expired GCC heavy license.',
      description:
        'Leading logistics company in Dammam, Saudi Arabia seeks experienced Heavy Trailer Drivers for port-to-city container and flatbed freight transport across the Kingdom.',
      responsibilities: [
        'Safely operate heavy-duty tractor-trailers on highway and port routes',
        'Conduct daily pre-trip and post-trip vehicle safety inspections',
        'Ensure timely cargo delivery and accurate logbook documentation',
      ],
      requirements: [
        'Valid or expired Saudi / GCC Heavy Driving License',
        'Minimum 2 years of heavy trailer driving experience',
        'Good knowledge of road safety and cargo securing',
      ],
      experience: '2+ Years GCC / Heavy Driving',
      qualification: '10th Pass / Basic English',
      ageLimit: '25 - 45 Years',
      dutyHours: '9 Hours / Day + Trip Incentives',
      vacancies: 40,
      benefits: {
        accommodation: 'Company Accommodation',
        food: 'SAR 300 Food Allowance',
        transportation: 'Provided',
        medicalInsurance: 'Comprehensive Medical Insurance',
        otherBenefits: ['Trip Incentives', 'Iqama & Visa Provided by Employer'],
      },
      posterImage:
        'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=900&q=80',
      thumbnailImage:
        'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=600&q=80',
      status: 'published',
      isFeatured: true,
      isUrgent: true,
      isFreeRecruitment: false,
      displayOrder: 2,
      applicationDeadline: deadlineFuture,
      publishedAt: new Date(),
    },
    {
      title: 'Mobile Crane Operator',
      slug: 'mobile-crane-operator-qatar',
      companyName: 'Doha Heavy Lifting & Infrastructure (Demo)',
      country: countryMap.get('qatar'),
      city: 'Doha',
      category: categoryMap.get('drivers'),
      jobType: 'Contract',
      recruitmentType: 'Free Recruitment',
      salaryMin: 3000,
      salaryMax: 3800,
      salaryCurrency: 'QAR',
      salaryDescription: 'QAR 3,000 - 3,800 + Overtime',
      shortDescription:
        'Certified 50T-100T Mobile Crane Operators needed for major infrastructure projects in Doha.',
      description:
        'Hiring certified Mobile Crane Operators for infrastructure and energy projects in Qatar. Candidates with third-party crane certification or GCC license are preferred.',
      responsibilities: [
        'Operate 50T to 100T mobile hydraulic cranes safely',
        'Coordinate with riggers and site supervisors during lifting operations',
        'Perform routine crane inspection and load chart verification',
      ],
      requirements: [
        'Valid GCC / Qatar Heavy Equipment License',
        'Minimum 4 years experience operating mobile cranes',
        'Knowledge of load charts and rigging signals',
      ],
      experience: '4+ Years',
      qualification: 'Third-Party Crane Certificate Preferred',
      ageLimit: '26 - 46 Years',
      dutyHours: '8 Hours / Day + OT',
      vacancies: 12,
      benefits: {
        accommodation: 'Free Shared Accommodation',
        food: 'Free Mess / Food Provided',
        transportation: 'Company Bus',
        medicalInsurance: 'Provided',
        otherBenefits: ['Free Visa & Ticket'],
      },
      posterImage:
        'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80',
      thumbnailImage:
        'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80',
      status: 'published',
      isFeatured: true,
      isUrgent: false,
      isFreeRecruitment: true,
      displayOrder: 3,
      applicationDeadline: deadlineFuture,
      publishedAt: new Date(),
    },
    {
      title: 'HVAC Technician',
      slug: 'hvac-technician-kuwait',
      companyName: 'Alghanim Facility Management (Demo)',
      country: countryMap.get('kuwait'),
      city: 'Kuwait City',
      category: categoryMap.get('technician'),
      jobType: 'Full-Time',
      recruitmentType: 'Direct Recruitment',
      salaryMin: 180,
      salaryMax: 240,
      salaryCurrency: 'KWD',
      salaryDescription: 'KWD 180 - 240 + Overtime',
      shortDescription:
        'Experienced Chiller & Split AC HVAC Technicians for commercial buildings in Kuwait.',
      description:
        'Facility management leader in Kuwait requires skilled HVAC Technicians for preventive and corrective maintenance of chillers, package units, and VRF systems.',
      responsibilities: [
        'Maintain and repair central HVAC chillers, AHUs, FCUs, and split units',
        'Perform brazing, refrigerant charging, and compressor troubleshooting',
        'Complete daily maintenance logs',
      ],
      requirements: [
        'ITI / Diploma in Refrigeration & Air Conditioning',
        '3+ years hands-on HVAC maintenance experience',
      ],
      experience: '3 - 6 Years',
      qualification: 'ITI / Diploma in HVAC',
      dutyHours: '8 Hours / Day',
      vacancies: 18,
      benefits: {
        accommodation: 'Provided',
        food: 'Allowance Included',
        transportation: 'Provided',
        medicalInsurance: 'Provided',
      },
      posterImage:
        'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=900&q=80',
      thumbnailImage:
        'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=600&q=80',
      status: 'published',
      isFeatured: false,
      isUrgent: true,
      isFreeRecruitment: false,
      displayOrder: 4,
      applicationDeadline: deadlineFuture,
      publishedAt: new Date(),
    },
    {
      title: 'Civil Site Engineer',
      slug: 'civil-site-engineer-oman',
      companyName: 'Muscat Infrastructure Builders (Demo)',
      country: countryMap.get('oman'),
      city: 'Muscat',
      category: categoryMap.get('engineers'),
      jobType: 'Full-Time',
      recruitmentType: 'Direct Recruitment',
      salaryMin: 450,
      salaryMax: 650,
      salaryCurrency: 'OMR',
      salaryDescription: 'OMR 450 - 650 / Month',
      shortDescription:
        'B.E / B.Tech Civil Site Engineers with commercial building construction experience.',
      description:
        'Reputed contracting company in Muscat, Oman is looking for Civil Site Engineers to supervise structural, finishing, and quality assurance works on commercial projects.',
      responsibilities: [
        'Supervise daily site construction activities and subcontractors',
        'Review structural drawings, BOQs, and bar bending schedules',
        'Ensure adherence to project timelines and HSE standards',
      ],
      requirements: [
        'B.E / B.Tech in Civil Engineering',
        'Minimum 4 years site supervision experience (GCC preferred)',
      ],
      experience: '4+ Years',
      qualification: 'B.E / B.Tech Civil Engineering',
      dutyHours: '9 Hours / Day',
      vacancies: 5,
      benefits: {
        accommodation: 'Single Executive Accommodation',
        food: 'Allowance Included',
        transportation: 'Company Vehicle / Allowance',
        medicalInsurance: 'Provided',
      },
      posterImage:
        'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80',
      thumbnailImage:
        'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=600&q=80',
      status: 'published',
      isFeatured: false,
      isUrgent: false,
      isFreeRecruitment: false,
      displayOrder: 5,
      applicationDeadline: deadlineFuture,
      publishedAt: new Date(),
    },
    {
      title: 'Hotel Hospitality & Stewarding Staff',
      slug: 'hospitality-stewarding-bahrain',
      companyName: 'Manama Pearl Hospitality Group (Demo)',
      country: countryMap.get('bahrain'),
      city: 'Manama',
      category: categoryMap.get('hospitality'),
      jobType: 'Full-Time',
      recruitmentType: 'Free Recruitment',
      salaryMin: 160,
      salaryMax: 210,
      salaryCurrency: 'BHD',
      salaryDescription: 'BHD 160 - 210 + Duty Meals',
      shortDescription:
        'Waiters, Commis Chefs, and Housekeeping Attendants for 5-star hotel in Manama.',
      description:
        'Five-star hospitality group in Bahrain is hiring polite, well-groomed hospitality staff for food & beverage service and guest room operations.',
      responsibilities: [
        'Deliver courteous, high-standard hospitality service to hotel guests',
        'Maintain cleanliness and hygiene standards across dining and guest areas',
      ],
      requirements: [
        '1 - 3 years hotel or restaurant experience',
        'Basic spoken English and good communication skills',
      ],
      experience: '1 - 3 Years',
      qualification: 'High School / Hospitality Diploma',
      dutyHours: '8 Hours / Day + 1 Day Off Weekly',
      vacancies: 30,
      benefits: {
        accommodation: 'Provided by Hotel',
        food: '3 Duty Meals Provided',
        transportation: 'Provided',
        medicalInsurance: 'Provided',
      },
      posterImage:
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80',
      thumbnailImage:
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80',
      status: 'published',
      isFeatured: false,
      isUrgent: false,
      isFreeRecruitment: true,
      displayOrder: 6,
      applicationDeadline: deadlineFuture,
      publishedAt: new Date(),
    },
  ];

  await Job.insertMany(demoJobs);
  console.log(`Seeded ${demoJobs.length} demo jobs successfully.`);

  await mongoose.disconnect();
  process.exit(0);
};

seedData().catch((err) => {
  console.error('Failed to seed demo data:', err);
  process.exit(1);
});

