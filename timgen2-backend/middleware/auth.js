// ============================================
// AUTHENTICATION MIDDLEWARE
// ============================================
// This middleware protects routes that require user authentication
// It verifies the Firebase token sent in the request headers

const { verifyToken } = require('../config/firebaseAdmin');

/**
 * Middleware to verify if the user is authenticated
 * Checks for a valid Firebase token in the Authorization header
 * 
 * How to use in routes:
 * app.get('/api/protected-route', authenticateUser, (req, res) => { ... });
 */
const authenticateUser = async (req, res, next) => {
  try {
    // Get the token from the Authorization header
    // Expected format: "Bearer <token>"
    const authHeader = req.headers.authorization;

    // Check if Authorization header exists
    if (!authHeader) {
      return res.status(401).json({ 
        error: 'No authorization header provided',
        message: 'Please provide a valid authentication token' 
      });
    }

    // Check if it starts with "Bearer "
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ 
        error: 'Invalid authorization format',
        message: 'Authorization header must start with "Bearer "' 
      });
    }

    // Extract the token (remove "Bearer " prefix)
    const token = authHeader.split('Bearer ')[1];

    // Verify the token with Firebase
    const decodedToken = await verifyToken(token);

    // Attach user information to the request object
    // Now other routes can access req.user to get user details
    req.user = {
      uid: decodedToken.uid,           // User's unique ID
      email: decodedToken.email,       // User's email
      role: decodedToken.role || 'student',  // User role (from custom claims)
    };

    // Token is valid, proceed to the next middleware/route handler
    next();

  } catch (error) {
    console.error('Authentication error:', error.message);
    return res.status(401).json({ 
      error: 'Authentication failed',
      message: 'Invalid or expired token. Please login again.' 
    });
  }
};

/**
 * Middleware to check if user has admin role
 * Use this for routes that only admins should access
 * Must be used AFTER authenticateUser middleware
 * 
 * How to use:
 * app.post('/api/admin/create', authenticateUser, requireAdmin, (req, res) => { ... });
 */
const requireAdmin = (req, res, next) => {
  // Check if user exists (should be set by authenticateUser middleware)
  if (!req.user) {
    return res.status(401).json({ 
      error: 'Unauthorized',
      message: 'User not authenticated' 
    });
  }

  // Check if user has admin role
  if (req.user.role !== 'admin') {
    return res.status(403).json({ 
      error: 'Forbidden',
      message: 'Only admins can access this resource' 
    });
  }

  // User is admin, proceed
  next();
};

/**
 * Middleware to check if user has teacher role or higher
 * Teachers and admins can access these routes
 */
const requireTeacher = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ 
      error: 'Unauthorized',
      message: 'User not authenticated' 
    });
  }

  // Allow teachers and admins
  if (req.user.role !== 'teacher' && req.user.role !== 'admin') {
    return res.status(403).json({ 
      error: 'Forbidden',
      message: 'Only teachers and admins can access this resource' 
    });
  }

  next();
};

// Export the middleware functions
module.exports = {
  authenticateUser,
  requireAdmin,
  requireTeacher
};
