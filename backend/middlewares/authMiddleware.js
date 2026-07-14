// =========================================================
// Auth Middleware
// Protects both page routes and API routes using express-session
// =========================================================

/**
 * Use on HTML page routes.
 * If not logged in, redirect to the login page.
 */
function requirePageAuth(req, res, next) {
  if (req.session && req.session.user) {
    return next();
  }
  return res.redirect('/login');
}

/**
 * Use on REST API routes.
 * If not logged in, respond with 401 JSON instead of redirecting.
 */
function requireApiAuth(req, res, next) {
  if (req.session && req.session.user) {
    return next();
  }
  return res.status(401).json({ success: false, message: 'Unauthorized. Please login first.' });
}

/**
 * Use on the login page route.
 * If already logged in, skip straight to the dashboard.
 */
function redirectIfAuthenticated(req, res, next) {
  if (req.session && req.session.user) {
    return res.redirect('/dashboard');
  }
  return next();
}

module.exports = { requirePageAuth, requireApiAuth, redirectIfAuthenticated };
