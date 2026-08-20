import { configureStore } from '@reduxjs/toolkit';
import weatherReducer from './slices/weatherSlice';
import favoriteReducer from './slices/favoriteSlice';
import historyReducer from './slices/historySlice';
import themeReducer from './slices/themeSlice';
import uiReducer from './slices/uiSlice';
import authReducer from './slices/authSlice';

const store = configureStore({
  reducer: {
    weather: weatherReducer,
    favorite: favoriteReducer,
    history: historyReducer,
    theme: themeReducer,
    ui: uiReducer,
    auth: authReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['weather/setCurrentWeather', 'weather/setError'],
        ignoredActionPaths: ['payload.timestamp'],
        ignoredPaths: ['weather.lastUpdated'],
      },
    }),
});

export default store;
