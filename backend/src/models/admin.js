import mongoose from 'mongoose';

const { Schema, model } = mongoose;
const make = (name, fields) => model(name, new Schema(fields, { timestamps: true }));
const userRef = { type: Schema.Types.ObjectId, ref: 'User' };

export const Farmer = make('FarmerRecord', {
  farmerCode: String, name: String, district: String, upazila: String, farmType: String,
  herdOrAcreage: String, phone: String, verifiedDls: Boolean,
  subsidyReceivedBdt: { type: Number, default: 0 },
});
export const Pathology = make('PathologyRecord', {
  scanCode: String, specimen: String, speciesCategory: String, district: String, upazila: String,
  detectedPathogen: String, severity: String, reportedBy: String, recommendedProtocol: String,
  labStatus: { type: String, default: 'Pending DLS Lab' },
});
export const Notification = make('Notification', {
  title: String, message: String, districts: [String], severity: String, channels: [String],
  sentBy: userRef, readBy: [userRef],
});
export const Emergency = make('EmergencyRequest', {
  phone: String, district: String, issueType: String, user: userRef,
  status: { type: String, default: 'open' },
});
export const Setting = make('Setting', {
  aiVisionThreshold: { type: Number, default: 88 },
  autoEscalateLevel3: { type: Boolean, default: true },
  ivr16123Enabled: { type: Boolean, default: true },
  dlsAutoSync: { type: Boolean, default: true },
  jitsiRecordingEnabled: { type: Boolean, default: true },
  turnRelayRegion: { type: String, default: 'Dhaka Equinix BD-IX' },
});
export const AuditLog = make('AuditLog', { actor: userRef, action: String });
