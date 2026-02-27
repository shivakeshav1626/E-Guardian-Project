const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Analyze device using OpenAI API
 * Returns structured JSON with device analysis
 * @param {string} deviceDescription - User description of the device
 * @returns {object} Parsed AI response with device analysis
 */
async function analyzeDevice(deviceDescription) {
  try {
    // Mock response - remove API key requirement
    const mockResponse = {
      deviceType: 'Electronic Device',
      riskLevel: 'Medium',
      hazards: [
        'Contains hazardous materials (lead, mercury)',
        'Lithium battery risk',
        'Circuit board components'
      ],
      disposalSteps: [
        'Remove battery if possible',
        'Take to certified e-waste recycling center',
        'Do not throw in regular trash'
      ],
      environmentalImpact: {
        CO2_saved_kg: 5.2,
        materials_recovered: 'Copper, gold, rare earth elements'
      }
    };

    console.log('Using mock device analysis (OpenAI API disabled)');
    return mockResponse;
  } catch (error) {
    console.error('Device Analysis Error:', error.message);
    throw new Error(`Failed to analyze device: ${error.message}`);
  }
}

module.exports = {
  analyzeDevice,
};
