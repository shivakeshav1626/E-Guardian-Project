/**
 * Custom Error Handler Class
 * Provides structured error handling for the API
 */
class AppError extends Error {
  constructor(message, status = 500) {
    super(message);
    this.status = status;
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Async error wrapper
 * Catches errors in async route handlers
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

/**
 * Validation error handler
 */
const validateInput = (data, requiredFields) => {
  const errors = [];
  requiredFields.forEach((field) => {
    if (!data[field]) {
      errors.push(`${field} is required`);
    }
  });
  return errors.length > 0 ? errors : null;
};

module.exports = {
  AppError,
  asyncHandler,
  validateInput,
};
