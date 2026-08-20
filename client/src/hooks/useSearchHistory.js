/**
 * Custom Hook: useSearchHistory
 * Manage search history operations
 */

import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import {
  setLoading,
  setRecentSearches,
  setUniqueSearches,
  setSearchStats,
  addToHistory,
  removeFromHistory,
  clearHistory,
  setError,
  clearError,
} from '@/redux/slices/historySlice';
import * as historyAPI from '@/services/api';

export const useSearchHistory = () => {
  const dispatch = useDispatch();
  const history = useSelector((state) => state.history);

  /**
   * Fetch recent searches
   */
  const fetchRecentSearches = useCallback(
    async (limit = 10) => {
      try {
        dispatch(setLoading(true));
        const response = await historyAPI.getRecentSearches(limit);
        dispatch(setRecentSearches(response.data));
        dispatch(clearError());
      } catch (error) {
        dispatch(setError(error.message || 'Failed to fetch recent searches'));
      }
    },
    [dispatch]
  );

  /**
   * Fetch unique searches with stats
   */
  const fetchUniqueSearches = useCallback(
    async (limit = 20) => {
      try {
        dispatch(setLoading(true));
        const response = await historyAPI.getUniqueSearches(limit);
        dispatch(setUniqueSearches(response.data));
        dispatch(clearError());
      } catch (error) {
        dispatch(setError(error.message || 'Failed to fetch searches'));
      }
    },
    [dispatch]
  );

  /**
   * Fetch search statistics
   */
  const fetchSearchStats = useCallback(async () => {
    try {
      dispatch(setLoading(true));
      const response = await historyAPI.getSearchStats();
      dispatch(setSearchStats(response.data));
      dispatch(clearError());
    } catch (error) {
      dispatch(setError(error.message || 'Failed to fetch statistics'));
    }
  }, [dispatch]);

  /**
   * Add search to history
   */
  const addSearch = useCallback(
    async (city, country = null) => {
      try {
        const response = await historyAPI.addToHistory({
          city,
          country,
        });
        dispatch(addToHistory(response.data));
        dispatch(clearError());
        return response.data;
      } catch (error) {
        dispatch(setError(error.message || 'Failed to add to history'));
        throw error;
      }
    },
    [dispatch]
  );

  /**
   * Get autocomplete suggestions from history
   */
  const getAutocompleteSuggestions = useCallback(
    async (prefix) => {
      try {
        if (!prefix || prefix.length < 1) {
          return [];
        }
        const response = await historyAPI.getAutocompleteHistory(prefix);
        return response.data;
      } catch (error) {
        console.error('Autocomplete error:', error);
        return [];
      }
    },
    []
  );

  /**
   * Delete a history record
   */
  const deleteRecord = useCallback(
    async (id) => {
      try {
        dispatch(setLoading(true));
        await historyAPI.deleteHistoryRecord(id);
        dispatch(removeFromHistory(id));
        dispatch(clearError());
      } catch (error) {
        dispatch(setError(error.message || 'Failed to delete record'));
        throw error;
      }
    },
    [dispatch]
  );

  /**
   * Clear all search history
   */
  const clearAllHistory = useCallback(async () => {
    try {
      dispatch(setLoading(true));
      await historyAPI.clearAllHistory();
      dispatch(clearHistory());
      dispatch(clearError());
    } catch (error) {
      dispatch(setError(error.message || 'Failed to clear history'));
      throw error;
    }
  }, [dispatch]);

  /**
   * Get top searches
   */
  const getTopSearches = useCallback(() => {
    return history.stats?.topSearches || [];
  }, [history.stats]);

  /**
   * Get total search count
   */
  const getTotalSearches = useCallback(() => {
    return history.stats?.totalSearches || 0;
  }, [history.stats]);

  return {
    recentSearches: history.recent,
    uniqueSearches: history.unique,
    searchStats: history.stats,
    loading: history.loading,
    error: history.error,
    fetchRecentSearches,
    fetchUniqueSearches,
    fetchSearchStats,
    addSearch,
    getAutocompleteSuggestions,
    deleteRecord,
    clearAllHistory,
    getTopSearches,
    getTotalSearches,
  };
};

export default useSearchHistory;
