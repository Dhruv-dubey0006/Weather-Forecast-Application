/**
 * Custom Hook: useFavorites
 * Manage favorite cities operations
 */

import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import {
  setLoading,
  setFavorites,
  addFavorite,
  removeFavorite,
  setError,
  clearError,
} from '@/redux/slices/favoriteSlice';
import * as favoriteAPI from '@/services/api';

export const useFavorites = () => {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorite);

  /**
   * Fetch all favorites from API
   */
  const fetchFavorites = useCallback(async () => {
    try {
      dispatch(setLoading(true));
      const response = await favoriteAPI.getFavorites();
      dispatch(setFavorites(response.data));
      dispatch(clearError());
    } catch (error) {
      dispatch(setError(error.message || 'Failed to fetch favorites'));
    }
  }, [dispatch]);

  /**
   * Add a city to favorites
   */
  const addToFavorites = useCallback(
    async (city, country, latitude, longitude) => {
      try {
        dispatch(setLoading(true));
        const response = await favoriteAPI.addFavorite({
          city,
          country,
          latitude,
          longitude,
        });
        dispatch(addFavorite(response.data));
        dispatch(clearError());
        return response.data;
      } catch (error) {
        const errorMsg = error.message || 'Failed to add to favorites';
        dispatch(setError(errorMsg));
        throw error;
      }
    },
    [dispatch]
  );

  /**
   * Remove a city from favorites by ID
   */
  const removeFromFavoritesById = useCallback(
    async (id) => {
      try {
        dispatch(setLoading(true));
        await favoriteAPI.removeFavorite(id);
        dispatch(removeFavorite(id));
        dispatch(clearError());
      } catch (error) {
        dispatch(setError(error.message || 'Failed to remove favorite'));
        throw error;
      }
    },
    [dispatch]
  );

  /**
   * Check if a location is favorited
   */
  const isFavorited = useCallback(
    (city, country = null) => {
      return favorites.list.some(
        (fav) =>
          fav.city.toLowerCase() === city.toLowerCase() &&
          (!country || fav.country?.toLowerCase() === country.toLowerCase())
      );
    },
    [favorites.list]
  );

  /**
   * Get a favorite by city and country
   */
  const getFavoriteByLocation = useCallback(
    (city, country = null) => {
      return favorites.list.find(
        (fav) =>
          fav.city.toLowerCase() === city.toLowerCase() &&
          (!country || fav.country?.toLowerCase() === country.toLowerCase())
      );
    },
    [favorites.list]
  );

  return {
    favorites: favorites.list,
    loading: favorites.loading,
    error: favorites.error,
    fetchFavorites,
    addToFavorites,
    removeFromFavoritesById,
    isFavorited,
    getFavoriteByLocation,
  };
};

export default useFavorites;
