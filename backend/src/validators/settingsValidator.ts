import { z } from 'zod';

export const updateSettingsSchema = z.object({
  body: z
    .object({
      siteName: z.string().min(2).max(120).trim().optional(),
      siteTagline: z.string().max(250).trim().optional(),
      logoUrl: z.string().trim().optional(),
      heroBadge: z.string().max(100).trim().optional(),
      heroHeading: z.string().max(200).trim().optional(),
      heroDescription: z.string().max(600).trim().optional(),
      heroImage: z.string().trim().optional(),
      heroTrustIndicators: z.array(z.string().trim()).optional(),
      stats: z
        .object({
          showJobSeekers: z.boolean().optional(),
          jobSeekersCount: z.string().max(60).trim().optional(),
          platformLabel: z.string().max(100).trim().optional(),
        })
        .optional(),
      howToApplySteps: z
        .array(
          z.object({
            stepNumber: z.number().int().min(1),
            title: z.string().trim(),
            description: z.string().trim(),
            icon: z.string().trim(),
          })
        )
        .optional(),
      whyChooseUsItems: z
        .array(
          z.object({
            title: z.string().trim(),
            description: z.string().trim(),
            icon: z.string().trim(),
          })
        )
        .optional(),
      whatsappCtaHeading: z.string().max(160).trim().optional(),
      whatsappCtaDescription: z.string().max(500).trim().optional(),
      whatsappApplicationNote: z.string().max(500).trim().optional(),
      contactPhone: z.string().max(40).trim().optional(),
      whatsappNumber: z.string().max(30).trim().optional(),
      email: z.string().email().max(160).trim().optional(),
      address: z.string().max(300).trim().optional(),
      googleMapsEmbedUrl: z.string().max(1000).trim().optional(),
      footerDescription: z.string().max(600).trim().optional(),
      socialLinks: z
        .object({
          facebook: z.string().trim().optional(),
          instagram: z.string().trim().optional(),
          linkedin: z.string().trim().optional(),
          youtube: z.string().trim().optional(),
        })
        .optional(),
      aboutContent: z
        .object({
          intro: z.string().trim().optional(),
          mission: z.string().trim().optional(),
          vision: z.string().trim().optional(),
          approach: z.string().trim().optional(),
        })
        .optional(),
      defaultCurrency: z.string().max(10).trim().optional(),
      showExpiredJobs: z.boolean().optional(),
      defaultSeoTitle: z.string().max(160).trim().optional(),
      defaultSeoDescription: z.string().max(320).trim().optional(),
    })
    .passthrough(),
  query: z.object({}).optional(),
  params: z.object({}).optional(),
});

