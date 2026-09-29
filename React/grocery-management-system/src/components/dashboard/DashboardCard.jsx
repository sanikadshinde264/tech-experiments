import './DashboardCard.css';

function DashboardCard({ title, value, icon, accentColor = '#2563eb' }) {
  return (
    <div className="dashboard-card">
      <div
        className="dashboard-card-icon"
        style={{ backgroundColor: `${accentColor}1A`, color: accentColor }}
      >
        {icon}
      </div>
      <div className="dashboard-card-info">
        <span className="dashboard-card-title">{title}</span>
        <span className="dashboard-card-value">{value}</span>
      </div>
    </div>
  );
}

export default DashboardCard;