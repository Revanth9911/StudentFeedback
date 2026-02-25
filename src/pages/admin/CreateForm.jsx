import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFeedback } from '../../context/FeedbackContext';

const QUESTION_TYPES = [
  { value: 'rating', label: '⭐ Rating (1–5 stars)' },
  { value: 'text', label: '💬 Text Response' },
];

const DEFAULT_QUESTIONS = {
  course: [
    { id: 1, text: 'How would you rate the overall course quality?', type: 'rating', required: true },
    { id: 2, text: 'Rate the clarity of course objectives.', type: 'rating', required: true },
    { id: 3, text: 'What improvements would you suggest?', type: 'text', required: false },
  ],
  instructor: [
    { id: 1, text: "Rate the instructor's knowledge of the subject.", type: 'rating', required: true },
    { id: 2, text: 'How effectively did the instructor explain concepts?', type: 'rating', required: true },
    { id: 3, text: 'Additional comments about the instructor:', type: 'text', required: false },
  ],
  institution: [
    { id: 1, text: 'Rate the quality of library facilities.', type: 'rating', required: true },
    { id: 2, text: 'How would you rate the campus infrastructure?', type: 'rating', required: true },
    { id: 3, text: 'Suggestions for improving institutional services:', type: 'text', required: false },
  ],
};

export default function CreateForm() {
  const { createForm, courses, instructors } = useFeedback();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '', description: '', type: 'course', targetId: null, deadline: '',
  });
  const [questions, setQuestions] = useState([]);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleTypeChange = (type) => {
    setFormData(f => ({ ...f, type, targetId: null }));
    setQuestions(DEFAULT_QUESTIONS[type].map((q, i) => ({ ...q, id: i + 1 })));
  };

  const validateStep1 = () => {
    const e = {};
    if (!formData.title.trim()) e.title = 'Title is required.';
    if (!formData.deadline) e.deadline = 'Deadline is required.';
    if (formData.type !== 'institution' && !formData.targetId) e.targetId = 'Please select a target.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const addQuestion = () => {
    setQuestions(qs => [...qs, { id: Date.now(), text: '', type: 'rating', required: false }]);
  };

  const removeQuestion = (id) => {
    setQuestions(qs => qs.filter(q => q.id !== id));
  };

  const updateQuestion = (id, field, value) => {
    setQuestions(qs => qs.map(q => q.id === id ? { ...q, [field]: value } : q));
  };

  const handleSubmit = () => {
    const emptyQ = questions.find(q => !q.text.trim());
    if (emptyQ) { alert('Please fill in all question texts.'); return; }
    if (questions.length === 0) { alert('Add at least one question.'); return; }
    createForm({ ...formData, targetId: formData.targetId ? Number(formData.targetId) : null, questions });
    setSuccess(true);
  };

  if (success) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 20px' }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>🎉</div>
        <div style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>Form Created Successfully!</div>
        <div style={{ color: 'var(--text-muted)', marginBottom: 32 }}>Your feedback form is now live and ready for students.</div>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <button className="btn btn-primary" onClick={() => navigate('/admin/forms')}>View All Forms</button>
          <button className="btn btn-secondary" onClick={() => { setSuccess(false); setStep(1); setFormData({ title: '', description: '', type: 'course', targetId: null, deadline: '' }); setQuestions([]); }}>Create Another</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Step Indicator */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 28, alignItems: 'center' }}>
        {['Form Details', 'Add Questions', 'Review & Publish'].map((s, i) => (
          <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {i > 0 && <div style={{ width: 32, height: 2, background: step > i ? 'var(--primary)' : 'var(--border)' }} />}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 6,
              color: step === i + 1 ? 'var(--primary)' : step > i + 1 ? 'var(--success)' : 'var(--text-muted)',
              fontWeight: step === i + 1 ? 700 : 500, fontSize: 14,
            }}>
              <div style={{
                width: 26, height: 26, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700,
                background: step === i + 1 ? 'var(--primary)' : step > i + 1 ? 'var(--success)' : 'var(--border)',
                color: step >= i + 1 ? '#fff' : 'var(--text-muted)',
              }}>
                {step > i + 1 ? '✓' : i + 1}
              </div>
              {s}
            </div>
          </div>
        ))}
      </div>

      {/* Step 1: Form Details */}
      {step === 1 && (
        <div className="card">
          <div className="card-title" style={{ marginBottom: 20 }}>Form Details</div>

          <div className="form-group">
            <label className="form-label">Form Type <span className="required">*</span></label>
            <div style={{ display: 'flex', gap: 10 }}>
              {[
                { value: 'course', label: '📚 Course', color: 'var(--primary)' },
                { value: 'instructor', label: '👨‍🏫 Instructor', color: 'var(--success)' },
                { value: 'institution', label: '🏫 Institution', color: 'var(--warning)' },
              ].map(t => (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => handleTypeChange(t.value)}
                  style={{
                    flex: 1, padding: '12px 8px', border: `2px solid ${formData.type === t.value ? t.color : 'var(--border)'}`,
                    borderRadius: 10, background: formData.type === t.value ? t.color + '18' : 'var(--surface-2)',
                    cursor: 'pointer', fontWeight: 600, fontSize: 14,
                    color: formData.type === t.value ? t.color : 'var(--text-secondary)',
                    transition: 'all .18s',
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {formData.type !== 'institution' && (
            <div className="form-group">
              <label className="form-label">
                {formData.type === 'course' ? 'Select Course' : 'Select Instructor'} <span className="required">*</span>
              </label>
              <select
                className="form-control"
                value={formData.targetId || ''}
                onChange={e => setFormData(f => ({ ...f, targetId: e.target.value }))}
              >
                <option value="">-- Select {formData.type === 'course' ? 'a course' : 'an instructor'} --</option>
                {(formData.type === 'course' ? courses : instructors).map(item => (
                  <option key={item.id} value={item.id}>{item.name}{formData.type === 'course' ? ` (${item.code})` : ` · ${item.department}`}</option>
                ))}
              </select>
              {errors.targetId && <div className="form-error">{errors.targetId}</div>}
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Form Title <span className="required">*</span></label>
            <input
              className="form-control"
              placeholder={`e.g. ${formData.type === 'course' ? 'Course Evaluation – Spring 2026' : formData.type === 'instructor' ? 'Instructor Evaluation – Dr. Smith' : 'Campus Services Feedback'}`}
              value={formData.title}
              onChange={e => setFormData(f => ({ ...f, title: e.target.value }))}
            />
            {errors.title && <div className="form-error">{errors.title}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              placeholder="Brief description of what this form evaluates..."
              rows={3}
              value={formData.description}
              onChange={e => setFormData(f => ({ ...f, description: e.target.value }))}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Deadline <span className="required">*</span></label>
            <input
              className="form-control"
              type="date"
              min={new Date().toISOString().split('T')[0]}
              value={formData.deadline}
              onChange={e => setFormData(f => ({ ...f, deadline: e.target.value }))}
            />
            {errors.deadline && <div className="form-error">{errors.deadline}</div>}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 8 }}>
            <button className="btn btn-secondary" onClick={() => navigate('/admin/forms')}>Cancel</button>
            <button className="btn btn-primary" onClick={() => { if (validateStep1()) { if (questions.length === 0) setQuestions(DEFAULT_QUESTIONS[formData.type].map((q, i) => ({ ...q, id: i + 1 }))); setStep(2); } }}>
              Next: Add Questions →
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Add Questions */}
      {step === 2 && (
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Questions ({questions.length})</div>
              <div className="card-subtitle">Design your evaluation questions</div>
            </div>
            <button className="btn btn-primary btn-sm" onClick={addQuestion}>+ Add Question</button>
          </div>

          {questions.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">❓</div>
              <h3>No questions yet</h3>
              <p>Click "Add Question" to start building your form</p>
            </div>
          ) : (
            questions.map((q, idx) => (
              <div key={q.id} className="question-item">
                <div className="q-num">{idx + 1}</div>
                <div className="q-body">
                  <input
                    className="form-control"
                    placeholder="Type your question here..."
                    value={q.text}
                    onChange={e => updateQuestion(q.id, 'text', e.target.value)}
                    style={{ marginBottom: 8 }}
                  />
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                    <select
                      className="form-control"
                      value={q.type}
                      onChange={e => updateQuestion(q.id, 'type', e.target.value)}
                      style={{ width: 220 }}
                    >
                      {QUESTION_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                    </select>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', fontSize: 13, color: 'var(--text-secondary)' }}>
                      <input
                        type="checkbox"
                        checked={q.required}
                        onChange={e => updateQuestion(q.id, 'required', e.target.checked)}
                      />
                      Required
                    </label>
                  </div>
                </div>
                <button
                  className="btn btn-icon"
                  onClick={() => removeQuestion(q.id)}
                  style={{ color: 'var(--danger)', background: 'var(--danger-light)', flexShrink: 0 }}
                  title="Remove question"
                >
                  🗑
                </button>
              </div>
            ))
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, marginTop: 20 }}>
            <button className="btn btn-secondary" onClick={() => setStep(1)}>← Back</button>
            <button className="btn btn-primary" onClick={() => setStep(3)} disabled={questions.length === 0}>
              Next: Review →
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Review */}
      {step === 3 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card">
            <div className="card-title" style={{ marginBottom: 16 }}>Form Summary</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {[
                { label: 'Title', value: formData.title },
                { label: 'Type', value: formData.type.charAt(0).toUpperCase() + formData.type.slice(1) },
                { label: 'Deadline', value: formData.deadline },
                { label: 'Questions', value: `${questions.length} question${questions.length !== 1 ? 's' : ''}` },
                { label: 'Description', value: formData.description || '(none)' },
              ].map(item => (
                <div key={item.label} style={{ padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 2 }}>{item.label.toUpperCase()}</div>
                  <div style={{ fontWeight: 600 }}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-title" style={{ marginBottom: 16 }}>Questions Preview</div>
            {questions.map((q, i) => (
              <div key={q.id} style={{ padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <span style={{ fontWeight: 700, color: 'var(--primary)', minWidth: 20 }}>{i + 1}.</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, marginBottom: 4 }}>{q.text}</div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <span className="badge badge-info">{q.type === 'rating' ? '⭐ Rating' : '💬 Text'}</span>
                      {q.required && <span className="badge badge-danger">Required</span>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
            <button className="btn btn-secondary" onClick={() => setStep(2)}>← Edit Questions</button>
            <button className="btn btn-success btn-lg" onClick={handleSubmit}>
              🚀 Publish Form
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
