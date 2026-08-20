import { query, param, body, validationResult } from 'express-validator';
import { VALIDATION } from '../utils/constants.js';

// Middleware to handle validation errors
export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((err) => ({
        field: err.param,
        message: err.msg,
      })),
    });
  }

  next();
};

// ============================================================================
// QUERY VALIDATORS
// ============================================================================

/**
 * Validate city name from query parameters
 */
export const validateCityQuery = () => [
  query('city')
    .trim()
    .notEmpty()
    .withMessage('City name is required')
    .isLength({
      min: VALIDATION.CITY_NAME_MIN_LENGTH,
      max: VALIDATION.CITY_NAME_MAX_LENGTH,
    })
    .withMessage(
      `City name must be between ${VALIDATION.CITY_NAME_MIN_LENGTH} and ${VALIDATION.CITY_NAME_MAX_LENGTH} characters`
    )
    .matches(/^[a-zA-Z\s\-']+$/)
    .withMessage('City name can only contain letters, spaces, hyphens, and apostrophes'),
  handleValidationErrors,
];

/**
 * Validate country name from query parameters
 */
export const validateCountryQuery = () => [
  query('country')
    .optional()
    .trim()
    .isLength({
      min: VALIDATION.COUNTRY_NAME_MIN_LENGTH,
      max: VALIDATION.COUNTRY_NAME_MAX_LENGTH,
    })
    .withMessage(
      `Country name must be between ${VALIDATION.COUNTRY_NAME_MIN_LENGTH} and ${VALIDATION.COUNTRY_NAME_MAX_LENGTH} characters`
    )
    .matches(/^[a-zA-Z\s\-']+$/)
    .withMessage('Country name can only contain letters, spaces, hyphens, and apostrophes'),
  handleValidationErrors,
];

/**
 * Validate latitude and longitude coordinates
 */
export const validateCoordinates = () => [
  query('latitude')
    .notEmpty()
    .withMessage('Latitude is required')
    .isFloat({ min: -90, max: 90 })
    .withMessage('Latitude must be between -90 and 90'),
  query('longitude')
    .notEmpty()
    .withMessage('Longitude is required')
    .isFloat({ min: -180, max: 180 })
    .withMessage('Longitude must be between -180 and 180'),
  handleValidationErrors,
];

// ============================================================================
// BODY VALIDATORS
// ============================================================================

/**
 * Validate favorite city body
 */
export const validateFavoriteCityBody = () => [
  body('city')
    .trim()
    .notEmpty()
    .withMessage('City name is required')
    .isLength({
      min: VALIDATION.CITY_NAME_MIN_LENGTH,
      max: VALIDATION.CITY_NAME_MAX_LENGTH,
    })
    .withMessage('City name length must be valid'),
  body('country')
    .optional()
    .trim()
    .isLength({ max: VALIDATION.COUNTRY_NAME_MAX_LENGTH })
    .withMessage('Country name is too long'),
  body('latitude')
    .isFloat({ min: -90, max: 90 })
    .withMessage('Latitude must be valid'),
  body('longitude')
    .isFloat({ min: -180, max: 180 })
    .withMessage('Longitude must be valid'),
  handleValidationErrors,
];

/**
 * Validate search history body
 */
export const validateSearchHistoryBody = () => [
  body('city')
    .trim()
    .notEmpty()
    .withMessage('City name is required')
    .isLength({ max: VALIDATION.CITY_NAME_MAX_LENGTH })
    .withMessage('City name is too long'),
  body('country')
    .optional()
    .trim()
    .isLength({ max: VALIDATION.COUNTRY_NAME_MAX_LENGTH })
    .withMessage('Country name is too long'),
  handleValidationErrors,
];

// ============================================================================
// PARAM VALIDATORS
// ============================================================================

/**
 * Validate MongoDB ObjectId
 */
export const validateObjectId = () => [
  param('id')
    .isMongoId()
    .withMessage('Invalid ID format'),
  handleValidationErrors,
];

// ============================================================================
// AUTH VALIDATORS
// ============================================================================

/**
 * Validate registration body
 */
export const validateRegisterBody = () => [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
  handleValidationErrors,
];

/**
 * Validate login body
 */
export const validateLoginBody = () => [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
  handleValidationErrors,
];

export default {
  handleValidationErrors,
  validateCityQuery,
  validateCountryQuery,
  validateCoordinates,
  validateFavoriteCityBody,
  validateSearchHistoryBody,
  validateObjectId,
  validateRegisterBody,
  validateLoginBody,
};
