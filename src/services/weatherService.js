import axios from 'axios';

/**
 * Centralized Weather API Service
 * Handles all interactions with Weatherstack API
 */

const API_KEY = import.meta.env.VITE_WEATHERSTACK_API_KEY;
const BASE_URL = 'http://api.weatherstack.com';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000, // 10 seconds timeout
  params: {
    access_key: API_KEY,
  },
});

/**
 * Get current weather for a location
 * @param {string} location - City name or city,country
 * @returns {Promise<Object>} Current weather data
 */
export const getCurrentWeather = async (location) => {
  try {
    if (!API_KEY) {
      throw new Error('Weatherstack API key is not configured');
    }

    if (!location || location.trim() === '') {
      throw new Error('Location is required');
    }

    const response = await apiClient.get('/current', {
      params: {
        query: location.trim(),
      },
    });

    if (response.data.error) {
      throw new Error(response.data.error.info || 'Failed to fetch weather data');
    }

    return response.data;
  } catch (error) {
    if (error.response) {
      // API returned error response
      throw new Error(error.response.data?.error?.info || 'API request failed');
    } else if (error.request) {
      // Request made but no response
      throw new Error('No response from weather service. Please check your connection.');
    } else {
      // Error in request setup
      throw error;
    }
  }
};

/**
 * Get historical weather for a location and date
 * @param {string} location - City name or city,country
 * @param {string} date - Date in YYYY-MM-DD format
 * @returns {Promise<Object>} Historical weather data
 */
export const getHistoricalWeather = async (location, date) => {
  try {
    if (!API_KEY) {
      throw new Error('Weatherstack API key is not configured');
    }

    if (!location || location.trim() === '') {
      throw new Error('Location is required');
    }

    if (!date) {
      throw new Error('Date is required for historical data');
    }

    // Validate date format (YYYY-MM-DD)
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(date)) {
      throw new Error('Date must be in YYYY-MM-DD format');
    }

    const response = await apiClient.get('/historical', {
      params: {
        query: location.trim(),
        historical_date: date,
      },
    });

    if (response.data.error) {
      throw new Error(response.data.error.info || 'Failed to fetch historical weather data');
    }

    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data?.error?.info || 'API request failed');
    } else if (error.request) {
      throw new Error('No response from weather service. Please check your connection.');
    } else {
      throw error;
    }
  }
};

/**
 * Get forecast data for a location
 * @param {string} location - City name or city,country
 * @returns {Promise<Object>} Forecast data
 */
export const getForecast = async (location) => {
  try {
    if (!API_KEY) {
      throw new Error('Weatherstack API key is not configured');
    }

    if (!location || location.trim() === '') {
      throw new Error('Location is required');
    }

    const response = await apiClient.get('/forecast', {
      params: {
        query: location.trim(),
      },
    });

    if (response.data.error) {
      throw new Error(response.data.error.info || 'Failed to fetch forecast data');
    }

    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data?.error?.info || 'API request failed');
    } else if (error.request) {
      throw new Error('No response from weather service. Please check your connection.');
    } else {
      throw error;
    }
  }
};

/**
 * Get additional weather features (air quality, astronomy, etc.)
 * @param {string} location - City name or city,country
 * @returns {Promise<Object>} Additional weather features
 */
export const getAdditionalFeatures = async (location) => {
  try {
    if (!API_KEY) {
      throw new Error('Weatherstack API key is not configured');
    }

    if (!location || location.trim() === '') {
      throw new Error('Location is required');
    }

    // Fetch current weather which includes additional features
    const response = await apiClient.get('/current', {
      params: {
        query: location.trim(),
        // Request additional data if available in your plan
        units: 'm',
      },
    });

    if (response.data.error) {
      throw new Error(response.data.error.info || 'Failed to fetch additional features');
    }

    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data?.error?.info || 'API request failed');
    } else if (error.request) {
      throw new Error('No response from weather service. Please check your connection.');
    } else {
      throw error;
    }
  }
};
