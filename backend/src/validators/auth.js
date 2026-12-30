import { z } from 'zod';

const mobileNumber = z.string().regex(/^1\d{9}$/, 'Enter 10 digits after +880, starting with 1');
const password = z.string().min(8, 'At least 8 characters').max(72);
const otp = z.string().regex(/^\d{6}$/, '6 digit code');
const text = z.string().trim().max(100).optional();

export const sendOtpSchema = z.object({ mobileNumber, purpose: z.enum(['register', 'login', 'reset']) });

export const registerSchema = z
  .object({
    fullName: z.string().trim().min(2).max(80),
    mobileNumber,
    password,
    otp: otp.optional(), // required only when OTP_REQUIRED is on
    role: z.enum(['farmer', 'veterinarian', 'extension_officer']), // admin is never public
    district: z.string().trim().min(2).max(60),
    upazila: z.string().trim().min(2).max(60),
    bvcNumber: text,
    consultationFee: z.coerce.number().min(0).max(100000).optional(),
    teleSlot: text,
    certificateName: text,
    daeGovId: text,
    assignedBlock: text,
  })
  .refine((d) => d.role !== 'veterinarian' || d.bvcNumber, { path: ['bvcNumber'], message: 'Required' })
  .refine((d) => d.role !== 'extension_officer' || d.daeGovId, { path: ['daeGovId'], message: 'Required' });

export const loginSchema = z.object({
  mobileNumber,
  password: z.string().min(1).max(72),
  remember: z.boolean().optional(),
});
export const otpLoginSchema = z.object({ mobileNumber, otp });
export const resetSchema = z.object({ mobileNumber, otp, newPassword: password });
