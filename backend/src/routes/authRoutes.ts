import { Router } from 'express';
import {
  changePassword,
  getMe,
  login,
  logout,
  updateProfile,
} from '../controllers/authController';
import { authenticateAdmin } from '../middleware/auth';
import { authRateLimiter } from '../middleware/rateLimiter';
import { validate } from '../middleware/validate';
import {
  changePasswordSchema,
  loginSchema,
  updateProfileSchema,
} from '../validators/authValidator';

const router = Router();

router.post('/login', authRateLimiter, validate(loginSchema), login);
router.post('/logout', logout);
router.get('/me', authenticateAdmin, getMe);
router.put('/profile', authenticateAdmin, validate(updateProfileSchema), updateProfile);
router.put(
  '/change-password',
  authenticateAdmin,
  validate(changePasswordSchema),
  changePassword
);

export default router;

