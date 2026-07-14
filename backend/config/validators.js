// =========================================================
// Shared input validation helpers
// =========================================================

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidEmail(email) {
  if (!email || typeof email !== 'string') return false;
  return EMAIL_REGEX.test(email.trim());
}

/**
 * Sanitize optional description text for safe DB storage and display.
 */
function sanitizeDescription(description) {
  if (description === undefined || description === null) return null;
  const cleaned = String(description)
    .replace(/\0/g, '')
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    .trim();
  if (!cleaned) return null;
  return cleaned.slice(0, 255);
}

module.exports = { isValidEmail, sanitizeDescription, EMAIL_REGEX };
