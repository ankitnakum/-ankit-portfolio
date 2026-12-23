import express from 'express';
import { listAll, findOne } from '../data/store.js';

const router = express.Router();

// Combined public portfolio payload (fast single round-trip)
router.get('/all', async (_req, res, next) => {
  try {
    const [
      profiles,
      skills,
      projects,
      education,
      experience,
      certifications,
      achievements,
      resumes,
      socialLinks,
    ] = await Promise.all([
      listAll('profiles', { createdAt: 1 }),
      listAll('skills', { order: 1, createdAt: 1 }),
      listAll('projects', { order: 1, createdAt: -1 }),
      listAll('education', { order: 1, createdAt: 1 }),
      listAll('experience', { order: 1, createdAt: 1 }),
      listAll('certifications', { order: 1, createdAt: 1 }),
      listAll('achievements', { order: 1, createdAt: 1 }),
      listAll('resumes', { createdAt: -1 }),
      listAll('socialLinks', { order: 1, createdAt: 1 }),
    ]);

    const activeResume = resumes.find((r) => r.isActive) || resumes[0] || null;

    res.json({
      profile: profiles[0] || null,
      skills,
      projects,
      education,
      experience,
      certifications,
      achievements,
      resume: activeResume,
      socialLinks,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/projects', async (req, res, next) => {
  try {
    const { search = '', tech = '', category = '' } = req.query;
    let projects = await listAll('projects', { order: 1, createdAt: -1 });
    if (search) {
      const q = String(search).toLowerCase();
      projects = projects.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          (p.technologies || []).some((t) => t.toLowerCase().includes(q))
      );
    }
    if (tech && tech !== 'All') {
      projects = projects.filter((p) => (p.technologies || []).includes(String(tech)));
    }
    if (category && category !== 'All') {
      projects = projects.filter((p) => p.category === String(category));
    }
    res.json(projects);
  } catch (err) {
    next(err);
  }
});

router.get('/projects/:slug', async (req, res, next) => {
  try {
    const project = await findOne('projects', { slug: req.params.slug });
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(project);
  } catch (err) {
    next(err);
  }
});

export default router;
