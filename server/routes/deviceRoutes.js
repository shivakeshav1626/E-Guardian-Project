const express = require('express');
const router = express.Router();
const {
  analyzeDeviceHandler,
  getDeviceHistory,
  getDeviceById,
} = require('../controllers/deviceController');

/**
 * Device Routes
 */

// POST /api/devices/analyze-device
// Analyze device and return disposal instructions
router.post('/analyze-device', analyzeDeviceHandler);

// GET /api/devices/history
// Retrieve device analysis history
router.get('/history', getDeviceHistory);

// GET /api/devices/:id
// Get specific device analysis record
router.get('/:id', getDeviceById);

module.exports = router;
