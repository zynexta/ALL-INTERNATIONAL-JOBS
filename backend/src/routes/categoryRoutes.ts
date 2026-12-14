import { Router } from 'express';
import {
  createCategory,
  deleteCategory,
  getAdminCategories,
  getPublicCategories,
  getPublicCategoryBySlug,
  updateCategory,
} from '../controllers/categoryController';
import { authenticateAdmin } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { createCategorySchema, updateCategorySchema } from '../validators/categoryValidator';

export const publicCategoryRoutes = Router();
publicCategoryRoutes.get('/', getPublicCategories);
publicCategoryRoutes.get('/:slug', getPublicCategoryBySlug);

export const adminCategoryRoutes = Router();
adminCategoryRoutes.use(authenticateAdmin);
adminCategoryRoutes.get('/', getAdminCategories);
adminCategoryRoutes.post('/', validate(createCategorySchema), createCategory);
adminCategoryRoutes.put('/:id', validate(updateCategorySchema), updateCategory);
adminCategoryRoutes.delete('/:id', deleteCategory);

