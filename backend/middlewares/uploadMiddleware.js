// =========================================================
// Multer upload middleware for profile avatars
// =========================================================
const fs = require('fs');
const path = require('path');
const multer = require('multer');

const AVATARS_DIR = path.join(__dirname, '..', '..', 'frontend', 'assets', 'images', 'avatars');

if (!fs.existsSync(AVATARS_DIR)) {
  fs.mkdirSync(AVATARS_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination: AVATARS_DIR,
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `user-${req.session.user.id}-${Date.now()}${ext}`);
  }
});

const uploadAvatar = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, allowed.includes(ext));
  }
}).single('avatar');

module.exports = { uploadAvatar, AVATARS_DIR };
