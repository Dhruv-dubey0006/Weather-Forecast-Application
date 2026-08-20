import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  list: [],
  loading: false,
  error: null,
};

const favoriteSlice = createSlice({
  name: 'favorite',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setFavorites: (state, action) => {
      state.list = action.payload;
      state.loading = false;
      state.error = null;
    },
    addFavorite: (state, action) => {
      state.list.push(action.payload);
      state.error = null;
    },
    removeFavorite: (state, action) => {
      state.list = state.list.filter((fav) => fav._id !== action.payload);
    },
    updateFavorite: (state, action) => {
      const index = state.list.findIndex((fav) => fav._id === action.payload._id);
      if (index !== -1) {
        state.list[index] = action.payload;
      }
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
  setFavorites,
  addFavorite,
  removeFavorite,
  updateFavorite,
  setError,
  clearError,
} = favoriteSlice.actions;

export default favoriteSlice.reducer;
