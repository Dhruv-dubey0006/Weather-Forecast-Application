import axios from 'axios';
import CacheManager from '../cache/cacheManager.js';
import logger from '../utils/logger.js';
import { WEATHER_API_ENDPOINTS, CACHE_TTL } from '../utils/constants.js';

let weatherApiClient;

/**
 * Initialize the weather API client (lazy initialization)
 */
const getWeatherApiClient = () => {
  if (!weatherApiClient) {
    const API_KEY = process.env.WEATHER_API_KEY;
    const BASE_URL = process.env.WEATHER_API_BASE_URL || 'https://api.weatherapi.com/v1';

    if (!API_KEY) {
      throw new Error('WEATHER_API_KEY environment variable is not set');
    }

    weatherApiClient = axios.create({
      baseURL: BASE_URL,
      timeout: 10000,
      headers: {
        'Accept-Encoding': 'gzip',
      },
    });
  }
  return weatherApiClient;
};

/**
 * Handle API errors with standardized format
 */
const handleApiError = (error, context) => {
  logger.error(`Weather API Error (${context}):`, {
    message: error.message,
    status: error.response?.status,
    data: error.response?.data,
  });

  // Determine error message
  let errorMessage = 'Failed to fetch weather data';

  if (error.response?.status === 400) {
    errorMessage = 'Invalid location. Please check the city name.';
  } else if (error.response?.status === 401) {
    errorMessage = 'API authentication failed.';
  } else if (error.response?.status === 403) {
    errorMessage = 'API quota exceeded. Please try again later.';
  } else if (error.response?.status === 404) {
    errorMessage = 'Location not found.';
  } else if (error.code === 'ECONNABORTED') {
    errorMessage = 'Request timeout. Please try again.';
  } else if (error.message === 'Network Error') {
    errorMessage = 'Network error. Please check your connection.';
  }

  throw {
    statusCode: error.response?.status || 500,
    message: errorMessage,
    context,
  };
};

/**
 * Format temperature (Celsius to both C and F)
 */
const formatTemperature = (celsius) => ({
  celsius: parseFloat(celsius.toFixed(1)),
  fahrenheit: parseFloat(((celsius * 9) / 5 + 32).toFixed(1)),
});

/**
 * Format wind speed (km/h to multiple units)
 */
const formatWindSpeed = (kph) => ({
  kmh: parseFloat(kph.toFixed(1)),
  mph: parseFloat((kph / 1.609).toFixed(1)),
  ms: parseFloat((kph / 3.6).toFixed(1)),
});

/**
 * Format precipitation (mm to multiple units)
 */
const formatPrecipitation = (mm) => ({
  mm: parseFloat(mm.toFixed(1)),
  inches: parseFloat((mm / 25.4).toFixed(2)),
});

/**
 * Get current weather for a location
 * @param {string} city - City name
 * @param {string} country - Country name (optional)
 * @returns {object} Current weather data
 */
export const getCurrentWeather = async (city, country = null) => {
  try {
    const API_KEY = process.env.WEATHER_API_KEY;
    const client = getWeatherApiClient();
    const cacheKey = CacheManager.createKey('weather:current', city.toLowerCase(), country?.toLowerCase());

    // Check cache first
    const cachedData = CacheManager.get(cacheKey);
    if (cachedData) {
      logger.debug('Weather cache hit', { location: `${city}, ${country}` });
      return cachedData;
    }

    const query = country ? `${city}, ${country}` : city;

    const response = await client.get(WEATHER_API_ENDPOINTS.CURRENT, {
      params: {
        key: API_KEY,
        q: query,
        aqi: 'yes',
      },
    });

    const data = response.data;
    const current = data.current;
    const location = data.location;

    const formattedData = {
      location: {
        city: location.name,
        region: location.region,
        country: location.country,
        latitude: location.lat,
        longitude: location.lon,
        timezone: location.tz_id,
        localTime: location.localtime,
        localTimeEpoch: location.localtime_epoch,
      },
      current: {
        temperature: formatTemperature(current.temp_c),
        feelsLike: formatTemperature(current.feelslike_c),
        condition: {
          text: current.condition.text,
          icon: current.condition.icon,
          code: current.condition.code,
        },
        humidity: current.humidity,
        pressure: {
          mb: current.pressure_mb,
          in: current.pressure_in,
        },
        windSpeed: formatWindSpeed(current.wind_kph),
        windDirection: {
          degree: current.wind_degree,
          direction: current.wind_dir,
        },
        visibility: {
          km: current.vis_km,
          miles: current.vis_miles,
        },
        uvIndex: current.uv,
        cloudPercentage: current.cloud,
        precipitation: formatPrecipitation(current.precip_mm),
        gust: formatWindSpeed(current.gust_kph),
        airQuality: current.air_quality
          ? {
              pm25: parseFloat(current.air_quality.pm2_5.toFixed(2)),
              pm10: parseFloat(current.air_quality.pm10.toFixed(2)),
              o3: parseFloat(current.air_quality.o3.toFixed(2)),
              no2: parseFloat(current.air_quality.no2.toFixed(2)),
              so2: parseFloat(current.air_quality.so2.toFixed(2)),
              co: parseFloat(current.air_quality.co.toFixed(2)),
              usEpaIndex: current.air_quality.us_epa_index || null,
              gbDefraIndex: current.air_quality.gb_defra_index || null,
            }
          : null,
        isDay: current.is_day === 1,
      },
      alerts: data.alerts?.alerts || [],
    };

    // Cache the response
    CacheManager.set(cacheKey, formattedData, CACHE_TTL.MEDIUM);
    logger.info('Current weather fetched', { location: `${city}, ${country}` });

    return formattedData;
  } catch (error) {
    handleApiError(error, 'getCurrentWeather');
  }
};

/**
 * Get hourly forecast for 24 hours
 * @param {string} city - City name
 * @param {string} country - Country name (optional)
 * @returns {array} Hourly forecast data
 */
export const getHourlyForecast = async (city, country = null) => {
  try {
    const cacheKey = CacheManager.createKey('weather:hourly', city.toLowerCase(), country?.toLowerCase());

    const cachedData = CacheManager.get(cacheKey);
    if (cachedData) {
      logger.debug('Hourly forecast cache hit', { location: `${city}, ${country}` });
      return cachedData;
    }

    const query = country ? `${city}, ${country}` : city;

    const API_KEY = process.env.WEATHER_API_KEY;
    const client = getWeatherApiClient();
    const response = await client.get(WEATHER_API_ENDPOINTS.FORECAST, {
      params: {
        key: API_KEY,
        q: query,
        days: 1,
        aqi: 'no',
        alerts: 'no',
      },
    });

    const hours = response.data.forecast.forecastday[0].hour;

    const formattedData = hours.map((hour) => ({
      timeEpoch: hour.time_epoch,
      time: hour.time,
      temperature: formatTemperature(hour.temp_c),
      feelsLike: formatTemperature(hour.feelslike_c),
      condition: {
        text: hour.condition.text,
        icon: hour.condition.icon,
        code: hour.condition.code,
      },
      humidity: hour.humidity,
      windSpeed: formatWindSpeed(hour.wind_kph),
      windDirection: {
        degree: hour.wind_degree,
        direction: hour.wind_dir,
      },
      pressure: {
        mb: hour.pressure_mb,
        in: hour.pressure_in,
      },
      precipitation: formatPrecipitation(hour.precip_mm),
      precipProbability: hour.chance_of_rain,
      visibility: {
        km: hour.vis_km,
        miles: hour.vis_miles,
      },
      uvIndex: hour.uv,
      cloudPercentage: hour.cloud,
      isDay: hour.is_day === 1,
    }));

    CacheManager.set(cacheKey, formattedData, CACHE_TTL.MEDIUM);
    logger.info('Hourly forecast fetched', { location: `${city}, ${country}`, hours: formattedData.length });

    return formattedData;
  } catch (error) {
    handleApiError(error, 'getHourlyForecast');
  }
};

/**
 * Get 7-day weather forecast
 * @param {string} city - City name
 * @param {string} country - Country name (optional)
 * @returns {array} 7-day forecast data
 */
export const getForecast = async (city, country = null) => {
  try {
    const cacheKey = CacheManager.createKey('weather:forecast', city.toLowerCase(), country?.toLowerCase());

    const cachedData = CacheManager.get(cacheKey);
    if (cachedData) {
      logger.debug('7-day forecast cache hit', { location: `${city}, ${country}` });
      return cachedData;
    }

    const query = country ? `${city}, ${country}` : city;

    const API_KEY = process.env.WEATHER_API_KEY;
    const client = getWeatherApiClient();
    const response = await client.get(WEATHER_API_ENDPOINTS.FORECAST, {
      params: {
        key: API_KEY,
        q: query,
        days: 7,
        aqi: 'no',
        alerts: 'no',
      },
    });

    const days = response.data.forecast.forecastday;

    const formattedData = days.map((day) => ({
      date: day.date,
      dateEpoch: day.date_epoch,
      day: {
        maxTemperature: formatTemperature(day.day.maxtemp_c),
        minTemperature: formatTemperature(day.day.mintemp_c),
        avgTemperature: formatTemperature(day.day.avgtemp_c),
        condition: {
          text: day.day.condition.text,
          icon: day.day.condition.icon,
          code: day.day.condition.code,
        },
        maxWindSpeed: formatWindSpeed(day.day.maxwind_kph),
        totalPrecipitation: formatPrecipitation(day.day.totalprecip_mm),
        avgVisibility: {
          km: day.day.avgvis_km,
          miles: day.day.avgvis_miles,
        },
        avgHumidity: day.day.avghumidity,
        avgPressure: {
          mb: day.day.avgpressure_mb,
          in: day.day.avgpressure_in,
        },
        chanceOfRain: day.day.daily_chance_of_rain,
        chanceOfSnow: day.day.daily_chance_of_snow,
        uvIndex: day.day.uv,
        cloudPercentage: day.day.avgcloud,
      },
      astro: {
        sunrise: day.astro.sunrise,
        sunset: day.astro.sunset,
        moonrise: day.astro.moonrise,
        moonset: day.astro.moonset,
        moonPhase: day.astro.moon_phase,
        moonIllumination: day.astro.moon_illumination,
        isMoonUp: day.astro.is_moon_up === 1,
        isSunUp: day.astro.is_sun_up === 1,
      },
    }));

    CacheManager.set(cacheKey, formattedData, CACHE_TTL.MEDIUM);
    logger.info('7-day forecast fetched', { location: `${city}, ${country}`, days: formattedData.length });

    return formattedData;
  } catch (error) {
    handleApiError(error, 'getForecast');
  }
};

/**
 * Search for locations by name (autocomplete)
 * @param {string} query - Search query (city name)
 * @returns {array} Matching locations
 */
export const searchLocation = async (query) => {
  try {
    if (!query || query.trim().length < 2) {
      throw new Error('Search query must be at least 2 characters');
    }

    const API_KEY = process.env.WEATHER_API_KEY;
    const client = getWeatherApiClient();
    const cacheKey = CacheManager.createKey('weather:search', query.toLowerCase());

    const cachedData = CacheManager.get(cacheKey);
    if (cachedData) {
      logger.debug('Location search cache hit', { query });
      return cachedData;
    }

    const response = await client.get(WEATHER_API_ENDPOINTS.SEARCH, {
      params: {
        key: API_KEY,
        q: query,
      },
    });

    const locations = response.data.map((location) => ({
      id: `${location.name}-${location.region}-${location.country}`,
      city: location.name,
      region: location.region,
      country: location.country,
      latitude: location.lat,
      longitude: location.lon,
      url: location.url,
      displayName: `${location.name}${location.region ? ', ' + location.region : ''}, ${location.country}`,
    }));

    CacheManager.set(cacheKey, locations, CACHE_TTL.SHORT);
    logger.info('Location search completed', { query, results: locations.length });

    return locations;
  } catch (error) {
    handleApiError(error, 'searchLocation');
  }
};

/**
 * Get current weather by coordinates
 * @param {number} latitude - Latitude
 * @param {number} longitude - Longitude
 * @returns {object} Current weather data
 */
export const getWeatherByCoordinates = async (latitude, longitude) => {
  try {
    const API_KEY = process.env.WEATHER_API_KEY;
    const client = getWeatherApiClient();
    const cacheKey = CacheManager.createKey('weather:coords', latitude.toFixed(2), longitude.toFixed(2));

    const cachedData = CacheManager.get(cacheKey);
    if (cachedData) {
      logger.debug('Weather by coordinates cache hit', { lat: latitude, lng: longitude });
      return cachedData;
    }

    const response = await client.get(WEATHER_API_ENDPOINTS.CURRENT, {
      params: {
        key: API_KEY,
        q: `${latitude},${longitude}`,
        aqi: 'yes',
      },
    });

    const data = response.data;
    const current = data.current;
    const location = data.location;

    const formattedData = {
      location: {
        city: location.name,
        region: location.region,
        country: location.country,
        latitude: location.lat,
        longitude: location.lon,
        timezone: location.tz_id,
        localTime: location.localtime,
        localTimeEpoch: location.localtime_epoch,
      },
      current: {
        temperature: formatTemperature(current.temp_c),
        feelsLike: formatTemperature(current.feelslike_c),
        condition: {
          text: current.condition.text,
          icon: current.condition.icon,
          code: current.condition.code,
        },
        humidity: current.humidity,
        pressure: {
          mb: current.pressure_mb,
          in: current.pressure_in,
        },
        windSpeed: formatWindSpeed(current.wind_kph),
        windDirection: {
          degree: current.wind_degree,
          direction: current.wind_dir,
        },
        visibility: {
          km: current.vis_km,
          miles: current.vis_miles,
        },
        uvIndex: current.uv,
        cloudPercentage: current.cloud,
        precipitation: formatPrecipitation(current.precip_mm),
        gust: formatWindSpeed(current.gust_kph),
        airQuality: current.air_quality
          ? {
              pm25: parseFloat(current.air_quality.pm2_5.toFixed(2)),
              pm10: parseFloat(current.air_quality.pm10.toFixed(2)),
              o3: parseFloat(current.air_quality.o3.toFixed(2)),
              no2: parseFloat(current.air_quality.no2.toFixed(2)),
              so2: parseFloat(current.air_quality.so2.toFixed(2)),
              co: parseFloat(current.air_quality.co.toFixed(2)),
              usEpaIndex: current.air_quality.us_epa_index || null,
              gbDefraIndex: current.air_quality.gb_defra_index || null,
            }
          : null,
        isDay: current.is_day === 1,
      },
      alerts: data.alerts?.alerts || [],
    };

    CacheManager.set(cacheKey, formattedData, CACHE_TTL.MEDIUM);
    logger.info('Weather by coordinates fetched', { lat: latitude, lng: longitude });

    return formattedData;
  } catch (error) {
    handleApiError(error, 'getWeatherByCoordinates');
  }
};

/**
 * Get air quality data
 * @param {string} city - City name
 * @param {string} country - Country name (optional)
 * @returns {object} Air quality data
 */
export const getAirQuality = async (city, country = null) => {
  try {
    // Air quality data comes with current weather request
    const weatherData = await getCurrentWeather(city, country);
    return weatherData.current.airQuality || null;
  } catch (error) {
    handleApiError(error, 'getAirQuality');
  }
};

/**
 * Get alerts for a location
 * @param {string} city - City name
 * @param {string} country - Country name (optional)
 * @returns {array} Weather alerts
 */
export const getAlerts = async (city, country = null) => {
  try {
    const query = country ? `${city}, ${country}` : city;

    const API_KEY = process.env.WEATHER_API_KEY;
    const client = getWeatherApiClient();
    const response = await client.get(WEATHER_API_ENDPOINTS.FORECAST, {
      params: {
        key: API_KEY,
        q: query,
        days: 1,
        alerts: 'yes',
      },
    });

    return response.data.alerts?.alerts || [];
  } catch (error) {
    handleApiError(error, 'getAlerts');
  }
};

export default {
  getCurrentWeather,
  getHourlyForecast,
  getForecast,
  searchLocation,
  getWeatherByCoordinates,
  getAirQuality,
  getAlerts,
};
