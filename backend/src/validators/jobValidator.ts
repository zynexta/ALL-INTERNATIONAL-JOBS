import { z } from 'zod';

const optionalNumber = z.preprocess(
  (val) => (val === '' || val === null || val === undefined ? undefined : Number(val)),
  z.number().min(0).optional()
);

const optionalDate = z.preprocess(
  (val) => (val === '' || val === null || val === undefined ? undefined : val),
  z.string().optional()
);

export const jobBodySchema = z.object({
  title: z.string().min(2, 'Job title is required').max(200).trim(),
  slug: z.string().max(220).trim().optional(),
  companyName: z.string().max(150).trim().optional().default(''),
  country: z.string().min(1, 'Country is required'),
  city: z.string().max(100).trim().optional().default(''),
  category: z.string().optional(),
  categories: z.array(z.string().min(1)).optional(),
  jobRoles: z.array(z.string().trim()).optional().default([]),
  jobType: z
    .enum(['Full-Time', 'Contract', 'Part-Time', 'Temporary', 'Project-Based'])
    .optional()
    .default('Full-Time'),
  recruitmentType: z.string().max(100).trim().optional().default('Direct Recruitment'),
  salaryMin: optionalNumber,
  salaryMax: optionalNumber,
  salaryCurrency: z.string().max(10).trim().optional().default('SAR'),
  salaryPeriod: z.enum(['Monthly', 'Daily', 'Hourly']).optional().default('Monthly'),
  salaryDescription: z.string().max(200).trim().optional(),
  shortDescription: z.string().max(500).trim().optional().default(''),
  description: z.string().trim().optional().default(''),
  responsibilities: z.array(z.string().trim()).optional().default([]),
  requirements: z.array(z.string().trim()).optional().default([]),
  experience: z.string().max(200).trim().optional(),
  qualification: z.string().max(200).trim().optional(),
  ageMin: optionalNumber,
  ageMax: optionalNumber,
  ageLimit: z.string().max(100).trim().optional(),
  languageRequirements: z.string().max(200).trim().optional(),
  gender: z.string().max(50).trim().optional(),
  dutyHours: z.string().max(150).trim().optional(),
  vacancies: optionalNumber,
  benefits: z
    .object({
      accommodation: z.string().trim().optional(),
      food: z.string().trim().optional(),
      transportation: z.string().trim().optional(),
      medicalInsurance: z.string().trim().optional(),
      annualLeave: z.string().trim().optional(),
      otherBenefits: z.array(z.string().trim()).optional().default([]),
    })
    .optional()
    .default({}),
  whatsappNumber: z.string().max(30).trim().optional(),
  posterImage: z.string().trim().optional().default(''),
  thumbnailImage: z.string().trim().optional().default(''),
  status: z.enum(['draft', 'published', 'expired']).optional().default('draft'),
  isFeatured: z.boolean().optional().default(false),
  isUrgent: z.boolean().optional().default(false),
  isFreeRecruitment: z.boolean().optional().default(false),
  displayOrder: optionalNumber,
  featuredStartDate: optionalDate,
  featuredEndDate: optionalDate,
  applicationDeadline: optionalDate,
  seoTitle: z.string().max(160).trim().optional(),
  seoDescription: z.string().max(320).trim().optional(),
});

export const createJobSchema = z.object({
  body: jobBodySchema.refine(
    (data) => Boolean(data.category || (data.categories && data.categories.length > 0)),
    {
      message: 'Please select at least one category',
      path: ['categories'],
    }
  ),
  query: z.object({}).optional(),
  params: z.object({}).optional(),
});

export const updateJobSchema = z.object({
  body: jobBodySchema.partial(),
  query: z.object({}).optional(),
  params: z.object({ id: z.string().min(1) }),
});

export const updateJobStatusSchema = z.object({
  body: z.object({
    status: z.enum(['draft', 'published', 'expired']),
  }),
  query: z.object({}).optional(),
  params: z.object({ id: z.string().min(1) }),
});

export const updateJobFeaturedSchema = z.object({
  body: z.object({
    isFeatured: z.boolean(),
    displayOrder: z.number().optional(),
    featuredStartDate: z.string().nullable().optional(),
    featuredEndDate: z.string().nullable().optional(),
  }),
  query: z.object({}).optional(),
  params: z.object({ id: z.string().min(1) }),
});

