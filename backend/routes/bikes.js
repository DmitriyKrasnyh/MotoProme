import { Router } from 'express';
import prisma from '../prisma/client.js';

const router = Router();

function parseBike(bike) {
  return {
    ...bike,
    gallery: JSON.parse(bike.gallery),
    badges:  JSON.parse(bike.badges),
  };
}

router.get('/', async (req, res) => {
  try {
    const bikes = await prisma.bike.findMany({ orderBy: { id: 'asc' } });
    res.json(bikes.map(parseBike));
  } catch (e) {
    res.status(500).json({ error: 'Ошибка БД' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const bike = await prisma.bike.findUnique({
      where: { id: Number(req.params.id) }
    });
    if (!bike) return res.status(404).json({ error: 'Мотоцикл не найден' });
    res.json(parseBike(bike));
  } catch (e) {
    res.status(500).json({ error: 'Ошибка БД' });
  }
});

export default router;
