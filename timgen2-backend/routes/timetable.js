// ============================================
// TIMETABLE ROUTES - API ENDPOINTS
// ============================================
// This file defines all API endpoints for timetable management
// Routes call controller functions to handle the actual work

const express = require('express');
const router = express.Router();

// Import controller functions (business logic)
const {
  createTimetable,
  getAllTimetables,
  getTimetableBySection,
  getTimetableByDay,
  getTodayTimetable,
  updateTimetable,
  deleteTimetable
} = require('../controllers/timetableController');

// Import authentication middleware
const { authenticateUser, requireAdmin } = require('../middleware/auth');

// ============================================
// PUBLIC ROUTES (No Authentication Required)
// ============================================

/**
 * GET /api/timetable
 * Get all timetables from database
 */
router.get('/', getAllTimetables);

/**
 * GET /api/timetable/section/:section
 * Get timetable for a specific section
 * Example: /api/timetable/section/sectionA
 */
router.get('/section/:section', getTimetableBySection);

/**
 * GET /api/timetable/section/:section/day/:day
 * Get timetable for specific section on specific day
 * Example: /api/timetable/section/sectionA/day/monday
 */
router.get('/section/:section/day/:day', getTimetableByDay);

/**
 * GET /api/timetable/today/:section
 * Get today's timetable (auto-detects current day)
 * Example: /api/timetable/today/sectionA
 */
router.get('/today/:section', getTodayTimetable);

// ============================================
// PROTECTED ROUTES (Admin Only)
// ============================================

/**
 * POST /api/timetable
 * Create a new timetable
 * Requires: Authentication + Admin role
 */
router.post('/', authenticateUser, requireAdmin, createTimetable);

/**
 * PUT /api/timetable/:id
 * Update an existing timetable
 * Requires: Authentication + Admin role
 */
router.put('/:id', authenticateUser, requireAdmin, updateTimetable);

/**
 * DELETE /api/timetable/:id
 * Delete a timetable
 * Requires: Authentication + Admin role
 */
router.delete('/:id', authenticateUser, requireAdmin, deleteTimetable);

// ============================================
// EXPORT ROUTER
// ============================================
module.exports = router;
