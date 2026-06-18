import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import prisma from '../prisma/client.js';

const router = Router();

const limiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  message: { error: 'Слишком много запросов, попробуйте позже' },
});

router.post('/', limiter, async (req, res) => {
  const { email, bikeId } = req.body ?? {};

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Введите корректный email' });
  }
  if (!bikeId || typeof bikeId !== 'number') {
    return res.status(400).json({ error: 'Не указан мотоцикл' });
  }

  const existing = await prisma.stockAlert.findFirst({
    where: { email, bikeId },
  });
  if (existing) {
    return res.json({ ok: true, message: 'Вы уже подписаны' });
  }

  await prisma.stockAlert.create({ data: { email, bikeId } });
  res.json({ ok: true, message: 'Вы получите уведомление при поступлении' });
});

export default router;
