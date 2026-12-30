import mongoose from 'mongoose';

const { Schema, model } = mongoose;
const ref = (name) => ({ type: Schema.Types.ObjectId, ref: name, required: true, index: true });

export const Question = model('Question', new Schema(
  {
    author: ref('User'),
    title: String, body: String, category: String, district: String,
    tags: [String], photoUrls: [String],
    isUrgent: { type: Boolean, default: false },
    upvoteCount: { type: Number, default: 0 },
    replyCount: { type: Number, default: 0 },
    hasVerifiedAnswer: { type: Boolean, default: false },
    hidden: { type: Boolean, default: false },
    moderationStatus: { type: String, default: 'pending' },
  },
  { timestamps: true },
));

export const Reply = model('Reply', new Schema(
  {
    question: ref('Question'),
    author: ref('User'),
    body: String,
    isVerified: { type: Boolean, default: false },
    upvoteCount: { type: Number, default: 0 },
  },
  { timestamps: true },
));

const pair = (field, target) => {
  const schema = new Schema({ user: ref('User'), [field]: ref(target) }, { timestamps: true });
  schema.index({ user: 1, [field]: 1 }, { unique: true });
  return schema;
};
export const Vote = model('Vote', pair('target', 'Question')); // target: question or reply id
export const Bookmark = model('Bookmark', pair('question', 'Question'));
