import express from 'express';
import { body, validationResult } from 'express-validator';
import { createOne } from '../data/store.js';
import { contactLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

router.post(
  '/',
  contactLimiter,
  [
    body('name').trim().isLength({ min: 2, max: 120 }).withMessage('Please enter your full name (2–120 characters).'),
    body('email').trim().isEmail().withMessage('Please enter a valid email address.').normalizeEmail(),
    body('subject').trim().isLength({ min: 2, max: 200 }).withMessage('Please enter a subject.'),
    body('message').trim().isLength({ min: 10, max: 4000 }).withMessage('Message must be at least 10 characters.'),
  ],
  async (req, res, next) => {
    try {
      // Honeypot spam protection
      if (req.body.website && String(req.body.website).trim() !== '') {
        return res.status(200).json({ message: 'Message sent successfully.' });
      }

      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ message: errors.array()[0].msg });
      }

      const created = await createOne('messages', {
        name: req.body.name.trim(),
        email: req.body.email.trim(),
        subject: req.body.subject.trim(),
        message: req.body.message.trim(),
        isRead: false,
        ipAddress: req.ip || '',
      });

      res.status(201).json({
        message: 'Thank you! Your message has been received.',
        id: created._id,
      });
    } catch (err) {
      next(err);
    }
  }
);

export default router;
