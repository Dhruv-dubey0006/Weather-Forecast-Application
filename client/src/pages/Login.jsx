/**
 * Login Page
 * Authenticates an existing user and redirects to the weather home page
 */

import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiMail, FiLock } from 'react-icons/fi';
import { Card, Button, Input } from '@/components/Common';
import { setLoading, setCredentials, setError, clearError } from '@/redux/slices/authSlice';
import { addToast } from '@/redux/slices/uiSlice';
import * as authAPI from '@/services/api';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, error } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      dispatch(setLoading(true));
      dispatch(clearError());

      const response = await authAPI.loginUser(formData);
      dispatch(setCredentials(response.data));

      dispatch(addToast({ message: `Welcome back, ${response.data.user.name}!`, type: 'success' }));

      const redirectTo = location.state?.from?.pathname || '/';
      navigate(redirectTo, { replace: true });
    } catch (err) {
      const message = err.message || 'Failed to log in';
      dispatch(setError(message));
      dispatch(addToast({ message, type: 'error' }));
    }
  };

  return (
    <div className="bg-gradient-to-b from-dark-950 via-dark-900 to-dark-800 min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-white via-primary-200 to-accent-200 bg-clip-text text-transparent">
            Welcome Back
          </h1>
          <p className="text-white/70">Log in to see your personalized weather</p>
        </div>

        <Card glass padding="lg">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              id="email"
              name="email"
              type="email"
              label="Email"
              placeholder="you@example.com"
              icon={FiMail}
              value={formData.email}
              onChange={handleChange}
              required
              fullWidth
            />

            <Input
              id="password"
              name="password"
              type="password"
              label="Password"
              placeholder="••••••••"
              icon={FiLock}
              value={formData.password}
              onChange={handleChange}
              required
              fullWidth
            />

            {error && (
              <p className="text-danger-400 text-sm text-center">{error}</p>
            )}

            <Button type="submit" fullWidth loading={loading} disabled={loading}>
              Log In
            </Button>
          </form>

          <p className="text-center text-white/60 text-sm mt-6">
            Don&apos;t have an account?{' '}
            <Link to="/signup" className="text-primary-400 hover:text-primary-300 font-medium">
              Sign up
            </Link>
          </p>
        </Card>
      </div>
    </div>
  );
};

export default Login;
