import express from 'express';
import bcrypt from 'bcryptjs';
import { body, validationResult } from 'express-validator';
import { findOne, updateById } from '../data/store.js';
import { getCookieName, requireAdmin, signAdminToken } from '../middleware/auth.js';
import { authLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

router.post(
  '/login',
  authLimiter,
  [
    body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
    body('password').isString().notEmpty().withMessage('Password is required'),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ message: errors.array()[0].msg });
      }

      const { email, password } = req.body;
      const admin = await findOne('admins', { email: email.toLowerCase() });
      if (!admin) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      const ok = await bcrypt.compare(password, admin.passwordHash);
      if (!ok) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      await updateById('admins', admin._id, { lastLoginAt: new Date().toISOString() });

      const token = signAdminToken(admin);
      const isProd = process.env.NODE_ENV === 'production';
      res.cookie(getCookieName(), token, {
        httpOnly: true,
        sameSite: isProd ? 'none' : 'lax',
        secure: isProd,
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });

      return res.json({
        admin: { _id: admin._id, name: admin.name, email: admin.email, role: admin.role },
      });
    } catch (err) {
      next(err);
    }
  }
);

router.post('/logout', (_req, res) => {
  const isProd = process.env.NODE_ENV === 'production';
  res.clearCookie(getCookieName(), {
    httpOnly: true,
    sameSite: isProd ? 'none' : 'lax',
    secure: isProd,
  });
  res.json({ message: 'Logged out successfully' });
});

router.get('/me', requireAdmin, (req, res) => {
  res.json({ admin: req.admin });
});

export default router;
