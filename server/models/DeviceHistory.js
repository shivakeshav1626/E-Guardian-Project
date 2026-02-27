const mongoose = require('mongoose');

// DeviceHistory Schema for storing analysis records
const deviceHistorySchema = new mongoose.Schema(
  {
    deviceDescription: {
      type: String,
      required: true,
      trim: true,
    },
    deviceType: {
      type: String,
      default: null,
    },
    riskLevel: {
      type: String,
      enum: ['Low', 'Medium', 'High'],
      default: null,
    },
    hazards: {
      type: [String],
      default: [],
    },
    disposalSteps: {
      type: [String],
      default: [],
    },
    environmentalImpact: {
      CO2_saved_kg: {
        type: Number,
        default: 0,
      },
      materials_recovered: {
        type: String,
        default: '',
      },
    },
    latitude: {
      type: Number,
      default: null,
    },
    longitude: {
      type: Number,
      default: null,
    },
    createdAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('DeviceHistory', deviceHistorySchema);
