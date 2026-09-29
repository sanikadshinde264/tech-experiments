const Student = require("../models/Student");
const asyncHandler = require("../middleware/asyncHandler");

// Escape special regex characters so search text is treated as plain text
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// @desc    Get all students (supports ?search=text)
// @route   GET /api/students
const getStudents = asyncHandler(async (req, res) => {
  const { search } = req.query;
  let filter = {};

  if (search && search.trim() !== "") {
    const regex = new RegExp(escapeRegex(search.trim()), "i");
    filter = {
      $or: [
        { fullName: regex },
        { email: regex },
        { course: regex },
        { studentId: regex },
      ],
    };
  }

  const students = await Student.find(filter).sort({ createdAt: -1 });

  res.json({ success: true, count: students.length, data: students });
});

// @desc    Get single student
// @route   GET /api/students/:id
const getStudentById = asyncHandler(async (req, res) => {
  const student = await Student.findById(req.params.id);

  if (!student) {
    res.status(404);
    throw new Error("Student not found");
  }

  res.json({ success: true, data: student });
});

// @desc    Create student
// @route   POST /api/students
const createStudent = asyncHandler(async (req, res) => {
  const student = await Student.create(req.body);

  res.status(201).json({
    success: true,
    message: "Student added successfully",
    data: student,
  });
});

// @desc    Update student
// @route   PUT /api/students/:id
const updateStudent = asyncHandler(async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
    new: true, // return the updated document
    runValidators: true, // apply schema validation on update
  });

  if (!student) {
    res.status(404);
    throw new Error("Student not found");
  }

  res.json({
    success: true,
    message: "Student updated successfully",
    data: student,
  });
});

// @desc    Delete student
// @route   DELETE /api/students/:id
const deleteStudent = asyncHandler(async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);

  if (!student) {
    res.status(404);
    throw new Error("Student not found");
  }

  res.json({ success: true, message: "Student deleted successfully" });
});

// @desc    Dashboard statistics
// @route   GET /api/students/stats
const getStudentStats = asyncHandler(async (req, res) => {
  const totalStudents = await Student.countDocuments();

  const byCourse = await Student.aggregate([
    { $group: { _id: "$course", count: { $sum: 1 } } },
    { $sort: { count: -1 } },
  ]);

  const byYear = await Student.aggregate([
    { $group: { _id: "$year", count: { $sum: 1 } } },
    { $sort: { _id: 1 } },
  ]);

  const recentStudents = await Student.find().sort({ createdAt: -1 }).limit(5);

  res.json({
    success: true,
    data: { totalStudents, byCourse, byYear, recentStudents },
  });
});

module.exports = {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
  getStudentStats,
};