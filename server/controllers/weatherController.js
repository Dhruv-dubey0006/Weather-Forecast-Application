import * as weatherService from '../services/weatherService.js';
import * as historyService from '../services/historyService.js';
import { asyncHandler, AppError } from '../middlewares/errorHandler.js';
import logger from '../utils/logger.js';
import { HTTP_STATUS } from '../utils/constants.js';

/**
 * Get current weather for a location
 * GET /api/weather/current?city=London&country=UK
 */
export const getCurrentWeather = asyncHandler(async (req, res) => {
  const { city, country } = req.query;

  if (!city) {
    throw new AppError('City name is required', HTTP_STATUS.BAD_REQUEST);
  }

  try {
    const weather = await weatherService.getCurrentWeather(city, country);

    // Add to search history (non-blocking)
    historyService.addToHistory({ city, country }).catch((err) => {
      logger.debug('Failed to add to history', { error: err.message });
    });

    res.json({
      success: true,
      data: weather,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    if (error.statusCode) {
      throw new AppError(error.message, error.statusCode);
    }
    throw error;
  }
});

/**
 * Get hourly forecast for next 24 hours
 * GET /api/weather/hourly?city=London&country=UK
 */
export const getHourlyForecast = asyncHandler(async (req, res) => {
  const { city, country } = req.query;

  if (!city) {
    throw new AppError('City name is required', HTTP_STATUS.BAD_REQUEST);
  }

  try {
    const forecast = await weatherService.getHourlyForecast(city, country);

    // Add to search history (non-blocking)
    historyService.addToHistory({ city, country }).catch((err) => {
      logger.debug('Failed to add to history', { error: err.message });
    });

    res.json({
      success: true,
      data: forecast,
      count: forecast.length,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    if (error.statusCode) {
      throw new AppError(error.message, error.statusCode);
    }
    throw error;
  }
});

/**
 * Get 7-day weather forecast
 * GET /api/weather/forecast?city=London&country=UK
 */
export const getForecast = asyncHandler(async (req, res) => {
  const { city, country } = req.query;

  if (!city) {
    throw new AppError('City name is required', HTTP_STATUS.BAD_REQUEST);
  }

  try {
    const forecast = await weatherService.getForecast(city, country);

    // Add to search history (non-blocking)
    historyService.addToHistory({ city, country }).catch((err) => {
      logger.debug('Failed to add to history', { error: err.message });
    });

    res.json({
      success: true,
      data: forecast,
      count: forecast.length,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    if (error.statusCode) {
      throw new AppError(error.message, error.statusCode);
    }
    throw error;
  }
});

/**
 * Get current weather by coordinates
 * GET /api/weather/location?latitude=51.5074&longitude=-0.1278
 */
export const getWeatherByLocation = asyncHandler(async (req, res) => {
  const { latitude, longitude } = req.query;

  if (!latitude || !longitude) {
    throw new AppError('Latitude and longitude are required', HTTP_STATUS.BAD_REQUEST);
  }

  const lat = parseFloat(latitude);
  const lng = parseFloat(longitude);

  if (isNaN(lat) || isNaN(lng)) {
    throw new AppError('Latitude and longitude must be valid numbers', HTTP_STATUS.BAD_REQUEST);
  }

  if (lat < -90 || lat > 90) {
    throw new AppError('Latitude must be between -90 and 90', HTTP_STATUS.BAD_REQUEST);
  }

  if (lng < -180 || lng > 180) {
    throw new AppError('Longitude must be between -180 and 180', HTTP_STATUS.BAD_REQUEST);
  }

  try {
    const weather = await weatherService.getWeatherByCoordinates(lat, lng);

    // Add to search history (non-blocking)
    const { city, country } = weather.location;
    historyService.addToHistory({ city, country }).catch((err) => {
      logger.debug('Failed to add to history', { error: err.message });
    });

    res.json({
      success: true,
      data: weather,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    if (error.statusCode) {
      throw new AppError(error.message, error.statusCode);
    }
    throw error;
  }
});

/**
 * Search for locations by name
 * GET /api/weather/search?q=London
 */
export const searchLocations = asyncHandler(async (req, res) => {
  const { q } = req.query;

  if (!q || q.trim().length < 2) {
    throw new AppError('Search query must be at least 2 characters', HTTP_STATUS.BAD_REQUEST);
  }

  try {
    const locations = await weatherService.searchLocation(q.trim());

    res.json({
      success: true,
      data: locations,
      count: locations.length,
      query: q.trim(),
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    if (error.statusCode) {
      throw new AppError(error.message, error.statusCode);
    }
    throw error;
  }
});

/**
 * Get air quality for a location
 * GET /api/weather/air-quality?city=London&country=UK
 */
export const getAirQuality = asyncHandler(async (req, res) => {
  const { city, country } = req.query;

  if (!city) {
    throw new AppError('City name is required', HTTP_STATUS.BAD_REQUEST);
  }

  try {
    const airQuality = await weatherService.getAirQuality(city, country);

    if (!airQuality) {
      throw new AppError('Air quality data not available for this location', HTTP_STATUS.NOT_FOUND);
    }

    res.json({
      success: true,
      data: airQuality,
      location: `${city}${country ? ', ' + country : ''}`,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    if (error.statusCode) {
      throw new AppError(error.message, error.statusCode);
    }
    throw error;
  }
});

/**
 * Get weather alerts for a location
 * GET /api/weather/alerts?city=London&country=UK
 */
export const getAlerts = asyncHandler(async (req, res) => {
  const { city, country } = req.query;

  if (!city) {
    throw new AppError('City name is required', HTTP_STATUS.BAD_REQUEST);
  }

  try {
    const alerts = await weatherService.getAlerts(city, country);

    res.json({
      success: true,
      data: alerts,
      count: alerts.length,
      location: `${city}${country ? ', ' + country : ''}`,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    if (error.statusCode) {
      throw new AppError(error.message, error.statusCode);
    }
    throw error;
  }
});

export default {
  getCurrentWeather,
  getHourlyForecast,
  getForecast,
  getWeatherByLocation,
  searchLocations,
  getAirQuality,
  getAlerts,
};
