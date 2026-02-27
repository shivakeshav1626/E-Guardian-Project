/**
 * API Utility Functions
 * Centralized API calls to backend
 */

import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Analyze device for e-waste disposal
 * @param {string} deviceDescription - Device description
 * @param {number} latitude - User latitude
 * @param {number} longitude - User longitude
 * @returns {Promise<object>} Device analysis result
 */
export const analyzeDevice = async (deviceDescription, latitude, longitude) => {
  try {
    const response = await apiClient.post('/api/devices/analyze-device', {
      deviceDescription,
      latitude,
      longitude,
    });
    return response.data;
  } catch (error) {
    console.error('Error analyzing device:', error.message);
    throw error;
  }
};

/**
 * Get device analysis history
 * @param {number} limit - Number of records to fetch
 * @param {number} skip - Number of records to skip
 * @returns {Promise<object>} Device history
 */
export const getDeviceHistory = async (limit = 10, skip = 0) => {
  try {
    const response = await apiClient.get('/api/devices/history', {
      params: { limit, skip },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching device history:', error.message);
    throw error;
  }
};

/**
 * Get specific device record
 * @param {string} id - Device record ID
 * @returns {Promise<object>} Device record details
 */
export const getDeviceById = async (id) => {
  try {
    const response = await apiClient.get(`/api/devices/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching device:', error.message);
    throw error;
  }
};

/**
 * Check API health
 * @returns {Promise<object>} Health status
 */
export const checkHealth = async () => {
  try {
    const response = await apiClient.get('/api/health');
    return response.data;
  } catch (error) {
    console.error('API health check failed:', error.message);
    throw error;
  }
};

export default apiClient;
