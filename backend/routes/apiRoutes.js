// =========================================================
// API Routes -> /api
// All routes here require an authenticated session
// =========================================================
const express = require('express');
const router = express.Router();

const { requireApiAuth } = require('../middlewares/authMiddleware');
const dashboardController = require('../controllers/dashboardController');
const transactionController = require('../controllers/transactionController');
const profileController = require('../controllers/profileController');
const { uploadAvatar } = require('../middlewares/uploadMiddleware');

router.use(requireApiAuth);

// GET /api/dashboard
router.get('/dashboard', dashboardController.getDashboard);

// GET /api/transactions
// POST /api/transactions
router.get('/transactions', transactionController.getTransactions);
router.post('/transactions', transactionController.createTransaction);

// GET /api/transactions/:id
// PUT /api/transactions/:id
// DELETE /api/transactions/:id
router.get('/transactions/:id', transactionController.getTransactionById);
router.put('/transactions/:id', transactionController.updateTransaction);
router.delete('/transactions/:id', transactionController.deleteTransaction);

// GET /api/profile
// PUT /api/profile
// POST /api/profile/avatar
router.get('/profile', profileController.getProfile);
router.put('/profile', profileController.updateProfile);
router.post('/profile/avatar', (req, res, next) => {
  uploadAvatar(req, res, (err) => {
    if (err) {
      const message = err.code === 'LIMIT_FILE_SIZE'
        ? 'Ukuran foto maksimal 2 MB.'
        : 'Format foto tidak didukung. Gunakan JPG, PNG, GIF, atau WebP.';
      return res.status(400).json({ success: false, message });
    }
    next();
  });
}, profileController.uploadAvatar);

module.exports = router;
