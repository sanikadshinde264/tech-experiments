import { useState } from "react";
import { Link } from "react-router-dom";
import { validateStudent } from "../utils/validateStudent";

const emptyStudent = {
  studentId: "",
  fullName: "",
  email: "",
  mobile: "",
  dob: "",
  gender: "",
  course: "",
  department: "",
  year: "",
  address: "",
  city: "",
  state: "",
  enrollmentDate: new Date().toISOString().slice(0, 10),
};

// One label + input + error message
const Field = ({ label, error, full, children }) => (
  <div className={full ? "form-group full" : "form-group"}>
    <label>{label}</label>
    {children}
    {error && <span className="error-text">{error}</span>}
  </div>
);

const StudentForm = ({ initialData, onSubmit, submitting, submitLabel }) => {
  const [values, setValues] = useState(initialData || emptyStudent);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    // Clear the error for this field as soon as the user edits it
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateStudent(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return; // stop if invalid

    // Clean the data before sending it to the backend
    onSubmit({
      ...values,
      studentId: values.studentId.trim(),
      fullName: values.fullName.trim(),
      email: values.email.trim().toLowerCase(),
      mobile: values.mobile.trim(),
      course: values.course.trim(),
      department: values.department.trim(),
      address: values.address.trim(),
      city: values.city.trim(),
      state: values.state.trim(),
      year: Number(values.year),
    });
  };

  // Small helper so each input stays short
  const cls = (name) => (errors[name] ? "input has-error" : "input");

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <Field label="Student ID *" error={errors.studentId}>
          <input className={cls("studentId")} name="studentId" value={values.studentId}
            onChange={handleChange} placeholder="e.g. STU010" />
        </Field>

        <Field label="Full Name *" error={errors.fullName}>
          <input className={cls("fullName")} name="fullName" value={values.fullName}
            onChange={handleChange} placeholder="e.g. Rahul Sharma" />
        </Field>

        <Field label="Email *" error={errors.email}>
          <input className={cls("email")} type="email" name="email" value={values.email}
            onChange={handleChange} placeholder="e.g. rahul@example.com" />
        </Field>

        <Field label="Mobile Number *" error={errors.mobile}>
          <input className={cls("mobile")} name="mobile" value={values.mobile}
            onChange={handleChange} placeholder="10 digit number" maxLength={10} />
        </Field>

        <Field label="Date of Birth *" error={errors.dob}>
          <input className={cls("dob")} type="date" name="dob" value={values.dob}
            onChange={handleChange} />
        </Field>

        <Field label="Gender *" error={errors.gender}>
          <select className={cls("gender")} name="gender" value={values.gender}
            onChange={handleChange}>
            <option value="">-- Select gender --</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </Field>

        <Field label="Course *" error={errors.course}>
          <input className={cls("course")} name="course" value={values.course}
            onChange={handleChange} placeholder="e.g. B.Tech" list="course-list" />
          <datalist id="course-list">
            <option value="B.Tech" />
            <option value="BCA" />
            <option value="BBA" />
            <option value="MBA" />
            <option value="MCA" />
          </datalist>
        </Field>

        <Field label="Department *" error={errors.department}>
          <input className={cls("department")} name="department" value={values.department}
            onChange={handleChange} placeholder="e.g. Computer Science" />
        </Field>

        <Field label="Year *" error={errors.year}>
          <select className={cls("year")} name="year" value={values.year}
            onChange={handleChange}>
            <option value="">-- Select year --</option>
            <option value="1">Year 1</option>
            <option value="2">Year 2</option>
            <option value="3">Year 3</option>
            <option value="4">Year 4</option>
          </select>
        </Field>

        <Field label="Enrollment Date *" error={errors.enrollmentDate}>
          <input className={cls("enrollmentDate")} type="date" name="enrollmentDate"
            value={values.enrollmentDate} onChange={handleChange} />
        </Field>

        <Field label="Address *" error={errors.address} full>
          <textarea className={cls("address")} name="address" rows="2" value={values.address}
            onChange={handleChange} placeholder="House no, street, area" />
        </Field>

        <Field label="City *" error={errors.city}>
          <input className={cls("city")} name="city" value={values.city}
            onChange={handleChange} placeholder="e.g. Pune" />
        </Field>

        <Field label="State *" error={errors.state}>
          <input className={cls("state")} name="state" value={values.state}
            onChange={handleChange} placeholder="e.g. Maharashtra" />
        </Field>
      </div>

      <div className="form-actions">
        <Link to="/students" className="btn btn-light">Cancel</Link>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default StudentForm;