import { Router } from 'express';
import { Animal } from '../models/Animal.js';
import { requireAuth } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import { animalSchema } from '../validators/care.js';
import { ApiError } from '../utils/ApiError.js';

const router = Router();
router.use(requireAuth);
const view = (a) => ({ id: a.id, name: a.name, meta: a.meta });

router.get('/', async (req, res) => {
  res.json({ animals: (await Animal.find({ owner: req.user._id })).map(view) });
});
router.post('/', validate(animalSchema), async (req, res) => {
  res.status(201).json({ animal: view(await Animal.create({ ...req.body, owner: req.user._id })) });
});
router.delete('/:id', async (req, res) => {
  const { deletedCount } = await Animal.deleteOne({ _id: req.params.id, owner: req.user._id });
  if (!deletedCount) throw new ApiError(404, 'Animal not found');
  res.status(204).end();
});

export default router;
