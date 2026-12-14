import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const getEnv = (key: string, fallback?: string): string => {
  const value = process.env[key];
  if (value !== undefined && value !== '') {
    return value;
  }
  if (fallback !== undefined) {
    return fallback;
  }
  throw new Error(`Missing required environment variable: ${key}`);
};

const isProd = process.env.NODE_ENV === 'production';
const DEV_JWT_FALLBACK = 'dev-fallback-secret-change-in-production';
const jwtSecret = getEnv('JWT_SECRET', isProd ? undefined : DEV_JWT_FALLBACK);

if (isProd && jwtSecret === DEV_JWT_FALLBACK) {
  throw new Error('Production JWT_SECRET must be set to a strong unique secret.');
}

export const env = {
  nodeEnv: getEnv('NODE_ENV', 'development'),
  isProd,
  port: parseInt(getEnv('PORT', '5000'), 10),
  frontendUrl: getEnv('FRONTEND_URL', 'http://localhost:3000'),
  mongodbUri: getEnv('MONGODB_URI', 'mongodb://127.0.0.1:27017/all_international_jobs'),
  jwtSecret,
  jwtExpiresIn: getEnv('JWT_EXPIRES_IN', '7d'),
  cookieName: getEnv('COOKIE_NAME', 'aij_admin_token'),
  storageProvider: getEnv('STORAGE_PROVIDER', 'local') as 'cloudinary' | 'local',
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || '',
    apiKey: process.env.CLOUDINARY_API_KEY || '',
    apiSecret: process.env.CLOUDINARY_API_SECRET || '',
    folder: process.env.CLOUDINARY_FOLDER || 'all-international-jobs',
  },
};

