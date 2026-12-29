import bcrypt from 'bcrypt';
import { OAuth2Client } from 'google-auth-library';
import { User } from '../models/User.js';
import { DoctorProfile } from '../models/DoctorProfile.js';
import { RefreshToken } from '../models/RefreshToken.js';
import { sendOtp, verifyOtp } from '../services/otp.js';
import { startSession, hashToken, COOKIE, cookieOptions } from '../services/token.js';
import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';

// Used when a user does not exist, so login takes about the same time
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', 12);

export async function requestOtp(req, res) {
  const { mobileNumber, purpose } = req.body;
  const exists = await User.exists({ mobileNumber });
  if (purpose === 'register' && exists) throw new ApiError(409, 'This number is already registered');
  if (purpose === 'register' && !env.otpRequired) return res.json({ otpRequired: false });
  if (purpose === 'register' || exists) await sendOtp(mobileNumber, purpose);
  res.json({ message: 'If the number is eligible, a code has been sent' });
}

export async function register(req, res) {
  const { otp, password, bvcNumber, consultationFee, teleSlot, certificateName, ...data } = req.body;
  if (env.otpRequired) await verifyOtp(data.mobileNumber, 'register', otp || '');

  const user = await User.create({
    ...data,
    passwordHash: await bcrypt.hash(password, 12),
    verified: data.role === 'farmer',
  });
  if (user.role === 'veterinarian') {
    try {
      await DoctorProfile.create({ user: user._id, name: user.fullName, bvcNumber, fee: consultationFee, teleSlot, certificateName });
    } catch (err) {
      await user.deleteOne();
      throw err;
    }
  }
  res.status(201).json({ message: 'Registration complete', user: user.toPublic() });
}

export async function login(req, res) {
  const { mobileNumber, password, remember } = req.body;
  const user = await User.findOne({ mobileNumber }).select('+passwordHash');
  const ok = await bcrypt.compare(password, user?.passwordHash || DUMMY_HASH);
  if (!user?.active || !user.passwordHash || !ok) throw new ApiError(401, 'Invalid mobile number or password');
  res.json(await startSession(req, res, user, remember));
}

export async function otpLogin(req, res) {
  const { mobileNumber, otp } = req.body;
  await verifyOtp(mobileNumber, 'login', otp);
  const user = await User.findOne({ mobileNumber, active: true });
  if (!user) throw new ApiError(401, 'Account not available');
  res.json(await startSession(req, res, user));
}

export async function resetPassword(req, res) {
  const { mobileNumber, otp, newPassword } = req.body;
  await verifyOtp(mobileNumber, 'reset', otp);
  const user = await User.findOneAndUpdate(
    { mobileNumber },
    { passwordHash: await bcrypt.hash(newPassword, 12) },
  );
  if (user) await RefreshToken.deleteMany({ user: user._id });
  res.json({ message: 'Password updated. Please sign in.' });
}

export async function refresh(req, res) {
  const token = req.cookies?.[COOKIE];
  // Delete on use: every refresh token works only once
  const session = token && (await RefreshToken.findOneAndDelete({ tokenHash: hashToken(token) }));
  if (!session || session.expiresAt < new Date()) throw new ApiError(401, 'Please sign in again');
  const user = await User.findById(session.user);
  if (!user?.active) throw new ApiError(401, 'Account not available');
  const remember = session.expiresAt - session.createdAt > 25 * 60 * 60_000;
  res.json(await startSession(req, res, user, remember));
}

export async function logout(req, res) {
  const token = req.cookies?.[COOKIE];
  if (token) await RefreshToken.deleteOne({ tokenHash: hashToken(token) });
  res.clearCookie(COOKIE, cookieOptions).status(204).end();
}

export const me = (req, res) => res.json({ user: req.user.toPublic() });

export async function listSessions(req, res) {
  const sessions = await RefreshToken.find({ user: req.user._id, expiresAt: { $gt: new Date() } })
    .select('deviceLabel createdAt')
    .lean();
  res.json({
    sessions: sessions.map((s) => ({
      id: s._id,
      deviceLabel: s.deviceLabel,
      createdAt: s.createdAt,
      isCurrent: String(s._id) === req.sessionId,
    })),
  });
}

export async function revokeSession(req, res) {
  await RefreshToken.deleteOne({ _id: req.params.id, user: req.user._id });
  res.status(204).end();
}

export async function revokeOthers(req, res) {
  await RefreshToken.deleteMany({ user: req.user._id, _id: { $ne: req.sessionId } });
  res.status(204).end();
}

const google = new OAuth2Client();

export async function googleLogin(req, res) {
  const audience = process.env.GOOGLE_CLIENT_ID;
  if (!audience) throw new ApiError(503, 'Google sign-in is not configured');
  let profile;
  try {
    profile = (await google.verifyIdToken({ idToken: req.body.credential, audience })).getPayload();
  } catch {
    throw new ApiError(401, 'Google sign-in failed');
  }
  if (!profile.email_verified) throw new ApiError(401, 'Google email is not verified');
  let user = await User.findOne({ googleId: profile.sub });
  user ||= await User.create({
    googleId: profile.sub,
    email: profile.email,
    fullName: (profile.name || 'Community Member').slice(0, 80),
    verified: true,
  });
  if (!user.active) throw new ApiError(401, 'Account not available');
  res.json(await startSession(req, res, user));
}
