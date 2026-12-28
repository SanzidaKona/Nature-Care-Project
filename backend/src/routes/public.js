import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { Notification, Emergency } from '../models/admin.js';
import { requireAuth, optionalAuth } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import { sosSchema } from '../validators/admin.js';
import { ApiError } from '../utils/ApiError.js';

const router = Router();
const limiter = rateLimit({ windowMs: 15 * 60_000, limit: 5, standardHeaders: true, legacyHeaders: false });
// Broadcasts without districts are for everyone
const forUser = (user) => ({ $or: [{ districts: { $size: 0 } }, { districts: user.district }] });

router.post('/emergencies', limiter, optionalAuth, validate(sosSchema), async (req, res) => {
  const item = await Emergency.create({ ...req.body, user: req.user?._id });
  res.status(201).json({ id: item.id, status: item.status });
});

router.get('/notifications', requireAuth, async (req, res) => {
  const items = await Notification.find(forUser(req.user)).sort({ createdAt: -1 }).limit(50);
  res.json({
    notifications: items.map((n) => ({
      id: n.id, title: n.title, message: n.message, severity: n.severity, sentAt: n.createdAt,
      read: n.readBy.some((u) => u.equals(req.user._id)),
    })),
  });
});

router.post('/notifications/:id/read', requireAuth, async (req, res) => {
  const { matchedCount } = await Notification.updateOne(
    { _id: req.params.id, ...forUser(req.user) },
    { $addToSet: { readBy: req.user._id } },
  );
  if (!matchedCount) throw new ApiError(404, 'Notification not found');
  res.status(204).end();
});

export default router;
