import { NavLink } from "react-router-dom";

const Sidebar = ({ open, onClose }) => {
  const linkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

  return (
    <aside className={open ? "sidebar open" : "sidebar"}>
      <div className="sidebar-brand">🎓 EduManage</div>

      <nav className="sidebar-nav">
        <NavLink to="/" end className={linkClass} onClick={onClose}>
          📊 Dashboard
        </NavLink>
        <NavLink to="/students" end className={linkClass} onClick={onClose}>
          👨‍🎓 Students
        </NavLink>
        <NavLink to="/students/add" end className={linkClass} onClick={onClose}>
          ➕ Add Student
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;