import express from 'express';
import * as favoriteController from '../controllers/favoriteController.js';
import { protect } from '../middlewares/auth.js';

const router = express.Router();

router.use(protect);

/**
 * GET /api/favorites
 * Get all favorite cities
 */
router.get('/', favoriteController.getAllFavorites);

/**
 * GET /api/favorites/count
 * Get total count of favorites
 */
router.get('/count', favoriteController.getFavoritesCount);

/**
 * GET /api/favorites/check
 * Check if a location is favorited
 * Query: city (required), country (optional)
 */
router.get('/check', favoriteController.checkFavorite);

/**
 * POST /api/favorites
 * Add a new favorite
 * Body: { city, country?, latitude, longitude }
 */
router.post('/', favoriteController.addFavorite);

/**
 * GET /api/favorites/:id
 * Get a specific favorite by ID
 */
router.get('/:id', favoriteController.getFavoriteById);

/**
 * PATCH /api/favorites/:id
 * Update a favorite
 * Body: { city?, country?, latitude?, longitude? }
 */
router.patch('/:id', favoriteController.updateFavorite);

/**
 * DELETE /api/favorites/:id
 * Remove a favorite by ID
 */
router.delete('/:id', favoriteController.removeFavorite);

/**
 * DELETE /api/favorites/location
 * Remove a favorite by city and country
 * Query: city (required), country (optional)
 */
router.delete('/location', favoriteController.removeFavoriteByLocation);

/**
 * DELETE /api/favorites
 * Clear all favorites
 */
router.delete('/', favoriteController.clearAllFavorites);

export default router;
