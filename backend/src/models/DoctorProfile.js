import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    bvcNumber: { type: String, required: true },
    consultationFee: { type: Number, default: 300, min: 0 },
    teleSlot: String,
    certificateName: String,
    status: { type: String, enum: ['pending', 'approved', 'review', 'rejected'], default: 'pending' },
  },
  { timestamps: true },
);

export const DoctorProfile = mongoose.model('DoctorProfile', schema);
