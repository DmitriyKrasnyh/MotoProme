import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import { ipBlocker, suspiciousPatternDetector, securityHeaders, getSecurityStats } from './middleware/security.js';
import bikesRouter from './routes/bikes.js';
import reviewsRouter from './routes/reviews.js';
import applicationsRouter from './routes/applications.js';
import articlesRouter from './routes/articles.js';
import authRouter from './routes/auth.js';
import adminApplicationsRouter from './routes/admin/applications.js';
import adminBikesRouter from './routes/admin/bikes.js';
import adminReviewsRouter from './routes/admin/reviews.js';
import adminUploadRouter from './routes/admin/upload.js';
import adminArticlesRouter from './routes/admin/articles.js';
import stockAlertsRouter from './routes/stockAlerts.js';
import sitemapRouter from './routes/sitemap.js';

const app = express();
const PORT = process.env.PORT || 4000;

// Разрешённые origins: dev-сервер Vite + продакшн-домен из env
const ALLOWED_ORIGINS = [
  'http://localhost:5173',
  'http://localhost:4173',
  ...(process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',').map(s => s.trim()) : []),
];

app.set('trust proxy', 1);
app.use(ipBlocker);
app.use(securityHeaders);
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "https://mc.yandex.ru", "https://embed.tawk.to"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "https://images.unsplash.com", "https://res.cloudinary.com", "https://mc.yandex.ru"],
      connectSrc: ["'self'", "https://mc.yandex.ru"],
      frameSrc: ["https://yandex.ru"],
    },
  },
  crossOriginEmbedderPolicy: false,
}));
app.use(cors({
  origin: (origin, cb) => {
    // Разрешаем запросы без origin (curl, Postman, server-to-server)
    if (!origin || ALLOWED_ORIGINS.includes(origin)) return cb(null, true);
    cb(new Error(`CORS: origin ${origin} не разрешён`));
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  credentials: true,
}));
app.use(express.json({ limit: '16kb' }));
app.use(suspiciousPatternDetector);

// Лимит на все API-запросы: 200 в 15 минут
app.use('/api', rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Слишком много запросов, попробуйте позже' },
}));

app.get('/api/health', (_req, res) => res.json({ ok: true, ts: Date.now() }));
app.get('/api/admin/security', (req, res) => {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: 'Unauthorized' });
  res.json(getSecurityStats());
});

app.use('/sitemap.xml', sitemapRouter);
app.use('/api/bikes', bikesRouter);
app.use('/api/reviews', reviewsRouter);
app.use('/api/applications', applicationsRouter);
app.use('/api/articles', articlesRouter);
app.use('/api/stock-alerts', stockAlertsRouter);
app.use('/api/auth', authRouter);
app.use('/api/admin/applications', adminApplicationsRouter);
app.use('/api/admin/bikes', adminBikesRouter);
app.use('/api/admin/reviews', adminReviewsRouter);
app.use('/api/admin/upload', adminUploadRouter);
app.use('/api/admin/articles', adminArticlesRouter);
app.use('/uploads', express.static('uploads'));

// 404 для неизвестных маршрутов
app.use((req, res) => {
  res.status(404).json({ error: 'Маршрут не найден' });
});

// Глобальный обработчик ошибок
app.use((err, req, res, _next) => {
  if (err.message?.startsWith('CORS:')) {
    return res.status(403).json({ error: err.message });
  }
  console.error(err);
  res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

app.listen(PORT, () => {
  console.log(`MOTO PRIME API запущен на порту ${PORT}`);
});
