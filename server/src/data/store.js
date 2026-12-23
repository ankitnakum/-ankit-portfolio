import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { fileURLToPath } from 'url';
import { isMongoConnected } from '../config/db.js';
import {
  Admin,
  Profile,
  Skill,
  Project,
  Education,
  Experience,
  Certification,
  Achievement,
  ContactMessage,
  Resume,
  SocialLink,
} from '../models/index.js';
import { seedData } from './seedData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const LOCAL_DB_PATH = path.join(__dirname, 'local-db.json');

const MODEL_MAP = {
  admins: Admin,
  profiles: Profile,
  skills: Skill,
  projects: Project,
  education: Education,
  experience: Experience,
  certifications: Certification,
  achievements: Achievement,
  messages: ContactMessage,
  resumes: Resume,
  socialLinks: SocialLink,
};

function createEmptyLocalDB() {
  return {
    admins: [],
    profiles: [],
    skills: [],
    projects: [],
    education: [],
    experience: [],
    certifications: [],
    achievements: [],
    messages: [],
    resumes: [],
    socialLinks: [],
  };
}

function readLocalDB() {
  if (!fs.existsSync(LOCAL_DB_PATH)) {
    const empty = createEmptyLocalDB();
    fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(empty, null, 2), 'utf-8');
    return empty;
  }
  const raw = fs.readFileSync(LOCAL_DB_PATH, 'utf-8');
  return JSON.parse(raw);
}

function writeLocalDB(db) {
  fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(db, null, 2), 'utf-8');
}

function withId(doc) {
  if (!doc) return null;
  if (typeof doc.toObject === 'function') {
    const obj = doc.toObject();
    return { ...obj, _id: String(obj._id) };
  }
  return { ...doc, _id: String(doc._id) };
}

function genId() {
  return crypto.randomBytes(12).toString('hex');
}

function sortItems(items, sortSpec = { order: 1, createdAt: 1 }) {
  const entries = Object.entries(sortSpec);
  return [...items].sort((a, b) => {
    for (const [key, dir] of entries) {
      const av = a[key] ?? '';
      const bv = b[key] ?? '';
      if (av === bv) continue;
      if (typeof av === 'number' && typeof bv === 'number') {
        return dir === -1 ? bv - av : av - bv;
      }
      const as = String(av);
      const bs = String(bv);
      return dir === -1 ? bs.localeCompare(as) : as.localeCompare(bs);
    }
    return 0;
  });
}

export async function ensureSeeded() {
  const adminEmail = (process.env.ADMIN_EMAIL || 'nakumankit999@gmail.com').toLowerCase();
  const adminName = process.env.ADMIN_NAME || 'Ankit Nakum';
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@12345';

  if (isMongoConnected()) {
    const adminCount = await Admin.countDocuments();
    if (adminCount === 0) {
      const passwordHash = await bcrypt.hash(adminPassword, 12);
      await Admin.create({ name: adminName, email: adminEmail, passwordHash, role: 'admin' });
      console.log(`[Seed] Created default admin in MongoDB (${adminEmail})`);
    }
    if ((await Profile.countDocuments()) === 0) {
      await Profile.create(seedData.profile);
    }
    if ((await Skill.countDocuments()) === 0) {
      await Skill.insertMany(seedData.skills);
    }
    if ((await Project.countDocuments()) === 0) {
      await Project.insertMany(seedData.projects);
    }
    if ((await Education.countDocuments()) === 0) {
      await Education.insertMany(seedData.education);
    }
    if ((await Experience.countDocuments()) === 0) {
      await Experience.insertMany(seedData.experience);
    }
    if ((await Certification.countDocuments()) === 0) {
      await Certification.insertMany(seedData.certifications);
    }
    if ((await Achievement.countDocuments()) === 0) {
      await Achievement.insertMany(seedData.achievements);
    }
    if ((await SocialLink.countDocuments()) === 0) {
      await SocialLink.insertMany(seedData.socialLinks);
    }
    return;
  }

  // Local JSON fallback store
  const db = readLocalDB();
  let dirty = false;
  const now = new Date().toISOString();

  if (db.admins.length === 0) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    db.admins.push({
      _id: genId(),
      name: adminName,
      email: adminEmail,
      passwordHash,
      role: 'admin',
      createdAt: now,
      updatedAt: now,
    });
    dirty = true;
    console.log(`[Seed] Created default admin in local store (${adminEmail})`);
  }

  if (db.profiles.length === 0) {
    db.profiles.push({ _id: genId(), ...seedData.profile, createdAt: now, updatedAt: now });
    dirty = true;
  }

  for (const key of ['skills', 'projects', 'education', 'experience', 'certifications', 'achievements', 'socialLinks']) {
    if (db[key].length === 0 && seedData[key]?.length) {
      db[key] = seedData[key].map((item) => ({
        _id: genId(),
        ...item,
        createdAt: now,
        updatedAt: now,
      }));
      dirty = true;
    }
  }

  if (dirty) {
    writeLocalDB(db);
  }
}

export async function listAll(collection, sortSpec = { order: 1, createdAt: 1 }) {
  if (isMongoConnected()) {
    const docs = await MODEL_MAP[collection].find().sort(sortSpec).lean();
    return docs.map((d) => ({ ...d, _id: String(d._id) }));
  }
  const db = readLocalDB();
  return sortItems(db[collection] || [], sortSpec);
}

export async function findOne(collection, filter = {}) {
  if (isMongoConnected()) {
    const doc = await MODEL_MAP[collection].findOne(filter).lean();
    return doc ? { ...doc, _id: String(doc._id) } : null;
  }
  const db = readLocalDB();
  const items = db[collection] || [];
  const match = items.find((item) =>
    Object.entries(filter).every(([k, v]) => String(item[k] ?? '') === String(v ?? ''))
  );
  return match ? { ...match } : null;
}

export async function findById(collection, id) {
  if (isMongoConnected()) {
    try {
      const doc = await MODEL_MAP[collection].findById(id).lean();
      return doc ? { ...doc, _id: String(doc._id) } : null;
    } catch {
      return null;
    }
  }
  const db = readLocalDB();
  const item = (db[collection] || []).find((x) => String(x._id) === String(id));
  return item ? { ...item } : null;
}

export async function createOne(collection, payload) {
  if (isMongoConnected()) {
    const doc = await MODEL_MAP[collection].create(payload);
    return withId(doc);
  }
  const db = readLocalDB();
  const now = new Date().toISOString();
  const newItem = { _id: genId(), ...payload, createdAt: now, updatedAt: now };
  if (!db[collection]) db[collection] = [];
  db[collection].push(newItem);
  writeLocalDB(db);
  return { ...newItem };
}

export async function updateById(collection, id, payload) {
  if (isMongoConnected()) {
    const doc = await MODEL_MAP[collection].findByIdAndUpdate(id, payload, { new: true, runValidators: true }).lean();
    return doc ? { ...doc, _id: String(doc._id) } : null;
  }
  const db = readLocalDB();
  const idx = (db[collection] || []).findIndex((x) => String(x._id) === String(id));
  if (idx === -1) return null;
  db[collection][idx] = {
    ...db[collection][idx],
    ...payload,
    _id: db[collection][idx]._id,
    updatedAt: new Date().toISOString(),
  };
  writeLocalDB(db);
  return { ...db[collection][idx] };
}

export async function updateMany(collection, filter, update) {
  if (isMongoConnected()) {
    await MODEL_MAP[collection].updateMany(filter, update);
    return;
  }
  const db = readLocalDB();
  db[collection] = (db[collection] || []).map((item) => {
    const matches = Object.entries(filter).every(([k, v]) => item[k] === v);
    if (!matches) return item;
    return { ...item, ...update, updatedAt: new Date().toISOString() };
  });
  writeLocalDB(db);
}

export async function deleteById(collection, id) {
  if (isMongoConnected()) {
    const doc = await MODEL_MAP[collection].findByIdAndDelete(id).lean();
    return Boolean(doc);
  }
  const db = readLocalDB();
  const before = (db[collection] || []).length;
  db[collection] = (db[collection] || []).filter((x) => String(x._id) !== String(id));
  if (db[collection].length === before) return false;
  writeLocalDB(db);
  return true;
}

export async function countAll(collection, filter = {}) {
  if (isMongoConnected()) {
    return MODEL_MAP[collection].countDocuments(filter);
  }
  const db = readLocalDB();
  const items = db[collection] || [];
  if (Object.keys(filter).length === 0) return items.length;
  return items.filter((item) => Object.entries(filter).every(([k, v]) => item[k] === v)).length;
}
