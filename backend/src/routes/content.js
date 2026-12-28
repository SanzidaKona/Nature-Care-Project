import { Router } from 'express';
import { z } from 'zod';
import { Content } from '../models/content.js';
import { SETS } from '../seed/sets.js';
import { requireAuth, requireRole } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import { ApiError } from '../utils/ApiError.js';

const router = Router();
const admin = [requireAuth, requireRole('admin')];
const body = validate(z.object({ data: z.record(z.string(), z.unknown()) }));
const found = (item) => {
  if (!item) throw new ApiError(404, 'Item not found');
  return item;
};

router.param('set', (req, res, next, set) => {
  if (!Object.hasOwn(SETS, set)) throw new ApiError(404, 'Unknown content set');
  next();
});

router.get('/:set', async (req, res) => {
  const items = await Content.find({ set: req.params.set }).sort({ order: 1 }).limit(500);
  res.json({ items: items.map((i) => ({ key: i.key, ...i.data })) });
});
router.get('/:set/:key', async (req, res) => {
  const item = found(await Content.findOne({ set: req.params.set, key: req.params.key }));
  res.json({ item: { key: item.key, ...item.data } });
});
router.post('/:set', admin, body, async (req, res) => {
  const key = String(req.body.data.id || Date.now()).slice(0, 80);
  const item = await Content.create({ set: req.params.set, key, order: -Math.floor(Date.now() / 1000), data: req.body.data });
  res.status(201).json({ item: { key: item.key, ...item.data } });
});
router.put('/:set/:key', admin, body, async (req, res) => {
  const { set, key } = req.params;
  const item = found(await Content.findOneAndUpdate({ set, key }, { data: req.body.data }, { returnDocument: 'after' }));
  res.json({ item: { key: item.key, ...item.data } });
});
router.delete('/:set/:key', admin, async (req, res) => {
  const { deletedCount } = await Content.deleteOne({ set: req.params.set, key: req.params.key });
  if (!deletedCount) throw new ApiError(404, 'Item not found');
  res.status(204).end();
});

export default router;
