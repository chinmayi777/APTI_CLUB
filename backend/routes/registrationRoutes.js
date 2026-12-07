
import express from 'express';
import rateLimit from 'express-rate-limit' 

import {
  registerForEvent,
  cancelRegistration,
  getMyRegistrations
} from '../controllers/registrationController.js';

import {
  authenticateToken,
  authorizeRoles
} from '../middleware/authMiddleware.js';

const router = express.Router();
const registrationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // max 10 attempts per IP in that window
  message: {
    success: false,
    message: 'Too many registration attempts, please try again later'
  },
  standardHeaders: true,
  legacyHeaders: false
})

router.get(
  '/my',
  authenticateToken,
  authorizeRoles('student'),
  getMyRegistrations
);

router.post(
  '/:eventId',
  registrationLimiter,
  authenticateToken,
  authorizeRoles('student'),
  registerForEvent
);

router.delete(
  '/:eventId',
  authenticateToken,
  authorizeRoles('student'),
  cancelRegistration
);


export default router;
