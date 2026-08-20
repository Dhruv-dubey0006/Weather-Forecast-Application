/**
 * Signup Page
 * Registers a new user and redirects to the weather home page
 */

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiMail, FiLock, FiUser } from 'react-icons/fi';
import { Card, Button, Input } from '@/components/Common';
import { setLoading, setCredentials, setError, clearError } from '@/redux/slices/authSlice';
import { addToast } from '@/redux/slices/uiSlice';
import * as authAPI from '@/services/api';

const Signup = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      dispatch(setLoading(true));
      dispatch(clearError());

      const response = await authAPI.registerUser(formData);
      dispatch(setCredentials(response.data));

      dispatch(addToast({ message: `Welcome, ${response.data.user.name}!`, type: 'success' }));
      navigate('/', { replace: true });
    } catch (err) {
      const message = err.errors?.[0]?.message || err.message || 'Failed to create account';
      dispatch(setError(message));
      dispatch(addToast({ message, type: 'error' }));
    }
  };

  return (
    <div className="bg-gradient-to-b from-dark-950 via-dark-900 to-dark-800 min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-white via-primary-200 to-accent-200 bg-clip-text text-transparent">
            Create Account
          </h1>
          <p className="text-white/70">Sign up to start tracking the weather</p>
        </div>

        <Card glass padding="lg">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              id="name"
              name="name"
              type="text"
              label="Name"
              placeholder="Jane Doe"
              icon={FiUser}
              value={formData.name}
              onChange={handleChange}
              required
              fullWidth
            />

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
              placeholder="At least 6 characters"
              icon={FiLock}
              value={formData.password}
              onChange={handleChange}
              minLength={6}
              required
              fullWidth
            />

            {error && (
              <p className="text-danger-400 text-sm text-center">{error}</p>
            )}

            <Button type="submit" fullWidth loading={loading} disabled={loading}>
              Sign Up
            </Button>
          </form>

          <p className="text-center text-white/60 text-sm mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-400 hover:text-primary-300 font-medium">
              Log in
            </Link>
          </p>
        </Card>
      </div>
    </div>
  );
};

export default Signup;
