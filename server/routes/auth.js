import express from 'express';
import * as authController from '../controllers/authController.js';
import { protect } from '../middlewares/auth.js';
import { authLimiter } from '../middlewares/rateLimiter.js';
import { validateRegisterBody, validateLoginBody } from '../validators/validationRules.js';

const router = express.Router();

/**
 * POST /api/auth/register
 * Register a new user
 * Body: { name, email, password }
 */
router.post('/register', authLimiter, validateRegisterBody(), authController.register);

/**
 * POST /api/auth/login
 * Log in an existing user
 * Body: { email, password }
 */
router.post('/login', authLimiter, validateLoginBody(), authController.login);

/**
 * GET /api/auth/me
 * Get the currently authenticated user
 */
router.get('/me', protect, authController.getMe);

export default router;
