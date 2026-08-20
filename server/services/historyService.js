import SearchHistory from '../models/SearchHistory.js';
import logger from '../utils/logger.js';

/**
 * Add a search to history
 * @param {string} userId - Owning user's id
 * @param {object} data - Search data
 * @param {string} data.city - City name
 * @param {string} data.country - Country name (optional)
 * @returns {object} Created search history record
 */
export const addToHistory = async (userId, data) => {
  try {
    const { city, country } = data;

    const search = await SearchHistory.addSearch(userId, city, country);

    logger.info('Search added to history', {
      city,
      country,
      id: search._id,
      user: userId,
    });

    return search.toDisplayObject();
  } catch (error) {
    logger.error('Error adding to history', { error: error.message, city: data.city });
    throw error;
  }
};

/**
 * Get all search history for a user
 * @param {string} userId - Owning user's id
 * @param {number} limit - Maximum number of records (default: 50)
 * @param {number} skip - Number of records to skip (default: 0)
 * @returns {array} Search history records
 */
export const getHistory = async (userId, limit = 50, skip = 0) => {
  try {
    const history = await SearchHistory.find({ user: userId })
      .sort({ searchedAt: -1 })
      .limit(limit)
      .skip(skip)
      .lean();

    logger.debug('Retrieved search history', {
      count: history.length,
      limit,
      skip,
    });

    return history.map((record) => ({
      _id: record._id,
      city: record.city,
      country: record.country,
      displayName: record.country ? `${record.city}, ${record.country}` : record.city,
      searchedAt: record.searchedAt,
    }));
  } catch (error) {
    logger.error('Error getting history', { error: error.message });
    throw error;
  }
};

/**
 * Get recent searches for a user
 * @param {string} userId - Owning user's id
 * @param {number} limit - Number of recent searches (default: 10)
 * @returns {array} Recent search records
 */
export const getRecentSearches = async (userId, limit = 10) => {
  try {
    const recent = await SearchHistory.getRecentSearches(userId, limit);

    logger.debug('Retrieved recent searches', { count: recent.length });

    return recent.map((record) => ({
      _id: record._id,
      city: record.city,
      country: record.country,
      displayName: record.country ? `${record.city}, ${record.country}` : record.city,
      searchedAt: record.searchedAt,
    }));
  } catch (error) {
    logger.error('Error getting recent searches', { error: error.message });
    throw error;
  }
};

/**
 * Get unique/distinct searches with statistics for a user
 * @param {string} userId - Owning user's id
 * @param {number} limit - Number of unique searches (default: 20)
 * @returns {array} Unique searches with stats
 */
export const getUniqueSearches = async (userId, limit = 20) => {
  try {
    const unique = await SearchHistory.getUniqueSearches(userId, limit);

    logger.debug('Retrieved unique searches', { count: unique.length });

    return unique;
  } catch (error) {
    logger.error('Error getting unique searches', { error: error.message });
    throw error;
  }
};

/**
 * Get search history for autocomplete for a user
 * @param {string} userId - Owning user's id
 * @param {string} prefix - Search prefix for autocomplete
 * @returns {array} Matching history records
 */
export const getAutocompleteHistory = async (userId, prefix) => {
  try {
    if (!prefix || prefix.length < 1) {
      return [];
    }

    const regex = new RegExp(`^${prefix}`, 'i');

    const results = await SearchHistory.aggregate([
      {
        $match: {
          user: userId,
          city: regex,
        },
      },
      {
        $group: {
          _id: {
            city: '$city',
            country: '$country',
          },
          lastSearched: { $max: '$searchedAt' },
        },
      },
      {
        $sort: { lastSearched: -1 },
      },
      {
        $limit: 10,
      },
      {
        $project: {
          _id: 0,
          city: '$_id.city',
          country: '$_id.country',
          displayName: {
            $cond: [
              '$_id.country',
              { $concat: ['$_id.city', ', ', '$_id.country'] },
              '$_id.city',
            ],
          },
        },
      },
    ]);

    logger.debug('Retrieved autocomplete history', {
      prefix,
      count: results.length,
    });

    return results;
  } catch (error) {
    logger.error('Error getting autocomplete history', {
      error: error.message,
      prefix,
    });
    throw error;
  }
};

/**
 * Get search statistics and analytics for a user
 * @param {string} userId - Owning user's id
 * @returns {object} Search statistics
 */
export const getSearchStats = async (userId) => {
  try {
    const stats = await SearchHistory.getSearchStats(userId);

    const formatted = {
      totalSearches: stats.totalSearches?.[0]?.count || 0,
      uniqueCities: stats.uniqueLocations?.[0]?.uniqueCitiesCount || 0,
      uniqueCountries: stats.uniqueLocations?.[0]?.uniqueCountriesCount || 0,
      topSearches: stats.topSearches?.map((item) => ({
        city: item._id.city,
        country: item._id.country,
        displayName: item._id.country
          ? `${item._id.city}, ${item._id.country}`
          : item._id.city,
        searchCount: item.count,
      })) || [],
    };

    logger.debug('Retrieved search statistics', formatted);

    return formatted;
  } catch (error) {
    logger.error('Error getting search stats', { error: error.message });
    throw error;
  }
};

/**
 * Delete a specific history record for a user
 * @param {string} userId - Owning user's id
 * @param {string} id - Record ID
 * @returns {object} Deleted record
 */
export const deleteHistoryRecord = async (userId, id) => {
  try {
    const record = await SearchHistory.findOneAndDelete({ _id: id, user: userId });

    if (!record) {
      const error = new Error('History record not found');
      error.statusCode = 404;
      throw error;
    }

    logger.info('History record deleted', {
      id,
      city: record.city,
    });

    return record.toDisplayObject();
  } catch (error) {
    if (!error.statusCode) {
      logger.error('Error deleting history record', { error: error.message, id });
    }
    throw error;
  }
};

/**
 * Delete all history for a specific location for a user
 * @param {string} userId - Owning user's id
 * @param {string} city - City name
 * @param {string} country - Country name (optional)
 * @returns {object} Deletion result
 */
export const deleteLocationHistory = async (userId, city, country = null) => {
  try {
    const result = await SearchHistory.deleteLocationHistory(userId, city, country);

    logger.info('Location history deleted', {
      city,
      country,
      deletedCount: result.deletedCount,
    });

    return {
      deletedCount: result.deletedCount,
      message: `${result.deletedCount} search records removed`,
    };
  } catch (error) {
    logger.error('Error deleting location history', {
      error: error.message,
      city,
      country,
    });
    throw error;
  }
};

/**
 * Clear all search history for a user
 * @param {string} userId - Owning user's id
 * @returns {object} Deletion result
 */
export const clearAllHistory = async (userId) => {
  try {
    const result = await SearchHistory.deleteMany({ user: userId });

    logger.info('All search history cleared', {
      deletedCount: result.deletedCount,
    });

    return {
      deletedCount: result.deletedCount,
      message: `${result.deletedCount} search records removed`,
    };
  } catch (error) {
    logger.error('Error clearing all history', { error: error.message });
    throw error;
  }
};

/**
 * Delete old search records for a user
 * @param {string} userId - Owning user's id
 * @param {number} daysOld - Age in days (default: 90)
 * @returns {object} Deletion result
 */
export const deleteOldHistory = async (userId, daysOld = 90) => {
  try {
    const result = await SearchHistory.clearOldSearches(userId, daysOld);

    logger.info('Old search records deleted', {
      daysOld,
      deletedCount: result.deletedCount,
    });

    return {
      deletedCount: result.deletedCount,
      message: `${result.deletedCount} records older than ${daysOld} days removed`,
    };
  } catch (error) {
    logger.error('Error deleting old history', { error: error.message, daysOld });
    throw error;
  }
};

/**
 * Count total history records for a user
 * @param {string} userId - Owning user's id
 * @returns {number} Total count
 */
export const countHistory = async (userId) => {
  try {
    const count = await SearchHistory.countDocuments({ user: userId });
    return count;
  } catch (error) {
    logger.error('Error counting history', { error: error.message });
    throw error;
  }
};

export default {
  addToHistory,
  getHistory,
  getRecentSearches,
  getUniqueSearches,
  getAutocompleteHistory,
  getSearchStats,
  deleteHistoryRecord,
  deleteLocationHistory,
  clearAllHistory,
  deleteOldHistory,
  countHistory,
};
