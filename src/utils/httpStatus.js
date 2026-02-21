const HTTP_STATUS = {
  OK: { code: 200, label: "SUCCESS" },
  CREATED: { code: 201, label: "CREATED" },

  BAD_REQUEST: { code: 400, label: "BAD_REQUEST" },
  UNAUTHORIZED: { code: 401, label: "UNAUTHORIZED" },
  FORBIDDEN: { code: 403, label: "FORBIDDEN" },
  NOT_FOUND: { code: 404, label: "NOT_FOUND" },
  CONFLICT: { code: 409, label: "CONFLICT" },

  INTERNAL_ERROR: { code: 500, label: "INTERNAL_SERVER_ERROR" }
};

module.exports = HTTP_STATUS;
