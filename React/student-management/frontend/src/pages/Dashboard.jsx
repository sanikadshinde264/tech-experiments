import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getStats } from "../services/studentService";
import { formatDate } from "../utils/formatDate";
import Loader from "../components/Loader";
import Alert from "../components/Alert";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await getStats();
        setStats(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  if (loading) return <Loader text="Loading dashboard..." />;
  if (error) return <Alert type="error" message={error} />;

  const { totalStudents, byCourse, byYear, recentStudents } = stats;

  return (
    <div>
      <div className="page-header">
        <h2>Dashboard</h2>
      </div>

      {/* Summary cards */}
      <div className="cards">
        <div className="card stat-card blue">
          <p>Total Students</p>
          <h3>{totalStudents}</h3>
        </div>
        <div className="card stat-card green">
          <p>Courses</p>
          <h3>{byCourse.length}</h3>
        </div>
        <div className="card stat-card orange">
          <p>Years</p>
          <h3>{byYear.length}</h3>
        </div>
      </div>

      {/* Course and year breakdown */}
      <div className="grid-2">
        <div className="card">
          <h3 className="card-title">Students by Course</h3>
          {byCourse.length === 0 ? (
            <p className="muted">No data yet.</p>
          ) : (
            byCourse.map((item) => (
              <div className="bar-row" key={item._id}>
                <div className="bar-label">
                  <span>{item._id}</span>
                  <strong>{item.count}</strong>
                </div>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ width: `${(item.count / totalStudents) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="card">
          <h3 className="card-title">Students by Year</h3>
          {byYear.length === 0 ? (
            <p className="muted">No data yet.</p>
          ) : (
            byYear.map((item) => (
              <div className="bar-row" key={item._id}>
                <div className="bar-label">
                  <span>Year {item._id}</span>
                  <strong>{item.count}</strong>
                </div>
                <div className="bar-track">
                  <div
                    className="bar-fill green"
                    style={{ width: `${(item.count / totalStudents) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Recently added students */}
      <div className="card">
        <h3 className="card-title">Recently Added Students</h3>
        {recentStudents.length === 0 ? (
          <p className="muted">No students added yet.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Name</th>
                  <th>Course</th>
                  <th>Year</th>
                  <th>Added On</th>
                </tr>
              </thead>
              <tbody>
                {recentStudents.map((s) => (
                  <tr key={s._id}>
                    <td>{s.studentId}</td>
                    <td>
                      <Link to={`/students/${s._id}`} className="link">
                        {s.fullName}
                      </Link>
                    </td>
                    <td>{s.course}</td>
                    <td>{s.year}</td>
                    <td>{formatDate(s.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;