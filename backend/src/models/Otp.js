import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  mobileNumber: { type: String, required: true },
  purpose: { type: String, enum: ['register', 'login', 'reset'], required: true },
  codeHash: { type: String, required: true },
  attempts: { type: Number, default: 0 },
  sentAt: { type: Date, required: true },
  expiresAt: { type: Date, required: true, expires: 0 },
});
schema.index({ mobileNumber: 1, purpose: 1 }, { unique: true });

export const Otp = mongoose.model('Otp', schema);
