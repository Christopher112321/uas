// =========================================================
// Transaction Controller
// =========================================================
const TransactionModel = require('../models/transactionModel');
const { sanitizeDescription } = require('../config/validators');

const INCOME_CATEGORIES = ['Salary', 'Bonus', 'Freelance', 'Investment', 'Other'];
const EXPENSE_CATEGORIES = ['Food', 'Transport', 'Shopping', 'Education', 'Entertainment', 'Bills', 'Health', 'Other'];

/**
 * Basic server-side validation shared by create/update
 */
function validateTransaction({ type, category, amount, transactionDate }) {
  const errors = [];

  if (!type || !['income', 'expense'].includes(type)) {
    errors.push('Jenis transaksi harus income atau expense.');
  }

  const validCategories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  if (!category || !validCategories.includes(category)) {
    errors.push('Kategori tidak valid untuk jenis transaksi yang dipilih.');
  }

  if (amount === undefined || amount === null || isNaN(amount) || Number(amount) <= 0) {
    errors.push('Nominal harus berupa angka lebih besar dari 0.');
  }

  if (!transactionDate || isNaN(Date.parse(transactionDate))) {
    errors.push('Tanggal transaksi tidak valid.');
  }

  return errors;
}

/**
 * GET /api/transactions
 * Supports: search, type, category, dateFrom, dateTo, page, limit
 */
async function getTransactions(req, res) {
  try {
    const userId = req.session.user.id;
    const { search, type, category, dateFrom, dateTo, page, limit } = req.query;

    const result = await TransactionModel.findByUser(userId, {
      search,
      type,
      category,
      dateFrom,
      dateTo,
      page: page ? parseInt(page, 10) : 1,
      limit: limit ? parseInt(limit, 10) : 10
    });

    return res.json({ success: true, ...result });
  } catch (err) {
    console.error('Get transactions error:', err);
    return res.status(500).json({ success: false, message: 'Gagal memuat data transaksi.' });
  }
}

/**
 * GET /api/transactions/:id
 */
async function getTransactionById(req, res) {
  try {
    const userId = req.session.user.id;
    const transaction = await TransactionModel.findByIdAndUser(req.params.id, userId);

    if (!transaction) {
      return res.status(404).json({ success: false, message: 'Transaksi tidak ditemukan.' });
    }

    return res.json({ success: true, data: transaction });
  } catch (err) {
    console.error('Get transaction error:', err);
    return res.status(500).json({ success: false, message: 'Gagal memuat transaksi.' });
  }
}

/**
 * POST /api/transactions
 */
async function createTransaction(req, res) {
  try {
    const userId = req.session.user.id;
    const { type, category, amount, description, transactionDate } = req.body;

    const errors = validateTransaction({ type, category, amount, transactionDate });
    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: errors.join(' ') });
    }

    const id = await TransactionModel.create({
      userId,
      type,
      category,
      amount: Number(amount),
      description: sanitizeDescription(description),
      transactionDate
    });

    return res.status(201).json({ success: true, message: 'Transaksi berhasil ditambahkan.', data: { id } });
  } catch (err) {
    console.error('Create transaction error:', err);
    return res.status(500).json({ success: false, message: 'Gagal menambahkan transaksi.' });
  }
}

/**
 * PUT /api/transactions/:id
 */
async function updateTransaction(req, res) {
  try {
    const userId = req.session.user.id;
    const { type, category, amount, description, transactionDate } = req.body;

    const errors = validateTransaction({ type, category, amount, transactionDate });
    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: errors.join(' ') });
    }

    const updated = await TransactionModel.update(req.params.id, userId, {
      type,
      category,
      amount: Number(amount),
      description: sanitizeDescription(description),
      transactionDate
    });

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Transaksi tidak ditemukan.' });
    }

    return res.json({ success: true, message: 'Transaksi berhasil diperbarui.' });
  } catch (err) {
    console.error('Update transaction error:', err);
    return res.status(500).json({ success: false, message: 'Gagal memperbarui transaksi.' });
  }
}

/**
 * DELETE /api/transactions/:id
 */
async function deleteTransaction(req, res) {
  try {
    const userId = req.session.user.id;
    const deleted = await TransactionModel.delete(req.params.id, userId);

    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Transaksi tidak ditemukan.' });
    }

    return res.json({ success: true, message: 'Transaksi berhasil dihapus.' });
  } catch (err) {
    console.error('Delete transaction error:', err);
    return res.status(500).json({ success: false, message: 'Gagal menghapus transaksi.' });
  }
}

module.exports = {
  getTransactions,
  getTransactionById,
  createTransaction,
  updateTransaction,
  deleteTransaction,
  INCOME_CATEGORIES,
  EXPENSE_CATEGORIES
};
