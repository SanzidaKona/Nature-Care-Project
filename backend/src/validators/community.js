import { z } from 'zod';

export const questionSchema = z.object({
  title: z.string().trim().min(10).max(220),
  body: z.string().trim().min(20).max(4000),
  category: z.string().trim().min(2).max(30),
  district: z.string().trim().min(2).max(60),
  isUrgent: z.preprocess((v) => v === true || v === 'true', z.boolean()),
  tags: z.preprocess(
    (v) => (typeof v === 'string' ? v.split(',').filter(Boolean) : v),
    z.array(z.string().trim().max(30)).max(8).default([]),
  ),
});
export const replySchema = z.object({ body: z.string().trim().min(5).max(3000) });
export const moderateSchema = z.object({ hidden: z.boolean(), status: z.string().max(30).optional() });
export const taskSchema = z.object({
  task: z.string().trim().min(1).max(200),
  category: z.string().trim().max(40).optional(),
  dueLabel: z.string().trim().max(40).optional(),
});
export const toggleSchema = z.object({ completed: z.boolean() });
