import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  toasts: [],
  modals: {},
  isLoading: false,
  notifications: [],
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    addToast: (state, action) => {
      const toast = {
        id: Date.now(),
        ...action.payload,
      };
      state.toasts.push(toast);
    },
    removeToast: (state, action) => {
      state.toasts = state.toasts.filter((toast) => toast.id !== action.payload);
    },
    clearToasts: (state) => {
      state.toasts = [];
    },
    showModal: (state, action) => {
      state.modals[action.payload.name] = true;
    },
    hideModal: (state, action) => {
      state.modals[action.payload] = false;
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    addNotification: (state, action) => {
      const notification = {
        id: Date.now(),
        ...action.payload,
      };
      state.notifications.push(notification);
    },
    removeNotification: (state, action) => {
      state.notifications = state.notifications.filter(
        (notif) => notif.id !== action.payload
      );
    },
  },
});

export const {
  addToast,
  removeToast,
  clearToasts,
  showModal,
  hideModal,
  setLoading,
  addNotification,
  removeNotification,
} = uiSlice.actions;

export default uiSlice.reducer;
