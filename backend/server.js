// =========================================================
// PocketWise - Smart Expense Tracker
// Main server entry point
// =========================================================
require('dotenv').config();

const path = require('path');
const express = require('express');
const session = require('express-session');

const pageRoutes = require('./routes/pageRoutes');
const authRoutes = require('./routes/authRoutes');
const apiRoutes = require('./routes/apiRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// ---------------------------------------------------------
// Core middlewares
// ---------------------------------------------------------
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: process.env.SESSION_SECRET || 'pocketwise_super_secret_key_change_me',
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 1000 * 60 * 60 * 24 // 1 day
    }
  })
);

// ---------------------------------------------------------
// Static assets (CSS, JS, images) served from /frontend/assets
// ---------------------------------------------------------
app.use('/assets', express.static(path.join(__dirname, '..', 'frontend', 'assets')));

// ---------------------------------------------------------
// Routes
// ---------------------------------------------------------
app.use('/api', authRoutes); // /api/login, /api/logout
app.use('/api', apiRoutes);  // /api/dashboard, /api/transactions, /api/profile
app.use('/', pageRoutes);    // HTML pages

// ---------------------------------------------------------
// 404 handler (must be last)
// ---------------------------------------------------------
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
});

// ---------------------------------------------------------
// Start server
// ---------------------------------------------------------
app.listen(PORT, () => {
  console.log('=========================================');
  console.log('  PocketWise server is running');
  console.log(`  http://localhost:${PORT}`);
  console.log('=========================================');
});
