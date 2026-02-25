import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFeedback } from '../../context/FeedbackContext';
import { useToast } from '../../context/ToastContext';

export default function ManageForms() {
  const { forms, responses, courses, instructors, deleteForm, toggleFormStatus, createForm } = useFeedback();
  const toast  = useToast();
  const navigate = useNavigate();
  const [filter, setFilter]         = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [viewMode, setViewMode]     = useState('table'); // 'table' | 'cards'

  const getTargetName = (form) => {
    if (form.type === 'course')      return courses.find(c => c.id === form.targetId)?.name    || 'Unknown Course';
    if (form.type === 'instructor')  return instructors.find(i => i.id === form.targetId)?.name || 'Unknown Instructor';
    return 'All Students';
  };

  const getResponseCount = (formId) => responses.filter(r => r.formId === formId).length;

  const filtered = forms.filter(f => {
    const statusOk = filter === 'all' || (filter === 'active' ? f.isActive : !f.isActive);
    const typeOk   = typeFilter === 'all' || f.type === typeFilter;
    return statusOk && typeOk;
  });

  const typeColor = { course: 'badge-purple', instructor: 'badge-success', institution: 'badge-warning' };
  const typeLabel = { course: 'Course',       instructor: 'Instructor',    institution: 'Institution'  };

  const handleDuplicate = (form) => {
    const newForm = {
      ...form,
      id: undefined,
      title: `${form.title} (Copy)`,
      isActive: false,
      createdAt: new Date().toISOString().split('T')[0],
    };
    createForm(newForm);
    toast.success('Form duplicated!', `"${newForm.title}" created as a draft.`);
  };

  const handleToggle = (form) => {
    toggleFormStatus(form.id);
    toast.info(
      form.isActive ? 'Form closed' : 'Form activated',
      `"${form.title}" is now ${form.isActive ? 'closed' : 'active'}.`
    );
  };

  const handleDelete = () => {
    const form = forms.find(f => f.id === deleteConfirm);
    deleteForm(deleteConfirm);
    setDeleteConfirm(null);
    toast.error('Form deleted', form ? `"${form.title}" has been permanently removed.` : '');
  };

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <div className="page-title">Feedback Forms</div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>
            {forms.length} total · {forms.filter(f => f.isActive).length} active
          </div>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/admin/create-form')}>➕ Create Form</button>
      </div>

      {/* Filters & view toggle */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        {/* Status filter */}
        <div style={{ display: 'flex', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
          {['all', 'active', 'closed'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              style={{ padding: '7px 14px', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 13,
                background: filter === f ? 'var(--primary)' : 'transparent',
                color: filter === f ? '#fff' : 'var(--text-secondary)' }}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        {/* Type filter */}
        <select className="form-control" value={typeFilter} onChange={e => setTypeFilter(e.target.value)} style={{ width: 160 }}>
          <option value="all">All Types</option>
          <option value="course">Course</option>
          <option value="instructor">Instructor</option>
          <option value="institution">Institution</option>
        </select>

        {/* View mode toggle */}
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 4, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: 4 }}>
          <button onClick={() => setViewMode('table')}
            className={`btn btn-sm ${viewMode === 'table' ? 'btn-primary' : 'btn-ghost'}`}>
            ☰ Table
          </button>
          <button onClick={() => setViewMode('cards')}
            className={`btn btn-sm ${viewMode === 'cards' ? 'btn-primary' : 'btn-ghost'}`}>
            ⊞ Cards
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>No forms found</h3>
            <p>Try changing the filters or create a new form</p>
          </div>
        </div>
      ) : viewMode === 'table' ? (
        <div className="card" style={{ padding: 0 }}>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Form Title</th>
                  <th>Type</th>
                  <th>Target</th>
                  <th>Qs</th>
                  <th>Responses</th>
                  <th>Deadline</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(form => (
                  <tr key={form.id}>
                    <td>
                      <div style={{ fontWeight: 600, maxWidth: 240 }}>{form.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Created {form.createdAt}</div>
                    </td>
                    <td><span className={`badge ${typeColor[form.type]}`}>{typeLabel[form.type]}</span></td>
                    <td style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{getTargetName(form)}</td>
                    <td style={{ fontWeight: 600, textAlign: 'center' }}>{form.questions.length}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ fontWeight: 600 }}>{getResponseCount(form.id)}</span>
                        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>response{getResponseCount(form.id) !== 1 ? 's' : ''}</span>
                      </div>
                    </td>
                    <td style={{ fontSize: 13, color: new Date(form.deadline) < new Date() ? 'var(--danger)' : 'var(--text-secondary)' }}>
                      {form.deadline}
                    </td>
                    <td>
                      <span className={`badge ${form.isActive ? 'badge-success' : 'badge-gray'}`}>
                        {form.isActive ? '● Active' : '● Closed'}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 4 }}>
                        <button className={`btn btn-sm ${form.isActive ? 'btn-warning' : 'btn-success'}`}
                          onClick={() => handleToggle(form)} title={form.isActive ? 'Close' : 'Activate'}>
                          {form.isActive ? '⏸' : '▶'}
                        </button>
                        <button className="btn btn-sm btn-secondary"
                          onClick={() => navigate('/admin/analytics', { state: { formId: form.id } })} title="Analytics">
                          📊
                        </button>
                        <button className="btn btn-sm btn-secondary"
                          onClick={() => handleDuplicate(form)} title="Duplicate">
                          📋
                        </button>
                        <button className="btn btn-sm btn-danger"
                          onClick={() => setDeleteConfirm(form.id)} title="Delete">
                          🗑
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Card view */
        <div className="grid-auto">
          {filtered.map(form => (
            <div key={form.id} className="feedback-form-card">
              <div className={`form-type-bar ${form.type}`} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                <span className={`badge ${typeColor[form.type]}`}>{typeLabel[form.type]}</span>
                <span className={`badge ${form.isActive ? 'badge-success' : 'badge-gray'}`}>
                  {form.isActive ? '● Active' : '● Closed'}
                </span>
              </div>
              <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{form.title}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12 }}>
                {getTargetName(form)} · {form.questions.length} questions · {getResponseCount(form.id)} responses
              </div>
              <div style={{ fontSize: 12, color: new Date(form.deadline) < new Date() ? 'var(--danger)' : 'var(--text-muted)', marginBottom: 14 }}>
                📅 Deadline: {form.deadline}
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <button className={`btn btn-sm ${form.isActive ? 'btn-warning' : 'btn-success'}`} onClick={() => handleToggle(form)}>
                  {form.isActive ? '⏸ Close' : '▶ Activate'}
                </button>
                <button className="btn btn-sm btn-secondary" onClick={() => navigate('/admin/analytics', { state: { formId: form.id } })}>📊 Analytics</button>
                <button className="btn btn-sm btn-secondary" onClick={() => handleDuplicate(form)}>📋 Duplicate</button>
                <button className="btn btn-sm btn-danger"   onClick={() => setDeleteConfirm(form.id)}>🗑</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Modal */}
      {deleteConfirm && (
        <div className="modal-overlay">
          <div className="modal">
            <div style={{ fontSize: 40, textAlign: 'center', marginBottom: 12 }}>⚠️</div>
            <div className="modal-title" style={{ textAlign: 'center' }}>Delete Form?</div>
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', fontSize: 14 }}>
              This will permanently delete the form and all its responses. This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={() => setDeleteConfirm(null)}>Cancel</button>
              <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


export default function ManageForms() {
  const { forms, responses, courses, instructors, deleteForm, toggleFormStatus } = useFeedback();
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const getTargetName = (form) => {
    if (form.type === 'course') return courses.find(c => c.id === form.targetId)?.name || 'Unknown Course';
    if (form.type === 'instructor') return instructors.find(i => i.id === form.targetId)?.name || 'Unknown Instructor';
    return 'All Students';
  };

  const getResponseCount = (formId) => responses.filter(r => r.formId === formId).length;

  const filtered = forms.filter(f => {
    const statusOk = filter === 'all' || (filter === 'active' ? f.isActive : !f.isActive);
    const typeOk = typeFilter === 'all' || f.type === typeFilter;
    return statusOk && typeOk;
  });

  const typeColor = { course: 'badge-purple', instructor: 'badge-success', institution: 'badge-warning' };
  const typeLabel = { course: 'Course', instructor: 'Instructor', institution: 'Institution' };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div>
          <div className="page-title">Feedback Forms</div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>
            {forms.length} total · {forms.filter(f => f.isActive).length} active
          </div>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/admin/create-form')}>+ Create Form</button>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
          {['all', 'active', 'closed'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: '7px 14px', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 13,
                background: filter === f ? 'var(--primary)' : 'transparent',
                color: filter === f ? '#fff' : 'var(--text-secondary)',
              }}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <select className="form-control" value={typeFilter} onChange={e => setTypeFilter(e.target.value)} style={{ width: 160 }}>
          <option value="all">All Types</option>
          <option value="course">Course</option>
          <option value="instructor">Instructor</option>
          <option value="institution">Institution</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>No forms found</h3>
            <p>Try changing the filters or create a new form</p>
          </div>
        </div>
      ) : (
        <div className="card" style={{ padding: 0 }}>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Form Title</th>
                  <th>Type</th>
                  <th>Target</th>
                  <th>Questions</th>
                  <th>Responses</th>
                  <th>Deadline</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(form => (
                  <tr key={form.id}>
                    <td>
                      <div style={{ fontWeight: 600, maxWidth: 240 }}>{form.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Created {form.createdAt}</div>
                    </td>
                    <td><span className={`badge ${typeColor[form.type]}`}>{typeLabel[form.type]}</span></td>
                    <td style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{getTargetName(form)}</td>
                    <td style={{ fontWeight: 600, textAlign: 'center' }}>{form.questions.length}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ fontWeight: 600 }}>{getResponseCount(form.id)}</span>
                        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>response{getResponseCount(form.id) !== 1 ? 's' : ''}</span>
                      </div>
                    </td>
                    <td style={{ fontSize: 13, color: new Date(form.deadline) < new Date() ? 'var(--danger)' : 'var(--text-secondary)' }}>
                      {form.deadline}
                    </td>
                    <td>
                      <span className={`badge ${form.isActive ? 'badge-success' : 'badge-gray'}`}>
                        {form.isActive ? '● Active' : '● Closed'}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          className={`btn btn-sm ${form.isActive ? 'btn-warning' : 'btn-success'}`}
                          onClick={() => toggleFormStatus(form.id)}
                          title={form.isActive ? 'Close form' : 'Activate form'}
                        >
                          {form.isActive ? '⏸' : '▶'}
                        </button>
                        <button
                          className="btn btn-sm btn-secondary"
                          onClick={() => navigate('/admin/analytics', { state: { formId: form.id } })}
                          title="View analytics"
                        >
                          📊
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => setDeleteConfirm(form.id)}
                          title="Delete form"
                        >
                          🗑
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {deleteConfirm && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,.5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200
        }}>
          <div className="card" style={{ width: 400, maxWidth: '90vw' }}>
            <div style={{ fontSize: 40, textAlign: 'center', marginBottom: 12 }}>⚠️</div>
            <div style={{ fontSize: 18, fontWeight: 700, textAlign: 'center', marginBottom: 8 }}>Delete Form?</div>
            <div style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: 20 }}>
              This will permanently delete the form and all its responses. This action cannot be undone.
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setDeleteConfirm(null)}>Cancel</button>
              <button
                className="btn btn-danger" style={{ flex: 1 }}
                onClick={() => { deleteForm(deleteConfirm); setDeleteConfirm(null); }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
