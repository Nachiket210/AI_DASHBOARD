// const jwt = require('jsonwebtoken');
 
// exports.authMiddleware = (req, res, next) => {
//   const header = req.headers.authorization;
//   if (!header || !header.startsWith('Bearer ')) return res.status(401).json({ message: 'Not authorized' });
//   try {
//     req.user = jwt.verify(header.split(' ')[1], process.env.JWT_SECRET);
//     next();
//   } catch {
//     res.status(401).json({ message: 'Invalid token' });
//   }
// };

// exports.requireRole = (role) => (req, res, next) => {
//   if (req.user.role !== role) return res.status(403).json({ message: 'Forbidden' });
//   next();
// };

// middleware/auth.js
const jwt = require('jsonwebtoken');

const getTokenFromHeader = (header) => {
  if (!header) return null;
  // Accept "Bearer <token>" or just "<token>" (if needed)
  const parts = header.split(' ');
  if (parts.length === 2 && parts[0] === 'Bearer') return parts[1];
  if (parts.length === 1) return parts[0];
  return null;
};

exports.authMiddleware = (req, res, next) => {
  const header = req.headers.authorization || req.headers['x-access-token'];
  const token = getTokenFromHeader(header);

  if (!token) {
    return res.status(401).json({ message: 'No token provided. Authorization required.' });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    // Optionally: normalize the user object to only what you need
    req.user = {
      id: payload.id || payload._id,
      role: payload.role,
      email: payload.email,
    };
    return next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token expired. Please login again.' });
    }
    // invalid token or other verification error
    return res.status(401).json({ message: 'Invalid token. Authorization denied.' });
  }
};

/**
 * requireRole: accepts a single role string OR an array of allowed roles
 * usage:
 *   app.get('/admin', authMiddleware, requireRole('Admin'), handler)
 *   app.get('/team', authMiddleware, requireRole(['Admin','Manager']), handler)
 */
exports.requireRole = (allowed) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ message: 'Not authenticated' });

  const allowedRoles = Array.isArray(allowed) ? allowed : [allowed];
  if (!allowedRoles.includes(req.user.role)) {
    return res.status(403).json({ message: 'Forbidden: insufficient privileges' });
  }
  next();
};
    