const express = require('express');
const authController = require('../controllers/authController');
const { authenticateToken } = require('../middleware/auth');
const { authLimiter } = require('../middleware/security');
const {
  registerValidation,
  loginValidation,
  passwordResetValidation,
  passwordUpdateValidation
} = require('../middleware/validation');

const router = express.Router();

// Public routes with rate limiting
router.post('/register', authLimiter, registerValidation, authController.register);
router.post('/login', authLimiter, loginValidation, authController.login);
router.get('/verify-email', authController.verifyEmail);
router.post('/forgot-password', authLimiter, passwordResetValidation, authController.requestPasswordReset);
router.post('/reset-password', authLimiter, passwordUpdateValidation, authController.resetPassword);
router.post('/refresh-token', authController.refreshToken);

// Protected routes
router.post('/logout', authenticateToken, authController.logout);
router.get('/profile', authenticateToken, authController.getProfile);

module.exports = router;