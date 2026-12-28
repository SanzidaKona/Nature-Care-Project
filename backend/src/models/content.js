import mongoose from 'mongoose';

const { Schema, model } = mongoose;

// Guides, diseases, alerts etc. keep the same shape as the frontend data files
const contentSchema = new Schema(
  { set: { type: String, required: true }, key: { type: String, required: true }, order: Number, data: Object },
  { timestamps: true },
);
contentSchema.index({ set: 1, key: 1 }, { unique: true });
export const Content = model('Content', contentSchema);

export const DiagnosisReport = model('DiagnosisReport', new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    input: Object,
    results: [Object],
  },
  { timestamps: true },
));
