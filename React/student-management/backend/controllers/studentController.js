const Student = require("../models/Student");
const asyncHandler = require("../middleware/asyncHandler");

// Escape special regex characters so search text is treated as plain text
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Only these fields may be used for sorting (prevents bad input)
const ALLOWED_SORT_FIELDS = [
  "studentId",
  "fullName",
  "email",
  "course",
  "year",
  "createdAt",
];

// @desc    Get students with search, filters, sorting and pagination
// @route   GET /api/students?search=&course=&year=&gender=&city=&sortBy=&order=&page=&limit=
const getStudents = asyncHandler(async (req, res) => {
  const { search, course, year, gender, city } = req.query;

  // Pagination values (with safe defaults)
  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 100);

  // Sorting values (with safe defaults)
  const sortBy = ALLOWED_SORT_FIELDS.includes(req.query.sortBy)
    ? req.query.sortBy
    : "createdAt";
  const sortOrder = req.query.order === "asc" ? 1 : -1;

  // Build the filter object step by step
  const filter = {};

  if (search && search.trim() !== "") {
    const regex = new RegExp(escapeRegex(search.trim()), "i");
    filter.$or = [
      { fullName: regex },
      { email: regex },
      { course: regex },
      { studentId: regex },
    ];
  }

  if (course) filter.course = course;
  if (year) filter.year = Number(year);
  if (gender) filter.gender = gender;
  if (city) filter.city = city;

  const total = await Student.countDocuments(filter);

  const students = await Student.find(filter)
    .collation({ locale: "en" }) // case-insensitive sorting (a, B, c)
    .sort({ [sortBy]: sortOrder, _id: 1 }) // _id keeps order stable between pages
    .skip((page - 1) * limit)
    .limit(limit);

  res.json({
    success: true,
    count: students.length,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
    data: students,
  });
});

// @desc    Get values for the filter dropdowns
// @route   GET /api/students/filters
const getFilterOptions = asyncHandler(async (req, res) => {
  const courses = await Student.distinct("course");
  const cities = await Student.distinct("city");

  res.json({
    success: true,
    data: { courses: courses.sort(), cities: cities.sort() },
  });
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
    new: true,
    runValidators: true,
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
  getFilterOptions,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
  getStudentStats,
};