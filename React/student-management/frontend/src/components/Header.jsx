const Header = ({ onMenuClick }) => {
  return (
    <header className="header">
      <button className="menu-btn" onClick={onMenuClick} aria-label="Open menu">
        ☰
      </button>
      <h1 className="header-title">Student Management System</h1>
      <div className="header-user">
        <span className="avatar">A</span>
        <span className="user-name">Admin</span>
      </div>
    </header>
  );
};

export default Header;