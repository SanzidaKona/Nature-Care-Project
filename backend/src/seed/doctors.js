// Copies the frontend's existing doctor list into MongoDB (safe to run again)
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { DoctorProfile } from '../models/DoctorProfile.js';

const { DOCTORS } = await import(new URL('../../../my-app/src/app/data/find/doctors.js', import.meta.url));

await connectDB();
for (const { id, ...doctor } of DOCTORS) {
  await DoctorProfile.updateOne({ seedId: id }, { $setOnInsert: { ...doctor, seedId: id, status: 'approved' } }, { upsert: true });
}
console.log(`Seeded ${DOCTORS.length} doctors`);
await mongoose.disconnect();
