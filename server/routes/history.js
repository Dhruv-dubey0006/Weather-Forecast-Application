import express from 'express';
import * as historyController from '../controllers/historyController.js';
import { protect } from '../middlewares/auth.js';

const router = express.Router();

router.use(protect);

/**
 * GET /api/history
 * Get search history with pagination
 * Query: limit (default 50, max 100), skip (default 0)
 */
router.get('/', historyController.getHistory);

/**
 * GET /api/history/stats
 * Get search statistics and analytics
 */
router.get('/stats', historyController.getSearchStats);

/**
 * GET /api/history/count
 * Get total count of history records
 */
router.get('/count', historyController.getHistoryCount);

/**
 * GET /api/history/recent
 * Get recent searches
 * Query: limit (default 10, max 50)
 */
router.get('/recent', historyController.getRecentSearches);

/**
 * GET /api/history/unique
 * Get unique/distinct searches
 * Query: limit (default 20, max 50)
 */
router.get('/unique', historyController.getUniqueSearches);

/**
 * GET /api/history/autocomplete
 * Get history for autocomplete suggestions
 * Query: prefix (required, min 1 char)
 */
router.get('/autocomplete', historyController.getAutocompleteHistory);

/**
 * POST /api/history
 * Add a search to history
 * Body: { city, country? }
 */
router.post('/', historyController.addToHistory);

/**
 * DELETE /api/history/:id
 * Delete a specific history record
 */
router.delete('/:id', historyController.deleteHistoryRecord);

/**
 * DELETE /api/history/location
 * Delete all history for a location
 * Query: city (required), country (optional)
 */
router.delete('/location', historyController.deleteLocationHistory);

/**
 * DELETE /api/history/cleanup
 * Delete old history records
 * Query: daysOld (default 90, min 1)
 */
router.delete('/cleanup', historyController.deleteOldHistory);

/**
 * DELETE /api/history
 * Clear all search history
 */
router.delete('/', historyController.clearAllHistory);

export default router;
