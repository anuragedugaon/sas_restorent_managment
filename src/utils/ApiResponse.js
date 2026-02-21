class AppError extends Error {
  constructor(statusCode, label, message) {
    super(message);

    this.statusCode = statusCode;
    this.label = label;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
