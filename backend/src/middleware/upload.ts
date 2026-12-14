import multer from 'multer';
import { ApiError } from '../utils/apiResponse';

const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/svg+xml',
];

const MAX_FILE_SIZE = 4 * 1024 * 1024; // 4 MB (Vercel Serverless body limit safe)

export const uploadMiddleware = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_FILE_SIZE,
  },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      cb(
        new ApiError(
          400,
          'Invalid file type. Only JPG, PNG, WEBP, and SVG images are allowed.'
        )
      );
      return;
    }
    cb(null, true);
  },
});

