import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  current: null,
  hourly: [],
  forecast: [],
  location: null,
  loading: false,
  error: null,
  lastUpdated: null,
  searchQuery: '',
};

const weatherSlice = createSlice({
  name: 'weather',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setCurrentWeather: (state, action) => {
      state.current = action.payload.current;
      state.location = action.payload.location;
      state.lastUpdated = new Date().toISOString();
      state.loading = false;
      state.error = null;
    },
    setHourlyForecast: (state, action) => {
      state.hourly = action.payload;
      state.loading = false;
      state.error = null;
    },
    setForecast: (state, action) => {
      state.forecast = action.payload;
      state.loading = false;
      state.error = null;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearWeather: (state) => {
      state.current = null;
      state.hourly = [];
      state.forecast = [];
      state.location = null;
      state.error = null;
    },
  },
});

export const {
  setLoading,
  setCurrentWeather,
  setHourlyForecast,
  setForecast,
  setError,
  setSearchQuery,
  clearError,
  clearWeather,
} = weatherSlice.actions;

export default weatherSlice.reducer;
