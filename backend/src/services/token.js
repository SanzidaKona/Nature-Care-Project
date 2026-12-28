import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { RefreshToken } from '../models/RefreshToken.js';

const REFRESH_MS = 30 * 24 * 60 * 60_000;
export const COOKIE = 'nc_refresh';
export const cookieOptions = {
  httpOnly: true,
  secure: env.isProd,
  sameSite: env.isProd ? 'none' : 'lax',
  path: '/api/auth',
};
export const hashToken = (t) => crypto.createHash('sha256').update(t).digest('hex');

export async function startSession(req, res, user, remember = true) {
  const refresh = crypto.randomBytes(48).toString('hex');
  const session = await RefreshToken.create({
    user: user._id,
    tokenHash: hashToken(refresh),
    deviceLabel: (req.get('user-agent') || 'Unknown device').slice(0, 200),
    expiresAt: new Date(Date.now() + (remember ? REFRESH_MS : 24 * 60 * 60_000)),
  });
  res.cookie(COOKIE, refresh, { ...cookieOptions, ...(remember && { maxAge: REFRESH_MS }) });
  const accessToken = jwt.sign({ sub: user.id, sid: session.id }, env.jwtSecret, { expiresIn: '15m' });
  return { accessToken, user: user.toPublic() };
}
