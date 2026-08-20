import rateLimit from 'express-rate-limit';
import { HTTP_STATUS, API_MESSAGES } from '../utils/constants.js';

/**
 * General rate limiter for all API requests
 * Limits to 100 requests per 15 minutes
 */
export const generalLimiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS, 10) || 15 * 60 * 1000, // 15 minutes
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS, 10) || 100, // limit each IP to 100 requests per windowMs
  message: API_MESSAGES.RATE_LIMITED,
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  handler: (req, res) => {
    res.status(HTTP_STATUS.TOO_MANY_REQUESTS).json({
      success: false,
      message: API_MESSAGES.RATE_LIMITED,
      retryAfter: req.rateLimit.resetTime,
    });
  },
});

/**
 * Strict rate limiter for authentication endpoints
 * Limits to 5 requests per 15 minutes
 */
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  skipSuccessfulRequests: true, // Don't count successful requests
  message: 'Too many authentication attempts, please try again later',
});

/**
 * Weather API rate limiter
 * Limits to 30 requests per 10 seconds to avoid API quota issues
 */
export const weatherLimiter = rateLimit({
  windowMs: 10 * 1000, // 10 seconds
  max: 30,
  message: 'Too many weather requests, please try again in a moment',
});

/**
 * Search rate limiter
 * Limits to 50 searches per 10 minutes
 */
export const searchLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 50,
  message: 'Too many search requests, please try again later',
});

export default {
  generalLimiter,
  authLimiter,
  weatherLimiter,
  searchLimiter,
};
