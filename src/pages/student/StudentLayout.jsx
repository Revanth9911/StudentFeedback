import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/AuthContext';

const PAGE_TITLES = {
  '/student/dashboard': { title: 'Student Dashboard',  sub: 'Your feedback portal ✨' },
  '/student/forms':     { title: 'Feedback Forms',     sub: 'Available forms for your courses' },
  '/student/results':   { title: 'Feedback Results',   sub: 'Aggregated feedback from all students' },
};

export default function StudentLayout() {
  const { pathname } = useLocation();
  const { currentUser } = useAuth();
  const info = PAGE_TITLES[pathname] || { title: 'Student Portal', sub: '' };

  const [collapsed, setCollapsed] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem('fbsys_theme') === 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    localStorage.setItem('fbsys_theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <div className="app-shell">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <div className={`main-content${collapsed ? ' sidebar-collapsed' : ''}`}>
        <header className="topbar">
          <div>
            <div className="topbar-title">{info.title}</div>
            {info.sub && <div className="topbar-sub">{info.sub}</div>}
          </div>

          {/* Greeting */}
          <span style={{ fontSize: 13, color: 'var(--text-muted)', marginLeft: 'auto' }}>
            Hi, {currentUser?.name?.split(' ')[0]} 👋
          </span>

          {/* Dark Mode Toggle */}
          <button
            className="topbar-btn"
            onClick={() => setDark(d => !d)}
            title={dark ? 'Switch to Light mode' : 'Switch to Dark mode'}
          >
            {dark ? '☀️' : '🌙'}
          </button>
        </header>
        <main className="page-container">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

