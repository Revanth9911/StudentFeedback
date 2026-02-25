import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useFeedback } from '../../context/FeedbackContext';

const ADMIN_NAV = [
  { label: 'Overview',      to: '/admin/dashboard',   icon: '📊' },
  { label: 'Create Form',   to: '/admin/create-form', icon: '➕' },
  { label: 'Manage Forms',  to: '/admin/forms',       icon: '📋' },
  { label: 'Analytics',     to: '/admin/analytics',   icon: '📈' },
  { label: 'Courses',       to: '/admin/courses',     icon: '📚' },
];

const STUDENT_NAV = [
  { label: 'Dashboard',     to: '/student/dashboard', icon: '🏠' },
  { label: 'Feedback Forms',to: '/student/forms',     icon: '📝' },
  { label: 'View Results',  to: '/student/results',   icon: '📊' },
];

export default function Sidebar({ collapsed, setCollapsed }) {
  const { currentUser, logout } = useAuth();
  const { getForms, getResponses }   = useFeedback();
  const navigate = useNavigate();
  const navItems = currentUser?.role === 'admin' ? ADMIN_NAV : STUDENT_NAV;

  // Badge: pending forms count for students
  const pendingCount = currentUser?.role === 'student'
    ? (() => {
        const forms = getForms ? getForms('active') : [];
        const responses = getResponses ? getResponses() : [];
        return forms.filter(f =>
          !responses.some(r => r.formId === f.id && r.studentId === currentUser.id)
        ).length;
      })()
    : 0;

  const handleLogout = () => { logout(); navigate('/login'); };

  const initials = currentUser?.name
    ? currentUser.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
    : '?';

  return (
    <aside className={`sidebar${collapsed ? ' collapsed' : ''}`}>
      {/* Collapse toggle */}
      <button
        className="sidebar-collapse-btn"
        onClick={() => setCollapsed(c => !c)}
        title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        ‹
      </button>

      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-icon">F</div>
        <div>
          <div className="logo-text">EduFeedback</div>
          <div className="logo-sub">Evaluation System</div>
        </div>
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        <div className="nav-section-label">
          {currentUser?.role === 'admin' ? 'Administration' : 'Student Portal'}
        </div>
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
            title={collapsed ? item.label : undefined}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-text">{item.label}</span>
            {/* Show pending badge on forms link for students */}
            {item.label === 'Feedback Forms' && pendingCount > 0 && (
              <span className="nav-badge">{pendingCount}</span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer / user card */}
      <div className="sidebar-footer">
        <div className="user-card">
          <div className="avatar" title={currentUser?.name}>{initials}</div>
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

