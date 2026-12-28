import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import doctorRoutes from './routes/doctor.js';
import appointmentRoutes from './routes/appointment.js';
import animalRoutes from './routes/animal.js';
import questionRoutes from './routes/question.js';
import checklistRoutes from './routes/checklist.js';
import contentRoutes from './routes/content.js';
import diagnosisRoutes from './routes/diagnosis.js';
import adminRoutes from './routes/admin.js';
import publicRoutes from './routes/public.js';
import { audit } from './middlewares/audit.js';
import { env } from './config/env.js';
import authRoutes from './routes/auth.js';
import { notFound, errorHandler } from './middlewares/error.js';
import { ApiError } from './utils/ApiError.js';

export const app = express();

// Render-এর HTTPS প্রক্সিতে সিকিউর কুকি সঠিকভাবে কাজ করার জন্য
app.set('trust proxy', 1);

const allowedOrigins = [
  'http://localhost:3000',
  'https://nature-care-project.vercel.app',
  ...(env.clientUrl ? env.clientUrl.split(',').map((url) => url.trim()) : []),
];

app.use(helmet());
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new ApiError(403, 'Origin not allowed'));
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '100kb' }));
app.use(cookieParser());

// CSRF protection: reject state-changing requests from other websites
app.use((req, res, next) => {
  const origin = req.get('origin');
  if (req.method !== 'GET' && origin && !allowedOrigins.includes(origin)) {
    throw new ApiError(403, 'Origin not allowed');
  }
  next();
});

app.use(audit);
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/animals', animalRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/checklist', checklistRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/diagnosis', diagnosisRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api', publicRoutes);
app.use(notFound);
app.use(errorHandler);
