import { useEffect } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import store from '@/redux/store';
import MainLayout from '@/layouts/MainLayout';
import Home from '@/pages/Home';
import Login from '@/pages/Login';
import Signup from '@/pages/Signup';
import { ProtectedRoute, GuestRoute } from '@/components/Auth';
import { setCredentials, logout } from '@/redux/slices/authSlice';
import * as authAPI from '@/services/api';

function AppContent() {
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);

  // Verify the stored token is still valid on app load
  useEffect(() => {
    if (!token) return;

    authAPI
      .getCurrentUser()
      .then((response) => {
        dispatch(setCredentials({ user: response.data, token }));
      })
      .catch(() => {
        dispatch(logout());
      });
  }, []);

  return (
    <Router>
      <MainLayout onSearchClick={() => {}}>
        <Routes>
          <Route
            path="/login"
            element={
              <GuestRoute>
                <Login />
              </GuestRoute>
            }
          />
          <Route
            path="/signup"
            element={
              <GuestRoute>
                <Signup />
              </GuestRoute>
            }
          />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
          <Route
            path="*"
            element={
              <div className="p-8 text-center">
                <h1 className="text-4xl font-bold">404 - Page Not Found</h1>
                <p className="text-dark-500 mt-2">The page you're looking for doesn't exist.</p>
              </div>
            }
          />
        </Routes>
      </MainLayout>
    </Router>
  );
}

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;
