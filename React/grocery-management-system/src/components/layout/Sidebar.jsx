import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const menuItems = [
  { label: 'Dashboard', path: '/admin/dashboard', icon: '📊' },
  { label: 'Products', path: '/admin/products', icon: '📦' },
  { label: 'Categories', path: '/admin/categories', icon: '🏷️' },
  { label: 'Suppliers', path: '/admin/suppliers', icon: '🚚' },
  { label: 'Customers', path: '/admin/customers', icon: '👥' },
  { label: 'Purchases', path: '/admin/purchases', icon: '🛒' },
  { label: 'Sales', path: '/admin/sales', icon: '💰' },
  { label: 'Inventory', path: '/admin/inventory', icon: '📋' },
  { label: 'Reports', path: '/admin/reports', icon: '📈' },
];

function Sidebar({ isOpen }) {
  return (
    <aside className={`sidebar ${isOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
      <div className="sidebar-header">
        <h2 className="sidebar-title">🛒 GroceryMS</h2>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`
            }
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span className="sidebar-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;