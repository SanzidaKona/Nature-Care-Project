import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { User } from '../models/User.js';
import { RefreshToken } from '../models/RefreshToken.js';
import { ApiError } from '../utils/ApiError.js';

export async function requireAuth(req, res, next) {
  const [type, token] = (req.get('authorization') || '').split(' ');
  if (type !== 'Bearer' || !token) throw new ApiError(401, 'Login required');

  let payload;
  try {
    payload = jwt.verify(token, env.jwtSecret, { algorithms: ['HS256'] });
  } catch {
    throw new ApiError(401, 'Invalid or expired token');
  }
  const [user, session] = await Promise.all([
    User.findById(payload.sub),
    RefreshToken.exists({ _id: payload.sid, user: payload.sub }),
  ]);
  if (!user?.active || !session) throw new ApiError(401, 'Session ended');
  req.user = user;
  req.sessionId = payload.sid;
  next();
}

export const requireRole = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user?.role)) throw new ApiError(403, 'Access denied');
  next();
};

// Guests may continue; a sent token must still be valid
export async function optionalAuth(req, res, next) {
  if (!req.get('authorization')) return next();
  return requireAuth(req, res, next);
}
