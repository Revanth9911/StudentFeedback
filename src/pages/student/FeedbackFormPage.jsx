import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useFeedback } from '../../context/FeedbackContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import StarRating from '../../components/common/StarRating';

export default function FeedbackFormPage() {
  const { formId } = useParams();
  const { forms, courses, instructors, submitResponse, hasStudentResponded } = useFeedback();
  const { currentUser } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const form = forms.find(f => f.id === Number(formId));
  const [answers, setAnswers] = useState({});
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);

  if (!form) {
    return (
      <div className="card">
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h3>Form Not Found</h3>
          <p>The feedback form you're looking for doesn't exist.</p>
          <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => navigate('/student/forms')}>Back to Forms</button>
        </div>
      </div>
    );
  }

  if (!form.isActive) {
    return (
      <div className="card">
        <div className="empty-state">
          <div className="empty-icon">🔒</div>
          <h3>Form Closed</h3>
          <p>This feedback form is no longer accepting responses.</p>
          <button className="btn btn-secondary" style={{ marginTop: 16 }} onClick={() => navigate('/student/forms')}>Back to Forms</button>
        </div>
      </div>
    );
  }

  if (hasStudentResponded(form.id, currentUser.id)) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '60px 40px' }}>
        <div style={{ fontSize: 56, marginBottom: 12 }}>✅</div>
        <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>Already Submitted</div>
        <div style={{ color: 'var(--text-muted)', marginBottom: 24 }}>You've already submitted feedback for this form.</div>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <button className="btn btn-secondary" onClick={() => navigate('/student/forms')}>Back to Forms</button>
          <button className="btn btn-primary" onClick={() => navigate('/student/results')}>View Results</button>
        </div>
      </div>
    );
  }

  const getTargetName = () => {
    if (form.type === 'course') return courses.find(c => c.id === form.targetId)?.name;
    if (form.type === 'instructor') return instructors.find(i => i.id === form.targetId)?.name;
    return 'Institutional Services';
  };

  const setAnswer = (qId, value) => {
    setAnswers(a => ({ ...a, [qId]: value }));
    setErrors(e => ({ ...e, [qId]: null }));
  };

  const validateAll = () => {
    const e = {};
    form.questions.forEach(q => {
      if (q.required && (answers[q.id] === undefined || answers[q.id] === '')) {
        e[q.id] = 'This question is required.';
      }
    });
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validateAll()) {
      // Find first question with error and scroll to it
      const firstErrorQ = form.questions.findIndex(q => errors[q.id] || (q.required && !answers[q.id]));
      if (firstErrorQ >= 0) setCurrentQ(firstErrorQ);
      return;
    }
    const formatted = form.questions.map(q => ({ qId: q.id, value: answers[q.id] ?? '' }));
    submitResponse(form.id, currentUser.id, formatted);
    toast.success('Thank you! 🎉', 'Your feedback has been submitted successfully.');
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 20px' }}>
        <div style={{ fontSize: 72, marginBottom: 16 }}>🎉</div>
        <div style={{ fontSize: 26, fontWeight: 800, marginBottom: 8 }}>Thank You for Your Feedback!</div>
        <div style={{ color: 'var(--text-muted)', fontSize: 16, maxWidth: 400, margin: '0 auto 32px' }}>
          Your response has been recorded. Your feedback helps improve the educational experience for everyone.
        </div>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <button className="btn btn-secondary btn-lg" onClick={() => navigate('/student/forms')}>Back to Forms</button>
          <button className="btn btn-primary btn-lg" onClick={() => navigate('/student/results')}>View Results</button>
        </div>
      </div>
    );
  }

  const progress = (Object.keys(answers).length / form.questions.length) * 100;
  const typeColor = { course: '#4f46e5', instructor: '#059669', institution: '#d97706' };

  return (
    <div style={{ maxWidth: 700, margin: '0 auto' }}>
      {/* Form Header */}
      <div className="card" style={{ marginBottom: 20, borderTop: `4px solid ${typeColor[form.type]}` }}>
        <div style={{ fontWeight: 800, fontSize: 20, marginBottom: 6 }}>{form.title}</div>
        {form.description && <div style={{ color: 'var(--text-muted)', marginBottom: 12 }}>{form.description}</div>}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
          <span className="badge badge-gray">📌 {getTargetName()}</span>
          <span className="badge badge-gray">❓ {form.questions.length} questions</span>
          <span className="badge badge-gray">📅 Due: {form.deadline}</span>
        </div>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>
            <span>Progress</span>
            <span>{Object.keys(answers).length} / {form.questions.length} answered</span>
          </div>
          <div className="progress-bar-wrap">
            <div className="progress-bar-fill" style={{ width: `${progress}%`, background: typeColor[form.type] }} />
          </div>
        </div>
      </div>

      {/* Questions */}
      {form.questions.map((q, idx) => (
        <div
          key={q.id}
          className="card"
          style={{
            marginBottom: 16,
            borderLeft: errors[q.id] ? '4px solid var(--danger)' : idx === currentQ ? `4px solid ${typeColor[form.type]}` : '4px solid transparent',
            transition: 'border-color .2s',
          }}
          onClick={() => setCurrentQ(idx)}
        >
          <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
            <div style={{
              width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
              background: answers[q.id] !== undefined ? 'var(--success)' : 'var(--primary-light)',
              color: answers[q.id] !== undefined ? '#fff' : 'var(--primary)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 12, fontWeight: 700,
            }}>
              {answers[q.id] !== undefined ? '✓' : idx + 1}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 2 }}>
                {q.text}
              </div>
              {q.required && <span style={{ fontSize: 11, color: 'var(--danger)', fontWeight: 600 }}>Required</span>}
            </div>
          </div>

          {q.type === 'rating' ? (
            <div>
              <StarRating value={answers[q.id] || 0} onChange={v => setAnswer(q.id, v)} />
              {answers[q.id] && (
                <div style={{ marginTop: 8, fontSize: 13, color: 'var(--text-secondary)', fontWeight: 600 }}>
                  {['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][answers[q.id]]} ({answers[q.id]}/5)
                </div>
              )}
            </div>
          ) : (
            <textarea
              className="form-control"
              placeholder="Type your response here..."
              rows={3}
              value={answers[q.id] || ''}
              onChange={e => setAnswer(q.id, e.target.value)}
            />
          )}

          {errors[q.id] && <div className="form-error" style={{ marginTop: 8 }}>⚠ {errors[q.id]}</div>}
        </div>
      ))}

      {/* Submit */}
      <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', padding: '8px 0 40px' }}>
        <button className="btn btn-secondary" onClick={() => navigate('/student/forms')}>Cancel</button>
        <button className="btn btn-primary btn-lg" onClick={handleSubmit}>
          Submit Feedback 🚀
        </button>
      </div>
    </div>
  );
}
