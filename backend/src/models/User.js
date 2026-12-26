import mongoose from 'mongoose';

export const ROLES = ['farmer', 'veterinarian', 'extension_officer', 'admin'];

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 80 },
    mobileNumber: { type: String, required: true, unique: true }, // 10 digits, without +880
    passwordHash: { type: String, required: true, select: false },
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
