import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFeedback } from '../../context/FeedbackContext';
import { useAuth } from '../../context/AuthContext';

export default function StudentForms() {
  const { forms, courses, instructors, hasStudentResponded } = useFeedback();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');

  const activeForms = forms.filter(f => f.isActive);

  const getTargetName = (form) => {
    if (form.type === 'course') return courses.find(c => c.id === form.targetId)?.name || 'N/A';
    if (form.type === 'instructor') return instructors.find(i => i.id === form.targetId)?.name || 'N/A';
    return 'All Institutional Services';
  };

  const typeColor = { course: '#4f46e5', instructor: '#059669', institution: '#d97706' };
  const typeLabel = { course: 'Course', instructor: 'Instructor', institution: 'Institution' };
  const typeIcon = { course: '📚', instructor: '👨‍🏫', institution: '🏫' };

  const applyFilters = (list) => list.filter(f => {
    const matchesSearch = !search || f.title.toLowerCase().includes(search.toLowerCase()) || getTargetName(f).toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'all' || f.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const pending = applyFilters(activeForms.filter(f => !hasStudentResponded(f.id, currentUser.id)));
  const completed = applyFilters(activeForms.filter(f => hasStudentResponded(f.id, currentUser.id)));
  const closed = applyFilters(forms.filter(f => !f.isActive));

  const FormCard = ({ form }) => {
    const done = hasStudentResponded(form.id, currentUser.id);
    const expired = new Date(form.deadline) < new Date();
    return (
      <div
        className="feedback-form-card"
        style={{ cursor: done || !form.isActive ? 'default' : 'pointer', opacity: !form.isActive ? .65 : 1 }}
        onClick={() => !done && form.isActive && navigate(`/student/feedback/${form.id}`)}
      >
        <div className={`form-type-bar ${form.type}`} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
          <div style={{ fontWeight: 700, fontSize: 15, flex: 1, marginRight: 8 }}>{form.title}</div>
          {done ? (
            <span className="badge badge-success">✓ Submitted</span>
          ) : form.isActive ? (
            <span className="badge badge-warning">⏳ Pending</span>
          ) : (
            <span className="badge badge-gray">Closed</span>
          )}
        </div>
        {form.description && (
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 10 }}>{form.description}</div>
        )}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
          <span className="badge" style={{ background: typeColor[form.type] + '18', color: typeColor[form.type] }}>
            {typeIcon[form.type]} {typeLabel[form.type]}
          </span>
          <span className="badge badge-gray">📌 {getTargetName(form)}</span>
          <span className="badge badge-gray">❓ {form.questions.length} questions</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: expired ? 'var(--danger)' : 'var(--text-muted)' }}>
            📅 {form.isActive ? `Due: ${form.deadline}` : `Closed ${form.deadline}`}
          </span>
          {!done && form.isActive && (
            <button className="btn btn-primary btn-sm">Start →</button>
          )}
          {done && (
            <button className="btn btn-secondary btn-sm" onClick={(e) => { e.stopPropagation(); navigate('/student/results'); }}>
              View Results
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div>
      {/* Search & Filter Bar */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap', alignItems: 'center' }}>
        <input
          className="form-control"
          placeholder="🔍 Search forms..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ flex: 1, minWidth: 200, maxWidth: 360 }}
        />
        <div style={{ display: 'flex', gap: 8 }}>
          {['all', 'course', 'instructor', 'institution'].map(t => (
            <button
              key={t}
              className={`btn btn-sm ${typeFilter === t ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setTypeFilter(t)}
            >
              {t === 'all' ? 'All' : typeIcon[t] + ' ' + typeLabel[t]}
            </button>
          ))}
        </div>
      </div>
      {pending.length > 0 && (
        <div style={{ marginBottom: 28 }}>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12, color: 'var(--text-secondary)' }}>
            ⏳ Pending ({pending.length})
          </div>
          <div className="grid-auto">
            {pending.map(f => <FormCard key={f.id} form={f} />)}
          </div>
        </div>
      )}

      {completed.length > 0 && (
        <div style={{ marginBottom: 28 }}>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12, color: 'var(--text-secondary)' }}>
            ✅ Completed ({completed.length})
          </div>
          <div className="grid-auto">
            {completed.map(f => <FormCard key={f.id} form={f} />)}
          </div>
        </div>
      )}

      {closed.length > 0 && (
        <div>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12, color: 'var(--text-secondary)' }}>
            🔒 Closed Forms ({closed.length})
          </div>
          <div className="grid-auto">
            {closed.map(f => <FormCard key={f.id} form={f} />)}
          </div>
        </div>
      )}

      {activeForms.length === 0 && closed.length === 0 && (
        <div className="card">
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>No forms available</h3>
            <p>There are no feedback forms assigned at the moment.</p>
          </div>
        </div>
      )}
    </div>
  );
}
