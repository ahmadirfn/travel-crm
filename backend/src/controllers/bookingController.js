const pool = require('../config/database');
const { createAuditLog } = require('../utils/auditLog');

/**
 * Get all bookings with filters
 */
const getBookings = async (req, res) => {
  try {
    const { customerId, status, page = 1, limit = 20 } = req.query;

    const offset = (page - 1) * limit;
    const conditions = [];
    const values = [];
    let paramCount = 1;

    if (customerId) {
      conditions.push(`b.customer_id = $${paramCount++}`);
      values.push(customerId);
    }

    if (status) {
      conditions.push(`b.booking_status = $${paramCount++}`);
      values.push(status);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    values.push(limit, offset);

    const result = await pool.query(
      `SELECT b.*, 
              c.full_name as customer_name,
              c.phone as customer_phone,
              u.full_name as created_by_name
       FROM bookings b
       JOIN customers c ON b.customer_id = c.id
       LEFT JOIN users u ON b.created_by = u.id
       ${whereClause}
       ORDER BY b.created_at DESC
       LIMIT $${paramCount++} OFFSET $${paramCount++}`,
      values
    );

    const countResult = await pool.query(
      `SELECT COUNT(*) FROM bookings b ${whereClause}`,
      values.slice(0, -2)
    );

    const totalCount = parseInt(countResult.rows[0].count);
    const totalPages = Math.ceil(totalCount / limit);

    res.json({
      bookings: result.rows.map(b => ({
        id: b.id,
        customerId: b.customer_id,
        customerName: b.customer_name,
        customerPhone: b.customer_phone,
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
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        totalCount,
        totalPages,
      },
    });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
};

/**
 * Get single booking by ID
 */
const getBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT b.*, 
              c.full_name as customer_name,
              c.phone as customer_phone,
              c.ic_passport as customer_ic_passport,
              u.full_name as created_by_name
       FROM bookings b
       JOIN customers c ON b.customer_id = c.id
       LEFT JOIN users u ON b.created_by = u.id
       WHERE b.id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    const booking = result.rows[0];

    res.json({
      booking: {
        id: booking.id,
        customerId: booking.customer_id,
        customerName: booking.customer_name,
        customerPhone: booking.customer_phone,
        customerIcPassport: booking.customer_ic_passport,
        packageType: booking.package_type,
        packageName: booking.package_name,
        travelStartDate: booking.travel_start_date,
        travelEndDate: booking.travel_end_date,
        numberOfTravelers: booking.number_of_travelers,
        price: parseFloat(booking.price),
        paymentStatus: booking.payment_status,
        paymentMethod: booking.payment_method,
        bookingStatus: booking.booking_status,
        notes: booking.notes,
        createdBy: booking.created_by,
        createdByName: booking.created_by_name,
        createdAt: booking.created_at,
        updatedAt: booking.updated_at,
      },
    });
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({ error: 'Failed to fetch booking' });
  }
};

/**
 * Create new booking
 */
const createBooking = async (req, res) => {
  try {
    const {
      customerId,
      packageType,
      packageName,
      travelStartDate,
      travelEndDate,
      numberOfTravelers,
      price,
      paymentStatus,
      paymentMethod,
      bookingStatus,
      notes,
    } = req.body;

    // Validation
    if (!customerId || !packageType || !packageName || !travelStartDate || !travelEndDate || !price) {
      return res.status(400).json({ 
        error: 'Customer ID, package type, package name, travel dates, and price are required' 
      });
    }

    // Verify customer exists
    const customerCheck = await pool.query('SELECT id FROM customers WHERE id = $1', [customerId]);
    if (customerCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    // Validate dates
    if (new Date(travelStartDate) > new Date(travelEndDate)) {
      return res.status(400).json({ error: 'End date must be after start date' });
    }

    const result = await pool.query(
      `INSERT INTO bookings (
        customer_id, package_type, package_name, travel_start_date, travel_end_date,
        number_of_travelers, price, payment_status, payment_method, booking_status, notes, created_by
       )
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
       RETURNING *`,
      [
        customerId,
        packageType,
        packageName,
        travelStartDate,
        travelEndDate,
        numberOfTravelers || 1,
        price,
        paymentStatus || 'unpaid',
        paymentMethod || null,
        bookingStatus || 'pending',
        notes || null,
        req.user.id,
      ]
    );

    const newBooking = result.rows[0];

    // Audit log
    await createAuditLog(req.user.id, 'create', 'booking', newBooking.id);

    res.status(201).json({
      booking: {
        id: newBooking.id,
        customerId: newBooking.customer_id,
        packageType: newBooking.package_type,
        packageName: newBooking.package_name,
        travelStartDate: newBooking.travel_start_date,
        travelEndDate: newBooking.travel_end_date,
        numberOfTravelers: newBooking.number_of_travelers,
        price: parseFloat(newBooking.price),
        paymentStatus: newBooking.payment_status,
        paymentMethod: newBooking.payment_method,
        bookingStatus: newBooking.booking_status,
        notes: newBooking.notes,
        createdAt: newBooking.created_at,
      },
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ error: 'Failed to create booking' });
  }
};

/**
 * Update booking
 */
const updateBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      packageType,
      packageName,
      travelStartDate,
      travelEndDate,
      numberOfTravelers,
      price,
      paymentStatus,
      paymentMethod,
      bookingStatus,
      notes,
    } = req.body;

    const updates = [];
    const values = [];
    let paramCount = 1;

    if (packageType) {
      updates.push(`package_type = $${paramCount++}`);
      values.push(packageType);
    }

    if (packageName) {
      updates.push(`package_name = $${paramCount++}`);
      values.push(packageName);
    }

    if (travelStartDate) {
      updates.push(`travel_start_date = $${paramCount++}`);
      values.push(travelStartDate);
    }

    if (travelEndDate) {
      updates.push(`travel_end_date = $${paramCount++}`);
      values.push(travelEndDate);
    }

    if (numberOfTravelers !== undefined) {
      updates.push(`number_of_travelers = $${paramCount++}`);
      values.push(numberOfTravelers);
    }

    if (price !== undefined) {
      updates.push(`price = $${paramCount++}`);
      values.push(price);
    }

    if (paymentStatus) {
      updates.push(`payment_status = $${paramCount++}`);
      values.push(paymentStatus);
    }

    if (paymentMethod !== undefined) {
      updates.push(`payment_method = $${paramCount++}`);
      values.push(paymentMethod);
    }

    if (bookingStatus) {
      updates.push(`booking_status = $${paramCount++}`);
      values.push(bookingStatus);
    }

    if (notes !== undefined) {
      updates.push(`notes = $${paramCount++}`);
      values.push(notes);
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No updates provided' });
    }

    values.push(id);

    const result = await pool.query(
      `UPDATE bookings 
       SET ${updates.join(', ')}
       WHERE id = $${paramCount}
       RETURNING *`,
      values
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    const updatedBooking = result.rows[0];

    // Audit log
    await createAuditLog(req.user.id, 'update', 'booking', parseInt(id), req.body);

    res.json({
      booking: {
        id: updatedBooking.id,
        customerId: updatedBooking.customer_id,
        packageType: updatedBooking.package_type,
        packageName: updatedBooking.package_name,
        travelStartDate: updatedBooking.travel_start_date,
        travelEndDate: updatedBooking.travel_end_date,
        numberOfTravelers: updatedBooking.number_of_travelers,
        price: parseFloat(updatedBooking.price),
        paymentStatus: updatedBooking.payment_status,
        paymentMethod: updatedBooking.payment_method,
        bookingStatus: updatedBooking.booking_status,
        notes: updatedBooking.notes,
        updatedAt: updatedBooking.updated_at,
      },
    });
  } catch (error) {
    console.error('Update booking error:', error);
    res.status(500).json({ error: 'Failed to update booking' });
  }
};

module.exports = {
  getBookings,
  getBooking,
  createBooking,
  updateBooking,
};
