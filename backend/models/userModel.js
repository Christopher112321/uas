// =========================================================
// User Model
// Handles all direct database queries related to users
// =========================================================
const pool = require('../config/db');

const UserModel = {
  /**
   * Find a single user by email
   */
  async findByEmail(email) {
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ? LIMIT 1', [email]);
    return rows[0] || null;
  },

  /**
   * Find a single user by id
   */
  async findById(id) {
    const [rows] = await pool.query(
      'SELECT id, name, email, avatar_url, preferred_language, preferred_currency, preferred_theme, created_at FROM users WHERE id = ? LIMIT 1',
      [id]
    );
    return rows[0] || null;
  },

  /**
   * Create a new user
   */
  async create({ name, email, password }) {
    const [result] = await pool.query(
      'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
      [name, email, password]
    );
    return result.insertId;
  },

  /**
   * Update user profile fields
   */
  async update(id, { name, avatar_url, password, preferred_language, preferred_currency, preferred_theme }) {
    const fields = [];
    const values = [];

    if (name !== undefined) {
      fields.push('name = ?');
      values.push(name);
    }
    if (avatar_url !== undefined) {
      fields.push('avatar_url = ?');
      values.push(avatar_url);
    }
    if (password !== undefined) {
      fields.push('password = ?');
      values.push(password);
    }
    if (preferred_language !== undefined) {
      fields.push('preferred_language = ?');
      values.push(preferred_language);
    }
    if (preferred_currency !== undefined) {
      fields.push('preferred_currency = ?');
      values.push(preferred_currency);
    }
    if (preferred_theme !== undefined) {
      fields.push('preferred_theme = ?');
      values.push(preferred_theme);
    }

    if (fields.length === 0) return false;

    values.push(id);
    const [result] = await pool.query(
      `UPDATE users SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
    return result.affectedRows > 0;
  }
};

module.exports = UserModel;
