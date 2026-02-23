const pool = require('../config/database');
const { createAuditLog } = require('../utils/auditLog');

/**
 * Search customers by name, phone, or IC/Passport
 */
const searchCustomers = async (req, res) => {
  try {
    const { query, page = 1, limit = 20 } = req.query;

    const offset = (page - 1) * limit;

    let result;
    let countResult;

    if (!query || query.trim() === '') {
      // Return all customers with pagination
      result = await pool.query(
        `SELECT c.*, u.full_name as created_by_name
         FROM customers c
         LEFT JOIN users u ON c.created_by = u.id
         ORDER BY c.created_at DESC
         LIMIT $1 OFFSET $2`,
        [limit, offset]
      );

      countResult = await pool.query('SELECT COUNT(*) FROM customers');
    } else {
      // Search by name, phone, or IC/Passport
      const searchTerm = `%${query}%`;
      
      result = await pool.query(
        `SELECT c.*, u.full_name as created_by_name
         FROM customers c
         LEFT JOIN users u ON c.created_by = u.id
         WHERE c.full_name ILIKE $1 
            OR c.phone ILIKE $1 
            OR c.ic_passport ILIKE $1
            OR c.email ILIKE $1
         ORDER BY c.created_at DESC
         LIMIT $2 OFFSET $3`,
        [searchTerm, limit, offset]
      );

      countResult = await pool.query(
        `SELECT COUNT(*) FROM customers
         WHERE full_name ILIKE $1 
            OR phone ILIKE $1 
            OR ic_passport ILIKE $1
            OR email ILIKE $1`,
        [searchTerm]
      );
    }

    const totalCount = parseInt(countResult.rows[0].count);
    const totalPages = Math.ceil(totalCount / limit);

    res.json({
      customers: result.rows.map(c => ({
        id: c.id,
        fullName: c.full_name,
        phone: c.phone,
        icPassport: c.ic_passport,
        email: c.email,
        nationality: c.nationality,
        customerType: c.customer_type,
        notes: c.notes,
        createdBy: c.created_by,
        createdByName: c.created_by_name,
        createdAt: c.created_at,
        updatedAt: c.updated_at,
      })),
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        totalCount,
        totalPages,
      },
    });
  } catch (error) {
    console.error('Search customers error:', error);
    res.status(500).json({ error: 'Failed to search customers' });
  }
};

/**
 * Get single customer by ID with booking history
 */
const getCustomer = async (req, res) => {
  try {
    const { id } = req.params;

    // Get customer
    const customerResult = await pool.query(
      `SELECT c.*, u.full_name as created_by_name
       FROM customers c
       LEFT JOIN users u ON c.created_by = u.id
       WHERE c.id = $1`,
      [id]
    );

    if (customerResult.rows.length === 0) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    const customer = customerResult.rows[0];

    // Get bookings
    const bookingsResult = await pool.query(
      `SELECT b.*, u.full_name as created_by_name
       FROM bookings b
       LEFT JOIN users u ON b.created_by = u.id
       WHERE b.customer_id = $1
       ORDER BY b.created_at DESC`,
      [id]
    );

    res.json({
      customer: {
        id: customer.id,
        fullName: customer.full_name,
        phone: customer.phone,
        icPassport: customer.ic_passport,
        email: customer.email,
        nationality: customer.nationality,
        customerType: customer.customer_type,
        notes: customer.notes,
        createdBy: customer.created_by,
        createdByName: customer.created_by_name,
        createdAt: customer.created_at,
        updatedAt: customer.updated_at,
      },
      bookings: bookingsResult.rows.map(b => ({
        id: b.id,
        packageType: b.package_type,
        packageName: b.package_name,
        travelStartDate: b.travel_start_date,
        travelEndDate: b.travel_end_date,
        numberOfTravelers: b.number_of_travelers,
        price: parseFloat(b.price),
        paymentStatus: b.payment_status,
        paymentMethod: b.payment_method,
        bookingStatus: b.booking_status,
        notes: b.notes,
        createdBy: b.created_by,
        createdByName: b.created_by_name,
        createdAt: b.created_at,
        updatedAt: b.updated_at,
      })),
    });
  } catch (error) {
    console.error('Get customer error:', error);
    res.status(500).json({ error: 'Failed to fetch customer' });
  }
};

/**
 * Create new customer
 */
const createCustomer = async (req, res) => {
  try {
    const { fullName, phone, icPassport, email, nationality, customerType, notes } = req.body;

    // Validation
    if (!fullName || !phone || !icPassport) {
      return res.status(400).json({ error: 'Full name, phone, and IC/Passport are required' });
    }

    // Check for duplicate IC/Passport
    const existing = await pool.query(
      'SELECT id FROM customers WHERE ic_passport = $1',
      [icPassport]
    );

    if (existing.rows.length > 0) {
      return res.status(400).json({ error: 'Customer with this IC/Passport already exists' });
    }

    const result = await pool.query(
      `INSERT INTO customers (full_name, phone, ic_passport, email, nationality, customer_type, notes, created_by)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [fullName, phone, icPassport, email || null, nationality || null, customerType || null, notes || null, req.user.id]
    );

    const newCustomer = result.rows[0];

    // Audit log
    await createAuditLog(req.user.id, 'create', 'customer', newCustomer.id);

    res.status(201).json({
      customer: {
        id: newCustomer.id,
        fullName: newCustomer.full_name,
        phone: newCustomer.phone,
        icPassport: newCustomer.ic_passport,
        email: newCustomer.email,
        nationality: newCustomer.nationality,
        customerType: newCustomer.customer_type,
        notes: newCustomer.notes,
        createdAt: newCustomer.created_at,
      },
    });
  } catch (error) {
    console.error('Create customer error:', error);
    res.status(500).json({ error: 'Failed to create customer' });
  }
};

/**
 * Update customer
 */
const updateCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const { fullName, phone, icPassport, email, nationality, customerType, notes } = req.body;

    const updates = [];
    const values = [];
    let paramCount = 1;

    if (fullName) {
      updates.push(`full_name = $${paramCount++}`);
      values.push(fullName);
    }

    if (phone) {
      updates.push(`phone = $${paramCount++}`);
      values.push(phone);
    }

    if (icPassport) {
      updates.push(`ic_passport = $${paramCount++}`);
      values.push(icPassport);
    }

    if (email !== undefined) {
      updates.push(`email = $${paramCount++}`);
      values.push(email || null);
    }

    if (nationality !== undefined) {
      updates.push(`nationality = $${paramCount++}`);
      values.push(nationality || null);
    }

    if (customerType !== undefined) {
      updates.push(`customer_type = $${paramCount++}`);
      values.push(customerType || null);
    }

    if (notes !== undefined) {
      updates.push(`notes = $${paramCount++}`);
      values.push(notes || null);
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No updates provided' });
    }

    values.push(id);

    const result = await pool.query(
      `UPDATE customers 
       SET ${updates.join(', ')}
       WHERE id = $${paramCount}
       RETURNING *`,
      values
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    const updatedCustomer = result.rows[0];

    // Audit log
    await createAuditLog(req.user.id, 'update', 'customer', parseInt(id), req.body);

    res.json({
      customer: {
        id: updatedCustomer.id,
        fullName: updatedCustomer.full_name,
        phone: updatedCustomer.phone,
        icPassport: updatedCustomer.ic_passport,
        email: updatedCustomer.email,
        nationality: updatedCustomer.nationality,
        customerType: updatedCustomer.customer_type,
        notes: updatedCustomer.notes,
        updatedAt: updatedCustomer.updated_at,
      },
    });
  } catch (error) {
    console.error('Update customer error:', error);
    res.status(500).json({ error: 'Failed to update customer' });
  }
};

module.exports = {
  searchCustomers,
  getCustomer,
  createCustomer,
  updateCustomer,
};
