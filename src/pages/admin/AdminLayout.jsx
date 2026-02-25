import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';

const PAGE_TITLES = {
  '/admin/dashboard': { title: 'Overview', sub: 'Welcome back, Admin' },
  '/admin/create-form': { title: 'Create Feedback Form', sub: 'Design a new evaluation form' },
  '/admin/forms': { title: 'Manage Forms', sub: 'View and control all feedback forms' },
  '/admin/analytics': { title: 'Analytics & Insights', sub: 'Analyze student feedback data' },
  '/admin/courses': { title: 'Courses & Instructors', sub: 'Manage courses and instructor info' },
};

export default function AdminLayout() {
  const { pathname } = useLocation();
  const info = PAGE_TITLES[pathname] || { title: 'Admin Panel', sub: '' };

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-content">
        <header className="topbar">
          <div>
            <div className="topbar-title">{info.title}</div>
            {info.sub && <div className="topbar-sub">{info.sub}</div>}
          </div>
        </header>
        <main className="page-container">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
