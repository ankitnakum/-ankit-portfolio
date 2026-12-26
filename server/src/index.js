import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { connectDB, isMongoConnected } from './config/db.js';
import { ensureSeeded } from './data/store.js';
import { apiLimiter } from './middleware/rateLimiter.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { UPLOADS_DIR } from './middleware/upload.js';
import authRoutes from './routes/authRoutes.js';
import portfolioRoutes from './routes/portfolioRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const rawOrigins = [
  process.env.FRONTEND_URL,
  process.env.CLIENT_URL,
  'http://localhost:5173',
  'http://127.0.0.1:5173',
]
  .filter(Boolean)
  .flatMap((v) => v.split(',').map((s) => s.trim().replace(/\/+$/, '')))
  .filter(Boolean);
const allowedOrigins = Array.from(new Set(rawOrigins));

app.set('trust proxy', 1);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);
app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
      return cb(new Error('Origin not allowed by CORS'));
    },
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));

// Static uploaded assets (profile photo, screenshots, resume PDF)
app.use('/uploads', express.static(UPLOADS_DIR));

// Rate limiting on API routes
app.use('/api', apiLimiter);

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    database: isMongoConnected() ? 'mongodb' : 'local-store',
    timestamp: new Date().toISOString(),
  });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/portfolio', portfolioRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/admin', adminRoutes);

app.use('/api/*', notFoundHandler);

// Serve built frontend in production if present
const clientDist = path.join(__dirname, '../../client/dist');
const clientPublic = path.join(__dirname, '../../client/public');

// Serve robots.txt and llms.txt directly as plain text before SPA fallback
for (const txtFile of ['robots.txt', 'llms.txt']) {
  app.get(`/${txtFile}`, (_req, res, next) => {
    const distFile = path.join(clientDist, txtFile);
    const publicFile = path.join(clientPublic, txtFile);
    const target = fs.existsSync(distFile) ? distFile : fs.existsSync(publicFile) ? publicFile : null;
    if (!target) return next();
    res.type('text/plain; charset=utf-8');
    return res.sendFile(target);
  });
}

app.use(express.static(clientDist));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) return next();
  res.sendFile(path.join(clientDist, 'index.html'), (err) => {
    if (err) next();
  });
});

app.use(errorHandler);

async function start() {
  await connectDB();
  await ensureSeeded();
  app.listen(PORT, () => {
    console.log(`[Server] Running on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('[Server] Fatal startup error:', err);
  process.exit(1);
});
