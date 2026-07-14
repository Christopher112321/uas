// =========================================================
// Optional helper script: creates (or resets) the demo user
// Run with: npm run seed
// =========================================================
require('dotenv').config();
const pool = require('./db');
const { hashPasswordSync } = require('./hash');

(async () => {
  try {
    const email = 'demo@pocketwise.com';
    const plainPassword = 'password123';
    const hashed = hashPasswordSync(plainPassword);

    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);

    if (existing.length > 0) {
      await pool.query('UPDATE users SET password = ? WHERE email = ?', [hashed, email]);
      console.log('✅ Demo user password reset.');
    } else {
      await pool.query(
        'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
        ['Demo User', email, hashed]
      );
      console.log('✅ Demo user created.');
    }

    console.log(`   Email    : ${email}`);
    console.log(`   Password : ${plainPassword}`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding failed:', err.message);
    process.exit(1);
  }
})();
