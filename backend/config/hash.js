// =========================================================
// Password hashing utility
// Uses bcrypt for secure password storage
// =========================================================
const bcrypt = require('bcrypt');

const SALT_ROUNDS = 10;

/**
 * Hash a plain text password.
 */
async function hashPassword(plainPassword) {
  return bcrypt.hash(plainPassword, SALT_ROUNDS);
}

/**
 * Synchronous hash helper (used by seed script).
 */
function hashPasswordSync(plainPassword) {
  return bcrypt.hashSync(plainPassword, SALT_ROUNDS);
}

/**
 * Verify a plain text password against a stored bcrypt hash.
 */
async function verifyPassword(plainPassword, storedPassword) {
  if (!storedPassword) return false;
  return bcrypt.compare(plainPassword, storedPassword);
}

/**
 * Synchronous verify helper.
 */
function verifyPasswordSync(plainPassword, storedPassword) {
  if (!storedPassword) return false;
  return bcrypt.compareSync(plainPassword, storedPassword);
}

module.exports = { hashPassword, hashPasswordSync, verifyPassword, verifyPasswordSync };
