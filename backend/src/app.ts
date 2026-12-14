import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import path from 'path';

import { env } from './config/env';
import { apiRateLimiter } from './middleware/rateLimiter';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';

import authRoutes from './routes/authRoutes';
import { publicJobRoutes, adminJobRoutes } from './routes/jobRoutes';
import { publicCountryRoutes, adminCountryRoutes } from './routes/countryRoutes';
import { publicCategoryRoutes, adminCategoryRoutes } from './routes/categoryRoutes';
import { publicContactRoutes, adminContactRoutes } from './routes/contactRoutes';
import { publicSettingsRoutes, adminSettingsRoutes } from './routes/settingsRoutes';
import dashboardRoutes from './routes/dashboardRoutes';
import uploadRoutes from './routes/uploadRoutes';

const app = express();

// Trust proxy when behind reverse proxy (Nginx, Render, Railway, etc.)
app.set('trust proxy', 1);

// Security headers
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

// CORS configuration (normalize trailing slashes so deployed URLs match cleanly)
const allowedOrigins = env.frontendUrl
  .split(',')
  .map((o) => o.trim().replace(/\/+$/, ''))
  .filter(Boolean);
app.use(
  cors({
    origin: (origin, callback) => {
      const normalizedOrigin = origin?.replace(/\/+$/, '');
      if (!normalizedOrigin || allowedOrigins.includes(normalizedOrigin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  })
);

// Body & cookie parsers
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));
app.use(cookieParser());

if (!env.isProd) {
  app.use(morgan('dev'));
}

// Serve uploaded images statically when using local storage fallback
app.use('/uploads', express.static(path.resolve(process.cwd(), 'uploads')));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    message: 'ALL INTERNATIONAL JOBS API is running',
    timestamp: new Date().toISOString(),
  });
});

// Rate limiting on API routes
app.use('/api', apiRateLimiter);

// Public & Auth Routes
app.use('/api/auth', authRoutes);
app.use('/api/jobs', publicJobRoutes);
app.use('/api/countries', publicCountryRoutes);
app.use('/api/categories', publicCategoryRoutes);
app.use('/api/contact', publicContactRoutes);
app.use('/api/settings', publicSettingsRoutes);

// Protected Admin Routes
app.use('/api/admin/jobs', adminJobRoutes);
app.use('/api/admin/countries', adminCountryRoutes);
app.use('/api/admin/categories', adminCategoryRoutes);
app.use('/api/admin/contact', adminContactRoutes);
app.use('/api/admin/settings', adminSettingsRoutes);
app.use('/api/admin/dashboard', dashboardRoutes);
app.use('/api/admin/upload', uploadRoutes);

// Error handlers
app.use(notFoundHandler);
app.use(errorHandler);

export default app;

