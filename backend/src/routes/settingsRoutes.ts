import { Router } from 'express';
import {
  getAdminSettings,
  getPublicSettings,
  updateSettings,
} from '../controllers/settingsController';
import { authenticateAdmin } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { updateSettingsSchema } from '../validators/settingsValidator';

export const publicSettingsRoutes = Router();
publicSettingsRoutes.get('/', getPublicSettings);

export const adminSettingsRoutes = Router();
adminSettingsRoutes.use(authenticateAdmin);
adminSettingsRoutes.get('/', getAdminSettings);
adminSettingsRoutes.put('/', validate(updateSettingsSchema), updateSettings);

