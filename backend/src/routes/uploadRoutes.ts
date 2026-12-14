import { Router } from 'express';
import {
  deleteUploadedImage,
  deleteUploadedImageByUrl,
  uploadImage,
} from '../controllers/uploadController';
import { authenticateAdmin } from '../middleware/auth';
import { uploadMiddleware } from '../middleware/upload';

const router = Router();
router.use(authenticateAdmin);
router.post('/', uploadMiddleware.single('image'), uploadImage);
router.post('/delete-by-url', deleteUploadedImageByUrl);
router.delete('/:id', deleteUploadedImage);

export default router;

