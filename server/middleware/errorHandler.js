import mongoose from 'mongoose';
import { AppError } from '../utils/errorFactory.js';

const handleMongooseValidation = (err) => {
  const errors = Object.values(err.errors).map((e) => e.message);
  return new AppError('Validation failed', 400, errors);
};

const handleMongooseCast = () => new AppError('Invalid identifier', 400);

const handleDuplicateKey = (err) => {
  const field = Object.keys(err.keyValue || {})[0] || 'field';
  return new AppError(`Duplicate value for ${field}`, 409);
};

export const errorHandler = (err, req, res, next) => {
  let error = err;

  if (!(error instanceof AppError)) {
    if (error.name === 'ValidationError') {
      error = handleMongooseValidation(error);
    } else if (error.name === 'CastError') {
      error = handleMongooseCast();
    } else if (error.code === 11000) {
      error = handleDuplicateKey(error);
    } else if (error.response?.status === 404) {
      error = new AppError('City not found', 404);
    } else if (error.code === 'ECONNABORTED' || error.code === 'ENOTFOUND') {
      error = new AppError('Network error while contacting weather service', 503);
    } else {
      error = new AppError(error.message || 'Internal server error', 500);
    }
  }

  const statusCode = error.statusCode || 500;
  const payload = {
    success: false,
    message: error.message,
  };

  if (error.errors) {
    payload.errors = error.errors;
  }

  if (process.env.NODE_ENV === 'development' && statusCode === 500 && err.stack) {
    payload.stack = err.stack;
  }

  res.status(statusCode).json(payload);
};
