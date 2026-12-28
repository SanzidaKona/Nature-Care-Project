import mongoose from 'mongoose';

export const ROLES = ['farmer', 'veterinarian', 'extension_officer', 'admin'];

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 80 },
    mobileNumber: { type: String, unique: true, sparse: true }, // 10 digits; empty for Google accounts
    googleId: { type: String, unique: true, sparse: true },
    email: String,
    passwordHash: { type: String, select: false },
    role: { type: String, enum: ROLES, default: 'farmer' },
    district: String,
    upazila: String,
    daeGovId: String,
    assignedBlock: String,
    verified: { type: Boolean, default: false },
    active: { type: Boolean, default: true },
  },
  { timestamps: true },
);

userSchema.methods.toPublic = function () {
  const { _id, passwordHash, __v, ...rest } = this.toObject();
  return { id: _id.toString(), ...rest };
};

export const User = mongoose.model('User', userSchema);
