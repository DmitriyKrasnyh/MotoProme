import { Router } from 'express';
import prisma from '../prisma/client.js';

const router = Router();

const BASE = process.env.SITE_URL || 'https://motoprime.ru';

router.get('/', async (req, res) => {
  try {
    const bikes = await prisma.bike.findMany({ select: { id: true, brand: true }, orderBy: { id: 'asc' } });

    const brands = [...new Set(bikes.map(b => b.brand))];
    const brandSlugs = brands.map(b => b.toLowerCase().replace(/\s+/g, '-'));
    const staticUrls = ['/', '/blog', '/privacy', '/terms'];
    const blogUrls = ['/blog/perviy-mototsikl', '/blog/kak-sekonomit-na-mototsikle', '/blog/proverka-vin-mototsikla'];
    const bikeUrls = bikes.map(b => `/bikes/${b.id}`);
    const brandUrls = brandSlugs.map(s => `/brands/${s}`);
    const all = [...staticUrls, ...bikeUrls, ...brandUrls, ...blogUrls];

    const urls = all.map(path => `
  <url>
    <loc>${BASE}${path}</loc>
    <changefreq>${path === '/' ? 'daily' : 'weekly'}</changefreq>
    <priority>${path === '/' ? '1.0' : '0.8'}</priority>
  </url>`).join('');

    res.setHeader('Content-Type', 'application/xml');
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}
</urlset>`);
  } catch {
    res.status(500).send('Error generating sitemap');
  }
});

export default router;
