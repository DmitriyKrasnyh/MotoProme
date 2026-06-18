import { Router } from 'express';
import { requireAuth } from '../../middleware/requireAuth.js';
import prisma from '../../prisma/client.js';

const router = Router();

router.get('/', requireAuth, async (_req, res) => {
  const articles = await prisma.article.findMany({ orderBy: { createdAt: 'desc' } });
  res.json(articles);
});

router.post('/', requireAuth, async (req, res) => {
  const { slug, title, excerpt, content, readTime, published } = req.body ?? {};
  if (!slug || !title) return res.status(400).json({ error: 'slug и title обязательны' });

  const existing = await prisma.article.findUnique({ where: { slug } });
  if (existing) return res.status(400).json({ error: 'Статья с таким slug уже существует' });

  const article = await prisma.article.create({
    data: {
      slug: slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-'),
      title: title.trim(),
      excerpt: (excerpt || '').trim(),
      content: content || '[]',
      readTime: Number(readTime) || 5,
      published: !!published,
    },
  });
  res.status(201).json(article);
});

router.put('/:id', requireAuth, async (req, res) => {
  const id = Number(req.params.id);
  const { slug, title, excerpt, content, readTime, published } = req.body ?? {};
  const article = await prisma.article.update({
    where: { id },
    data: {
      ...(slug && { slug: slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-') }),
      ...(title && { title: title.trim() }),
      excerpt: (excerpt || '').trim(),
      content: content || '[]',
      readTime: Number(readTime) || 5,
      published: !!published,
    },
  });
  res.json(article);
});

router.delete('/:id', requireAuth, async (req, res) => {
  await prisma.article.delete({ where: { id: Number(req.params.id) } });
  res.json({ ok: true });
});

export default router;
