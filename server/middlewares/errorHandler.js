import logger from '../utils/logger.js';
import { HTTP_STATUS, API_MESSAGES } from '../utils/constants.js';

/**
 * Express error handler middleware
 * Catches all errors and sends consistent JSON responses
 */
const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;
  const isDevelopment = process.env.NODE_ENV === 'development';

  // Log error
  logger.error(`${req.method} ${req.originalUrl}`, {
    status: statusCode,
    message: err.message,
    stack: isDevelopment ? err.stack : undefined,
  });

  // Determine error message
  let message = err.message || API_MESSAGES.SERVER_ERROR;

  // Handle specific error types
  if (err.name === 'ValidationError') {
    return res.status(HTTP_STATUS.BAD_REQUEST).json({
      success: false,
      message: 'Validation error',
      errors: Object.values(err.errors).map((e) => e.message),
    });
  }

  if (err.name === 'CastError') {
    return res.status(HTTP_STATUS.BAD_REQUEST).json({
      success: false,
      message: 'Invalid ID format',
    });
  }

  if (err.name === 'MongoError' || err.name === 'MongoServerError') {
    message = 'Database error occurred';
  }

  // Send error response
  res.status(statusCode).json({
    success: false,
    message,
    ...(isDevelopment && { error: err.message, stack: err.stack }),
  });
};

/**
 * Async error wrapper
 * Wraps async route handlers to catch errors
 */
export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

/**
 * Custom error class
 */
export class AppError extends Error {
  constructor(message, statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR) {
    super(message);
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}

export default errorHandler;
