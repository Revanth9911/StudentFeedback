import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const FEATURES = [
  { icon: '📝', label: 'Smart Evaluation Forms' },
  { icon: '📊', label: 'Rich Analytics & Charts' },
  { icon: '🔒', label: 'Secure Role-Based Access' },
];

export default function Login() {
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const noUsersYet = () => {
    try { return JSON.parse(localStorage.getItem('fbsys_registered_users') || '[]').length === 0; } catch { return true; }
  };
  const [mode, setMode] = useState(() => noUsersYet() ? 'signup' : 'signin');
  const [role, setRole] = useState('student'); // 'student' | 'admin'

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('fbsys_theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
  }, []);

  const resetFields = () => {
    setFullName(''); setRollNumber('');
    setPassword(''); setConfirmPassword('');
    setError(''); setSuccess('');
  };

  const switchMode = (m) => { setMode(m); resetFields(); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');

    if (mode === 'signup') {
      if (!fullName.trim()) { setError('Please enter your full name.'); return; }
      if (!email.trim()) { setError('Please enter your email address.'); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Please enter a valid email address.'); return; }
      if (role === 'student' && !rollNumber.trim()) { setError('Please enter your roll number.'); return; }
      if (password.length < 6) { setError('Password must be at least 6 characters.'); return; }
      if (password !== confirmPassword) { setError('Passwords do not match.'); return; }

      setLoading(true);
      await new Promise(r => setTimeout(r, 400));
      const result = register(fullName.trim(), email.trim(), password, role, rollNumber.trim());
      setLoading(false);

      if (result.success) {
        const savedEmail = email.trim();
        resetFields();
        setMode('signin');
        setEmail(savedEmail);
        setSuccess('Account created! Please sign in.');
      } else {
        setError(result.error);
      }
    } else {
      if (!email.trim()) { setError('Please enter your email address.'); return; }
      if (!password) { setError('Please enter your password.'); return; }

      setLoading(true);
      await new Promise(r => setTimeout(r, 400));
      const result = login(email.trim(), password);
      setLoading(false);

      if (result.success) {
        navigate(result.role === 'admin' ? '/admin/dashboard' : '/student/dashboard', { replace: true });
      } else {
        setError(result.error);
      }
    }
  };

  return (
    <div className="login-page">
      <div className="login-blob login-blob-1" />
      <div className="login-blob login-blob-2" />
      <div className="login-blob login-blob-3" />

      {/* Left hero panel */}
      <div className="login-left">
        <div className="login-left-badge">✨ Academic Year 2024–25</div>
        <h1>EduFeedback<br />System</h1>
        <p>
          A comprehensive platform for collecting and analyzing student feedback on
          courses, instructors, and institutional services — driving continuous
          improvement in education.
        </p>
        <div className="login-features">
          {FEATURES.map(f => (
            <div key={f.label} className="login-feature">
              <span className="login-feature-icon">{f.icon}</span>
              {f.label}
            </div>
          ))}
        </div>
      </div>

      {/* Right auth panel */}
      <div className="login-right">
        <div className="login-box">
          <div className="login-box-logo">F</div>
          <div className="login-box-title">
            {mode === 'signin' ? 'Welcome back' : 'Create account'}
          </div>
          <div className="login-box-sub">
            {mode === 'signin'
              ? 'Sign in to continue to EduFeedback'
              : 'Register with your real name and email'}
          </div>

          {/* Role toggle */}
          <div className="login-tabs">
            <button
              className={`login-tab${role === 'admin' ? ' active' : ''}`}
              onClick={() => { setRole('admin'); setError(''); }}
            >
              🏫 Admin / Teacher
            </button>
            <button
              className={`login-tab${role === 'student' ? ' active' : ''}`}
              onClick={() => { setRole('student'); setError(''); }}
            >
              🎓 Student
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {error && (
              <div className="alert alert-error">
                <span>⚠️</span> {error}
              </div>
            )}
            {success && (
              <div className="alert alert-success" style={{ background: 'var(--success-light, #d1fae5)', color: 'var(--success, #065f46)', borderRadius: 8, padding: '0.75rem 1rem', marginBottom: '1rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <span>✅</span> {success}
              </div>
            )}

            {mode === 'signup' && (
              <div className="form-group">
                <label className="form-label">Full Name <span className="required">*</span></label>
                <input
                  className="form-control"
                  type="text"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  autoFocus
                />
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Email Address <span className="required">*</span></label>
              <input
                className="form-control"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                autoFocus={mode === 'signin'}
              />
            </div>

            {mode === 'signup' && role === 'student' && (
              <div className="form-group">
                <label className="form-label">Roll Number <span className="required">*</span></label>
                <input
                  className="form-control"
                  type="text"
                  placeholder="e.g. 2400030781"
                  value={rollNumber}
                  onChange={e => setRollNumber(e.target.value)}
                />
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Password <span className="required">*</span></label>
              <div style={{ position: 'relative' }}>
                <input
                  className="form-control"
                  type={showPassword ? 'text' : 'password'}
                  placeholder={mode === 'signup' ? 'Create a password (min 6 chars)' : 'Enter your password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  style={{ paddingRight: '2.8rem' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(v => !v)}
                  style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', color: 'var(--text-secondary)', padding: 0 }}
                  tabIndex={-1}
                >{showPassword ? '🙈' : '👁️'}</button>
              </div>
            </div>

            {mode === 'signup' && (
              <div className="form-group">
                <label className="form-label">Confirm Password <span className="required">*</span></label>
                <div style={{ position: 'relative' }}>
                  <input
                    className="form-control"
                    type={showConfirm ? 'text' : 'password'}
                    placeholder="Re-enter your password"
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    style={{ paddingRight: '2.8rem' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(v => !v)}
                    style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', color: 'var(--text-secondary)', padding: 0 }}
                    tabIndex={-1}
                  >{showConfirm ? '🙈' : '👁️'}</button>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary btn-lg"
              style={{ width: '100%', marginTop: 8 }}
              disabled={loading}
            >
              {loading
                ? (mode === 'signin' ? '⏳ Signing in…' : '⏳ Creating account…')
                : (mode === 'signin' ? 'Sign In' : 'Create Account')}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            {mode === 'signin' ? (
              <>Don&apos;t have an account?{' '}
                <button onClick={() => switchMode('signup')} style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 600, cursor: 'pointer', padding: 0 }}>
                  Sign Up
                </button>
              </>
            ) : (
              <>Already have an account?{' '}
                <button onClick={() => switchMode('signin')} style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 600, cursor: 'pointer', padding: 0 }}>
                  Sign In
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
