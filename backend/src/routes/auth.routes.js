const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const passport = require('../config/passport');

const {
  signup,
  login,
  verifyOTP,
  resendOTP,
  refreshToken,
  logout,
  getMe,
  googleCallback,
} = require('../controllers/auth.controller');
const protect = require('../middleware.js/auth.middleware');

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { success: false, message: 'Too many login attempts, try again later' },
});
const otpLimiter = rateLimit({
  windowMs: 5 * 60 * 1000,
  max: 3,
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
 * @desc    Authenticate user & return access token
 * @access  Public
 * @body    { email: string, password: string }
 */
router.post('/login', loginLimiter, login);

/**
 * @route   GET /api/auth/google
 * @desc    Redirect user to Google's OAuth consent screen
 * @access  Public
 */
router.get(
  '/google',
  passport.authenticate('google', { scope: ['profile', 'email'], session: false })
);

/**
 * @route   GET /api/auth/google/callback
 * @desc    Google OAuth callback — issues JWT tokens and redirects to frontend
 * @access  Public
 */
router.get(
  '/google/callback',
  passport.authenticate('google', { scope: ['profile', 'email'], session: false, failureRedirect: '/login' }),
  googleCallback
);

/**
 * @route   POST /api/auth/refresh
 * @desc    Generate new access token using refresh token cookie
 * @access  Public (requires valid refreshToken cookie)
 */
router.post('/refresh', refreshToken);

/**
 * @route   POST /api/auth/logout
 * @desc    Clear refresh token from DB and cookie
 * @access  Public
 */
router.post('/logout', logout);

/**
 * @route   GET /api/auth/me
 * @desc    Get currently logged-in user's profile
 * @access  Private
 * @header  Authorization: Bearer <accessToken>
 */
router.get('/me', protect, getMe);

module.exports = router;