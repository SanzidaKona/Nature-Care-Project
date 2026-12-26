import { Router } from 'express';
import * as c from '../controllers/question.js';
import { requireAuth, requireRole, optionalAuth } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import * as v from '../validators/community.js';
import { uploader } from '../services/upload.js';

const router = Router();
const photos = uploader(['image/jpeg', 'image/png', 'image/webp'], 3).array('photos', 3);

router.get('/', optionalAuth, c.list);
router.get('/:id', optionalAuth, c.getOne);
router.post('/', requireAuth, photos, validate(v.questionSchema), c.create);
router.post('/:id/replies', requireAuth, validate(v.replySchema), c.reply);
router.post('/:id/vote', requireAuth, c.voteQuestion);
router.post('/replies/:id/vote', requireAuth, c.voteReply);
router.post('/:id/bookmark', requireAuth, c.bookmark);
router.patch('/:id/moderation', requireAuth, requireRole('admin'), validate(v.moderateSchema), c.moderate);
router.delete('/:id', requireAuth, c.remove);

export default router;
