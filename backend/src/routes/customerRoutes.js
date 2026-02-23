const express = require('express');
const {
  searchCustomers,
  getCustomer,
  createCustomer,
  updateCustomer,
} = require('../controllers/customerController');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// All customer routes require authentication
router.use(authenticate);

/**
 * GET /api/customers
 * Search customers with pagination
 * Query params: query, page, limit
 */
router.get('/', searchCustomers);

/**
 * GET /api/customers/:id
 * Get single customer with booking history
 */
router.get('/:id', getCustomer);

/**
 * POST /api/customers
 * Create new customer
 */
router.post('/', createCustomer);

/**
 * PUT /api/customers/:id
 * Update customer
 */
router.put('/:id', updateCustomer);

module.exports = router;
