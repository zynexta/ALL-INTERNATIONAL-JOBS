import { z } from 'zod';

export const createContactSchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Name is required').max(120).trim(),
    email: z.string().email('Valid email is required').max(160).trim().toLowerCase(),
    phone: z.string().min(6, 'Phone number is required').max(40).trim(),
    subject: z.string().min(3, 'Subject is required').max(200).trim(),
    message: z.string().min(10, 'Message must be at least 10 characters').max(3000).trim(),
    // Honeypot field for spam protection (must stay empty)
    website: z.string().max(0, 'Spam detected').optional(),
  }),
  query: z.object({}).optional(),
  params: z.object({}).optional(),
});

export const updateContactStatusSchema = z.object({
  body: z.object({
    status: z.enum(['unread', 'read', 'resolved']),
  }),
  query: z.object({}).optional(),
  params: z.object({ id: z.string().min(1) }),
});

