const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");
const asyncHandler = require("./asyncHandler");

// Put this before any route that must be private
const protect = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization;

  // Token must be sent as:  Authorization: Bearer <token>
  if (!header || !header.startsWith("Bearer ")) {
    res.status(401);
    throw new Error("Not authorized, no token");
  }

  const token = header.split(" ")[1];

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    res.status(401);
    throw new Error("Not authorized, token is invalid or expired");
  }

  const admin = await Admin.findById(decoded.id);
  if (!admin) {
    res.status(401);
    throw new Error("Not authorized, admin no longer exists");
  }

  req.admin = admin; // available in the next controller
  next();
});

module.exports = { protect };