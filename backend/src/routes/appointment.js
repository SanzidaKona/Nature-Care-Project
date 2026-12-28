import { Router } from 'express';
import * as appointment from '../controllers/appointment.js';
import { requireAuth, requireRole } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import * as v from '../validators/care.js';
import { uploader } from '../services/upload.js';

const router = Router();
const attachment = uploader(['image/jpeg', 'image/png', 'image/webp', 'video/mp4'], 1, 20).single('attachment');
router.use(requireAuth);

router.get('/', appointment.list);
router.post('/', requireRole('farmer'), attachment, validate(v.bookingSchema), appointment.book);
router.patch('/:id/status', validate(v.appointmentStatusSchema), appointment.setStatus);
router.patch('/:id/doctor', requireRole('admin'), validate(v.reassignSchema), appointment.reassign);
router.put('/:id/prescription', requireRole('veterinarian'), validate(v.prescriptionSchema), appointment.prescribe);

export default router;
