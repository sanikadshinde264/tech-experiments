import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createStudent } from "../services/studentService";
import { useToast } from "../components/ToastProvider";
import StudentForm from "../components/StudentForm";

const AddStudent = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (studentData) => {
    try {
      setSubmitting(true);
      const res = await createStudent(studentData);
      toast.success(res.message);
      navigate("/students");
    } catch (err) {
      // e.g. "A student with this email already exists"
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h2>Add Student</h2>
      </div>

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