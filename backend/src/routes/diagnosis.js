import { Router } from 'express';
import { z } from 'zod';
import { DiagnosisReport } from '../models/content.js';
import { diagnose } from '../services/diagnosis.js';
import { requireAuth, optionalAuth } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';

const schema = z.object({
  engine: z.enum(['workbench', 'livestock', 'plant']),
  domain: z.string().max(20).optional(),
  targetId: z.string().max(60).optional(),
  zone: z.string().max(60).optional(),
  symptoms: z.array(z.string().max(200)).min(1).max(30),
});
const router = Router();

router.post('/', optionalAuth, validate(schema), async (req, res) => {
  const results = await diagnose(req.body);
  if (req.user) await DiagnosisReport.create({ user: req.user._id, input: req.body, results });
  res.json({ results });
});
router.get('/mine', requireAuth, async (req, res) => {
  const reports = await DiagnosisReport.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(50);
  res.json({ reports });
});

export default router;
