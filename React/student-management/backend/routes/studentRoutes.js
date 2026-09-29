const express = require("express");
const router = express.Router();

const {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
  getStudentStats,
} = require("../controllers/studentController");
const validateObjectId = require("../middleware/validateObjectId");

// IMPORTANT: "/stats" must come BEFORE "/:id",
// otherwise Express treats the word "stats" as an ID.
router.get("/stats", getStudentStats);

router.route("/").get(getStudents).post(createStudent);

router
  .route("/:id")
  .get(validateObjectId, getStudentById)
  .put(validateObjectId, updateStudent)
  .delete(validateObjectId, deleteStudent);

module.exports = router;