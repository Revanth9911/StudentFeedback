import { useNavigate } from 'react-router-dom';
import { useFeedback } from '../../context/FeedbackContext';
import { useAuth } from '../../context/AuthContext';

export default function AdminHome() {
  const { getOverallStats, forms, responses, courses } = useFeedback();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const stats = getOverallStats();

  const recentForms = [...forms].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);
  const formTypeColor = { course: 'badge-purple', instructor: 'badge-success', institution: 'badge-warning' };
  const formTypeLabel = { course: 'Course', instructor: 'Instructor', institution: 'Institution' };
  const getResponseCount = (formId) => responses.filter(r => r.formId === formId).length;

  // Trend indicators (mock: based on total / 10 threshold)
  const trends = [
    { value: `+${Math.min(stats.totalForms, 3)}`, dir: 'up', label: 'vs last month' },
    { value: `+${stats.activeForms}`, dir: 'up', label: 'currently live' },
    { value: stats.totalResponses > 5 ? '+12%' : '+0%', dir: stats.totalResponses > 5 ? 'up' : 'flat', label: 'response rate' },
    { value: stats.avgRating >= 4.0 ? '▲ High' : '▼ Low', dir: stats.avgRating >= 4.0 ? 'up' : 'down', label: 'satisfaction' },
  ];

  const statCards = [
    { icon: '📋', value: stats.totalForms,     label: 'Total Forms',     color: 'blue',   trend: trends[0] },
    { icon: '✅', value: stats.activeForms,    label: 'Active Forms',    color: 'green',  trend: trends[1] },
    { icon: '📨', value: stats.totalResponses, label: 'Total Responses', color: 'orange', trend: trends[2] },
    { icon: '⭐', value: stats.avgRating,      label: 'Avg. Rating / 5', color: 'purple', trend: trends[3] },
  ];

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Welcome back, {currentUser?.name?.split(' ')[0]}! 👋</div>
        <div className="page-subtitle">Here's what's happening with your feedback system today.</div>
      </div>

      {/* Stat Cards */}
      <div className="stats-grid">
        {statCards.map((sc, i) => (
          <div key={i} className={`stat-card ${sc.color}`} style={{ animationDelay: `${i * 0.06}s` }}>
            <div className={`stat-icon ${sc.color}`}>{sc.icon}</div>
            <div>
              <div className="stat-value">{sc.value}</div>
              <div className="stat-label">{sc.label}</div>
              <div className={`stat-trend ${sc.trend.dir}`}>
                {sc.trend.dir === 'up' ? '↑' : sc.trend.dir === 'down' ? '↓' : '—'} {sc.trend.value}
                <span style={{ fontWeight: 400, opacity: .7, marginLeft: 3 }}>{sc.trend.label}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid-2" style={{ gap: 20 }}>
        {/* Recent Forms */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Recent Forms</div>
              <div className="card-subtitle">Latest feedback forms created</div>
            </div>
            <button className="btn btn-primary btn-sm" onClick={() => navigate('/admin/forms')}>View All</button>
          </div>
          {recentForms.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📋</div>
              <h3>No forms yet</h3>
              <p>Create your first feedback form</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {recentForms.map(form => (
                <div key={form.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{form.title}</div>
                    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                      <span className={`badge ${formTypeColor[form.type]}`}>{formTypeLabel[form.type]}</span>
                      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{getResponseCount(form.id)} response{getResponseCount(form.id) !== 1 ? 's' : ''}</span>
                    </div>
                  </div>
                  <span className={`badge ${form.isActive ? 'badge-success' : 'badge-gray'}`}>
                    {form.isActive ? '● Active' : '● Closed'}
                  </span>
                </div>
              ))}
            </div>
          )}
          <button className="btn btn-primary" style={{ marginTop: 16, width: '100%' }} onClick={() => navigate('/admin/create-form')}>
            ➕ Create New Form
          </button>
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Courses Overview */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">📚 Courses Overview</div>
              <button className="btn btn-ghost btn-sm" onClick={() => navigate('/admin/courses')}>View All</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {courses.slice(0, 4).map(c => (
                <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
                  <div>
                    <div style={{ fontWeight: 600 }}>{c.name}</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>{c.code} · {c.semester}</div>
                  </div>
                  <span className="badge badge-info">{c.credits} cr</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">⚡ Quick Actions</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { label: '➕ Create Feedback Form', action: () => navigate('/admin/create-form'), cls: 'btn-primary' },
                { label: '📈 View Analytics',       action: () => navigate('/admin/analytics'),   cls: 'btn-secondary' },
                { label: '📋 Manage All Forms',      action: () => navigate('/admin/forms'),       cls: 'btn-secondary' },
                { label: '📚 Courses & Instructors', action: () => navigate('/admin/courses'),     cls: 'btn-secondary' },
              ].map(a => (
                <button key={a.label} className={`btn ${a.cls}`} onClick={a.action} style={{ width: '100%', justifyContent: 'flex-start' }}>
                  {a.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


export default function AdminHome() {
  const { getOverallStats, forms, responses, courses, instructors } = useFeedback();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const stats = getOverallStats();

  const recentForms = [...forms].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);

  const formTypeColor = { course: 'badge-purple', instructor: 'badge-success', institution: 'badge-warning' };
  const formTypeLabel = { course: 'Course', instructor: 'Instructor', institution: 'Institution' };

  const getResponseCount = (formId) => responses.filter(r => r.formId === formId).length;

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Welcome back, {currentUser?.name?.split(' ')[0]}! 👋</div>
        <div className="page-subtitle">Here's what's happening with your feedback system today.</div>
      </div>

      {/* Stat Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">📋</div>
          <div>
            <div className="stat-value">{stats.totalForms}</div>
            <div className="stat-label">Total Forms</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green">✅</div>
          <div>
            <div className="stat-value">{stats.activeForms}</div>
            <div className="stat-label">Active Forms</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon orange">📨</div>
          <div>
            <div className="stat-value">{stats.totalResponses}</div>
            <div className="stat-label">Total Responses</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon purple">⭐</div>
          <div>
            <div className="stat-value">{stats.avgRating}</div>
            <div className="stat-label">Avg. Rating / 5</div>
          </div>
        </div>
      </div>

      <div className="grid-2" style={{ gap: 20 }}>
        {/* Recent Forms */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Recent Forms</div>
              <div className="card-subtitle">Latest feedback forms created</div>
            </div>
            <button className="btn btn-primary btn-sm" onClick={() => navigate('/admin/forms')}>View All</button>
          </div>
          {recentForms.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📋</div>
              <h3>No forms yet</h3>
              <p>Create your first feedback form</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {recentForms.map(form => (
                <div key={form.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{form.title}</div>
                    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                      <span className={`badge ${formTypeColor[form.type]}`}>{formTypeLabel[form.type]}</span>
                      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{getResponseCount(form.id)} response{getResponseCount(form.id) !== 1 ? 's' : ''}</span>
                    </div>
                  </div>
                  <span className={`badge ${form.isActive ? 'badge-success' : 'badge-gray'}`}>
                    {form.isActive ? '● Active' : '● Closed'}
                  </span>
                </div>
              ))}
            </div>
          )}
          <button className="btn btn-primary" style={{ marginTop: 16, width: '100%' }} onClick={() => navigate('/admin/create-form')}>
            + Create New Form
          </button>
        </div>

        {/* Quick Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card">
            <div className="card-header">
              <div className="card-title">Courses Overview</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {courses.map(c => (
                <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
                  <div>
                    <div style={{ fontWeight: 600 }}>{c.name}</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>{c.code} · {c.semester}</div>
                  </div>
                  <span className="badge badge-info">{c.credits} cr</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div className="card-title">Quick Actions</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { label: '➕ Create Feedback Form', action: () => navigate('/admin/create-form'), cls: 'btn-primary' },
                { label: '📈 View Analytics', action: () => navigate('/admin/analytics'), cls: 'btn-secondary' },
                { label: '📋 Manage All Forms', action: () => navigate('/admin/forms'), cls: 'btn-secondary' },
              ].map(a => (
                <button key={a.label} className={`btn ${a.cls}`} onClick={a.action} style={{ width: '100%', justifyContent: 'flex-start' }}>
                  {a.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
