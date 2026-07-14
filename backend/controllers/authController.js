// =========================================================
// Auth Controller
// =========================================================
const UserModel = require('../models/userModel');
const { verifyPassword, hashPassword } = require('../config/hash');
const { isValidEmail } = require('../config/validators');

/**
 * POST /api/login
 */
async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email dan password wajib diisi.' });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ success: false, message: 'Format email tidak valid.' });
    }

    const user = await UserModel.findByEmail(email.trim().toLowerCase());

    if (!user || !(await verifyPassword(password, user.password))) {
      return res.status(401).json({ success: false, message: 'Email atau password salah.' });
    }

    req.session.user = {
      id: user.id,
      name: user.name,
      email: user.email,
      preferred_language: user.preferred_language || 'id',
      preferred_currency: user.preferred_currency || 'IDR',
      preferred_theme: user.preferred_theme || 'light'
    };

    return res.json({
      success: true,
      message: 'Login berhasil.',
      data: req.session.user
    });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ success: false, message: 'Terjadi kesalahan pada server.' });
  }
}

/**
 * POST /api/register
 */
async function register(req, res) {
  try {
    const { name, email, password, confirmPassword } = req.body;

    if (!name || !email || !password || !confirmPassword) {
      return res.status(400).json({ success: false, message: 'Semua field wajib diisi.' });
    }

    const trimmedName = String(name).trim();
    if (trimmedName.length < 2) {
      return res.status(400).json({ success: false, message: 'Nama minimal 2 karakter.' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    if (!isValidEmail(normalizedEmail)) {
      return res.status(400).json({ success: false, message: 'Format email tidak valid.' });
    }

    const StringPassword = String(password);
    if (StringPassword.length < 6) {
      return res.status(400).json({ success: false, message: 'Password minimal 6 karakter.' });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ success: false, message: 'Konfirmasi password tidak cocok.' });
    }

    const existing = await UserModel.findByEmail(normalizedEmail);
    if (existing) {
      return res.status(409).json({ success: false, message: 'Email sudah terdaftar.' });
    }

    const hashedPassword = await hashPassword(password);
    const userId = await UserModel.create({
      name: trimmedName,
      email: normalizedEmail,
      password: hashedPassword
    });

    req.session.user = {
      id: userId,
      name: trimmedName,
      email: normalizedEmail,
      preferred_language: 'id',
      preferred_currency: 'IDR',
      preferred_theme: 'light'
    };

    return res.status(201).json({
      success: true,
      message: 'Registrasi berhasil.',
      data: req.session.user
    });
  } catch (err) {
    console.error('Register error:', err);
    return res.status(500).json({ success: false, message: 'Terjadi kesalahan pada server.' });
  }
}

/**
 * POST /api/logout
 */
function logout(req, res) {
  req.session.destroy((err) => {
    if (err) {
      console.error('Logout error:', err);
      return res.status(500).json({ success: false, message: 'Gagal logout.' });
    }
    res.clearCookie('connect.sid');
    return res.json({ success: true, message: 'Logout berhasil.' });
  });
}

module.exports = { login, register, logout };
