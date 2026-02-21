class AppError extends Error {
  constructor(code, label, message) {
    super(message);
    this.code = code;
    this.label = label;
    this.isOperational = true;
  }
}

const Errors = {
  BAD_REQUEST: (msg = "Bad request") =>
    new AppError(400, "BAD_REQUEST", msg),

  UNAUTHORIZED: (msg = "Unauthorized") =>
    new AppError(401, "UNAUTHORIZED", msg),

  FORBIDDEN: (msg = "Forbidden") =>
    new AppError(403, "FORBIDDEN", msg),

  NOT_FOUND: (msg = "Not found") =>
    new AppError(404, "NOT_FOUND", msg),

  CONFLICT: (msg = "Conflict") =>
    new AppError(409, "CONFLICT", msg),

  INTERNAL: (msg = "Internal server error") =>
    new AppError(500, "INTERNAL_SERVER_ERROR", msg)
};

module.exports = { AppError, Errors };
