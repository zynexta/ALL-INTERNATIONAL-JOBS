import { Router } from 'express';
import {
  createCountry,
  deleteCountry,
  getAdminCountries,
  getPublicCountries,
  getPublicCountryBySlug,
  updateCountry,
} from '../controllers/countryController';
import { authenticateAdmin } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { createCountrySchema, updateCountrySchema } from '../validators/countryValidator';

export const publicCountryRoutes = Router();
publicCountryRoutes.get('/', getPublicCountries);
publicCountryRoutes.get('/:slug', getPublicCountryBySlug);

export const adminCountryRoutes = Router();
adminCountryRoutes.use(authenticateAdmin);
adminCountryRoutes.get('/', getAdminCountries);
adminCountryRoutes.post('/', validate(createCountrySchema), createCountry);
adminCountryRoutes.put('/:id', validate(updateCountrySchema), updateCountry);
adminCountryRoutes.delete('/:id', deleteCountry);

