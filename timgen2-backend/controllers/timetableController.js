// ============================================
// TIMETABLE CONTROLLER - CRUD OPERATIONS
// ============================================
// This file contains all business logic for timetable operations
// Controllers handle the actual work - routes just call these functions

const { getFirestore } = require('../config/firebaseAdmin');

// Collection name in Firestore
const COLLECTION_NAME = 'timetables';

// Helper function to get database (called in each function after Firebase is initialized)
const getDB = () => getFirestore();

// ============================================
// CREATE - Add New Timetable
// ============================================
/**
 * Create a new timetable document in Firestore
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const createTimetable = async (req, res) => {
  try {
    const timetableData = req.body;

    // ===== VALIDATION =====
    // Check if required fields exist
    if (!timetableData.section) {
      return res.status(400).json({ 
        success: false,
        error: 'Validation failed',
        message: 'Section field is required (e.g., "sectionA", "sectionB")' 
      });
    }

    // ===== ADD METADATA =====
    // Add timestamps and creator info
    timetableData.createdAt = new Date().toISOString();
    timetableData.createdBy = req.user?.uid || 'admin';  // From auth middleware
    timetableData.updatedAt = new Date().toISOString();

    // ===== SAVE TO FIRESTORE =====
    // Add document to 'timetables' collection
    const db = getDB();
    const docRef = await db.collection(COLLECTION_NAME).add(timetableData);

    console.log('✅ Timetable created with ID:', docRef.id);

    // ===== RETURN SUCCESS RESPONSE =====
    res.status(201).json({
      success: true,
      message: 'Timetable created successfully',
      data: {
        id: docRef.id,
        ...timetableData
      }
    });

  } catch (error) {
    console.error('❌ Error creating timetable:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to create timetable',
      message: error.message 
    });
  }
};

// ============================================
// READ ALL - Get All Timetables
// ============================================
/**
 * Get all timetable documents from Firestore
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const getAllTimetables = async (req, res) => {
  try {
    // ===== QUERY FIRESTORE =====
    // Get all documents from 'timetables' collection
    const db = getDB();
    const snapshot = await db.collection(COLLECTION_NAME).get();

    // ===== CHECK IF EMPTY =====
    if (snapshot.empty) {
      return res.status(404).json({ 
        success: false,
        message: 'No timetables found in database',
        data: [] 
      });
    }

    // ===== CONVERT TO ARRAY =====
    // Transform Firestore documents to JSON array
    const timetables = [];
    snapshot.forEach(doc => {
      timetables.push({
        id: doc.id,        // Document ID
        ...doc.data()      // Document fields
      });
    });

    console.log(`✅ Retrieved ${timetables.length} timetables`);

    // ===== RETURN SUCCESS RESPONSE =====
    res.status(200).json({
      success: true,
      count: timetables.length,
      data: timetables
    });

  } catch (error) {
    console.error('❌ Error fetching timetables:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch timetables',
      message: error.message 
    });
  }
};

// ============================================
// READ ONE - Get Timetable by Section
// ============================================
/**
 * Get timetable for a specific section (e.g., sectionA)
 * @param {Object} req - Express request object with params.section
 * @param {Object} res - Express response object
 */
const getTimetableBySection = async (req, res) => {
  try {
    const { section } = req.params;  // Get section from URL

    console.log(`🔍 Searching for timetable: ${section}`);

    // ===== QUERY BY FIELD =====
    // Find documents where 'section' field matches
    const db = getDB();
    const snapshot = await db.collection(COLLECTION_NAME)
      .where('section', '==', section)
      .get();

    // ===== CHECK IF FOUND =====
    if (snapshot.empty) {
      return res.status(404).json({ 
        success: false,
        message: `No timetable found for ${section}`,
        hint: 'Available sections: sectionA, sectionB, sectionC'
      });
    }

    // ===== GET FIRST MATCH =====
    // Assuming one timetable per section
    const doc = snapshot.docs[0];
    const timetable = {
      id: doc.id,
      ...doc.data()
    };

    console.log(`✅ Found timetable for ${section}`);

    // ===== RETURN SUCCESS RESPONSE =====
    res.status(200).json({
      success: true,
      data: timetable
    });

  } catch (error) {
    console.error('❌ Error fetching section timetable:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch section timetable',
      message: error.message 
    });
  }
};

// ============================================
// READ ONE - Get Timetable by Section and Day
// ============================================
/**
 * Get timetable for specific section on specific day
 * @param {Object} req - Express request with params.section and params.day
 * @param {Object} res - Express response object
 */
const getTimetableByDay = async (req, res) => {
  try {
    const { section, day } = req.params;

    console.log(`🔍 Searching for ${section} - ${day}`);

    // ===== GET SECTION TIMETABLE =====
    const db = getDB();
    const snapshot = await db.collection(COLLECTION_NAME)
      .where('section', '==', section)
      .get();

    if (snapshot.empty) {
      return res.status(404).json({ 
        success: false,
        message: `No timetable found for ${section}` 
      });
    }

    // ===== EXTRACT DAY DATA =====
    const doc = snapshot.docs[0];
    const timetableData = doc.data();
    
    // Get the specific day's schedule
    // Assumes structure: { monday: {...}, tuesday: {...}, ... }
    const dayTimetable = timetableData[day.toLowerCase()];

    if (!dayTimetable) {
      return res.status(404).json({ 
        success: false,
        message: `No classes scheduled for ${day} in ${section}`,
        hint: 'Available days: monday, tuesday, wednesday, thursday, friday'
      });
    }

    console.log(`✅ Found timetable for ${section} - ${day}`);

    // ===== RETURN SUCCESS RESPONSE =====
    res.status(200).json({
      success: true,
      section: section,
      day: day,
      data: dayTimetable
    });

  } catch (error) {
    console.error('❌ Error fetching day timetable:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch day timetable',
      message: error.message 
    });
  }
};

// ============================================
// READ TODAY - Get Today's Timetable
// ============================================
/**
 * Get timetable for today (auto-detects current day)
 * @param {Object} req - Express request with params.section
 * @param {Object} res - Express response object
 */
const getTodayTimetable = async (req, res) => {
  try {
    const { section } = req.params;

    // ===== GET CURRENT DAY =====
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const today = days[new Date().getDay()];

    console.log(`🔍 Getting today's (${today}) timetable for ${section}`);

    // ===== GET SECTION TIMETABLE =====
    const db = getDB();
    const snapshot = await db.collection(COLLECTION_NAME)
      .where('section', '==', section)
      .get();

    if (snapshot.empty) {
      return res.status(404).json({ 
        success: false,
        message: `No timetable found for ${section}` 
      });
    }

    // ===== EXTRACT TODAY'S DATA =====
    const doc = snapshot.docs[0];
    const timetableData = doc.data();
    const todayTimetable = timetableData[today];

    if (!todayTimetable) {
      return res.status(200).json({ 
        success: true,
        message: `No classes scheduled for ${today}`,
        section: section,
        day: today,
        data: null
      });
    }

    console.log(`✅ Found today's timetable for ${section}`);

    // ===== RETURN SUCCESS RESPONSE =====
    res.status(200).json({
      success: true,
      section: section,
      day: today,
      dayName: today.charAt(0).toUpperCase() + today.slice(1),
      data: todayTimetable
    });

  } catch (error) {
    console.error('❌ Error fetching today\'s timetable:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch today\'s timetable',
      message: error.message 
    });
  }
};

// ============================================
// UPDATE - Update Existing Timetable
// ============================================
/**
 * Update a timetable document by ID
 * @param {Object} req - Express request with params.id and body
 * @param {Object} res - Express response object
 */
const updateTimetable = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    console.log(`🔄 Updating timetable: ${id}`);

    // ===== ADD UPDATE METADATA =====
    updateData.updatedAt = new Date().toISOString();
    updateData.updatedBy = req.user?.uid || 'admin';

    // ===== CHECK IF EXISTS =====
    const db = getDB();
    const docRef = db.collection(COLLECTION_NAME).doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
      return res.status(404).json({ 
        success: false,
        error: 'Timetable not found',
        message: `No timetable with ID: ${id}` 
      });
    }

    // ===== UPDATE DOCUMENT =====
    await docRef.update(updateData);

    // ===== GET UPDATED DATA =====
    const updatedDoc = await docRef.get();

    console.log(`✅ Timetable updated: ${id}`);

    // ===== RETURN SUCCESS RESPONSE =====
    res.status(200).json({
      success: true,
      message: 'Timetable updated successfully',
      data: {
        id: updatedDoc.id,
        ...updatedDoc.data()
      }
    });

  } catch (error) {
    console.error('❌ Error updating timetable:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to update timetable',
      message: error.message 
    });
  }
};

// ============================================
// DELETE - Delete Timetable
// ============================================
/**
 * Delete a timetable document by ID
 * @param {Object} req - Express request with params.id
 * @param {Object} res - Express response object
 */
const deleteTimetable = async (req, res) => {
  try {
    const { id } = req.params;

    console.log(`🗑️  Deleting timetable: ${id}`);

    // ===== CHECK IF EXISTS =====
    const db = getDB();
    const docRef = db.collection(COLLECTION_NAME).doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
      return res.status(404).json({ 
        success: false,
        error: 'Timetable not found',
        message: `No timetable with ID: ${id}` 
      });
    }

    // ===== DELETE DOCUMENT =====
    await docRef.delete();

    console.log(`✅ Timetable deleted: ${id}`);

    // ===== RETURN SUCCESS RESPONSE =====
    res.status(200).json({
      success: true,
      message: 'Timetable deleted successfully',
      deletedId: id
    });

  } catch (error) {
    console.error('❌ Error deleting timetable:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to delete timetable',
      message: error.message 
    });
  }
};

// ============================================
// EXPORTS
// ============================================
module.exports = {
  createTimetable,          // POST   /api/timetable
  getAllTimetables,         // GET    /api/timetable
  getTimetableBySection,    // GET    /api/timetable/section/:section
  getTimetableByDay,        // GET    /api/timetable/section/:section/day/:day
  getTodayTimetable,        // GET    /api/timetable/today/:section
  updateTimetable,          // PUT    /api/timetable/:id
  deleteTimetable           // DELETE /api/timetable/:id
};
