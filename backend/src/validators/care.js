import { z } from 'zod';

const str = (max = 200) => z.string().trim().max(max);
const list = z.array(str()).max(20);
const id = z.string().regex(/^[a-f\d]{24}$/i, 'Invalid id');

// Fields a doctor may edit (rating and approval status are not included)
export const profileSchema = z
  .object({
    bnName: str(), degree: str(), hospital: str(), division: str(30), districtLabel: str(60),
    fee: z.number().min(0).max(100000), experienceYears: z.number().min(0).max(70),
    onlineNow: z.boolean(), nextSlotLabel: str(60), teleSlot: str(100),
    availability: list, specializations: list, dialects: list, tags: list, qualifications: list, clinicalHighlights: list,
    cadre: str(30), phone: str(20), whatsapp: str(20), dlsRegNo: str(60), modalSubtitle: str(),
  })
  .partial();

export const adminDoctorSchema = profileSchema.extend({ name: str(80).min(2), bvcNumber: str(60).min(1) });
export const statusSchema = z.object({ status: z.enum(['pending', 'approved', 'review', 'rejected']) });
export const bookingSchema = z.object({
  doctorId: id,
  animalName: str(80).min(1),
  slot: str(60).min(1),
  channel: str(60).default('Jitsi Meet HD'),
  symptoms: str(1000).default('General veterinary telehealth triage'),
});
export const appointmentStatusSchema = z.object({ status: z.enum(['confirmed', 'completed', 'cancelled']) });
export const reassignSchema = z.object({ doctorId: id });
export const prescriptionSchema = z.object({
  diagnosis: str(500).min(1),
  medicines: z.array(z.object({ name: str(100).min(1), dose: str(100), duration: str(60) })).max(20),
  advice: str(1000).optional(),
});
export const animalSchema = z.object({ name: str(80).min(1), meta: str(120).optional() });
