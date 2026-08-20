import { createSlice } from '@reduxjs/toolkit';

const getInitialTheme = () => {
  const saved = localStorage.getItem('theme-mode');
  if (saved) return saved;

  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
};

const initialState = {
  mode: getInitialTheme(),
  isDark: getInitialTheme() === 'dark',
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setTheme: (state, action) => {
      state.mode = action.payload;
      state.isDark = action.payload === 'dark';
      localStorage.setItem('theme-mode', action.payload);

      if (action.payload === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    },
    toggleTheme: (state) => {
      const newMode = state.mode === 'dark' ? 'light' : 'dark';
      state.mode = newMode;
      state.isDark = newMode === 'dark';
      localStorage.setItem('theme-mode', newMode);

      if (newMode === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    },
    setSystemTheme: (state) => {
      const isDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      const newMode = isDark ? 'dark' : 'light';
      state.mode = newMode;
      state.isDark = isDark;
      localStorage.setItem('theme-mode', newMode);
    },
  },
});

export const { setTheme, toggleTheme, setSystemTheme } = themeSlice.actions;

export default themeSlice.reducer;
