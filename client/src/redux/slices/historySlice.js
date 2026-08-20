import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  list: [],
  recent: [],
  unique: [],
  stats: null,
  loading: false,
  error: null,
};

const historySlice = createSlice({
  name: 'history',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setHistory: (state, action) => {
      state.list = action.payload;
      state.loading = false;
      state.error = null;
    },
    setRecentSearches: (state, action) => {
      state.recent = action.payload;
    },
    setUniqueSearches: (state, action) => {
      state.unique = action.payload;
    },
    setSearchStats: (state, action) => {
      state.stats = action.payload;
    },
    addToHistory: (state, action) => {
      state.recent.unshift(action.payload);
      if (state.recent.length > 20) {
        state.recent.pop();
      }
    },
    removeFromHistory: (state, action) => {
      state.list = state.list.filter((item) => item._id !== action.payload);
      state.recent = state.recent.filter((item) => item._id !== action.payload);
    },
    clearHistory: (state) => {
      state.list = [];
      state.recent = [];
      state.unique = [];
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setLoading,
  setHistory,
  setRecentSearches,
  setUniqueSearches,
  setSearchStats,
  addToHistory,
  removeFromHistory,
  clearHistory,
  setError,
  clearError,
} = historySlice.actions;

export default historySlice.reducer;
