import { Router } from 'express';
import * as doctor from '../controllers/doctor.js';
import { requireAuth, requireRole } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import * as v from '../validators/care.js';
import { uploader } from '../services/upload.js';

const router = Router();
const vet = [requireAuth, requireRole('veterinarian')];
const admin = [requireAuth, requireRole('admin')];
const certificate = uploader(['image/jpeg', 'image/png', 'application/pdf']).single('certificate');

router.get('/', doctor.search);
router.get('/me/profile', vet, doctor.myProfile);
router.patch('/me/profile', vet, validate(v.profileSchema), doctor.updateMyProfile);
router.post('/me/certificate', vet, certificate, doctor.uploadCertificate);
router.get('/admin/all', admin, doctor.adminList);
router.post('/admin', admin, validate(v.adminDoctorSchema), doctor.adminCreate);
router.patch('/admin/:id/status', admin, validate(v.statusSchema), doctor.setStatus);
router.get('/admin/:id/certificate', admin, doctor.certificateLink);
router.get('/:id', doctor.getOne);

export default router;
