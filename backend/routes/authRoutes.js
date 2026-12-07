
import express from 'express';
import rateLimit from 'express-rate-limit';

import { signup, login, logout } from '../controllers/authController.js';

import {
  authenticateToken
} from '../middleware/authMiddleware.js';

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  skipSuccessfulRequests: true,
  message: {
    success: false,
    message: 'Too many login attempts, please try again later'
  },
  standardHeaders: true,
  legacyHeaders: false
});

const signupLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  message: {
    success: false,
    message: 'Too many signup attempts, please try again later'
  },
  standardHeaders: true,
  legacyHeaders: false
});

router.post('/signup', signupLimiter, signup);
router.post('/login', loginLimiter, login);
router.post('/logout', logout);

// Get the currently logged-in user's details
router.get('/me', authenticateToken, (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({
    success: true,
    user: req.user
  });
});

export default router;
