import jwt from 'jsonwebtoken';
import { findById } from '../data/store.js';

export function getCookieName() {
  return process.env.COOKIE_NAME || 'ankit_admin_token';
}

export function getJwtSecret() {
  return process.env.JWT_SECRET || 'dev_secret_change_me_in_production';
}

export function signAdminToken(admin) {
  return jwt.sign(
    { sub: String(admin._id), email: admin.email, role: admin.role },
    getJwtSecret(),
    { expiresIn: '7d' }
  );
}

export async function requireAdmin(req, res, next) {
  try {
    const cookieToken = req.cookies?.[getCookieName()];
    const authHeader = req.headers.authorization;
    const bearerToken = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;
    const token = cookieToken || bearerToken;

    if (!token) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const decoded = jwt.verify(token, getJwtSecret());
    const admin = await findById('admins', decoded.sub);
    if (!admin) {
      return res.status(401).json({ message: 'Invalid session' });
    }

    req.admin = {
      _id: String(admin._id),
      name: admin.name,
      email: admin.email,
      role: admin.role,
    };
    return next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired session' });
  }
}
