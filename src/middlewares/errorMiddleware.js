module.exports = (err, req, res, next) => {
  const code = err.code || 500;
  const label = err.label || "INTERNAL_SERVER_ERROR";
  const message = err.message || "Something went wrong";

  console.error("🔥 Error:", {
    code,
    label,
    message
  });

  res.status(code).json({
    success: false,
    code,
    label,
    message
  });
};
