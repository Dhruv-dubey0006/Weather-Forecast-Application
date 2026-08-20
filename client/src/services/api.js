import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3200/api';

/**
 * Axios instance with default configuration
 */
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

/**
 * Request interceptor for adding auth tokens or logging
 */
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

/**
 * Response interceptor for error handling
 */
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && !error.config?.url?.includes('/auth/login')) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('authUser');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }

    if (error.response?.status === 429) {
      console.warn('Rate limited. Please try again later.');
    }

    return Promise.reject(error);
  }
);

/**
 * ============================================================================
 * AUTH API ENDPOINTS
 * ============================================================================
 */

/**
 * Register a new user
 */
export const registerUser = async (data) => {
  try {
    const response = await apiClient.post('/auth/register', data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Log in an existing user
 */
export const loginUser = async (data) => {
  try {
    const response = await apiClient.post('/auth/login', data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Get the currently authenticated user
 */
export const getCurrentUser = async () => {
  try {
    const response = await apiClient.get('/auth/me');
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * ============================================================================
 * WEATHER API ENDPOINTS
 * ============================================================================
 */

/**
 * Get current weather
 */
export const getCurrentWeather = async (city, country) => {
  try {
    const params = { city };
    if (country) params.country = country;

    const response = await apiClient.get('/weather/current', { params });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Get hourly forecast
 */
export const getHourlyForecast = async (city, country) => {
  try {
    const params = { city };
    if (country) params.country = country;

    const response = await apiClient.get('/weather/hourly', { params });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Get 7-day forecast
 */
export const getForecast = async (city, country) => {
  try {
    const params = { city };
    if (country) params.country = country;

    const response = await apiClient.get('/weather/forecast', { params });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Get weather by coordinates
 */
export const getWeatherByCoordinates = async (latitude, longitude) => {
  try {
    const response = await apiClient.get('/weather/location', {
      params: { latitude, longitude },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Search locations
 */
export const searchLocations = async (query) => {
  try {
    const response = await apiClient.get('/weather/search', { params: { q: query } });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Get air quality
 */
export const getAirQuality = async (city, country) => {
  try {
    const params = { city };
    if (country) params.country = country;

    const response = await apiClient.get('/weather/air-quality', { params });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Get weather alerts
 */
export const getAlerts = async (city, country) => {
  try {
    const params = { city };
    if (country) params.country = country;

    const response = await apiClient.get('/weather/alerts', { params });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * ============================================================================
 * FAVORITES API ENDPOINTS
 * ============================================================================
 */

/**
 * Get all favorites
 */
export const getFavorites = async () => {
  try {
    const response = await apiClient.get('/favorites');
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Add favorite
 */
export const addFavorite = async (data) => {
  try {
    const response = await apiClient.post('/favorites', data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Check if favorited
 */
export const checkFavorite = async (city, country) => {
  try {
    const response = await apiClient.get('/favorites/check', {
      params: { city, country },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Remove favorite
 */
export const removeFavorite = async (id) => {
  try {
    const response = await apiClient.delete(`/favorites/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Update favorite
 */
export const updateFavorite = async (id, data) => {
  try {
    const response = await apiClient.patch(`/favorites/${id}`, data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * ============================================================================
 * HISTORY API ENDPOINTS
 * ============================================================================
 */

/**
 * Get search history
 */
export const getHistory = async (limit = 50, skip = 0) => {
  try {
    const response = await apiClient.get('/history', {
      params: { limit, skip },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Get recent searches
 */
export const getRecentSearches = async (limit = 10) => {
  try {
    const response = await apiClient.get('/history/recent', { params: { limit } });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Get unique searches
 */
export const getUniqueSearches = async (limit = 20) => {
  try {
    const response = await apiClient.get('/history/unique', { params: { limit } });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Get search statistics
 */
export const getSearchStats = async () => {
  try {
    const response = await apiClient.get('/history/stats');
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Get autocomplete history
 */
export const getAutocompleteHistory = async (prefix) => {
  try {
    const response = await apiClient.get('/history/autocomplete', {
      params: { prefix },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Add to history
 */
export const addToHistory = async (data) => {
  try {
    const response = await apiClient.post('/history', data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Delete history record
 */
export const deleteHistoryRecord = async (id) => {
  try {
    const response = await apiClient.delete(`/history/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Clear all history
 */
export const clearAllHistory = async () => {
  try {
    const response = await apiClient.delete('/history');
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export default apiClient;
