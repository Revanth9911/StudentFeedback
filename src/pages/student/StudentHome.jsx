import { useNavigate } from 'react-router-dom';
import { useFeedback } from '../../context/FeedbackContext';
import { useAuth } from '../../context/AuthContext';
import StarRating from '../../components/common/StarRating';

export default function StudentHome() {
  const { forms, responses, courses, instructors, hasStudentResponded, getAverageRatings } = useFeedback();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const pendingForms = forms.filter(f => f.isActive && !hasStudentResponded(f.id, currentUser.id));
  const completedForms = forms.filter(f => hasStudentResponded(f.id, currentUser.id));
  const myResponses = responses.filter(r => r.studentId === currentUser.id);

  const getTargetName = (form) => {
    if (form.type === 'course') return courses.find(c => c.id === form.targetId)?.name;
    if (form.type === 'instructor') return instructors.find(i => i.id === form.targetId)?.name;
    return 'All Institutional Services';
  };

  const avgMyRating = (() => {
    const vals = myResponses.flatMap(r => r.answers.filter(a => typeof a.value === 'number').map(a => a.value));
    return vals.length ? (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1) : '—';
  })();

  const typeColor = { course: 'badge-purple', instructor: 'badge-success', institution: 'badge-warning' };
  const typeLabel = { course: 'Course', instructor: 'Instructor', institution: 'Institution' };

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Welcome, {currentUser?.name?.split(' ')[0]}! 👋</div>
        <div className="page-subtitle">Help improve your education by sharing your honest feedback.</div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card orange">
          <div className="stat-icon orange">⏳</div>
          <div>
            <div className="stat-value">{pendingForms.length}</div>
            <div className="stat-label">Pending Forms</div>
            <div className={`stat-trend ${pendingForms.length > 0 ? 'down' : 'flat'}`}>
              {pendingForms.length > 0 ? '↓ Action needed' : '✓ All done'}
            </div>
          </div>
        </div>
        <div className="stat-card green">
          <div className="stat-icon green">✅</div>
          <div>
            <div className="stat-value">{completedForms.length}</div>
            <div className="stat-label">Completed</div>
            <div className="stat-trend up">↑ Great work!</div>
          </div>
        </div>
        <div className="stat-card purple">
          <div className="stat-icon purple">⭐</div>
          <div>
            <div className="stat-value">{avgMyRating}</div>
            <div className="stat-label">My Avg Rating</div>
            <div className="stat-trend flat">— avg score</div>
          </div>
        </div>
        <div className="stat-card blue">
          <div className="stat-icon blue">📝</div>
          <div>
            <div className="stat-value">{forms.filter(f => f.isActive).length}</div>
            <div className="stat-label">Active Forms</div>
            <div className="stat-trend up">↑ available now</div>
          </div>
        </div>
      </div>

      <div className="grid-2" style={{ gap: 20 }}>
        {/* Pending Forms */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Pending Forms</div>
              <div className="card-subtitle">Forms awaiting your feedback</div>
            </div>
            {pendingForms.length > 0 && (
              <span className="badge badge-warning">{pendingForms.length} pending</span>
            )}
          </div>

          {pendingForms.length === 0 ? (
            <div className="empty-state" style={{ padding: '32px 20px' }}>
              <div className="empty-icon">🎉</div>
              <h3>All caught up!</h3>
              <p>You've completed all available feedback forms.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {pendingForms.slice(0, 4).map(form => (
                <div key={form.id} style={{
                  padding: 14, border: '1px solid var(--border)', borderRadius: 10,
                  cursor: 'pointer', transition: 'all .18s',
                }}
                  onClick={() => navigate(`/student/feedback/${form.id}`)}
                  onMouseEnter={e => e.currentTarget.style.borderColor = '#c7d2fe'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                    <div style={{ fontWeight: 600, fontSize: 14, flex: 1, marginRight: 8 }}>{form.title}</div>
                    <span className={`badge ${typeColor[form.type]}`}>{typeLabel[form.type]}</span>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', display: 'flex', gap: 10 }}>
                    <span>📌 {getTargetName(form)}</span>
                    <span>📅 Due: {form.deadline}</span>
                  </div>
                </div>
              ))}
              {pendingForms.length > 4 && (
                <button className="btn btn-secondary" style={{ width: '100%' }} onClick={() => navigate('/student/forms')}>
                  View {pendingForms.length - 4} more →
                </button>
              )}
            </div>
          )}
        </div>

        {/* Recent Completions */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Recently Completed</div>
              <div className="card-subtitle">Forms you've already submitted</div>
            </div>
          </div>
          {completedForms.length === 0 ? (
            <div className="empty-state" style={{ padding: '32px 20px' }}>
              <div className="empty-icon">📝</div>
              <h3>No completions yet</h3>
              <p>Start filling out the pending forms above.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {completedForms.map(form => {
                const avgRatings = getAverageRatings(form.id);
                const myResponse = responses.find(r => r.formId === form.id && r.studentId === currentUser.id);
                const myRatings = myResponse?.answers.filter(a => typeof a.value === 'number').map(a => a.value) || [];
                const myAvg = myRatings.length ? Math.round(myRatings.reduce((a, b) => a + b, 0) / myRatings.length) : 0;
                return (
                  <div key={form.id} style={{ padding: 14, background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <div style={{ fontWeight: 600, fontSize: 14, flex: 1 }}>{form.title}</div>
                      <span className={`badge ${typeColor[form.type]}`}>{typeLabel[form.type]}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <StarRating value={myAvg} readonly size="sm" />
                      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                        Submitted: {myResponse?.submittedAt}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          {completedForms.length > 0 && (
            <button className="btn btn-secondary" style={{ width: '100%', marginTop: 12 }} onClick={() => navigate('/student/results')}>
              View All Results →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
