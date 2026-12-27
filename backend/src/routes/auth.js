import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import * as auth from '../controllers/auth.js';
import { requireAuth } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import * as v from '../validators/auth.js';
import { z } from 'zod';

const limiter = rateLimit({ windowMs: 15 * 60_000, limit: 20, standardHeaders: true, legacyHeaders: false });
const router = Router();

router.post('/otp/send', limiter, validate(v.sendOtpSchema), auth.requestOtp);
router.post('/register', limiter, validate(v.registerSchema), auth.register);
router.post('/login', limiter, validate(v.loginSchema), auth.login);
router.post('/login/otp', limiter, validate(v.otpLoginSchema), auth.otpLogin);
router.post('/google', limiter, validate(z.object({ credential: z.string().min(20).max(5000) })), auth.googleLogin);
router.post('/password/reset', limiter, validate(v.resetSchema), auth.resetPassword);
router.post('/refresh', auth.refresh);
router.post('/logout', auth.logout);
router.get('/me', requireAuth, auth.me);
router.get('/sessions', requireAuth, auth.listSessions);
router.delete('/sessions', requireAuth, auth.revokeOthers);
router.delete('/sessions/:id', requireAuth, auth.revokeSession);

export default router;
