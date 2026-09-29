const dotenv = require("dotenv");
dotenv.config();

const mongoose = require("mongoose");
const Student = require("./models/Student");

const students = [
  { studentId: "STU001", fullName: "Rahul Sharma", email: "rahul.sharma@example.com", mobile: "9876543210", dob: "2003-05-14", gender: "Male", course: "B.Tech", department: "Computer Science", year: 3, address: "12 Gandhi Nagar", city: "Pune", state: "Maharashtra", enrollmentDate: "2022-07-01" },
  { studentId: "STU002", fullName: "Priya Patil", email: "priya.patil@example.com", mobile: "9823456781", dob: "2004-02-21", gender: "Female", course: "B.Tech", department: "Information Technology", year: 2, address: "45 Shivaji Road", city: "Latur", state: "Maharashtra", enrollmentDate: "2023-07-01" },
  { studentId: "STU003", fullName: "Amit Verma", email: "amit.verma@example.com", mobile: "9812345670", dob: "2002-11-09", gender: "Male", course: "BCA", department: "Computer Applications", year: 3, address: "8 Civil Lines", city: "Lucknow", state: "Uttar Pradesh", enrollmentDate: "2022-07-10" },
  { studentId: "STU004", fullName: "Sneha Kulkarni", email: "sneha.kulkarni@example.com", mobile: "9765432109", dob: "2005-01-30", gender: "Female", course: "BBA", department: "Management", year: 1, address: "22 MG Road", city: "Nashik", state: "Maharashtra", enrollmentDate: "2024-07-05" },
  { studentId: "STU005", fullName: "Mohammed Khan", email: "mohammed.khan@example.com", mobile: "9988776655", dob: "2003-08-17", gender: "Male", course: "B.Tech", department: "Mechanical Engineering", year: 4, address: "101 Park Street", city: "Hyderabad", state: "Telangana", enrollmentDate: "2021-07-01" },
  { studentId: "STU006", fullName: "Ananya Iyer", email: "ananya.iyer@example.com", mobile: "9345678123", dob: "2004-06-25", gender: "Female", course: "BCA", department: "Computer Applications", year: 2, address: "7 Anna Nagar", city: "Chennai", state: "Tamil Nadu", enrollmentDate: "2023-07-12" },
  { studentId: "STU007", fullName: "Karan Mehta", email: "karan.mehta@example.com", mobile: "9099887766", dob: "2005-03-03", gender: "Male", course: "BBA", department: "Management", year: 1, address: "56 Satellite Road", city: "Ahmedabad", state: "Gujarat", enrollmentDate: "2024-07-08" },
  { studentId: "STU008", fullName: "Neha Deshmukh", email: "neha.deshmukh@example.com", mobile: "9422334455", dob: "2003-12-12", gender: "Female", course: "MBA", department: "Finance", year: 2, address: "33 College Road", city: "Aurangabad", state: "Maharashtra", enrollmentDate: "2023-08-01" },
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Student.deleteMany(); // clears old data
    await Student.insertMany(students);
    console.log("Sample students inserted successfully");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  }
};

seedData();