import * as historyService from '../services/historyService.js';
import { asyncHandler, AppError } from '../middlewares/errorHandler.js';
import logger from '../utils/logger.js';
import { HTTP_STATUS } from '../utils/constants.js';

/**
 * Get search history with pagination
 * GET /api/history?limit=50&skip=0
 */
export const getHistory = asyncHandler(async (req, res) => {
  const { limit = 50, skip = 0 } = req.query;

  const parsedLimit = Math.min(parseInt(limit, 10) || 50, 100); // Max 100
  const parsedSkip = Math.max(parseInt(skip, 10) || 0, 0);

  try {
    const history = await historyService.getHistory(req.user._id, parsedLimit, parsedSkip);

    res.json({
      success: true,
      data: history,
      count: history.length,
      limit: parsedLimit,
      skip: parsedSkip,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Error fetching history', { error: error.message });
    throw new AppError('Failed to fetch history', HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
});

/**
 * Get recent searches
 * GET /api/history/recent?limit=10
 */
export const getRecentSearches = asyncHandler(async (req, res) => {
  const { limit = 10 } = req.query;

  const parsedLimit = Math.min(parseInt(limit, 10) || 10, 50);

  try {
    const recent = await historyService.getRecentSearches(req.user._id, parsedLimit);

    res.json({
      success: true,
      data: recent,
      count: recent.length,
      limit: parsedLimit,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Error fetching recent searches', { error: error.message });
    throw new AppError('Failed to fetch recent searches', HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
});

/**
 * Get unique/distinct searches
 * GET /api/history/unique?limit=20
 */
export const getUniqueSearches = asyncHandler(async (req, res) => {
  const { limit = 20 } = req.query;

  const parsedLimit = Math.min(parseInt(limit, 10) || 20, 50);

  try {
    const unique = await historyService.getUniqueSearches(req.user._id, parsedLimit);

    res.json({
      success: true,
      data: unique,
      count: unique.length,
      limit: parsedLimit,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Error fetching unique searches', { error: error.message });
    throw new AppError('Failed to fetch unique searches', HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
});

/**
 * Get search history for autocomplete
 * GET /api/history/autocomplete?prefix=lon
 */
export const getAutocompleteHistory = asyncHandler(async (req, res) => {
  const { prefix } = req.query;

  if (!prefix || prefix.length < 1) {
    res.json({
      success: true,
      data: [],
      message: 'Prefix must be at least 1 character',
      timestamp: new Date().toISOString(),
    });
    return;
  }

  try {
    const suggestions = await historyService.getAutocompleteHistory(req.user._id, prefix);

    res.json({
      success: true,
      data: suggestions,
      count: suggestions.length,
      prefix,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Error fetching autocomplete history', { error: error.message, prefix });
    throw new AppError('Failed to fetch autocomplete suggestions', HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
});

/**
 * Get search statistics
 * GET /api/history/stats
 */
export const getSearchStats = asyncHandler(async (req, res) => {
  try {
    const stats = await historyService.getSearchStats(req.user._id);

    res.json({
      success: true,
      data: stats,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Error fetching search stats', { error: error.message });
    throw new AppError('Failed to fetch search statistics', HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
});

/**
 * Add a search to history
 * POST /api/history
 * Body: { city, country? }
 */
export const addToHistory = asyncHandler(async (req, res) => {
  const { city, country } = req.body;

  if (!city) {
    throw new AppError('City name is required', HTTP_STATUS.BAD_REQUEST);
  }

  try {
    const search = await historyService.addToHistory(req.user._id, {
      city,
      country: country || null,
    });

    res.status(HTTP_STATUS.CREATED).json({
      success: true,
      message: 'Search added to history',
      data: search,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Error adding to history', { error: error.message, city });
    throw new AppError('Failed to add to history', HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
});

/**
 * Delete a history record
 * DELETE /api/history/:id
 */
export const deleteHistoryRecord = asyncHandler(async (req, res) => {
  const { id } = req.params;

  try {
    const deleted = await historyService.deleteHistoryRecord(req.user._id, id);

    res.json({
      success: true,
      message: 'History record deleted',
      data: deleted,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    if (error.statusCode === HTTP_STATUS.NOT_FOUND) {
      throw error;
    }
    logger.error('Error deleting history record', { error: error.message, id });
    throw new AppError('Failed to delete history record', HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
});

/**
 * Delete all history for a location
 * DELETE /api/history/location?city=London&country=UK
 */
export const deleteLocationHistory = asyncHandler(async (req, res) => {
  const { city, country } = req.query;

  if (!city) {
    throw new AppError('City name is required', HTTP_STATUS.BAD_REQUEST);
  }

  try {
    const result = await historyService.deleteLocationHistory(req.user._id, city, country);

    res.json({
      success: true,
      message: result.message,
      deletedCount: result.deletedCount,
      location: `${city}${country ? ', ' + country : ''}`,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Error deleting location history', { error: error.message, city });
    throw new AppError('Failed to delete location history', HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
});

/**
 * Clear all search history
 * DELETE /api/history
 */
export const clearAllHistory = asyncHandler(async (req, res) => {
  try {
    const result = await historyService.clearAllHistory(req.user._id);

    res.json({
      success: true,
      message: result.message,
      deletedCount: result.deletedCount,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Error clearing all history', { error: error.message });
    throw new AppError('Failed to clear history', HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
});

/**
 * Delete old history records
 * DELETE /api/history/cleanup?daysOld=90
 */
export const deleteOldHistory = asyncHandler(async (req, res) => {
  const { daysOld = 90 } = req.query;

  const parsedDays = Math.max(parseInt(daysOld, 10) || 90, 1);

  try {
    const result = await historyService.deleteOldHistory(req.user._id, parsedDays);

    res.json({
      success: true,
      message: result.message,
      deletedCount: result.deletedCount,
      daysOld: parsedDays,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Error deleting old history', { error: error.message });
    throw new AppError('Failed to delete old history', HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
});

/**
 * Get history count
 * GET /api/history/count
 */
export const getHistoryCount = asyncHandler(async (req, res) => {
  try {
    const count = await historyService.countHistory(req.user._id);

    res.json({
      success: true,
      count,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Error counting history', { error: error.message });
    throw new AppError('Failed to count history', HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
});

export default {
  getHistory,
  getRecentSearches,
  getUniqueSearches,
  getAutocompleteHistory,
  getSearchStats,
  addToHistory,
  deleteHistoryRecord,
  deleteLocationHistory,
  clearAllHistory,
  deleteOldHistory,
  getHistoryCount,
};
