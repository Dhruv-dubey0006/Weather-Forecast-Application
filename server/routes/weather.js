import express from 'express';
import * as weatherController from '../controllers/weatherController.js';
import { weatherLimiter } from '../middlewares/rateLimiter.js';
import { protect } from '../middlewares/auth.js';

const router = express.Router();

router.use(protect);

/**
 * GET /api/weather/current
 * Get current weather for a location
 * Query: city (required), country (optional)
 */
router.get('/current', weatherLimiter, weatherController.getCurrentWeather);

/**
 * GET /api/weather/hourly
 * Get 24-hour hourly forecast
 * Query: city (required), country (optional)
 */
router.get('/hourly', weatherLimiter, weatherController.getHourlyForecast);

/**
 * GET /api/weather/forecast
 * Get 7-day weather forecast
 * Query: city (required), country (optional)
 */
router.get('/forecast', weatherLimiter, weatherController.getForecast);

/**
 * GET /api/weather/location
 * Get weather by coordinates (reverse geocoding)
 * Query: latitude (required), longitude (required)
 */
router.get('/location', weatherLimiter, weatherController.getWeatherByLocation);

/**
 * GET /api/weather/search
 * Search for locations by name (autocomplete)
 * Query: q (required, min 2 chars)
 */
router.get('/search', weatherLimiter, weatherController.searchLocations);

/**
 * GET /api/weather/air-quality
 * Get air quality data for a location
 * Query: city (required), country (optional)
 */
router.get('/air-quality', weatherLimiter, weatherController.getAirQuality);

/**
 * GET /api/weather/alerts
 * Get weather alerts for a location
 * Query: city (required), country (optional)
 */
router.get('/alerts', weatherLimiter, weatherController.getAlerts);

export default router;
