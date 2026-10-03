const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");
const asyncHandler = require("../middleware/asyncHandler");

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "1d",
  });

// @desc    Admin login
// @route   POST /api/auth/login
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error("Email and password are required");
  }

  // password has select:false, so we must ask for it explicitly
  const admin = await Admin.findOne({ email: email.toLowerCase().trim() }).select(
    "+password"
  );

  // Same message for "no such email" and "wrong password" (safer)
  if (!admin || !(await admin.matchPassword(password))) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  res.json({
    success: true,
    message: "Login successful",
    token: generateToken(admin._id),
    admin: { id: admin._id, name: admin.name, email: admin.email },
  });
});

// @desc    Get the logged-in admin (used to check a saved token)
// @route   GET /api/auth/me
const getMe = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    admin: { id: req.admin._id, name: req.admin.name, email: req.admin.email },
  });
});

module.exports = { login, getMe };