const pool = require('../config/database');

/**
 * Create audit log entry
 * @param {number} userId - ID of user performing action
 * @param {string} action - Action performed (create, update, delete)
 * @param {string} entityType - Type of entity (user, customer, booking)
 * @param {number} entityId - ID of affected entity
 * @param {object} changes - Optional changes object
 */
const createAuditLog = async (userId, action, entityType, entityId, changes = null) => {
  try {
    await pool.query(
      `INSERT INTO audit_logs (user_id, action, entity_type, entity_id, changes)
       VALUES ($1, $2, $3, $4, $5)`,
      [userId, action, entityType, entityId, changes ? JSON.stringify(changes) : null]
    );
  } catch (error) {
    console.error('Audit log error:', error);
    // Don't throw - audit failure shouldn't block operations
  }
};

module.exports = { createAuditLog };
