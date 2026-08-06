import { param, body, validationResult } from 'express-validator';
import { badRequestError } from '../utils/errorFactory.js';

const cityPattern = /^[\p{L}\s'.-]+$/u;

export const validateCityParam = [
  param('city')
    .trim()
    .notEmpty()
    .withMessage('City name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('City name must be between 2 and 100 characters')
    .matches(cityPattern)
    .withMessage('City name contains invalid characters'),
];

export const validateFavoriteBody = [
  body('city')
    .trim()
    .notEmpty()
    .withMessage('City is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('City must be between 2 and 100 characters'),
  body('country')
    .optional()
    .trim()
    .isLength({ min: 2, max: 3 })
    .withMessage('Country code must be 2–3 characters'),
  body('lat').optional().isFloat({ min: -90, max: 90 }).withMessage('Invalid latitude'),
  body('lon').optional().isFloat({ min: -180, max: 180 }).withMessage('Invalid longitude'),
];

export const validateRecentBody = [
  body('city').trim().notEmpty().withMessage('City is required'),
  body('country').trim().notEmpty().withMessage('Country is required'),
];

export const validateMongoIdParam = [
  param('id').isMongoId().withMessage('Invalid favorite id'),
];

export const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const messages = errors.array().map((e) => e.msg);
    return next(badRequestError('Validation failed', messages));
  }
  next();
};
