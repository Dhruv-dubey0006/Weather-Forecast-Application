import { useDispatch, useSelector } from 'react-redux';

/**
 * Typed Redux hooks to avoid importing useDispatch and useSelector
 * everywhere in the app
 */

export const useAppDispatch = () => useDispatch();

export const useAppSelector = useSelector;

/**
 * Weather Selectors
 */
export const useWeather = () => useAppSelector((state) => state.weather);
export const useCurrentWeather = () => useAppSelector((state) => state.weather.current);
export const useHourlyForecast = () => useAppSelector((state) => state.weather.hourly);
export const useForecast = () => useAppSelector((state) => state.weather.forecast);
export const useWeatherLoading = () => useAppSelector((state) => state.weather.loading);
export const useWeatherError = () => useAppSelector((state) => state.weather.error);

/**
 * Favorites Selectors
 */
export const useFavorites = () => useAppSelector((state) => state.favorite);
export const useAllFavorites = () => useAppSelector((state) => state.favorite.list);
export const useFavoritesLoading = () => useAppSelector((state) => state.favorite.loading);
export const useFavoritesError = () => useAppSelector((state) => state.favorite.error);

/**
 * History Selectors
 */
export const useHistory = () => useAppSelector((state) => state.history);
export const useSearchHistory = () => useAppSelector((state) => state.history.list);
export const useRecentSearches = () => useAppSelector((state) => state.history.recent);
export const useHistoryLoading = () => useAppSelector((state) => state.history.loading);
export const useHistoryError = () => useAppSelector((state) => state.history.error);

/**
 * Theme Selectors
 */
export const useTheme = () => useAppSelector((state) => state.theme);
export const useThemeMode = () => useAppSelector((state) => state.theme.mode);
export const useIsDarkMode = () => useAppSelector((state) => state.theme.isDark);

/**
 * UI Selectors
 */
export const useUI = () => useAppSelector((state) => state.ui);
export const useToasts = () => useAppSelector((state) => state.ui.toasts);
export const useModals = () => useAppSelector((state) => state.ui.modals);
export const useLoading = () => useAppSelector((state) => state.ui.isLoading);

export default {
  useAppDispatch,
  useAppSelector,
  useWeather,
  useCurrentWeather,
  useHourlyForecast,
  useForecast,
  useWeatherLoading,
  useWeatherError,
  useFavorites,
  useAllFavorites,
  useFavoritesLoading,
  useFavoritesError,
  useHistory,
  useSearchHistory,
  useRecentSearches,
  useHistoryLoading,
  useHistoryError,
  useTheme,
  useThemeMode,
  useIsDarkMode,
  useUI,
  useToasts,
  useModals,
  useLoading,
};
