import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('admin');
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const DEMOS = {
    admin: { email: 'admin@edu.com', password: 'admin123' },
    student: { email: 'riya@student.com', password: 'student123' },
  };

  const handleTabChange = (t) => {
    setTab(t);
    setError('');
    setForm(DEMOS[t]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.email || !form.password) { setError('Please enter email and password.'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 400));
    const result = login(form.email, form.password);
    setLoading(false);
    if (result.success) {
      navigate(result.role === 'admin' ? '/admin/dashboard' : '/student/dashboard', { replace: true });
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <div style={{ fontSize: 64, marginBottom: 20 }}>🎓</div>
        <h1>EduFeedback System</h1>
        <p>
          A comprehensive platform for collecting and analyzing student feedback on
          courses, instructors, and institutional services — driving continuous
          improvement in education.
        </p>
        <div style={{ marginTop: 40, display: 'flex', gap: 24, flexWrap: 'wrap', justifyContent: 'center' }}>
          {[
            { icon: '📝', label: 'Smart Forms' },
            { icon: '📊', label: 'Rich Analytics' },
            { icon: '🔒', label: 'Secure Access' },
            { icon: '📈', label: 'Insights' },
          ].map(f => (
            <div key={f.label} style={{ textAlign: 'center', opacity: .9 }}>
              <div style={{ fontSize: 28 }}>{f.icon}</div>
              <div style={{ fontSize: 13, marginTop: 4 }}>{f.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="login-right">
        <div className="login-box">
          <div style={{ fontSize: 36, marginBottom: 8 }}>👋</div>
          <div className="login-box-title">Welcome back</div>
          <div className="login-box-sub">Sign in to continue to EduFeedback</div>

          <div className="login-tabs">
            <button className={`login-tab${tab === 'admin' ? ' active' : ''}`} onClick={() => handleTabChange('admin')}>
              🏫 Admin / Teacher
            </button>
            <button className={`login-tab${tab === 'student' ? ' active' : ''}`} onClick={() => handleTabChange('student')}>
              🎓 Student
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {error && (
              <div className="alert alert-error">
                <span>⚠️</span> {error}
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Email Address <span className="required">*</span></label>
              <input
                className="form-control"
                type="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password <span className="required">*</span></label>
              <input
                className="form-control"
                type="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 8 }} disabled={loading}>
              {loading ? '⏳ Signing in…' : `Sign in as ${tab === 'admin' ? 'Admin' : 'Student'}`}
            </button>
          </form>

          <div className="login-demo">
            <p>Demo Credentials ({tab}):</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div>Email: <code>{DEMOS[tab].email}</code></div>
              <div>Password: <code>{DEMOS[tab].password}</code></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
