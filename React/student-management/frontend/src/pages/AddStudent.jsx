import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createStudent } from "../services/studentService";
import StudentForm from "../components/StudentForm";
import Alert from "../components/Alert";

const AddStudent = () => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (studentData) => {
    try {
      setSubmitting(true);
      setError("");
      const res = await createStudent(studentData);
      // Go back to the list and show the success message there
      navigate("/students", { state: { message: res.message } });
    } catch (err) {
      // Shows backend errors, e.g. "A student with this email already exists"
      setError(err.message);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h2>Add Student</h2>
      </div>

      <Alert type="error" message={error} onClose={() => setError("")} />

      <div className="card">
        <StudentForm
          onSubmit={handleSubmit}
          submitting={submitting}
          submitLabel="Add Student"
        />
      </div>
    </div>
  );
};

export default AddStudent;