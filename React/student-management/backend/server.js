const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

// Load .env variables FIRST, before anything uses them
dotenv.config();

const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");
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
app.use("/api/students", studentRoutes);

// Error handling (must be last)
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));