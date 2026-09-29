import './Navbar.css';

function Navbar({ onToggleSidebar }) {
  return (
    <header className="navbar">
      <button
        className="navbar-toggle"
        onClick={onToggleSidebar}
        aria-label="Toggle sidebar"
      >
        ☰
      </button>

      <div className="navbar-spacer" />

      <div className="navbar-right">
        <button className="navbar-icon-btn" aria-label="Notifications">
          🔔
        </button>
        <div className="navbar-profile">
          <div className="navbar-avatar">A</div>
          <span className="navbar-username">Admin</span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;