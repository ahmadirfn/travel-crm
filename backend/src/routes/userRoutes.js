const express = require('express');
const { getUsers, createUser, updateUser } = require('../controllers/userController');
const { authenticate, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// All user routes require authentication and admin role
router.use(authenticate);
router.use(requireAdmin);

/**
 * GET /api/users
 * Get all users
 */
router.get('/', getUsers);

/**
 * POST /api/users
 * Create new user
 */
router.post('/', createUser);

/**
 * PUT /api/users/:id
 * Update user
 */
router.put('/:id', updateUser);

module.exports = router;
