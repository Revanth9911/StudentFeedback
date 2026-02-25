import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';
import { useFeedback } from '../../context/FeedbackContext';

const PAGE_TITLES = {
  '/admin/dashboard':   { title: 'Overview',               sub: 'Welcome back, Admin 👋' },
  '/admin/create-form': { title: 'Create Feedback Form',   sub: 'Design a new evaluation form' },
  '/admin/forms':       { title: 'Manage Forms',           sub: 'View and control all feedback forms' },
  '/admin/analytics':   { title: 'Analytics & Insights',   sub: 'Analyze student feedback data' },
  '/admin/courses':     { title: 'Courses & Instructors',  sub: 'Manage courses and instructor info' },
};

export default function AdminLayout() {
  const { pathname } = useLocation();
  const { responses = [] } = useFeedback();
  const info = PAGE_TITLES[pathname] || { title: 'Admin Panel', sub: '' };

  const [collapsed, setCollapsed] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem('fbsys_theme') === 'dark');
  const [search, setSearch] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    localStorage.setItem('fbsys_theme', dark ? 'dark' : 'light');
  }, [dark]);

  // Recent response count as notification indicator
  const recentCount = responses.filter(r => {
    const d = new Date(r.submittedAt);
    return Date.now() - d.getTime() < 7 * 24 * 60 * 60 * 1000;
  }).length;

  return (
    <div className="app-shell">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <div className={`main-content${collapsed ? ' sidebar-collapsed' : ''}`}>
        <header className="topbar">
          <div>
            <div className="topbar-title">{info.title}</div>
            {info.sub && <div className="topbar-sub">{info.sub}</div>}
          </div>

          {/* Search */}
          <div className="topbar-search">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search forms, courses..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          {/* Notification Bell */}
          <button className="topbar-btn" title={`${recentCount} recent responses`}>
            🔔
            {recentCount > 0 && <span className="notif-dot pulse" />}
          </button>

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
          <Outlet context={{ search }} />
        </main>
      </div>
    </div>
  );
}

