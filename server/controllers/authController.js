import * as authService from '../services/authService.js';
import { asyncHandler, AppError } from '../middlewares/errorHandler.js';
import logger from '../utils/logger.js';
import { HTTP_STATUS } from '../utils/constants.js';

/**
 * Register a new user
 * POST /api/auth/register
 * Body: { name, email, password }
 */
export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const { user, token } = await authService.register({ name, email, password });

    res.status(HTTP_STATUS.CREATED).json({
      success: true,
      message: 'Account created successfully',
      data: { user, token },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    if (error.statusCode) {
      throw error;
    }
    logger.error('Error registering user', { error: error.message, email });
    throw new AppError('Failed to register user', HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
});

/**
 * Log in an existing user
 * POST /api/auth/login
 * Body: { email, password }
 */
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  try {
    const { user, token } = await authService.login({ email, password });

    res.json({
      success: true,
      message: 'Logged in successfully',
      data: { user, token },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    if (error.statusCode) {
      throw error;
    }
    logger.error('Error logging in user', { error: error.message, email });
    throw new AppError('Failed to log in', HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
});

/**
 * Get the currently authenticated user
 * GET /api/auth/me
 */
export const getMe = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: req.user.toDisplayObject(),
    timestamp: new Date().toISOString(),
  });
});

export default {
  register,
  login,
  getMe,
};
