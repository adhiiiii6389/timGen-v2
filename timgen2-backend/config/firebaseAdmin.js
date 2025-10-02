// ============================================
// FIREBASE ADMIN SDK - BACKEND CONFIGURATION
// ============================================
// This file initializes Firebase Admin SDK for server-side operations
// Admin SDK is MORE POWERFUL than client SDK - it can:
// ✅ Bypass Firestore security rules
// ✅ Create/delete users programmatically
// ✅ Verify authentication tokens
// ✅ Access all database collections without restrictions

const admin = require('firebase-admin');

// ============================================
// CHECK IF FIREBASE IS ALREADY INITIALIZED
// ============================================
// Prevents "Firebase app already exists" error
let firebaseApp;

/**
 * Initialize Firebase Admin SDK with credentials from environment variables
 * This uses the service account credentials you download from Firebase Console
 * @returns {admin.app.App} Firebase Admin app instance
 */
const initializeFirebase = () => {
  try {
    // Check if already initialized
    if (admin.apps.length > 0) {
      console.log('✅ Firebase Admin already initialized');
      firebaseApp = admin.apps[0];
      return firebaseApp;
    }

    // Check if required environment variables exist
    if (!process.env.FIREBASE_PROJECT_ID) {
      throw new Error('FIREBASE_PROJECT_ID is missing in .env file');
    }

    // Initialize with credentials from .env file
    firebaseApp = admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        // Replace escaped newlines with actual newlines
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      }),
      // Optional: Add database URL if using Realtime Database
      // databaseURL: `https://${process.env.FIREBASE_PROJECT_ID}.firebaseio.com`
    });

    console.log('✅ Firebase Admin initialized successfully');
    console.log('📁 Project ID:', process.env.FIREBASE_PROJECT_ID);
    return firebaseApp;
    
  } catch (error) {
    console.error('❌ Firebase Admin initialization error:', error.message);
    
    // Provide helpful error messages
    if (error.message.includes('private key')) {
      console.error('💡 Make sure your FIREBASE_PRIVATE_KEY in .env is correct');
      console.error('💡 It should include "-----BEGIN PRIVATE KEY-----" and "-----END PRIVATE KEY-----"');
      console.error('💡 Keep the \\n characters in the key!');
    }
    
    throw new Error('Failed to initialize Firebase Admin SDK');
  }
};

// ============================================
// GET FIRESTORE DATABASE INSTANCE
// ============================================
/**
 * Get Firestore database instance for CRUD operations
 * Use this to interact with your timetable collection
 * @returns {admin.firestore.Firestore}
 * 
 * Example usage:
 *   const db = getFirestore();
 *   const snapshot = await db.collection('timetables').get();
 */
const getFirestore = () => {
  if (!firebaseApp && admin.apps.length === 0) {
    throw new Error('Firebase not initialized. Call initializeFirebase() first');
  }
  return admin.firestore();
};

// ============================================
// GET FIREBASE AUTH INSTANCE
// ============================================
/**
 * Get Firebase Auth instance for user management
 * Use this to verify tokens, create users, manage authentication
 * @returns {admin.auth.Auth}
 * 
 * Example usage:
 *   const auth = getAuth();
 *   const user = await auth.getUser(userId);
 */
const getAuth = () => {
  if (!firebaseApp && admin.apps.length === 0) {
    throw new Error('Firebase not initialized. Call initializeFirebase() first');
  }
  return admin.auth();
};

// ============================================
// VERIFY FIREBASE TOKEN (For Authentication)
// ============================================
/**
 * Verify a Firebase ID token from the client
 * Used in authentication middleware to validate users
 * @param {string} token - The Firebase ID token from Authorization header
 * @returns {Promise<admin.auth.DecodedIdToken>} Decoded token with user info
 * 
 * Example usage:
 *   const decodedToken = await verifyToken(token);
 *   console.log('User ID:', decodedToken.uid);
 *   console.log('Email:', decodedToken.email);
 */
const verifyToken = async (token) => {
  try {
    const auth = getAuth();
    const decodedToken = await auth.verifyIdToken(token);
    return decodedToken;
  } catch (error) {
    console.error('Token verification failed:', error.message);
    throw new Error('Invalid or expired token');
  }
};

// ============================================
// HELPER: CREATE USER WITH CUSTOM CLAIMS
// ============================================
/**
 * Create a new user with custom role (student, teacher, admin)
 * @param {string} email - User's email
 * @param {string} password - User's password
 * @param {string} role - User role: 'student', 'teacher', or 'admin'
 * @returns {Promise<Object>} Created user info
 */
const createUserWithRole = async (email, password, role = 'student') => {
  try {
    const auth = getAuth();
    
    // Create the user
    const userRecord = await auth.createUser({
      email: email,
      password: password,
      emailVerified: false,
    });

    // Set custom claims (role)
    await auth.setCustomUserClaims(userRecord.uid, { role: role });

    console.log(`✅ User created: ${email} with role: ${role}`);
    
    return {
      uid: userRecord.uid,
      email: userRecord.email,
      role: role
    };
  } catch (error) {
    console.error('Error creating user:', error.message);
    throw error;
  }
};

// ============================================
// EXPORTS
// ============================================
module.exports = {
  initializeFirebase,     // Initialize Firebase (call in server.js)
  getFirestore,           // Get Firestore database
  getAuth,                // Get Firebase Auth
  verifyToken,            // Verify user tokens
  createUserWithRole,     // Create user with role
  admin                   // Export admin for advanced operations
};
