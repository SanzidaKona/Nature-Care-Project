// Run once after updating: the mobileNumber index changed for Google accounts
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { User } from '../models/User.js';

await connectDB();
await User.syncIndexes();
console.log('Indexes updated');
await mongoose.disconnect();
