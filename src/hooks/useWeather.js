import { useState, useCallback } from 'react';
import {
  getCurrentWeather,
  getHistoricalWeather,
  getForecast,
  getAdditionalFeatures,
} from '../services/weatherService';

/**
 * Custom Hook for Weather Data Management
 * Handles state and API calls for weather data
 */
export const useWeather = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentWeather, setCurrentWeather] = useState(null);
  const [historicalWeather, setHistoricalWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [additionalFeatures, setAdditionalFeatures] = useState(null);
  const [location, setLocation] = useState(null);
  const [historicalDate, setHistoricalDate] = useState(null);

  /**
   * Fetch current weather for a location
   */
  const fetchCurrentWeather = useCallback(async (locationQuery) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getCurrentWeather(locationQuery);
      setCurrentWeather(data.current);
      setLocation(data.location);
      setAdditionalFeatures({
        astronomy: data.current?.astronomy,
        airQuality: data.current?.air_quality,
      });
      return data;
    } catch (err) {
      const errorMessage = err.message || 'Failed to fetch current weather';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Fetch historical weather for a location and date
   */
  const fetchHistoricalWeather = useCallback(async (locationQuery, date) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getHistoricalWeather(locationQuery, date);
      // Historical data structure may vary, handle accordingly
      const historicalData = data.historical?.[date] || data.current;
      setHistoricalWeather(historicalData);
      setHistoricalDate(date);
      return data;
    } catch (err) {
      const errorMessage = err.message || 'Failed to fetch historical weather';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Fetch forecast data
   */
  const fetchForecast = useCallback(async (locationQuery) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getForecast(locationQuery);
      setForecast(data);
      return data;
    } catch (err) {
      const errorMessage = err.message || 'Failed to fetch forecast';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Fetch additional features
   */
  const fetchAdditionalFeatures = useCallback(async (locationQuery) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAdditionalFeatures(locationQuery);
      setAdditionalFeatures({
        astronomy: data.current?.astronomy,
        airQuality: data.current?.air_quality,
      });
      return data;
    } catch (err) {
      const errorMessage = err.message || 'Failed to fetch additional features';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Clear all weather data
   */
  const clearData = useCallback(() => {
    setCurrentWeather(null);
    setHistoricalWeather(null);
    setForecast(null);
    setAdditionalFeatures(null);
    setLocation(null);
    setHistoricalDate(null);
    setError(null);
  }, []);

  return {
    // State
    loading,
    error,
    currentWeather,
    historicalWeather,
    forecast,
    additionalFeatures,
    location,
    historicalDate,
    // Actions
    fetchCurrentWeather,
    fetchHistoricalWeather,
    fetchForecast,
    fetchAdditionalFeatures,
    clearData,
  };
};
