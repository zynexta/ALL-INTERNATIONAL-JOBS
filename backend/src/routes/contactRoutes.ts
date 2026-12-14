import { Router } from 'express';
import {
  deleteContactMessage,
  getAdminContactById,
  getAdminContactMessages,
  submitContactMessage,
  updateContactStatus,
} from '../controllers/contactController';
import { authenticateAdmin } from '../middleware/auth';
import { contactRateLimiter } from '../middleware/rateLimiter';
import { validate } from '../middleware/validate';
import { createContactSchema, updateContactStatusSchema } from '../validators/contactValidator';

export const publicContactRoutes = Router();
publicContactRoutes.post('/', contactRateLimiter, validate(createContactSchema), submitContactMessage);

export const adminContactRoutes = Router();
adminContactRoutes.use(authenticateAdmin);
adminContactRoutes.get('/', getAdminContactMessages);
adminContactRoutes.get('/:id', getAdminContactById);
adminContactRoutes.patch('/:id/status', validate(updateContactStatusSchema), updateContactStatus);
adminContactRoutes.delete('/:id', deleteContactMessage);

