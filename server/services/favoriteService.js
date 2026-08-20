import FavoriteCity from '../models/FavoriteCity.js';
import logger from '../utils/logger.js';

/**
 * Add a city to favorites
 * @param {string} userId - Owning user's id
 * @param {object} data - Favorite city data
 * @param {string} data.city - City name
 * @param {string} data.country - Country name (optional)
 * @param {number} data.latitude - Latitude
 * @param {number} data.longitude - Longitude
 * @returns {object} Created favorite
 */
export const addFavorite = async (userId, data) => {
  try {
    const { city, country, latitude, longitude } = data;

    // Check if already favorited
    const existing = await FavoriteCity.findByLocation(userId, city, country);
    if (existing) {
      const error = new Error('This city is already in your favorites');
      error.statusCode = 409;
      throw error;
    }

    const favorite = await FavoriteCity.create({
      user: userId,
      city,
      country,
      latitude,
      longitude,
    });

    logger.info('Favorite added', {
      city,
      country,
      id: favorite._id,
      user: userId,
    });

    return favorite.toDisplayObject();
  } catch (error) {
    if (error.code === 11000) {
      // Duplicate key error
      const error2 = new Error('This location is already in your favorites');
      error2.statusCode = 409;
      throw error2;
    }

    if (!error.statusCode) {
      logger.error('Error adding favorite', { error: error.message });
    }
    throw error;
  }
};

/**
 * Get all favorite cities for a user
 * @param {string} userId - Owning user's id
 * @returns {array} List of favorite cities
 */
export const getAllFavorites = async (userId) => {
  try {
    const favorites = await FavoriteCity.getAllFavorites(userId);

    logger.debug('Retrieved all favorites', { count: favorites.length, user: userId });

    return favorites.map((fav) => ({
      _id: fav._id,
      city: fav.city,
      country: fav.country,
      latitude: fav.latitude,
      longitude: fav.longitude,
      displayName: fav.country ? `${fav.city}, ${fav.country}` : fav.city,
      createdAt: fav.createdAt,
    }));
  } catch (error) {
    logger.error('Error getting favorites', { error: error.message });
    throw error;
  }
};

/**
 * Get a specific favorite by ID for a user
 * @param {string} userId - Owning user's id
 * @param {string} id - Favorite ID
 * @returns {object} Favorite city data
 */
export const getFavoriteById = async (userId, id) => {
  try {
    const favorite = await FavoriteCity.findOne({ _id: id, user: userId });

    if (!favorite) {
      const error = new Error('Favorite not found');
      error.statusCode = 404;
      throw error;
    }

    return favorite.toDisplayObject();
  } catch (error) {
    if (!error.statusCode) {
      logger.error('Error getting favorite by ID', { error: error.message, id });
    }
    throw error;
  }
};

/**
 * Check if a location is favorited by a user
 * @param {string} userId - Owning user's id
 * @param {string} city - City name
 * @param {string} country - Country name (optional)
 * @returns {boolean} True if favorited
 */
export const isFavorited = async (userId, city, country = null) => {
  try {
    const favorite = await FavoriteCity.isFavorite(userId, city, country);
    return favorite;
  } catch (error) {
    logger.error('Error checking if favorited', { error: error.message, city, country });
    throw error;
  }
};

/**
 * Remove a favorite by ID for a user
 * @param {string} userId - Owning user's id
 * @param {string} id - Favorite ID
 * @returns {object} Deleted favorite data
 */
export const removeFavorite = async (userId, id) => {
  try {
    const favorite = await FavoriteCity.findOneAndDelete({ _id: id, user: userId });

    if (!favorite) {
      const error = new Error('Favorite not found');
      error.statusCode = 404;
      throw error;
    }

    logger.info('Favorite removed', {
      city: favorite.city,
      country: favorite.country,
      id: favorite._id,
      user: userId,
    });

    return favorite.toDisplayObject();
  } catch (error) {
    if (!error.statusCode) {
      logger.error('Error removing favorite', { error: error.message, id });
    }
    throw error;
  }
};

/**
 * Remove a favorite by city and country for a user
 * @param {string} userId - Owning user's id
 * @param {string} city - City name
 * @param {string} country - Country name (optional)
 * @returns {object} Deleted favorite data
 */
export const removeFavoriteByLocation = async (userId, city, country = null) => {
  try {
    const query = { user: userId, city: city.toLowerCase() };
    if (country) {
      query.country = country.toLowerCase();
    }

    const favorite = await FavoriteCity.findOneAndDelete(query);

    if (!favorite) {
      const error = new Error('Favorite not found');
      error.statusCode = 404;
      throw error;
    }

    logger.info('Favorite removed by location', {
      city,
      country,
      id: favorite._id,
      user: userId,
    });

    return favorite.toDisplayObject();
  } catch (error) {
    if (!error.statusCode) {
      logger.error('Error removing favorite by location', {
        error: error.message,
        city,
        country,
      });
    }
    throw error;
  }
};

/**
 * Update a favorite for a user
 * @param {string} userId - Owning user's id
 * @param {string} id - Favorite ID
 * @param {object} updates - Fields to update
 * @returns {object} Updated favorite
 */
export const updateFavorite = async (userId, id, updates) => {
  try {
    const favorite = await FavoriteCity.findOneAndUpdate({ _id: id, user: userId }, updates, {
      new: true,
      runValidators: true,
    });

    if (!favorite) {
      const error = new Error('Favorite not found');
      error.statusCode = 404;
      throw error;
    }

    logger.info('Favorite updated', {
      id,
      updates: Object.keys(updates),
    });

    return favorite.toDisplayObject();
  } catch (error) {
    if (error.name === 'ValidationError') {
      const error2 = new Error(Object.values(error.errors).map((e) => e.message).join(', '));
      error2.statusCode = 400;
      throw error2;
    }

    if (!error.statusCode) {
      logger.error('Error updating favorite', { error: error.message, id });
    }
    throw error;
  }
};

/**
 * Clear all favorites for a user
 * @param {string} userId - Owning user's id
 * @returns {object} Number of deleted favorites
 */
export const clearAllFavorites = async (userId) => {
  try {
    const result = await FavoriteCity.deleteMany({ user: userId });

    logger.info('All favorites cleared', { deletedCount: result.deletedCount, user: userId });

    return {
      deletedCount: result.deletedCount,
      message: `${result.deletedCount} favorites removed`,
    };
  } catch (error) {
    logger.error('Error clearing all favorites', { error: error.message });
    throw error;
  }
};

/**
 * Count total favorites for a user
 * @param {string} userId - Owning user's id
 * @returns {number} Total count
 */
export const countFavorites = async (userId) => {
  try {
    const count = await FavoriteCity.countDocuments({ user: userId });
    return count;
  } catch (error) {
    logger.error('Error counting favorites', { error: error.message });
    throw error;
  }
};

export default {
  addFavorite,
  getAllFavorites,
  getFavoriteById,
  isFavorited,
  removeFavorite,
  removeFavoriteByLocation,
  updateFavorite,
  clearAllFavorites,
  countFavorites,
};
