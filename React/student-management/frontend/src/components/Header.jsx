import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "./ToastProvider";

const Header = ({ onMenuClick }) => {
  const { user, logout } = useAuth();
  const toast = useToast();
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.setAttribute("data-theme", next);
  };

  const handleLogout = () => {
    logout(); // ProtectedRoute sends the user to /login automatically
    toast.success("Logged out successfully");
  };

  return (
    <header className="header">
      <button className="menu-btn" onClick={onMenuClick} aria-label="Open menu">
        ☰
      </button>
      <h1 className="header-title">Student Management System</h1>

      <button className="theme-btn" onClick={toggleTheme} title="Toggle dark mode">
        {theme === "light" ? "🌙" : "☀️"}
      </button>

      <div className="header-user">
        <span className="avatar">{user?.name?.charAt(0).toUpperCase() || "A"}</span>
        <span className="user-name">{user?.name || "Admin"}</span>
      </div>

      <button className="btn btn-light btn-sm" onClick={handleLogout}>
        Logout
      </button>
    </header>
  );
};

export default Header;