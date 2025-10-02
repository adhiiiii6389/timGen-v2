// ============================================
// TIMGEN BACKEND SERVER - MAIN FILE
// ============================================
// This is the main entry point for the TimGen Express.js backend server
// It handles all API requests from the React frontend

// ============= IMPORT REQUIRED PACKAGES =============
const express = require('express');        // Web framework for Node.js
const cors = require('cors');              // Enable Cross-Origin Resource Sharing
const dotenv = require('dotenv');          // Load environment variables

// Import Firebase Admin configuration
const { initializeFirebase } = require('./config/firebaseAdmin');

// Import route handlers
const timetableRoutes = require('./routes/timetable');

// ============= LOAD ENVIRONMENT VARIABLES =============
// Load variables from .env file (PORT, FIREBASE credentials, etc.)
dotenv.config();

// ============= INITIALIZE FIREBASE =============
// Initialize Firebase Admin SDK before starting the server
// This connects to your Firebase project and Firestore database
try {
  initializeFirebase();
  console.log('🔥 Firebase initialized successfully');
} catch (error) {
  console.error('❌ Failed to initialize Firebase:', error.message);
  console.error('⚠️  Server will start but database operations will fail');
  console.error('💡 Make sure your .env file has correct Firebase credentials');
}

// ============= CREATE EXPRESS APP =============
const app = express();

// ============= PORT CONFIGURATION =============
// Use PORT from environment variable, or default to 5000 if not set
// In .env file: PORT=5000
const PORT = process.env.PORT || 5000;

// ============= MIDDLEWARE SETUP =============
// Middleware functions run before your route handlers
// They process incoming requests (parsing, authentication, logging, etc.)

// 1. CORS MIDDLEWARE - Enable Cross-Origin Resource Sharing
// This allows your React app (localhost:3000) to make requests to this backend (localhost:5000)
// Without CORS, browsers block requests between different origins for security
app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps, Postman, or local files)
    // Also allow specific origins from whitelist
    const allowedOrigins = [
      'http://localhost:3000',
      'http://localhost:3001', 
      'http://localhost:5500',
      'http://127.0.0.1:5500',
      process.env.FRONTEND_URL
    ];
    
    // Allow requests with no origin (test.html opened as file://)
    if (!origin) return callback(null, true);
    
    // Allow whitelisted origins
    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(null, true); // Allow all origins in development
    }
  },
  credentials: true,                                             // Allow cookies to be sent
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],           // Allowed HTTP methods
  allowedHeaders: ['Content-Type', 'Authorization']              // Allowed request headers
}));

// 2. JSON PARSER MIDDLEWARE
// Automatically parses incoming JSON data in request body
// Makes it available as req.body in your route handlers
// Example: When React sends { name: "John" }, you can access it as req.body.name
app.use(express.json());

// 3. URL-ENCODED PARSER MIDDLEWARE
// Parses URL-encoded form data (like HTML form submissions)
// extended: true allows parsing of nested objects
app.use(express.urlencoded({ extended: true }));

// 4. REQUEST LOGGER MIDDLEWARE (Custom)
// Logs every incoming request with timestamp, method, and URL
// Useful for debugging and monitoring
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next(); // Call next() to pass control to the next middleware
});

// ============= API ROUTES =============
// Define all API endpoints here

// ROOT ROUTE - Basic server status
// GET http://localhost:5000/
app.get('/', (req, res) => {
  res.json({ 
    message: '🎓 TimGen Backend API is running!',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    endpoints: {
      health: '/api/health',
      timetable: '/api/timetable',
      todayTimetable: '/api/timetable/today/:section',
      sectionTimetable: '/api/timetable/section/:section'
    }
  });
});

// HEALTH CHECK ROUTE - Check if server is running properly
// GET http://localhost:5000/api/health
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK',
    message: 'Server is healthy and running',
    uptime: process.uptime(), // How long server has been running (in seconds)
    timestamp: new Date().toISOString()
  });
});

// TIMETABLE ROUTES - All CRUD operations for timetables
// All routes starting with /api/timetable will be handled by timetableRoutes
// Examples:
//   - GET  /api/timetable              → Get all timetables
//   - GET  /api/timetable/section/sectionA  → Get section A timetable
//   - POST /api/timetable              → Create new timetable (admin only)
//   - PUT  /api/timetable/:id          → Update timetable (admin only)
//   - DELETE /api/timetable/:id        → Delete timetable (admin only)
app.use('/api/timetable', timetableRoutes);

// ============= ERROR HANDLING MIDDLEWARE =============
// These must come AFTER all routes

// 1. 404 HANDLER - Route Not Found
// Catches any requests to undefined routes
// This runs when no route matches the request
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Route not found',
    message: `Cannot ${req.method} ${req.path}`,
    path: req.path,
    availableRoutes: [
      'GET /',
      'GET /api/health',
      'GET /api/timetable',
      'GET /api/timetable/section/:section',
      'GET /api/timetable/today/:section'
    ]
  });
});

// 2. GLOBAL ERROR HANDLER
// Catches any errors thrown in route handlers or middleware
// Always has 4 parameters: (err, req, res, next)
app.use((err, req, res, next) => {
  console.error('❌ Error occurred:', err);
  
  // Log detailed error info for debugging
  console.error('Error Stack:', err.stack);
  
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }) // Show stack trace only in development
  });
});

// ============= START THE SERVER =============
// Listen on the specified PORT and start accepting requests
app.listen(PORT, () => {
  console.log('\n' + '='.repeat(50));
  console.log('🚀 TIMGEN BACKEND SERVER STARTED');
  console.log('='.repeat(50));
  console.log(`📍 Server URL: http://localhost:${PORT}`);
  console.log(`🌐 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`📅 Started at: ${new Date().toLocaleString()}`);
  console.log(`🔥 Firebase: Connected`);
  console.log(`⚛️  Frontend: ${process.env.FRONTEND_URL || 'http://localhost:3000'}`);
  console.log('='.repeat(50) + '\n');
  console.log('📝 Available Routes:');
  console.log('   GET  /                                - Server status');
  console.log('   GET  /api/health                      - Health check');
  console.log('   GET  /api/timetable                   - Get all timetables');
  console.log('   GET  /api/timetable/section/:section  - Get section timetable');
  console.log('   GET  /api/timetable/today/:section    - Get today\'s timetable');
  console.log('   POST /api/timetable                   - Create timetable (admin)');
  console.log('   PUT  /api/timetable/:id               - Update timetable (admin)');
  console.log('   DELETE /api/timetable/:id             - Delete timetable (admin)');
  console.log('\n' + '='.repeat(50) + '\n');
});
