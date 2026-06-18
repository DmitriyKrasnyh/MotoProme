import { Router } from 'express';
import prisma from '../prisma/client.js';

const router = Router();

router.get('/', async (_req, res) => {
  const articles = await prisma.article.findMany({
    where: { published: true },
    orderBy: { createdAt: 'desc' },
    select: { id: true, slug: true, title: true, excerpt: true, readTime: true, createdAt: true },
  });
  res.json(articles);
});

router.get('/:slug', async (req, res) => {
  const article = await prisma.article.findUnique({
    where: { slug: req.params.slug },
  });
  if (!article || !article.published) {
    return res.status(404).json({ error: 'Статья не найдена' });
  }
  res.json(article);
});

export default router;
