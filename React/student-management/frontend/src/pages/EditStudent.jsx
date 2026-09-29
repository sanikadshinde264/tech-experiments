import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getStudentById, updateStudent } from "../services/studentService";
import { toInputDate } from "../utils/formatDate";
import StudentForm from "../components/StudentForm";
import Loader from "../components/Loader";
import Alert from "../components/Alert";

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadStudent = async () => {
      try {
        const data = await getStudentById(id);
        // Convert dates and year so the form inputs can display them
        setStudent({
          ...data,
          dob: toInputDate(data.dob),
          enrollmentDate: toInputDate(data.enrollmentDate),
          year: String(data.year),
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadStudent();
  }, [id]);

  const handleSubmit = async (studentData) => {
    try {
      setSubmitting(true);
      setError("");
      const res = await updateStudent(id, studentData);
      navigate("/students", { state: { message: res.message } });
    } catch (err) {
      setError(err.message);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader text="Loading student..." />;

  // Student could not be loaded (deleted or invalid ID)
  if (!student) return <Alert type="error" message={error || "Student not found"} />;

  return (
    <div>
      <div className="page-header">
        <h2>Edit Student</h2>
      </div>

      <Alert type="error" message={error} onClose={() => setError("")} />

      <div className="card">
        <StudentForm
          initialData={student}
          onSubmit={handleSubmit}
          submitting={submitting}
          submitLabel="Update Student"
        />
      </div>
    </div>
  );
};

export default EditStudent;