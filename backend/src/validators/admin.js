import { z } from 'zod';

const s = (max = 200) => z.string().trim().min(1).max(max);

export const farmerSchema = z.object({
  name: s(80), district: s(60), upazila: s(60), phone: s(20),
  farmType: s(60).optional(), herdOrAcreage: s(120).optional(),
  verifiedDls: z.boolean().optional(), subsidyReceivedBdt: z.number().min(0).optional(),
});
export const pathologySchema = z.object({
  specimen: s(), speciesCategory: s(40), district: s(60), upazila: s(60), detectedPathogen: s(),
  severity: s(30), reportedBy: s(80).optional(), recommendedProtocol: s(1000).optional(),
});
export const labSchema = z.object({ labStatus: z.enum(['Pending DLS Lab', 'Confirmed', 'Containment Active']) });
export const broadcastSchema = z.object({
  title: s(150), message: s(1000), severity: s(30),
  districts: z.array(s(60)).max(64).default([]), channels: z.array(s(30)).max(5).default([]),
});
export const settingSchema = z
  .object({
    aiVisionThreshold: z.number().min(0).max(100), autoEscalateLevel3: z.boolean(), ivr16123Enabled: z.boolean(),
    dlsAutoSync: z.boolean(), jitsiRecordingEnabled: z.boolean(), turnRelayRegion: s(60),
  })
  .partial();
export const activeSchema = z.object({ active: z.boolean() });
export const sosSchema = z.object({ phone: z.string().trim().regex(/^[\d +-]{10,20}$/), district: s(80), issueType: s(150) });
export const emergencyStatusSchema = z.object({ status: z.enum(['open', 'responding', 'closed']) });
