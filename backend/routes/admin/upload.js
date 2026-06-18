import { Router } from 'express';
import multer from 'multer';
import sharp from 'sharp';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { createClient } from '@supabase/supabase-js';
import { requireAuth } from '../../middleware/requireAuth.js';

const router = Router();

const UPLOADS_DIR = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const supabase = process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_KEY
  ? createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY)
  : null;

const BUCKET = 'bikes';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = ['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) return cb(null, true);
    cb(new Error('Допустимые форматы: JPG, PNG, WebP, AVIF, GIF'));
  },
});

async function processAndUpload(buffer) {
  const id = crypto.randomBytes(8).toString('hex');
  const fullName = `${id}.webp`;
  const thumbName = `thumb_${id}.webp`;

  const fullBuf = await sharp(buffer)
    .resize(1200, 900, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer();

  const thumbBuf = await sharp(buffer)
    .resize(600, 400, { fit: 'cover' })
    .webp({ quality: 75 })
    .toBuffer();

  if (supabase) {
    const [fullRes, thumbRes] = await Promise.all([
      supabase.storage.from(BUCKET).upload(fullName, fullBuf, { contentType: 'image/webp', upsert: true }),
      supabase.storage.from(BUCKET).upload(thumbName, thumbBuf, { contentType: 'image/webp', upsert: true }),
    ]);
    if (fullRes.error) throw new Error(fullRes.error.message);
    if (thumbRes.error) throw new Error(thumbRes.error.message);

    const { data: fullUrl } = supabase.storage.from(BUCKET).getPublicUrl(fullName);
    const { data: thumbUrl } = supabase.storage.from(BUCKET).getPublicUrl(thumbName);

    return { full: fullUrl.publicUrl, thumb: thumbUrl.publicUrl };
  }

  await fs.promises.writeFile(path.join(UPLOADS_DIR, fullName), fullBuf);
  await fs.promises.writeFile(path.join(UPLOADS_DIR, thumbName), thumbBuf);
  return { full: `/uploads/${fullName}`, thumb: `/uploads/${thumbName}` };
}

router.post('/', requireAuth, (req, res) => {
  upload.array('images', 10)(req, res, async (err) => {
    if (err) {
      const msg = err instanceof multer.MulterError
        ? (err.code === 'LIMIT_FILE_SIZE' ? 'Файл слишком большой (макс. 10 МБ)' : err.message)
        : err.message;
      return res.status(400).json({ error: msg });
    }
    if (!req.files?.length) {
      return res.status(400).json({ error: 'Файлы не выбраны' });
    }
    try {
      const results = await Promise.all(req.files.map(f => processAndUpload(f.buffer)));
      res.json({ urls: results.map(r => r.full), thumbs: results.map(r => r.thumb), details: results });
    } catch (e) {
      res.status(500).json({ error: `Ошибка обработки: ${e.message}` });
    }
  });
});

export default router;
