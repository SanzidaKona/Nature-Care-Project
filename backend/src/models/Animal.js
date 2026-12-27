import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  { owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true }, name: String, meta: String },
  { timestamps: true },
);

export const Animal = mongoose.model('Animal', schema);
