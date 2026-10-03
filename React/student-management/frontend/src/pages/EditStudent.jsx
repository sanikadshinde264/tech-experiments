import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getStudentById, updateStudent } from "../services/studentService";
import { toInputDate } from "../utils/formatDate";
import { useToast } from "../components/ToastProvider";
import StudentForm from "../components/StudentForm";
import Loader from "../components/Loader";
import Alert from "../components/Alert";

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    const loadStudent = async () => {
      try {
        const data = await getStudentById(id);
        setStudent({
          ...data,
          dob: toInputDate(data.dob),
          enrollmentDate: toInputDate(data.enrollmentDate),
          year: String(data.year),
        });
      } catch (err) {
        setLoadError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadStudent();
  }, [id]);

  const handleSubmit = async (studentData) => {
    try {
      setSubmitting(true);
      const res = await updateStudent(id, studentData);
      toast.success(res.message);
      navigate("/students");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader text="Loading student..." />;
  if (!student) return <Alert type="error" message={loadError || "Student not found"} />;

  return (
    <div>
      <div className="page-header">
        <h2>Edit Student</h2>
      </div>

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