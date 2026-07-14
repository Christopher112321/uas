// =========================================================
// Transaction Model
// Handles all direct database queries related to transactions
// =========================================================
const pool = require('../config/db');

const TransactionModel = {
  /**
   * Get a paginated, filterable, searchable list of transactions for a user
   * options: { search, type, category, dateFrom, dateTo, page, limit }
   */
  async findByUser(userId, options = {}) {
    const {
      search = '',
      type = '',
      category = '',
      dateFrom = '',
      dateTo = '',
      page = 1,
      limit = 10
    } = options;

    const where = ['user_id = ?'];
    const params = [userId];

    if (search) {
      where.push('(description LIKE ? OR category LIKE ?)');
      params.push(`%${search}%`, `%${search}%`);
    }
    if (type) {
      where.push('type = ?');
      params.push(type);
    }
    if (category) {
      where.push('category = ?');
      params.push(category);
    }
    if (dateFrom) {
      where.push('transaction_date >= ?');
      params.push(dateFrom);
    }
    if (dateTo) {
      where.push('transaction_date <= ?');
      params.push(dateTo);
    }

    const whereClause = where.join(' AND ');
    const offset = (Math.max(1, page) - 1) * limit;

    const [rows] = await pool.query(
      `SELECT * FROM transactions
       WHERE ${whereClause}
       ORDER BY transaction_date DESC, id DESC
       LIMIT ? OFFSET ?`,
      [...params, Number(limit), Number(offset)]
    );

    const [countRows] = await pool.query(
      `SELECT COUNT(*) AS total FROM transactions WHERE ${whereClause}`,
      params
    );

    const total = countRows[0].total;

    return {
      data: rows,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.max(1, Math.ceil(total / limit))
      }
    };
  },

  /**
   * Get the 5 most recent transactions for a user (used on dashboard)
   */
  async findRecent(userId, count = 5) {
    const [rows] = await pool.query(
      `SELECT * FROM transactions
       WHERE user_id = ?
       ORDER BY transaction_date DESC, id DESC
       LIMIT ?`,
      [userId, count]
    );
    return rows;
  },

  /**
   * Find a single transaction by id, scoped to a user
   */
  async findByIdAndUser(id, userId) {
    const [rows] = await pool.query(
      'SELECT * FROM transactions WHERE id = ? AND user_id = ? LIMIT 1',
      [id, userId]
    );
    return rows[0] || null;
  },

  /**
   * Create a new transaction
   */
  async create({ userId, type, category, amount, description, transactionDate }) {
    const [result] = await pool.query(
      `INSERT INTO transactions (user_id, type, category, amount, description, transaction_date)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [userId, type, category, amount, description || null, transactionDate]
    );
    return result.insertId;
  },

  /**
   * Update an existing transaction (scoped to a user)
   */
  async update(id, userId, { type, category, amount, description, transactionDate }) {
    const [result] = await pool.query(
      `UPDATE transactions
       SET type = ?, category = ?, amount = ?, description = ?, transaction_date = ?
       WHERE id = ? AND user_id = ?`,
      [type, category, amount, description || null, transactionDate, id, userId]
    );
    return result.affectedRows > 0;
  },

  /**
   * Delete a transaction (scoped to a user)
   */
  async delete(id, userId) {
    const [result] = await pool.query(
      'DELETE FROM transactions WHERE id = ? AND user_id = ?',
      [id, userId]
    );
    return result.affectedRows > 0;
  },

  /**
   * Aggregate totals: overall balance + this month's income/expense
   */
  async getSummary(userId) {
    const [balanceRows] = await pool.query(
      `SELECT
        COALESCE(SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END), 0) AS total_income,
        COALESCE(SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END), 0) AS total_expense
       FROM transactions
       WHERE user_id = ?`,
      [userId]
    );

    const [monthRows] = await pool.query(
      `SELECT
        COALESCE(SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END), 0) AS month_income,
        COALESCE(SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END), 0) AS month_expense
       FROM transactions
       WHERE user_id = ?
         AND MONTH(transaction_date) = MONTH(CURDATE())
         AND YEAR(transaction_date) = YEAR(CURDATE())`,
      [userId]
    );

    const totalIncome = Number(balanceRows[0].total_income);
    const totalExpense = Number(balanceRows[0].total_expense);

    return {
      balance: totalIncome - totalExpense,
      monthIncome: Number(monthRows[0].month_income),
      monthExpense: Number(monthRows[0].month_expense)
    };
  },

  /**
   * Monthly income vs expense totals for the last 6 months (for Chart.js)
   */
  async getMonthlyChartData(userId) {
    const [rows] = await pool.query(
      `SELECT
        DATE_FORMAT(transaction_date, '%Y-%m') AS ym,
        SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) AS income,
        SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) AS expense
       FROM transactions
       WHERE user_id = ?
         AND transaction_date >= DATE_SUB(CURDATE(), INTERVAL 5 MONTH)
       GROUP BY DATE_FORMAT(transaction_date, '%Y-%m')
       ORDER BY ym ASC`,
      [userId]
    );
    return rows;
  }
};

module.exports = TransactionModel;
