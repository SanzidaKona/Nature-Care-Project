import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import { connectDB } from '../config/db.js';
import { User } from '../models/User.js';

const { ADMIN_NAME = 'Admin', ADMIN_MOBILE, ADMIN_PASSWORD } = process.env;

if (!/^1\d{9}$/.test(ADMIN_MOBILE || '') || (ADMIN_PASSWORD || '').length < 10) {
  console.error('Set ADMIN_MOBILE (10 digits, starts with 1) and ADMIN_PASSWORD (10+ characters) in .env');
  process.exit(1);
}

await connectDB();
if (await User.exists({ mobileNumber: ADMIN_MOBILE })) {
  console.log('This number already exists; nothing changed');
} else {
  await User.create({
    fullName: ADMIN_NAME,
    mobileNumber: ADMIN_MOBILE,
    passwordHash: await bcrypt.hash(ADMIN_PASSWORD, 12),
    role: 'admin',
    verified: true,
  });
  console.log('Admin created');
}
await mongoose.disconnect();
