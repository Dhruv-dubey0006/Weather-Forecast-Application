// API Response Status Codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
};

// API Response Messages
export const API_MESSAGES = {
  SUCCESS: 'Operation successful',
  ERROR: 'An error occurred',
  NOT_FOUND: 'Resource not found',
  INVALID_INPUT: 'Invalid input provided',
  UNAUTHORIZED: 'Unauthorized access',
  SERVER_ERROR: 'Internal server error',
  RATE_LIMITED: 'Too many requests, please try again later',
};

// Cache TTL (in seconds)
export const CACHE_TTL = {
  SHORT: 300, // 5 minutes
  MEDIUM: 600, // 10 minutes
  LONG: 3600, // 1 hour
};

// Weather API Endpoints
export const WEATHER_API_ENDPOINTS = {
  CURRENT: '/current.json',
  FORECAST: '/forecast.json',
  HISTORY: '/history.json',
  SEARCH: '/search.json',
};

// Database Collection Names
export const COLLECTIONS = {
  FAVORITES: 'favorites',
  SEARCH_HISTORY: 'searchHistory',
};

// Validation Rules
export const VALIDATION = {
  CITY_NAME_MIN_LENGTH: 2,
  CITY_NAME_MAX_LENGTH: 100,
  COUNTRY_NAME_MIN_LENGTH: 2,
  COUNTRY_NAME_MAX_LENGTH: 100,
};

// Weather Data Properties
export const WEATHER_PROPERTIES = {
  TEMPERATURE: 'temp_c',
  FEELS_LIKE: 'feelslike_c',
  CONDITION: 'condition',
  HUMIDITY: 'humidity',
  PRESSURE: 'pressure_mb',
  WIND_SPEED: 'wind_kph',
  WIND_DIRECTION: 'wind_dir',
  VISIBILITY: 'vis_km',
  UV_INDEX: 'uv',
  CLOUD_PERCENTAGE: 'cloud',
};

export default {
  HTTP_STATUS,
  API_MESSAGES,
  CACHE_TTL,
  WEATHER_API_ENDPOINTS,
  COLLECTIONS,
  VALIDATION,
  WEATHER_PROPERTIES,
};
