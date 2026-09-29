import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getStudentById, deleteStudent } from "../services/studentService";
import { formatDate } from "../utils/formatDate";
import Loader from "../components/Loader";
import Alert from "../components/Alert";
import ConfirmModal from "../components/ConfirmModal";

const DetailItem = ({ label, value }) => (
  <div className="detail-item">
    <span className="detail-label">{label}</span>
    <span className="detail-value">{value || "-"}</span>
  </div>
);

const StudentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const loadStudent = async () => {
      try {
        const data = await getStudentById(id);
        setStudent(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadStudent();
  }, [id]);

  const handleDelete = async () => {
    try {
      setDeleting(true);
      const res = await deleteStudent(id);
      navigate("/students", { state: { message: res.message } });
    } catch (err) {
      setError(err.message);
      setShowConfirm(false);
      setDeleting(false);
    }
  };

  if (loading) return <Loader text="Loading student details..." />;
  if (!student) return <Alert type="error" message={error || "Student not found"} />;

  return (
    <div>
      <div className="page-header">
        <h2>Student Details</h2>
        <Link to="/students" className="btn btn-light">← Back to list</Link>
      </div>

      <Alert type="error" message={error} onClose={() => setError("")} />

      <div className="card">
        <div className="profile-head">
          <div className="profile-avatar">{student.fullName.charAt(0).toUpperCase()}</div>
          <div>
            <h3>{student.fullName}</h3>
            <p className="muted">
              {student.studentId} • {student.course} • Year {student.year}
            </p>
          </div>
        </div>

        <div className="detail-grid">
          <DetailItem label="Student ID" value={student.studentId} />
          <DetailItem label="Full Name" value={student.fullName} />
          <DetailItem label="Email" value={student.email} />
          <DetailItem label="Mobile Number" value={student.mobile} />
          <DetailItem label="Date of Birth" value={formatDate(student.dob)} />
          <DetailItem label="Gender" value={student.gender} />
          <DetailItem label="Course" value={student.course} />
          <DetailItem label="Department" value={student.department} />
          <DetailItem label="Year" value={`Year ${student.year}`} />
          <DetailItem label="Enrollment Date" value={formatDate(student.enrollmentDate)} />
          <DetailItem label="Address" value={student.address} />
          <DetailItem label="City" value={student.city} />
          <DetailItem label="State" value={student.state} />
        </div>

        <div className="form-actions">
          <Link to={`/students/edit/${student._id}`} className="btn btn-warning">
            Edit
          </Link>
          <button className="btn btn-danger" onClick={() => setShowConfirm(true)}>
            Delete
          </button>
        </div>
      </div>

      {showConfirm && (
        <ConfirmModal
          title="Delete Student"
          message={`Are you sure you want to delete ${student.fullName}? This cannot be undone.`}
          onConfirm={handleDelete}
          onCancel={() => setShowConfirm(false)}
          loading={deleting}
        />
      )}
    </div>
  );
};

export default StudentDetails;