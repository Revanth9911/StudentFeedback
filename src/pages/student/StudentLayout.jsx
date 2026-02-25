import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';

const PAGE_TITLES = {
  '/student/dashboard': { title: 'Student Dashboard', sub: 'Your feedback portal' },
  '/student/forms': { title: 'Feedback Forms', sub: 'Available forms for your courses' },
  '/student/results': { title: 'Feedback Results', sub: 'Aggregated feedback from all students' },
};

export default function StudentLayout() {
  const { pathname } = useLocation();
  const info = PAGE_TITLES[pathname] || { title: 'Student Portal', sub: '' };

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
