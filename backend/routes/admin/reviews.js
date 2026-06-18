import { Router } from 'express';
import { requireAuth } from '../../middleware/requireAuth.js';
import prisma from '../../prisma/client.js';

const router = Router();

router.get('/', requireAuth, async (req, res) => {
  const reviews = await prisma.review.findMany({
    orderBy: { id: 'desc' },
    include: { bike: { select: { brand: true, name: true } } },
  });
  res.json(reviews);
});

router.patch('/:id', requireAuth, async (req, res) => {
  const id = Number(req.params.id);
  const { approved } = req.body ?? {};
  if (typeof approved !== 'boolean') {
    return res.status(400).json({ error: 'approved must be boolean' });
  }
  const review = await prisma.review.update({ where: { id }, data: { approved } });
  res.json(review);
});

router.delete('/:id', requireAuth, async (req, res) => {
  const id = Number(req.params.id);
  await prisma.review.delete({ where: { id } });
  res.json({ ok: true });
});

export default router;
