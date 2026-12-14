import { Router } from 'express';
import {
  createJob,
  deleteJob,
  getAdminJobById,
  getAdminJobs,
  getFeaturedJobs,
  getLatestJobs,
  getPublicJobBySlug,
  getPublicJobs,
  updateJob,
  updateJobFeatured,
  updateJobStatus,
} from '../controllers/jobController';
import { authenticateAdmin } from '../middleware/auth';
import { validate } from '../middleware/validate';
import {
  createJobSchema,
  updateJobFeaturedSchema,
  updateJobSchema,
  updateJobStatusSchema,
} from '../validators/jobValidator';

export const publicJobRoutes = Router();
publicJobRoutes.get('/', getPublicJobs);
publicJobRoutes.get('/featured', getFeaturedJobs);
publicJobRoutes.get('/latest', getLatestJobs);
publicJobRoutes.get('/search', getPublicJobs);
publicJobRoutes.get('/:slug', getPublicJobBySlug);

export const adminJobRoutes = Router();
adminJobRoutes.use(authenticateAdmin);
adminJobRoutes.get('/', getAdminJobs);
adminJobRoutes.get('/:id', getAdminJobById);
adminJobRoutes.post('/', validate(createJobSchema), createJob);
adminJobRoutes.put('/:id', validate(updateJobSchema), updateJob);
adminJobRoutes.patch('/:id/status', validate(updateJobStatusSchema), updateJobStatus);
adminJobRoutes.patch('/:id/featured', validate(updateJobFeaturedSchema), updateJobFeatured);
adminJobRoutes.delete('/:id', deleteJob);

