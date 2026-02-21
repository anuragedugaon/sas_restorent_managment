const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { Errors } = require("../utils/Errors");
const { generateEmailToken } = require("../utils/generateToken");
//  exports.register = async (req, res, next) => {
//   try {
//     const { username, email, password, deviceToken } = req.body;

//     if (!username || !email || !password) {
//       throw Errors.BAD_REQUEST("All fields are required");
//     }

//     const exist = await User.findOne({ email });
//     if (exist) {
//       throw Errors.CONFLICT("User already exists");
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     // 🔐 email verification token
//     const { token, expires } = generateEmailToken();

//     const user = await User.create({
//       username,
//       email,
//       password: hashedPassword,
//       deviceToken: deviceToken || null,
//       emailVerifyToken: token,
//       emailVerifyExpires: expires
//     });

//     // (OPTIONAL) send email here
//     // sendVerificationEmail(email, token);

//     const jwtToken = jwt.sign(
//       { id: user._id },
//       process.env.JWT_SECRET,
//       { expiresIn: "7d" }
//     );

//     res.status(201).json({
//       success: true,
//       code: 201,
//       label: "CREATED",
//       message: "User registered. Please verify your email.",
//       data: {
//         id: user._id,
//         email: user.email,
//         isEmailVerified: user.isEmailVerified
//       },
//       accessToken: `Bearer ${jwtToken}`
//     });

//   } catch (err) {
//     next(err); // 🔥 centralized error handler
//   }
// };

//===========================login controller====================================

// exports.login = async (req, res) => {
//   try {
//     const { email, password, deviceToken } = req.body;

//     // 1️⃣ Validate input
//     if (!email || !password) {
//       return ApiResponse.error(res, {
//         code: 400,
//         message: "Email and password are required"
//       });
//     }

//     // 2️⃣ Find user
//     const user = await User.findOne({ email });
//     if (!user) {
//       return ApiResponse.error(res, {
//         code: 404,
//         message: "User not found"
//       });
//     }

//     // 3️⃣ Compare password
//     const match = await bcrypt.compare(password, user.password);
//     if (!match) {
//       return ApiResponse.error(res, {
//         code: 401,
//         message: "Invalid credentials"
//       });
//     }

//     // 4️⃣ Update device token (for notifications)
//     if (deviceToken) {
//       user.deviceToken = deviceToken;
//       await user.save();
//     }

//     // 5️⃣ Generate JWT
//     const token = jwt.sign(
//       { id: user._id },
//       process.env.JWT_SECRET,
//       { expiresIn: "7d" }
//     );

//     // 6️⃣ Success response
//     return ApiResponse.success(res, {
//       code: 200,
//       message: "Login successful",
//       data: {
//         id: user._id,
//         username: user.username,
//         email: user.email
//       },
//       token: `Bearer ${token}`
//     });

//   } catch (error) {
//     console.error("Login error:", error);
//     return ApiResponse.error(res, {
//       code: 500,
//       message: "Internal server error"
//     });
//   }
// };


exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      throw Errors.BAD_REQUEST("Email and password required");

    const user = await User.findOne({ email });
    if (!user)
      throw Errors.NOT_FOUND("User not found");

    const match = await bcrypt.compare(password, user.password);
    if (!match)
      throw Errors.UNAUTHORIZED("Invalid credentials");

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // ✅ ONLY SUCCESS RESPONSE
    res.json({
      success: true,
      code: 200,
      // label: "SUCCESS",
      message: "Login successful",
      // data: {
      //   id: user._id,
      //   email: user.email
      // },
      accessToken: `${token}`
    });

  } catch (err) {
    next(err); // 🔥 no decision here
  }
};