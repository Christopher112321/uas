// =========================================================
// Profile Controller
// =========================================================
const fs = require('fs');
const path = require('path');
const UserModel = require('../models/userModel');
const { hashPassword, verifyPassword } = require('../config/hash');
const { AVATARS_DIR } = require('../middlewares/uploadMiddleware');

/**
 * GET /api/profile
 */
async function getProfile(req, res) {
  try {
    const userId = req.session.user.id;
    const user = await UserModel.findById(userId);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User tidak ditemukan.' });
    }

    return res.json({ success: true, data: user });
  } catch (err) {
    console.error('Get profile error:', err);
    return res.status(500).json({ success: false, message: 'Gagal memuat profil.' });
  }
}

/**
 * PUT /api/profile
 * Body: { name?, currentPassword?, newPassword? }
 */
async function updateProfile(req, res) {
  try {
    const userId = req.session.user.id;
    const { name, currentPassword, newPassword, preferred_language, preferred_currency, preferred_theme } = req.body;

    const user = await UserModel.findByEmail(req.session.user.email);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User tidak ditemukan.' });
    }

    const updates = {};

    if (name !== undefined) {
      const trimmed = String(name).trim();
      if (!trimmed || trimmed.length < 2) {
        return res.status(400).json({ success: false, message: 'Nama minimal 2 karakter.' });
      }
      if (trimmed.length > 100) {
        return res.status(400).json({ success: false, message: 'Nama maksimal 100 karakter.' });
      }
      updates.name = trimmed;
    }

    if (newPassword) {
      if (!currentPassword) {
        return res.status(400).json({ success: false, message: 'Password lama wajib diisi untuk mengganti password.' });
      }
      if (String(newPassword).length < 6) {
        return res.status(400).json({ success: false, message: 'Password baru minimal 6 karakter.' });
      }
      const valid = await verifyPassword(currentPassword, user.password);
      if (!valid) {
        return res.status(400).json({ success: false, message: 'Password lama salah.' });
      }
      updates.password = await hashPassword(newPassword);
    }

    if (preferred_language !== undefined) {
      if (!['id', 'en'].includes(preferred_language)) {
        return res.status(400).json({ success: false, message: 'Bahasa tidak didukung.' });
      }
      updates.preferred_language = preferred_language;
    }

    if (preferred_currency !== undefined) {
      if (!['IDR', 'USD'].includes(preferred_currency)) {
        return res.status(400).json({ success: false, message: 'Mata uang tidak didukung.' });
      }
      updates.preferred_currency = preferred_currency;
    }

    if (preferred_theme !== undefined) {
      if (!['light', 'dark'].includes(preferred_theme)) {
        return res.status(400).json({ success: false, message: 'Tema tidak didukung.' });
      }
      updates.preferred_theme = preferred_theme;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ success: false, message: 'Tidak ada data yang diubah.' });
    }

    await UserModel.update(userId, updates);

    // Update session user data
    if (updates.name) req.session.user.name = updates.name;
    if (updates.preferred_language) req.session.user.preferred_language = updates.preferred_language;
    if (updates.preferred_currency) req.session.user.preferred_currency = updates.preferred_currency;
    if (updates.preferred_theme) req.session.user.preferred_theme = updates.preferred_theme;

    const updated = await UserModel.findById(userId);
    return res.json({ success: true, message: 'Profil berhasil diperbarui.', data: updated });
  } catch (err) {
    console.error('Update profile error:', err);
    return res.status(500).json({ success: false, message: 'Gagal memperbarui profil.' });
  }
}

/**
 * POST /api/profile/avatar
 * Multipart: avatar (image file)
 */
async function uploadAvatar(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'File foto profil wajib diupload.' });
    }

    const userId = req.session.user.id;
    const user = await UserModel.findById(userId);

    if (user?.avatar_url) {
      const oldPath = path.join(AVATARS_DIR, path.basename(user.avatar_url));
      if (fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath);
      }
    }

    const avatarUrl = `/assets/images/avatars/${req.file.filename}`;
    await UserModel.update(userId, { avatar_url: avatarUrl });

    const updated = await UserModel.findById(userId);
    return res.json({ success: true, message: 'Foto profil berhasil diperbarui.', data: updated });
  } catch (err) {
    console.error('Upload avatar error:', err);
    return res.status(500).json({ success: false, message: 'Gagal mengupload foto profil.' });
  }
}

module.exports = { getProfile, updateProfile, uploadAvatar };
