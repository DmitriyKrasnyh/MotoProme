import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import prisma from '../prisma/client.js';
import { notifyManager } from '../services/mailer.js';

const router = Router();

const ALLOWED_TYPES = ['Купить мотоцикл', 'Тест-драйв', 'Кредит', 'Трейд-ин', 'Консультация'];
const PHONE_RE = /^\+7\s?\(?\d{3}\)?[\s\-]?\d{3}[\s\-]?\d{2}[\s\-]?\d{2}$/;

// Жёсткий лимит на отправку заявок: 5 в час с одного IP
const submitLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  message: { error: 'Слишком много заявок. Попробуйте через час или позвоните нам.' },
  standardHeaders: true,
  legacyHeaders: false,
});

function sanitizeStr(val, maxLen) {
  if (typeof val !== 'string') return null;
  return val.trim().slice(0, maxLen) || null;
}

router.get('/', async (req, res) => {
  try {
    const applications = await prisma.application.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(applications);
  } catch {
    res.status(500).json({ error: 'Ошибка БД' });
  }
});

router.post('/', submitLimiter, async (req, res) => {
  const name        = sanitizeStr(req.body.name, 100);
  const phone       = sanitizeStr(req.body.phone, 30);
  const bikeName    = sanitizeStr(req.body.bikeName, 200);
  const rawType     = sanitizeStr(req.body.requestType, 50);
  const requestType = ALLOWED_TYPES.includes(rawType) ? rawType : 'Консультация';
  const comment     = sanitizeStr(req.body.comment, 500);
  const bikeId      = req.body.bikeId ? Number(req.body.bikeId) : null;

  if (!name) {
    return res.status(400).json({ error: 'Поле "Имя" обязательно' });
  }
  if (!phone || !PHONE_RE.test(phone)) {
    return res.status(400).json({ error: 'Введите корректный номер телефона' });
  }
  if (bikeId !== null && (!Number.isInteger(bikeId) || bikeId < 1)) {
    return res.status(400).json({ error: 'Некорректный ID мотоцикла' });
  }

  try {
    const application = await prisma.application.create({
      data: { bikeId, bikeName, name, phone, requestType, comment }
    });

    notifyManager(application).catch(err =>
      console.error('Email error:', err.message)
    );

    res.status(201).json(application);
  } catch {
    res.status(500).json({ error: 'Ошибка БД' });
  }
});

export default router;
