const jwt = require("jsonwebtoken");

const crypto = require("crypto");

exports.generateEmailToken = () => {
  const token = crypto.randomBytes(32).toString("hex");

  return {
    token,
    expires: Date.now() + 1000 * 60 * 30 // 30 minutes
  };
};


const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

module.exports = generateToken;
