const express = require('express');
const { login, refresh, me } = require('../controllers/authController');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

/**
 * POST /api/auth/login
 * Login with email and password
 */
router.post('/login', login);

/**
 * POST /api/auth/refresh
 * Refresh access token using refresh token
 */
router.post('/refresh', refresh);

/**
 * GET /api/auth/me
 * Get current user info
 */
router.get('/me', authenticate, me);

module.exports = router;
