import mongoose from 'mongoose';

const ref = (name) => ({ type: mongoose.Schema.Types.ObjectId, ref: name, required: true, index: true });
const schema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true },
    farmer: ref('User'),
    doctor: ref('DoctorProfile'),
    animalName: String, slot: String, channel: String, symptoms: String, jitsiLink: String,
    attachment: { publicId: String, resourceType: String, format: String },
    status: { type: String, enum: ['pending', 'confirmed', 'completed', 'cancelled'], default: 'pending' },
    prescription: {
      diagnosis: String,
      medicines: [{ _id: false, name: String, dose: String, duration: String }],
      advice: String,
      issuedAt: Date,
    },
  },
  { timestamps: true },
);

export const Appointment = mongoose.model('Appointment', schema);
