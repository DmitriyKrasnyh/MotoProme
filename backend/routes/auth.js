import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { rateLimit } from 'express-rate-limit';
import { bruteForceProtection, recordLoginFailure, clearLoginAttempts } from '../middleware/security.js';

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { error: 'Слишком много попыток входа, попробуйте через 15 минут' },
});

router.post('/login', loginLimiter, bruteForceProtection, async (req, res) => {
  const { email, password } = req.body ?? {};

  const adminEmail = process.env.ADMIN_EMAIL;
  const adminHash  = process.env.ADMIN_PASSWORD_HASH;
  const secret     = process.env.JWT_SECRET;

  if (!adminEmail || !adminHash || !secret) {
    return res.status(500).json({ error: 'Admin-аккаунт не настроен в .env' });
  }

  if (!email || !password) {
    return res.status(400).json({ error: 'Email и пароль обязательны' });
  }

  if (email !== adminEmail) {
    recordLoginFailure(req);
    return res.status(401).json({ error: 'Неверные данные' });
  }

  const match = await bcrypt.compare(String(password), adminHash);
  if (!match) {
    recordLoginFailure(req);
    return res.status(401).json({ error: 'Неверные данные' });
  }

  clearLoginAttempts(req);
  const token = jwt.sign({ role: 'admin' }, secret, { expiresIn: '24h' });
  res.json({ token, expiresIn: 86400 });
});

export default router;
