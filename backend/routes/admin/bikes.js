import { Router } from 'express';
import { requireAuth } from '../../middleware/requireAuth.js';
import prisma from '../../prisma/client.js';

const router = Router();

const CATS = ['sport', 'naked', 'cruiser', 'enduro-tourer', 'enduro', 'scooter'];

function sanitizeBike(body) {
  return {
    brand:    String(body.brand    ?? '').trim().slice(0, 100),
    name:     String(body.name     ?? '').trim().slice(0, 200),
    cat:      CATS.includes(body.cat) ? body.cat : 'naked',
    price:    Math.max(0, Number(body.price)    || 0),
    cc:       Math.max(0, Number(body.cc)       || 0),
    hp:       Math.max(0, Number(body.hp)       || 0),
    kg:       Math.max(0, Number(body.kg)       || 0),
    year:     Number(body.year)     || new Date().getFullYear(),
    topSpeed: Math.max(0, Number(body.topSpeed) || 0),
    accel:    Math.max(0, Number(body.accel)    || 0),
    tank:     Math.max(0, Number(body.tank)     || 0),
    pop:      Math.max(0, Number(body.pop)      || 0),
    stock:    Math.max(0, Number(body.stock)    || 0),
    img:      String(body.img     ?? '').trim().slice(0, 500),
    gallery:  String(body.gallery ?? '[]').trim(),
    badges:   String(body.badges  ?? '[]').trim(),
    desc:     String(body.desc    ?? '').trim().slice(0, 2000),
  };
}

router.get('/', requireAuth, async (_req, res) => {
  const bikes = await prisma.bike.findMany({ orderBy: { id: 'asc' } });
  res.json(bikes);
});

router.post('/', requireAuth, async (req, res) => {
  const data = sanitizeBike(req.body ?? {});
  if (!data.brand || !data.name) {
    return res.status(400).json({ error: 'Бренд и название обязательны' });
  }
  const bike = await prisma.bike.create({ data });
  res.status(201).json(bike);
});

router.put('/:id', requireAuth, async (req, res) => {
  const id = Number(req.params.id);
  const data = sanitizeBike(req.body ?? {});
  const bike = await prisma.bike.update({ where: { id }, data });
  res.json(bike);
});

router.patch('/:id/stock', requireAuth, async (req, res) => {
  const id    = Number(req.params.id);
  const stock = Number(req.body?.stock);
  if (isNaN(stock) || stock < 0) {
    return res.status(400).json({ error: 'Неверное значение stock' });
  }
  const bike = await prisma.bike.update({ where: { id }, data: { stock } });
  res.json(bike);
});

router.delete('/:id', requireAuth, async (req, res) => {
  const id = Number(req.params.id);
  await prisma.bike.delete({ where: { id } });
  res.json({ ok: true });
});

export default router;
