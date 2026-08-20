import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { asyncHandler, AppError } from './errorHandler.js';
import { HTTP_STATUS } from '../utils/constants.js';

/**
 * Protect middleware
 * Verifies the JWT sent in the Authorization header and attaches the
 * authenticated user to req.user
 */
export const protect = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;
  let token;

  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split(' ')[1];
  }

  if (!token) {
    throw new AppError('Not authorized, no token provided', HTTP_STATUS.UNAUTHORIZED);
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    throw new AppError('Not authorized, invalid or expired token', HTTP_STATUS.UNAUTHORIZED);
  }

  const user = await User.findById(decoded.id);
  if (!user) {
    throw new AppError('Not authorized, user no longer exists', HTTP_STATUS.UNAUTHORIZED);
  }

  req.user = user;
  next();
});

export default protect;
