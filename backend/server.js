
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import db from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import eventRoutes from './routes/eventRoutes.js';
import registrationRoutes from './routes/registrationRoutes.js';
import attendanceRoutes from './routes/attendanceRoutes.js';
import archiveRoutes from './routes/archiveRoutes.js';
import { getArchiveFile } from './controllers/archiveController.js';
import { authenticateToken } from './middleware/authMiddleware.js';

dotenv.config();

const app = express();
app.set('trust proxy', 1);

const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5173')
  .split(',')
  .map(value => value.trim())
  .filter(Boolean)
  .map(value => new URL(value).origin);

app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      frameAncestors: ["'self'", ...allowedOrigins]
    }
  },
  frameguard: false
}));

app.use(cors({
  origin: (requestOrigin, callback) => {
    if (!requestOrigin || allowedOrigins.includes(requestOrigin)) {
      return callback(null, true);
    }
    return callback(new Error('Origin not allowed by CORS'));
  },
  credentials: true
}));

app.use((req, res, next) => {
  const isMutation = ['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method);
  const requestOrigin = req.get('origin');

  if (isMutation && requestOrigin && !allowedOrigins.includes(requestOrigin)) {
    return res.status(403).json({
      success: false,
      message: 'Request origin is not allowed'
    });
  }

  next();
});
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

if (process.env.NODE_ENV !== 'production') {
  app.use((req, _res, next) => {
    console.log('METHOD:', req.method, 'URL:', req.url);
    next();
  });
}

// Basic server route
app.get('/', (req, res) => {
  res.send('Apti Club Backend is running!');
});

app.get('/api/health', (_req, res) => {
  res.json({ success: true, status: 'ok' });
});

// Database health check
app.get('/api/health/db', async (req, res) => {
  try {
    const [result] = await db.query('SELECT 1 AS connected');

    res.json({
      success: true,
      message: 'MySQL connected successfully!',
      database: result[0].connected
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: 'Database connection failed'
    });
  }
});

// Authentication routes
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/registrations', registrationRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/archive', archiveRoutes);
app.get('/archive-files/:filename', authenticateToken, getArchiveFile);

app.use((err, _req, res, _next) => {
  if (err?.message === 'Origin not allowed by CORS') {
    return res.status(403).json({
      success: false,
      message: 'Request origin is not allowed'
    });
  }
  console.error('Unhandled server error:', err);
  return res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
});

const PORT = process.env.PORT || 5000;

if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET is missing from .env');
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
