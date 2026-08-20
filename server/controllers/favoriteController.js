import * as favoriteService from '../services/favoriteService.js';
import { asyncHandler, AppError } from '../middlewares/errorHandler.js';
import logger from '../utils/logger.js';
import { HTTP_STATUS } from '../utils/constants.js';

/**
 * Get all favorite cities
 * GET /api/favorites
 */
export const getAllFavorites = asyncHandler(async (req, res) => {
  try {
    const favorites = await favoriteService.getAllFavorites(req.user._id);

    res.json({
      success: true,
      data: favorites,
      count: favorites.length,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Error fetching favorites', { error: error.message });
    throw new AppError('Failed to fetch favorites', HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
});

/**
 * Get a specific favorite by ID
 * GET /api/favorites/:id
 */
export const getFavoriteById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  try {
    const favorite = await favoriteService.getFavoriteById(req.user._id, id);

    res.json({
      success: true,
      data: favorite,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    if (error.statusCode === HTTP_STATUS.NOT_FOUND) {
      throw error;
    }
    logger.error('Error fetching favorite', { error: error.message, id });
    throw new AppError('Failed to fetch favorite', HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
});

/**
 * Add a new favorite
 * POST /api/favorites
 * Body: { city, country?, latitude, longitude }
 */
export const addFavorite = asyncHandler(async (req, res) => {
  const { city, country, latitude, longitude } = req.body;

  // Validate required fields
  if (!city) {
    throw new AppError('City name is required', HTTP_STATUS.BAD_REQUEST);
  }

  if (latitude === undefined || latitude === null) {
    throw new AppError('Latitude is required', HTTP_STATUS.BAD_REQUEST);
  }

  if (longitude === undefined || longitude === null) {
    throw new AppError('Longitude is required', HTTP_STATUS.BAD_REQUEST);
  }

  try {
    const favorite = await favoriteService.addFavorite(req.user._id, {
      city,
      country: country || null,
      latitude: parseFloat(latitude),
      longitude: parseFloat(longitude),
    });

    res.status(HTTP_STATUS.CREATED).json({
      success: true,
      message: 'Favorite added successfully',
      data: favorite,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    if (error.statusCode === HTTP_STATUS.CONFLICT) {
      throw error;
    }
    logger.error('Error adding favorite', { error: error.message, city });
    throw new AppError('Failed to add favorite', HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
});

/**
 * Check if a location is favorited
 * GET /api/favorites/check?city=London&country=UK
 */
export const checkFavorite = asyncHandler(async (req, res) => {
  const { city, country } = req.query;

  if (!city) {
    throw new AppError('City name is required', HTTP_STATUS.BAD_REQUEST);
  }

  try {
    const isFavorited = await favoriteService.isFavorited(req.user._id, city, country);

    res.json({
      success: true,
      isFavorited,
      location: `${city}${country ? ', ' + country : ''}`,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Error checking favorite', { error: error.message, city });
    throw new AppError('Failed to check favorite', HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
});

/**
 * Update a favorite
 * PATCH /api/favorites/:id
 * Body: { city?, country?, latitude?, longitude? }
 */
export const updateFavorite = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  if (!updates || Object.keys(updates).length === 0) {
    throw new AppError('No fields to update', HTTP_STATUS.BAD_REQUEST);
  }

  try {
    const favorite = await favoriteService.updateFavorite(req.user._id, id, updates);

    res.json({
      success: true,
      message: 'Favorite updated successfully',
      data: favorite,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    if (error.statusCode === HTTP_STATUS.NOT_FOUND || error.statusCode === HTTP_STATUS.BAD_REQUEST) {
      throw error;
    }
    logger.error('Error updating favorite', { error: error.message, id });
    throw new AppError('Failed to update favorite', HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
});

/**
 * Remove a favorite by ID
 * DELETE /api/favorites/:id
 */
export const removeFavorite = asyncHandler(async (req, res) => {
  const { id } = req.params;

  try {
    const favorite = await favoriteService.removeFavorite(req.user._id, id);

    res.json({
      success: true,
      message: 'Favorite removed successfully',
      data: favorite,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    if (error.statusCode === HTTP_STATUS.NOT_FOUND) {
      throw error;
    }
    logger.error('Error removing favorite', { error: error.message, id });
    throw new AppError('Failed to remove favorite', HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
});

/**
 * Remove a favorite by city and country
 * DELETE /api/favorites/location?city=London&country=UK
 */
export const removeFavoriteByLocation = asyncHandler(async (req, res) => {
  const { city, country } = req.query;

  if (!city) {
    throw new AppError('City name is required', HTTP_STATUS.BAD_REQUEST);
  }

  try {
    const favorite = await favoriteService.removeFavoriteByLocation(req.user._id, city, country);

    res.json({
      success: true,
      message: 'Favorite removed successfully',
      data: favorite,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    if (error.statusCode === HTTP_STATUS.NOT_FOUND) {
      throw error;
    }
    logger.error('Error removing favorite by location', { error: error.message, city });
    throw new AppError('Failed to remove favorite', HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
});

/**
 * Clear all favorites
 * DELETE /api/favorites
 */
export const clearAllFavorites = asyncHandler(async (req, res) => {
  try {
    const result = await favoriteService.clearAllFavorites(req.user._id);

    res.json({
      success: true,
      message: result.message,
      deletedCount: result.deletedCount,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Error clearing favorites', { error: error.message });
    throw new AppError('Failed to clear favorites', HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
});

/**
 * Get favorites count
 * GET /api/favorites/count
 */
export const getFavoritesCount = asyncHandler(async (req, res) => {
  try {
    const count = await favoriteService.countFavorites(req.user._id);

    res.json({
      success: true,
      count,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Error counting favorites', { error: error.message });
    throw new AppError('Failed to count favorites', HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
});

export default {
  getAllFavorites,
  getFavoriteById,
  addFavorite,
  checkFavorite,
  updateFavorite,
  removeFavorite,
  removeFavoriteByLocation,
  clearAllFavorites,
  getFavoritesCount,
};
