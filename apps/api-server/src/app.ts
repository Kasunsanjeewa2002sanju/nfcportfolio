import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import path from 'path';

import { corsOptions } from './config/cors';
import { errorHandler, notFound } from './middleware/errorHandler';

// Routes
import authRoutes from './modules/auth/auth.routes';
import portfolioRoutes from './modules/portfolios/portfolio.routes';
import uploadRoutes from './modules/uploads/upload.routes';
import publicRoutes from './modules/public/public.routes';

const app: Application = express();

// Security middleware
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
}));
app.use(cors(corsOptions));

// Rate limiting for auth endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20,
  message: { success: false, message: 'Too many requests, please try again later' },
});

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Static files for uploads
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

// API routes
app.use('/api/v1/auth', authLimiter, authRoutes);
app.use('/api/v1/admin/portfolios', portfolioRoutes);
app.use('/api/v1/admin/uploads', uploadRoutes);
app.use('/api/v1/public', publicRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling
app.use(notFound);
app.use(errorHandler);

export default app;
