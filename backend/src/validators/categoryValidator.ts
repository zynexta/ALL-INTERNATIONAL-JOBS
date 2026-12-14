import { z } from 'zod';

export const categoryBodySchema = z.object({
  name: z.string().min(2, 'Category name is required').max(100).trim(),
  slug: z.string().max(120).trim().optional(),
  icon: z.string().max(60).trim().optional().default('Briefcase'),
  image: z.string().trim().optional().default(''),
  description: z.string().max(1000).trim().optional().default(''),
  isActive: z.boolean().optional().default(true),
  displayOrder: z.number().int().min(0).optional().default(0),
});

export const createCategorySchema = z.object({
  body: categoryBodySchema,
  query: z.object({}).optional(),
  params: z.object({}).optional(),
});

export const updateCategorySchema = z.object({
  body: categoryBodySchema.partial(),
  query: z.object({}).optional(),
  params: z.object({ id: z.string().min(1) }),
});

