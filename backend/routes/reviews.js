import { Router } from 'express';
import prisma from '../prisma/client.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const where = { approved: true };
    if (req.query.bikeId) where.bikeId = Number(req.query.bikeId);
    const reviews = await prisma.review.findMany({ where, orderBy: { id: 'asc' } });
    res.json(reviews);
  } catch (e) {
    res.status(500).json({ error: 'Ошибка БД' });
  }
});

export default router;
