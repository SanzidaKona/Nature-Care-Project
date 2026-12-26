import crypto from 'node:crypto';
import bcrypt from 'bcrypt';
import { Otp } from '../models/Otp.js';
import { ApiError } from '../utils/ApiError.js';
import { env } from '../config/env.js';

const COOLDOWN_MS = 30_000;
const LIFETIME_MS = 5 * 60_000;

export async function sendOtp(mobileNumber, purpose) {
  if (env.isProd) throw new ApiError(503, 'SMS gateway is not configured');

  const old = await Otp.findOne({ mobileNumber, purpose });
  if (old && Date.now() - old.sentAt < COOLDOWN_MS) {
    throw new ApiError(429, 'Please wait 30 seconds before requesting another code');
  }
  const code = String(crypto.randomInt(100000, 1000000));
  await Otp.findOneAndUpdate(
    { mobileNumber, purpose },
    {
      codeHash: await bcrypt.hash(code, 10),
      attempts: 0,
      sentAt: new Date(),
      expiresAt: new Date(Date.now() + LIFETIME_MS),
    },
    { upsert: true },
  );
  console.log(`[DEV OTP] +880${mobileNumber} (${purpose}): ${code}`);
}

export async function verifyOtp(mobileNumber, purpose, code) {
  // Count the attempt atomically so parallel guesses cannot exceed the limit
  const otp = await Otp.findOneAndUpdate(
    { mobileNumber, purpose, attempts: { $lt: 5 }, expiresAt: { $gt: new Date() } },
    { $inc: { attempts: 1 } },
  );
  if (!otp || !(await bcrypt.compare(code, otp.codeHash))) {
    throw new ApiError(400, 'Invalid or expired OTP');
  }
  const { deletedCount } = await Otp.deleteOne({ _id: otp._id });
  if (!deletedCount) throw new ApiError(400, 'OTP already used');
}
