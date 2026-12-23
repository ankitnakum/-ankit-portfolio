import express from 'express';
import fs from 'fs';
import path from 'path';
import { requireAdmin } from '../middleware/auth.js';
import { uploadImage, uploadResume, UPLOADS_DIR } from '../middleware/upload.js';
import {
  listAll,
  findById,
  createOne,
  updateById,
  updateMany,
  deleteById,
  countAll,
} from '../data/store.js';
import { isMongoConnected } from '../config/db.js';

const router = express.Router();

// Protect all admin routes
router.use(requireAdmin);

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Dashboard overview stats
router.get('/stats', async (_req, res, next) => {
  try {
    const [totalProjects, totalSkills, totalMessages, unreadMessages, recentMessages] = await Promise.all([
      countAll('projects'),
      countAll('skills'),
      countAll('messages'),
      countAll('messages', { isRead: false }),
      listAll('messages', { createdAt: -1 }),
    ]);

    res.json({
      totalProjects,
      totalSkills,
      totalMessages,
      unreadMessages,
      databaseMode: isMongoConnected() ? 'MongoDB' : 'Local JSON Store',
      recentMessages: recentMessages.slice(0, 5),
    });
  } catch (err) {
    next(err);
  }
});

// Profile management
router.get('/profile', async (_req, res, next) => {
  try {
    const profiles = await listAll('profiles', { createdAt: 1 });
    res.json(profiles[0] || null);
  } catch (err) {
    next(err);
  }
});

router.put('/profile', async (req, res, next) => {
  try {
    const profiles = await listAll('profiles', { createdAt: 1 });
    const allowed = {
      name: req.body.name,
      role: req.body.role,
      animatedTitles: Array.isArray(req.body.animatedTitles) ? req.body.animatedTitles : undefined,
      heroDescription: req.body.heroDescription,
      aboutIntro: req.body.aboutIntro,
      aboutEducationSummary: req.body.aboutEducationSummary,
      aboutInterests: Array.isArray(req.body.aboutInterests) ? req.body.aboutInterests : undefined,
      careerObjective: req.body.careerObjective,
      strengths: Array.isArray(req.body.strengths) ? req.body.strengths : undefined,
      location: req.body.location,
      email: req.body.email,
      phone: req.body.phone,
      profilePhotoUrl: req.body.profilePhotoUrl,
      availabilityText: req.body.availabilityText,
    };
    Object.keys(allowed).forEach((k) => allowed[k] === undefined && delete allowed[k]);

    if (profiles[0]) {
      const updated = await updateById('profiles', profiles[0]._id, allowed);
      return res.json(updated);
    }
    const created = await createOne('profiles', allowed);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

// Image upload (profile photo or project screenshot)
router.post('/upload/image', uploadImage.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No image file provided.' });
  res.json({
    url: `/uploads/${req.file.filename}`,
    filename: req.file.filename,
    size: req.file.size,
  });
});

// Resume upload & replace
router.post('/resume/upload', uploadResume.single('file'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No PDF file provided.' });

    // Mark previous resumes inactive
    await updateMany('resumes', { isActive: true }, { isActive: false });

    const created = await createOne('resumes', {
      fileName: req.file.filename,
      originalName: req.file.originalname || 'Ankit_Nakum_Resume.pdf',
      fileUrl: `/uploads/${req.file.filename}`,
      mimeType: req.file.mimetype,
      sizeBytes: req.file.size,
      isActive: true,
    });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

router.delete('/resume/:id', async (req, res, next) => {
  try {
    const existing = await findById('resumes', req.params.id);
    if (!existing) return res.status(404).json({ message: 'Resume not found' });
    const filePath = path.join(UPLOADS_DIR, path.basename(existing.fileName));
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    await deleteById('resumes', req.params.id);

    // If the deleted resume was active, automatically re-activate the latest remaining resume
    if (existing.isActive) {
      const remaining = await listAll('resumes', { createdAt: -1 });
      if (remaining[0]) {
        await updateById('resumes', remaining[0]._id, { isActive: true });
      }
    }

    res.json({ message: 'Resume deleted' });
  } catch (err) {
    next(err);
  }
});

// Generic CRUD factory for portfolio collections
const CRUD_COLLECTIONS = [
  { route: 'skills', collection: 'skills' },
  { route: 'projects', collection: 'projects' },
  { route: 'education', collection: 'education' },
  { route: 'experience', collection: 'experience' },
  { route: 'certifications', collection: 'certifications' },
  { route: 'achievements', collection: 'achievements' },
  { route: 'social-links', collection: 'socialLinks' },
];

for (const { route, collection } of CRUD_COLLECTIONS) {
  router.get(`/${route}`, async (_req, res, next) => {
    try {
      const items = await listAll(collection, { order: 1, createdAt: -1 });
      res.json(items);
    } catch (err) {
      next(err);
    }
  });

  router.post(`/${route}`, async (req, res, next) => {
    try {
      const body = { ...req.body };
      if (collection === 'projects') {
        body.slug = body.slug ? slugify(body.slug) : `${slugify(body.title)}-${Date.now().toString(36).slice(-4)}`;
      }
      const created = await createOne(collection, body);
      res.status(201).json(created);
    } catch (err) {
      next(err);
    }
  });

  router.put(`/${route}/:id`, async (req, res, next) => {
    try {
      const body = { ...req.body };
      if (collection === 'projects' && body.slug) {
        body.slug = slugify(body.slug);
      }
      const updated = await updateById(collection, req.params.id, body);
      if (!updated) return res.status(404).json({ message: 'Item not found' });
      res.json(updated);
    } catch (err) {
      next(err);
    }
  });

  router.delete(`/${route}/:id`, async (req, res, next) => {
    try {
      const ok = await deleteById(collection, req.params.id);
      if (!ok) return res.status(404).json({ message: 'Item not found' });
      res.json({ message: 'Deleted successfully' });
    } catch (err) {
      next(err);
    }
  });
}

// Contact messages management
router.get('/messages', async (_req, res, next) => {
  try {
    const items = await listAll('messages', { createdAt: -1 });
    res.json(items);
  } catch (err) {
    next(err);
  }
});

router.patch('/messages/:id/read', async (req, res, next) => {
  try {
    const isRead = typeof req.body.isRead === 'boolean' ? req.body.isRead : true;
    const updated = await updateById('messages', req.params.id, { isRead });
    if (!updated) return res.status(404).json({ message: 'Message not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.delete('/messages/:id', async (req, res, next) => {
  try {
    const ok = await deleteById('messages', req.params.id);
    if (!ok) return res.status(404).json({ message: 'Message not found' });
    res.json({ message: 'Message deleted' });
  } catch (err) {
    next(err);
  }
});

export default router;
