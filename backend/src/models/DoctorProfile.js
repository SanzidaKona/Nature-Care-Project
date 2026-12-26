import mongoose from 'mongoose';

const list = [String];
const schema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', unique: true, sparse: true }, // empty for seeded/admin-added doctors
    seedId: { type: String, unique: true, sparse: true },
    name: { type: String, required: true },
    bnName: String, degree: String, hospital: String, division: String, districtLabel: String,
    fee: { type: Number, default: 300, min: 0 },
    feeNote: String,
    rating: { type: Number, default: 0 },
    reviews: { type: Number, default: 0 },
    experienceYears: { type: Number, default: 0 },
    onlineNow: { type: Boolean, default: false },
    nextSlotLabel: String,
    availability: list, specializations: list, dialects: list, tags: list,
    qualifications: list, clinicalHighlights: list,
    cadre: String, avatarUrl: String, phone: String, whatsapp: String, dlsRegNo: String, modalSubtitle: String,
    bvcNumber: String, teleSlot: String, certificateName: String,
    certificate: { type: { publicId: String, resourceType: String, format: String }, select: false },
    status: { type: String, enum: ['pending', 'approved', 'review', 'rejected'], default: 'pending' },
  },
  { timestamps: true },
);

schema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = String(ret._id);
    delete ret._id; delete ret.__v; delete ret.certificate; delete ret.user;
    return ret;
  },
});

export const DoctorProfile = mongoose.model('DoctorProfile', schema);
