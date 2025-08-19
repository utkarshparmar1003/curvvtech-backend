import { verifyJwt } from '../utils/jwt.js';
import { User } from '../models/User.js';

export async function authRequired(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) return res.status(401).json({ success: false, message: 'Missing token' });
    const decoded = verifyJwt(token);
    const user = await User.findById(decoded.id).lean();
    if (!user) return res.status(401).json({ success: false, message: 'Invalid user' });
    req.user = { id: user._id.toString(), role: user.role, name: user.name, email: user.email };
    next();
  } catch (e) {
    return res.status(401).json({ success: false, message: 'Invalid or expired token' });
  }
}

export function requireOwnerOrAdmin(getOwnerId) {
  return (req, res, next) => {
    const ownerId = getOwnerId(req);
    if (req.user.role === 'admin' || req.user.id === String(ownerId)) return next();
    return res.status(403).json({ success: false, message: 'Forbidden' });
  };
}
