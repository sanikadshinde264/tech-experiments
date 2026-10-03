import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getStudents, deleteStudent, getFilterOptions } from "../services/studentService";
import { useToast } from "../components/ToastProvider";
import Loader from "../components/Loader";
import ConfirmModal from "../components/ConfirmModal";
import Pagination from "../components/Pagination";

const LIMIT = 5; // students per page (use 10 once you have more data)

// Clickable table header that shows the sort arrow
const SortHeader = ({ label, field, sortBy, order, onSort }) => (
  <th className="sortable" onClick={() => onSort(field)}>
    {label} <span className="sort-icon">{sortBy === field ? (order === "asc" ? "▲" : "▼") : "↕"}</span>
  </th>
);

const Students = () => {
  const toast = useToast();

  const [students, setStudents] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  // Search, filters, sorting, pagination
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [course, setCourse] = useState("");
  const [year, setYear] = useState("");
  const [gender, setGender] = useState("");
  const [city, setCity] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [order, setOrder] = useState("desc");
  const [page, setPage] = useState(1);

  // Dropdown options and delete state
  const [options, setOptions] = useState({ courses: [], cities: [] });
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [reload, setReload] = useState(0); // change this number to force a re-fetch

  // Load dropdown options once
  useEffect(() => {
    getFilterOptions()
      .then(setOptions)
      .catch((err) => toast.error(err.message));
  }, [toast]);

  // Wait 400ms after typing stops before searching
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  // Fetch students whenever anything changes
  useEffect(() => {
    const loadStudents = async () => {
      try {
        setLoading(true);
        const res = await getStudents({
          search: debouncedSearch,
          course,
          year,
          gender,
          city,
          sortBy,
          order,
          page,
          limit: LIMIT,
        });
        setStudents(res.data);
        setTotal(res.total);
        setTotalPages(res.totalPages);
      } catch (err) {
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadStudents();
  }, [debouncedSearch, course, year, gender, city, sortBy, order, page, reload, toast]);

  // Change a filter and go back to page 1
  const onFilterChange = (setter) => (e) => {
    setter(e.target.value);
    setPage(1);
  };

  // Click a header: same column flips direction, new column starts ascending
  const handleSort = (field) => {
    if (sortBy === field) {
      setOrder(order === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setOrder("asc");
    }
    setPage(1);
  };

  const clearFilters = () => {
    setSearch("");
    setDebouncedSearch("");
    setCourse("");
    setYear("");
    setGender("");
    setCity("");
    setSortBy("createdAt");
    setOrder("desc");
    setPage(1);
  };

  const hasFilters = search || course || year || gender || city;

  const handleDelete = async () => {
    try {
      setDeleting(true);
      const res = await deleteStudent(studentToDelete._id);
      toast.success(res.message);

      // If we deleted the last row on this page, go to the previous page
      if (students.length === 1 && page > 1) setPage(page - 1);
      else setReload((r) => r + 1);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeleting(false);
      setStudentToDelete(null);
    }
  };

  const from = total === 0 ? 0 : (page - 1) * LIMIT + 1;
  const to = Math.min(page * LIMIT, total);

  return (
    <div>
      <div className="page-header">
        <h2>Students</h2>
        <Link to="/students/add" className="btn btn-primary">
          + Add Student
        </Link>
      </div>

      <div className="card">
        {/* Search and filters */}
        <input
          type="text"
          className="search-input"
          placeholder="Search by name, email or course..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="filters">
          <select className="filter-select" value={course} onChange={onFilterChange(setCourse)}>
            <option value="">All Courses</option>
            {options.courses.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select className="filter-select" value={year} onChange={onFilterChange(setYear)}>
            <option value="">All Years</option>
            {[1, 2, 3, 4].map((y) => (
              <option key={y} value={y}>Year {y}</option>
            ))}
          </select>

          <select className="filter-select" value={gender} onChange={onFilterChange(setGender)}>
            <option value="">All Genders</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          <select className="filter-select" value={city} onChange={onFilterChange(setCity)}>
            <option value="">All Cities</option>
            {options.cities.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          {hasFilters && (
            <button className="btn btn-light btn-sm" onClick={clearFilters}>
              Clear filters
            </button>
          )}
        </div>

        {/* Table */}
        {loading ? (
          <Loader text="Loading students..." />
        ) : students.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>{hasFilters ? "No matching students found" : "No students yet"}</h3>
            <p>
              {hasFilters
                ? "Try changing the search or filters."
                : "Click 'Add Student' to create your first record."}
            </p>
          </div>
        ) : (
          <>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <SortHeader label="Student ID" field="studentId" sortBy={sortBy} order={order} onSort={handleSort} />
                    <SortHeader label="Name" field="fullName" sortBy={sortBy} order={order} onSort={handleSort} />
                    <SortHeader label="Email" field="email" sortBy={sortBy} order={order} onSort={handleSort} />
                    <th>Mobile</th>
                    <SortHeader label="Course" field="course" sortBy={sortBy} order={order} onSort={handleSort} />
                    <SortHeader label="Year" field="year" sortBy={sortBy} order={order} onSort={handleSort} />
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
                          <Link to={`/students/${s._id}`} className="btn btn-sm btn-info">View</Link>
                          <Link to={`/students/edit/${s._id}`} className="btn btn-sm btn-warning">Edit</Link>
                          <button className="btn btn-sm btn-danger" onClick={() => setStudentToDelete(s)}>
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="table-footer">
              <span className="muted">
                Showing {from}–{to} of {total} students
              </span>
              <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
            </div>
          </>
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