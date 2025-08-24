import { Router } from 'express';
import { signup, login, me, logout } from '../controllers/auth.controller.js';
import { validate } from '../middlewares/validate.js';
import { signupSchema, loginSchema } from '../schemas/auth.js';
import { requireAuth } from '../middlewares/auth.js';

const router = Router();

router.post('/signup', validate(signupSchema), signup);
router.post('/login', validate(loginSchema), login);
router.get('/me', requireAuth, me);
router.post('/logout', requireAuth, logout);

export default router;