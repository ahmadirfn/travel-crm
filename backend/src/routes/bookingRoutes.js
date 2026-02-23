const express = require('express');
const {
  getBookings,
  getBooking,
  createBooking,
  updateBooking,
} = require('../controllers/bookingController');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// All booking routes require authentication
router.use(authenticate);

/**
 * GET /api/bookings
 * Get all bookings with filters
 * Query params: customerId, status, page, limit
 */
router.get('/', getBookings);

/**
 * GET /api/bookings/:id
 * Get single booking
 */
router.get('/:id', getBooking);

/**
 * POST /api/bookings
 * Create new booking
 */
router.post('/', createBooking);

/**
 * PUT /api/bookings/:id
 * Update booking
 */
router.put('/:id', updateBooking);

module.exports = router;
