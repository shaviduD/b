import { Router } from 'express';
import { login, register, loginWithPin } from '../controllers/authController';

const router = Router();

router.post('/login', login);
router.post('/login-pin', loginWithPin);
router.post('/register', register);

export default router;
