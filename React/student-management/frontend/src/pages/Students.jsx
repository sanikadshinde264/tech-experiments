import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { getStudents, deleteStudent } from "../services/studentService";
import Loader from "../components/Loader";
import Alert from "../components/Alert";
import ConfirmModal from "../components/ConfirmModal";

const Students = () => {
  const location = useLocation();

  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState(null);

  // A success message can be passed from the Add/Edit pages (used in Part 3)
  const [alert, setAlert] = useState(
    location.state?.message ? { type: "success", text: location.state.message } : null
  );

  // Fetch students. Waits 400ms after typing stops, so we don't call the API on every key press.
  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        const data = await getStudents(search);
        setStudents(data);
      } catch (err) {
        setAlert({ type: "error", text: err.message });
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await deleteStudent(studentToDelete._id);
      setStudents((prev) => prev.filter((s) => s._id !== studentToDelete._id));
      setAlert({ type: "success", text: "Student deleted successfully" });
    } catch (err) {
      setAlert({ type: "error", text: err.message });
    } finally {
      setDeleting(false);
      setStudentToDelete(null);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h2>Students</h2>
        <Link to="/students/add" className="btn btn-primary">
          + Add Student
        </Link>
      </div>

      {alert && (
        <Alert type={alert.type} message={alert.text} onClose={() => setAlert(null)} />
      )}

      <div className="card">
        <input
          type="text"
          className="search-input"
          placeholder="Search by name, email or course..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {loading ? (
          <Loader text="Loading students..." />
        ) : students.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>{search ? "No matching students found" : "No students yet"}</h3>
            <p>
              {search
                ? "Try a different name, email or course."
                : "Click 'Add Student' to create your first record."}
            </p>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Mobile</th>
                  <th>Course</th>
                  <th>Year</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s._id}>
                    <td>{s.studentId}</td>
                    <td>{s.fullName}</td>
                    <td>{s.email}</td>
                    <td>{s.mobile}</td>
                    <td>{s.course}</td>
                    <td>{s.year}</td>
                    <td>
                      <div className="actions">
                        <Link to={`/students/${s._id}`} className="btn btn-sm btn-info">
                          View
                        </Link>
                        <Link to={`/students/edit/${s._id}`} className="btn btn-sm btn-warning">
                          Edit
                        </Link>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => setStudentToDelete(s)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {studentToDelete && (
        <ConfirmModal
          title="Delete Student"
          message={`Are you sure you want to delete ${studentToDelete.fullName}? This cannot be undone.`}
          onConfirm={handleDelete}
          onCancel={() => setStudentToDelete(null)}
          loading={deleting}
        />
      )}
    </div>
  );
};

export default Students;