// =========================================================
// Page Routes
// Serves the HTML pages from backend/views.
// Protected pages redirect to /login when not authenticated.
// =========================================================
const express = require('express');
const path = require('path');
const router = express.Router();

const { requirePageAuth, redirectIfAuthenticated } = require('../middlewares/authMiddleware');

const VIEWS_DIR = path.join(__dirname, '..', 'views');

// Root -> redirect based on auth state
router.get('/', (req, res) => {
  if (req.session && req.session.user) {
    return res.redirect('/dashboard');
  }
  return res.redirect('/login');
});

// Login page (redirect away if already logged in)
router.get('/login', redirectIfAuthenticated, (req, res) => {
  res.sendFile(path.join(VIEWS_DIR, 'login.html'));
});

// Register page (redirect away if already logged in)
router.get('/register', redirectIfAuthenticated, (req, res) => {
  res.sendFile(path.join(VIEWS_DIR, 'register.html'));
});

// Protected pages
router.get('/dashboard', requirePageAuth, (req, res) => {
  res.sendFile(path.join(VIEWS_DIR, 'dashboard.html'));
});

router.get('/transactions', requirePageAuth, (req, res) => {
  res.sendFile(path.join(VIEWS_DIR, 'transactions.html'));
});

router.get('/transactions/add', requirePageAuth, (req, res) => {
  res.sendFile(path.join(VIEWS_DIR, 'add-transaction.html'));
});

router.get('/transactions/edit/:id', requirePageAuth, (req, res) => {
  res.sendFile(path.join(VIEWS_DIR, 'edit-transaction.html'));
});

router.get('/profile', requirePageAuth, (req, res) => {
  res.sendFile(path.join(VIEWS_DIR, 'profile.html'));
});

module.exports = router;
