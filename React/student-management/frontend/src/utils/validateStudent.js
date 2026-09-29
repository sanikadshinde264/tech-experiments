export const validateStudent = (values) => {
  const errors = {};
  const today = new Date().toISOString().slice(0, 10);

  if (!values.studentId.trim()) errors.studentId = "Student ID is required";

  if (!values.fullName.trim()) errors.fullName = "Full name is required";
  else if (values.fullName.trim().length < 3)
    errors.fullName = "Full name must be at least 3 characters";

  if (!values.email.trim()) errors.email = "Email is required";
  else if (!/^\S+@\S+\.\S+$/.test(values.email.trim()))
    errors.email = "Enter a valid email address";

  if (!values.mobile.trim()) errors.mobile = "Mobile number is required";
  else if (!/^[0-9]{10}$/.test(values.mobile.trim()))
    errors.mobile = "Mobile number must be exactly 10 digits";

  if (!values.dob) errors.dob = "Date of birth is required";
  else if (values.dob >= today) errors.dob = "Date of birth must be in the past";

  if (!values.gender) errors.gender = "Please select a gender";
  if (!values.course.trim()) errors.course = "Course is required";
  if (!values.department.trim()) errors.department = "Department is required";
  if (!values.year) errors.year = "Please select a year";
  if (!values.address.trim()) errors.address = "Address is required";
  if (!values.city.trim()) errors.city = "City is required";
  if (!values.state.trim()) errors.state = "State is required";

  if (!values.enrollmentDate) errors.enrollmentDate = "Enrollment date is required";
  else if (values.dob && values.enrollmentDate <= values.dob)
    errors.enrollmentDate = "Enrollment date must be after date of birth";

  return errors;
};