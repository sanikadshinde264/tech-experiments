import DashboardCard from '../../components/dashboard/DashboardCard';
import './Dashboard.css';

const mockStats = [
  { title: 'Total Products', value: 248, icon: '📦', accentColor: '#2563eb' },
  { title: 'Total Customers', value: 132, icon: '👥', accentColor: '#059669' },
  { title: "Today's Sales", value: '₹8,450', icon: '💰', accentColor: '#d97706' },
  { title: 'Total Revenue', value: '₹1,24,300', icon: '📈', accentColor: '#7c3aed' },
  { title: 'Low Stock Products', value: 6, icon: '⚠️', accentColor: '#dc2626' },
  { title: 'Pending Orders', value: 4, icon: '🕒', accentColor: '#0891b2' },
];

function Dashboard() {
  return (
    <div>
      <h1 className="page-title">Dashboard</h1>

      <div className="dashboard-grid">
        {mockStats.map((stat) => (
          <DashboardCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            accentColor={stat.accentColor}
          />
        ))}
      </div>

      <div className="dashboard-charts-placeholder">
        <div className="chart-placeholder-box">Monthly Sales (chart coming later)</div>
        <div className="chart-placeholder-box">Top Selling Products (chart coming later)</div>
        <div className="chart-placeholder-box">Stock Overview (chart coming later)</div>
      </div>
    </div>
  );
}

export default Dashboard;