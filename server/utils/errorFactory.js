export class AppError extends Error {
  constructor(message, statusCode = 500, errors = null) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

export const notFoundError = (resource = 'Resource') =>
  new AppError(`${resource} not found`, 404);

export const badRequestError = (message, errors = null) =>
  new AppError(message, 400, errors);

export const weatherApiError = (message = 'Weather service unavailable') =>
  new AppError(message, 502);
