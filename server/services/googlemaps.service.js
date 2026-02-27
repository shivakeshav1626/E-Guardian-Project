const axios = require('axios');

/**
 * Fetch recycling centers near user location using Google Maps Places API
 * @param {number} latitude - User latitude
 * @param {number} longitude - User longitude
 * @param {number} radiusMeters - Search radius in meters (default: 5000)
 * @returns {array} Array of recycling centers with details
 */
async function findRecyclingCenters(latitude, longitude, radiusMeters = 5000) {
  try {
    if (!process.env.GOOGLE_MAPS_API_KEY) {
      console.warn('Google Maps API key not configured');
      return [];
    }

    const searchTypes = ['electronics_repair', 'point_of_interest'];
    const keyword = 'recycling center';

    // Use Google Places API Nearby Search
    const url = 'https://maps.googleapis.com/maps/api/place/nearbysearch/json';

    const response = await axios.get(url, {
      params: {
        location: `${latitude},${longitude}`,
        radius: radiusMeters,
        keyword: keyword,
        key: process.env.GOOGLE_MAPS_API_KEY,
      },
    });

    if (response.data.status !== 'OK' && response.data.status !== 'ZERO_RESULTS') {
      console.warn(`Google Maps API status: ${response.data.status}`);
      return [];
    }

    // Transform results
    const centers = response.data.results
      .slice(0, 10) // Limit to 10 results
      .map((place) => ({
        name: place.name,
        address: place.vicinity,
        latitude: place.geometry.location.lat,
        longitude: place.geometry.location.lng,
        rating: place.rating || 'N/A',
        isOpen: place.opening_hours?.open_now,
        placeId: place.place_id,
      }));

    return centers;
  } catch (error) {
    console.error('Google Maps Service Error:', error.message);
    // Return empty array instead of failing completely
    return [];
  }
}

module.exports = {
  findRecyclingCenters,
};
