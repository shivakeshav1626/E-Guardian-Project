const DeviceHistory = require('../models/DeviceHistory');
const { analyzeDevice } = require('../services/openai.service');
const { findRecyclingCenters } = require('../services/googlemaps.service');
const { asyncHandler, validateInput, AppError } = require('../utils/errorHandler');

/**
 * Analyze device for e-waste disposal
 * POST /api/devices/analyze-device
 */
const analyzeDeviceHandler = asyncHandler(async (req, res) => {
  const { deviceDescription, latitude, longitude } = req.body;

  // Validate required fields
  const validationErrors = validateInput(req.body, [
    'deviceDescription',
    'latitude',
    'longitude',
  ]);
  if (validationErrors) {
    throw new AppError(validationErrors.join(', '), 400);
  }

  // Validate coordinates
  if (typeof latitude !== 'number' || typeof longitude !== 'number') {
    throw new AppError('Latitude and longitude must be valid numbers', 400);
  }

  // Call OpenAI service to analyze device
  const deviceAnalysis = await analyzeDevice(deviceDescription);

  // Find nearby recycling centers
  const recyclingCenters = await findRecyclingCenters(latitude, longitude);

  // Create device history record
  const deviceHistory = new DeviceHistory({
    deviceDescription,
    deviceType: deviceAnalysis.deviceType,
    riskLevel: deviceAnalysis.riskLevel,
    hazards: deviceAnalysis.hazards,
    disposalSteps: deviceAnalysis.disposalSteps,
    environmentalImpact: deviceAnalysis.environmentalImpact,
    latitude,
    longitude,
  });

  // Save to database
  await deviceHistory.save();

  // Return complete response
  res.status(200).json({
    success: true,
    data: {
      ...deviceAnalysis,
      recyclingCenters,
      recordId: deviceHistory._id,
    },
  });
});

/**
 * Get device history
 * GET /api/devices/history
 */
const getDeviceHistory = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit) || 10;
  const skip = parseInt(req.query.skip) || 0;

  const history = await DeviceHistory.find()
    .sort({ createdAt: -1 })
    .limit(limit)
    .skip(skip);

  const total = await DeviceHistory.countDocuments();

  res.status(200).json({
    success: true,
    data: history,
    pagination: {
      total,
      limit,
      skip,
      pages: Math.ceil(total / limit),
    },
  });
});

/**
 * Get device history by ID
 * GET /api/devices/:id
 */
const getDeviceById = asyncHandler(async (req, res) => {
  const device = await DeviceHistory.findById(req.params.id);

  if (!device) {
    throw new AppError('Device record not found', 404);
  }

  res.status(200).json({
    success: true,
    data: device,
  });
});

module.exports = {
  analyzeDeviceHandler,
  getDeviceHistory,
  getDeviceById,
};
