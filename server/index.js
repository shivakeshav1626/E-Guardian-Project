console.log('🟢 Server starting...');
require('dotenv').config();
console.log('🟢 Env loaded');
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const mongoose = require('mongoose');

// Import routes
const deviceRoutes = require('./routes/deviceRoutes');

// Initialize Express app
const app = express();
console.log('🟢 Express app initialized');

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Connect to MongoDB
console.log('🔄 Connecting to MongoDB...');
mongoose
  .connect(process.env.MONGO_URI || 'mongodb://localhost:27017/ewaste-disposal', {
    serverSelectionTimeoutMS: 5000,
    connectTimeoutMS: 5000,
  })
  .then(() => {
    console.log('✅ MongoDB connected successfully');
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
  });

// Health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'E-Waste Disposal API is running',
    timestamp: new Date().toISOString(),
  });
});

// Test route to verify routing works
app.get('/api/test', (req, res) => {
  res.status(200).json({ message: 'Test route works' });
});

app.post('/api/test-post', (req, res) => {
  res.status(200).json({ message: 'Test POST works', body: req.body });
});

// Routes
console.log('🔄 Loading device routes...');
app.use('/api/devices', deviceRoutes);
console.log('✓ Device routes loaded');

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
    status: err.status || 500,
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
