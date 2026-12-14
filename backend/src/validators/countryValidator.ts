import { z } from 'zod';

export const countryBodySchema = z.object({
  name: z.string().min(2, 'Country name is required').max(100).trim(),
  slug: z.string().max(120).trim().optional(),
  flag: z.string().max(20).trim().optional().default('🌍'),
  isoCode: z.string().max(10).trim().optional().default(''),
  flagImage: z.string().trim().optional().default(''),
  image: z.string().trim().optional().default(''),
  description: z.string().max(1000).trim().optional().default(''),
  isActive: z.boolean().optional().default(true),
  displayOrder: z.number().int().min(0).optional().default(0),
});

export const createCountrySchema = z.object({
  body: countryBodySchema,
  query: z.object({}).optional(),
  params: z.object({}).optional(),
});

export const updateCountrySchema = z.object({
  body: countryBodySchema.partial(),
  query: z.object({}).optional(),
  params: z.object({ id: z.string().min(1) }),
});

