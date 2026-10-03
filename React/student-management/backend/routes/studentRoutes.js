const express = require("express");
const router = express.Router();

const {
  getStudents,
  getFilterOptions,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
  getStudentStats,
} = require("../controllers/studentController");
const validateObjectId = require("../middleware/validateObjectId");

// IMPORTANT: fixed paths ("/stats", "/filters") must come BEFORE "/:id"
router.get("/stats", getStudentStats);
router.get("/filters", getFilterOptions);

router.route("/").get(getStudents).post(createStudent);

router
  .route("/:id")
  .get(validateObjectId, getStudentById)
  .put(validateObjectId, updateStudent)
  .delete(validateObjectId, deleteStudent);

module.exports = router;