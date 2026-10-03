const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

// Load .env variables FIRST, before anything uses them
dotenv.config();

// Stop early with a clear message if the secret is missing
if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET is missing in backend/.env");
  process.exit(1);
}

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");
const { protect } = require("./middleware/authMiddleware");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

connectDB();

const app = express();

// Middleware
app.use(cors({ origin: "http://localhost:5173" })); // Vite dev server
app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.json({ success: true, message: "Student Management API is running" });
});

app.use("/api/auth", authRoutes); // public: login
app.use("/api/students", protect, studentRoutes); // private: needs a token

// Error handling (must be last)
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));