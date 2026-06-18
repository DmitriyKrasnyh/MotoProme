import { Router } from 'express';
import { requireAuth } from '../../middleware/requireAuth.js';
import prisma from '../../prisma/client.js';

const router = Router();

const VALID_STATUSES = ['new', 'working', 'done', 'cancelled'];

router.get('/', requireAuth, async (req, res) => {
  const { status, from, to, search } = req.query;

  const where = {};
  if (status && VALID_STATUSES.includes(status)) where.status = status;
  if (from || to) {
    where.createdAt = {};
    if (from) where.createdAt.gte = new Date(from);
    if (to)   where.createdAt.lte = new Date(to + 'T23:59:59');
  }
  if (search) {
    where.OR = [
      { name:  { contains: search } },
      { phone: { contains: search } },
    ];
  }

  const apps = await prisma.application.findMany({
    where,
    orderBy: { createdAt: 'desc' },
  });
  res.json(apps);
});

router.patch('/:id', requireAuth, async (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body ?? {};

  if (!VALID_STATUSES.includes(status)) {
    return res.status(400).json({ error: 'Недопустимый статус' });
  }

  const app = await prisma.application.update({ where: { id }, data: { status } });
  res.json(app);
});

export default router;
