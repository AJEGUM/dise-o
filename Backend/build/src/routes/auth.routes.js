import { Router } from 'express';
import * as auth from '../controllers/auth.controller.js';
import { requireAuth } from '../middleware/auth.js';
import { validateLogin, validateRegister } from '../middleware/validate.js';

const router = Router();

router.post('/registro', validateRegister, auth.register);
router.post('/login', validateLogin, auth.login);
router.get('/me', requireAuth, auth.me);

export default router;
