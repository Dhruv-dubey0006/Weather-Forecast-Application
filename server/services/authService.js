import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import logger from '../utils/logger.js';

/**
 * Generate a signed JWT for a user id
 * @param {string} userId - Mongo user id
 * @returns {string} Signed JWT
 */
export const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

/**
 * Register a new user
 * @param {object} data - { name, email, password }
 * @returns {object} { user, token }
 */
export const register = async (data) => {
  const { name, email, password } = data;

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    const error = new Error('An account with this email already exists');
    error.statusCode = 409;
    throw error;
  }

  const user = await User.create({ name, email, password });

  logger.info('User registered', { id: user._id, email: user.email });

  return {
    user: user.toDisplayObject(),
    token: generateToken(user._id),
  };
};

/**
 * Authenticate a user with email/password
 * @param {object} data - { email, password }
 * @returns {object} { user, token }
 */
export const login = async (data) => {
  const { email, password } = data;

  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user) {
    const error = new Error('Invalid email or password');
    error.statusCode = 401;
    throw error;
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    const error = new Error('Invalid email or password');
    error.statusCode = 401;
    throw error;
  }

  logger.info('User logged in', { id: user._id, email: user.email });

  return {
    user: user.toDisplayObject(),
    token: generateToken(user._id),
  };
};

export default {
  generateToken,
  register,
  login,
};
