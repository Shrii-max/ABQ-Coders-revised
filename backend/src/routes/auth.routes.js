const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');

const {
  signup,
  login,
  verifyOTP,
  resendOTP,
  refreshToken,
  logout,
  getMe,
} = require('../controllers/auth.controller');
const protect = require('../middleware.js/auth.middleware');

// Rate limiter — brute-force protection on login
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // max 10 attempts per window per IP
  message: { success: false, message: 'Too many login attempts, try again later' },
});
const otpLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutes
  max: 3, // max 3 OTP requests per 5 min
  message: { success: false, message: 'Too many OTP requests, try again later' },
});

/**
 * @route   POST /api/auth/signup
 * @desc    Register a new user
 * @access  Public
 * @body    { name: string, email: string, password: string }
 */
router.post('/signup', signup);

/**
 * @route   POST /api/auth/verify-otp
 * @desc    Verify OTP and activate user account (returns tokens on success)
 * @access  Public
 * @body    { email: string, otp: string }
 */
router.post('/verify-otp', verifyOTP);

/**
 * @route   POST /api/auth/resend-otp
 * @desc    Resend a new OTP to user's email
 * @access  Public
 * @body    { email: string }
 */
router.post('/resend-otp', otpLimiter, resendOTP);

/**
 * @route   POST /api/auth/login
 * @desc    Authenticate user & return access token (refresh token set as httpOnly cookie)
 * @access  Public
 * @body    { email: string, password: string }
 */
router.post('/login', loginLimiter, login);

/**
 * @route   POST /api/auth/refresh
 * @desc    Generate new access token using refresh token from httpOnly cookie
 * @access  Public (requires valid refreshToken cookie)
 * @body    none — refreshToken sent via cookie
 */
router.post('/refresh', refreshToken);

/**
 * @route   POST /api/auth/logout
 * @desc    Clear refresh token from DB and cookie
 * @access  Public
 * @body    none — refreshToken sent via cookie
 */
router.post('/logout', logout);

/**
 * @route   GET /api/auth/me
 * @desc    Get currently logged-in user's profile
 * @access  Private (requires Bearer access token)
 * @header  Authorization: Bearer <accessToken>
 */
router.get('/me', protect, getMe);

module.exports = router;