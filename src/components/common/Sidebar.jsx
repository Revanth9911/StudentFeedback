import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ADMIN_NAV = [
  { label: 'Overview', to: '/admin/dashboard', icon: '📊' },
  { label: 'Create Form', to: '/admin/create-form', icon: '➕' },
  { label: 'Manage Forms', to: '/admin/forms', icon: '📋' },
  { label: 'Analytics', to: '/admin/analytics', icon: '📈' },
  { label: 'Courses', to: '/admin/courses', icon: '📚' },
];

const STUDENT_NAV = [
  { label: 'Dashboard', to: '/student/dashboard', icon: '🏠' },
  { label: 'My Feedback Forms', to: '/student/forms', icon: '📝' },
  { label: 'View Results', to: '/student/results', icon: '📊' },
];

export default function Sidebar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const navItems = currentUser?.role === 'admin' ? ADMIN_NAV : STUDENT_NAV;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">F</div>
        <div>
          <div className="logo-text">EduFeedback</div>
          <div className="logo-sub">Evaluation System</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section-label">
          {currentUser?.role === 'admin' ? 'Administration' : 'Student Portal'}
        </div>
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-card">
          <div className="avatar">{currentUser?.avatar || '?'}</div>
          <div className="user-info">
            <div className="user-name">{currentUser?.name}</div>
            <div className="user-role">{currentUser?.role}</div>
          </div>
          <button className="logout-btn" onClick={handleLogout} title="Logout">↩</button>
        </div>
      </div>
    </aside>
  );
}
