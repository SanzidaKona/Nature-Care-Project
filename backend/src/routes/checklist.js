import { Router } from 'express';
import mongoose from 'mongoose';
import { requireAuth } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import { taskSchema, toggleSchema } from '../validators/community.js';
import { ApiError } from '../utils/ApiError.js';

const Item = mongoose.model('ChecklistItem', new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    task: String, category: String, dueLabel: String,
    completed: { type: Boolean, default: false },
  },
  { timestamps: true },
));

const view = ({ id, task, category, dueLabel, completed }) => ({ id, task, category, dueLabel, completed });
const router = Router();
router.use(requireAuth);

router.get('/', async (req, res) => {
  res.json({ items: (await Item.find({ owner: req.user._id }).sort({ createdAt: -1 })).map(view) });
});
router.post('/', validate(taskSchema), async (req, res) => {
  res.status(201).json({ item: view(await Item.create({ ...req.body, owner: req.user._id })) });
});
router.patch('/:id', validate(toggleSchema), async (req, res) => {
  const item = await Item.findOneAndUpdate({ _id: req.params.id, owner: req.user._id }, req.body, { returnDocument: 'after' });
  if (!item) throw new ApiError(404, 'Item not found');
  res.json({ item: view(item) });
});
router.delete('/:id', async (req, res) => {
  const { deletedCount } = await Item.deleteOne({ _id: req.params.id, owner: req.user._id });
  if (!deletedCount) throw new ApiError(404, 'Item not found');
  res.status(204).end();
});

export default router;
