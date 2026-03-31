import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend,
  LineChart, Line,
} from 'recharts';
import { useFeedback } from '../../context/FeedbackContext';
import StarRating from '../../components/common/StarRating';
import AdvancedAnalytics from '../../components/common/AdvancedAnalytics';
import ResponseFilter from '../../components/common/ResponseFilter';
import ResponseInsights from '../../components/common/ResponseInsights';

const COLORS = ['#4f46e5', '#059669', '#d97706', '#dc2626', '#7c3aed'];

export default function FeedbackAnalysis() {
  const { forms, courses, instructors, getFormResponses, getAverageRatings, getTextResponses, getRatingDistribution, getOverallStats } = useFeedback();
  const location = useLocation();
  const [selectedFormId, setSelectedFormId] = useState(location.state?.formId || (forms[0]?.id ?? null));

  const selectedForm = forms.find(f => f.id === selectedFormId);
  const formResponses = selectedFormId ? getFormResponses(selectedFormId) : [];
  const avgRatings = selectedFormId ? getAverageRatings(selectedFormId) : [];
  const textResponses = selectedFormId ? getTextResponses(selectedFormId) : [];
  const stats = getOverallStats();

  const getTargetName = (form) => {
    if (!form) return '';
    if (form.type === 'course') return courses.find(c => c.id === form.targetId)?.name;
    if (form.type === 'instructor') return instructors.find(i => i.id === form.targetId)?.name;
    return 'All Services';
  };

  const radarData = avgRatings.map(q => ({
    subject: q.text.length > 30 ? q.text.slice(0, 30) + '…' : q.text,
    value: q.avg,
    fullMark: 5,
  }));

  const barData = avgRatings.map((q, i) => ({
    name: `Q${i + 1}`,
    avg: q.avg,
    fullQuestion: q.text,
  }));

  const typeColor = { course: '#4f46e5', instructor: '#059669', institution: '#d97706' };
  const typeLabel = { course: 'Course', instructor: 'Instructor', institution: 'Institution' };

  const exportCSV = () => {
    if (!selectedForm || formResponses.length === 0) return;
    const ratingQs = selectedForm.questions.filter(q => q.type === 'rating');
    const textQs = selectedForm.questions.filter(q => q.type === 'text');
    const headers = ['Response #', 'Submitted At', ...ratingQs.map(q => q.text), ...textQs.map(q => q.text)];
    const rows = formResponses.map((r, i) => [
      i + 1,
      r.submittedAt,
      ...ratingQs.map(q => r.answers.find(a => a.qId === q.id)?.value ?? ''),
      ...textQs.map(q => `"${(r.answers.find(a => a.qId === q.id)?.value ?? '').toString().replace(/"/g, '""')}"`),
    ]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedForm.title.replace(/\s+/g, '_')}_responses.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Response trend (mock daily distribution)
  const trendData = formResponses.reduce((acc, r) => {
    const existing = acc.find(d => d.date === r.submittedAt);
    if (existing) existing.count++;
    else acc.push({ date: r.submittedAt, count: 1 });
    return acc;
  }, []).sort((a, b) => new Date(a.date) - new Date(b.date));

  // Distribution for first rating question
  const firstRatingQ = selectedForm?.questions.find(q => q.type === 'rating');
  const ratingDist = firstRatingQ ? getRatingDistribution(selectedFormId, firstRatingQ.id) : [];
  const totalRatings = ratingDist.reduce((s, d) => s + d.count, 0);

  return (
    <div>
      {/* Header + Form Selector */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <div className="page-title">Analytics & Insights</div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>
            Analyze feedback responses and identify trends
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <div style={{ minWidth: 280 }}>
            <label className="form-label">Select Feedback Form</label>
            <select
              className="form-control"
              value={selectedFormId || ''}
              onChange={e => setSelectedFormId(Number(e.target.value))}
            >
              {forms.map(f => (
                <option key={f.id} value={f.id}>{f.title}</option>
              ))}
            </select>
          </div>
          <button
            className="btn btn-success"
            onClick={exportCSV}
            disabled={!selectedForm || formResponses.length === 0}
            title="Export responses as CSV"
          >
            ⬇ Export CSV
          </button>
        </div>
      </div>

      {/* Global Stats */}
      <div className="stats-grid" style={{ marginBottom: 24 }}>
        <div className="stat-card blue">
          <div className="stat-icon blue">📋</div>
          <div><div className="stat-value">{stats.totalForms}</div><div className="stat-label">Total Forms</div></div>
        </div>
        <div className="stat-card orange">
          <div className="stat-icon orange">📨</div>
          <div><div className="stat-value">{stats.totalResponses}</div><div className="stat-label">Total Responses</div></div>
        </div>
        <div className="stat-card purple">
          <div className="stat-icon purple">⭐</div>
          <div><div className="stat-value">{stats.avgRating}</div><div className="stat-label">Overall Avg Rating</div></div>
        </div>
        {selectedForm && (
          <div className="stat-card green">
            <div className="stat-icon green">📝</div>
            <div><div className="stat-value">{formResponses.length}</div><div className="stat-label">Responses (this form)</div></div>
          </div>
        )}
      </div>

      {!selectedForm ? (
        <div className="card"><div className="empty-state"><div className="empty-icon">📊</div><h3>Select a form to view analytics</h3></div></div>
      ) : (
        <>
          {/* Form Info Banner */}
          <div className="card" style={{ marginBottom: 20, background: `${typeColor[selectedForm.type]}10`, borderColor: typeColor[selectedForm.type] + '40' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 17 }}>{selectedForm.title}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 2 }}>{selectedForm.description}</div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <span className="badge" style={{ background: typeColor[selectedForm.type] + '20', color: typeColor[selectedForm.type] }}>
                  {typeLabel[selectedForm.type]}
                </span>
                <span className="badge badge-gray">Target: {getTargetName(selectedForm)}</span>
                <span className={`badge ${selectedForm.isActive ? 'badge-success' : 'badge-gray'}`}>
                  {selectedForm.isActive ? '● Active' : '● Closed'}
                </span>
              </div>
            </div>
          </div>

          {formResponses.length === 0 ? (
            <div className="card">
              <div className="empty-state">
                <div className="empty-icon">📭</div>
                <h3>No responses yet</h3>
                <p>Students haven't submitted feedback for this form yet.</p>
              </div>
            </div>
          ) : (
            <>
              {/* Charts Row 1 */}
              <div className="grid-2" style={{ marginBottom: 20 }}>
                {/* Radar Chart */}
                <div className="card">
                  <div className="card-title" style={{ marginBottom: 16 }}>Performance Radar</div>
                  {radarData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={280}>
                      <RadarChart data={radarData}>
                        <PolarGrid stroke="#e2e8f0" />
                        <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#64748b' }} />
                        <PolarRadiusAxis angle={90} domain={[0, 5]} tick={{ fontSize: 10 }} />
                        <Radar name="Avg Rating" dataKey="value" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.25} strokeWidth={2} />
                        <Tooltip formatter={(v) => [v.toFixed(2), 'Avg Rating']} />
                      </RadarChart>
                    </ResponsiveContainer>
                  ) : <div className="empty-state"><p>No rating questions</p></div>}
                </div>

                {/* Bar Chart */}
                <div className="card">
                  <div className="card-title" style={{ marginBottom: 16 }}>Average Ratings per Question</div>
                  {barData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={280}>
                      <BarChart data={barData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                        <YAxis domain={[0, 5]} tick={{ fontSize: 11 }} />
                        <Tooltip
                          formatter={(v) => [v.toFixed(2), 'Avg Rating']}
                          labelFormatter={(label, payload) => payload?.[0]?.payload?.fullQuestion || label}
                        />
                        <Bar dataKey="avg" fill="#4f46e5" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : <div className="empty-state"><p>No rating questions</p></div>}
                </div>
              </div>

              {/* Charts Row 2 */}
              <div className="grid-2" style={{ marginBottom: 20 }}>
                {/* First question Rating Distribution */}
                <div className="card">
                  <div className="card-title" style={{ marginBottom: 4 }}>Rating Distribution</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 14 }}>
                    {firstRatingQ?.text || 'No rating question'}
                  </div>
                  {ratingDist.map(d => (
                    <div key={d.star} className="rating-bar-row">
                      <div className="rating-bar-label">{d.star}★</div>
                      <div className="rating-bar-wrap">
                        <div
                          className={`rating-bar-fill star-${d.star}`}
                          style={{ width: totalRatings ? `${(d.count / totalRatings) * 100}%` : '0%' }}
                        />
                      </div>
                      <div className="rating-bar-count">{d.count}</div>
                    </div>
                  ))}
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border)', fontSize: 13 }}>
                    <span style={{ color: 'var(--text-muted)' }}>Total ratings: {totalRatings}</span>
                    <span style={{ fontWeight: 700 }}>
                      Avg: {totalRatings ? (ratingDist.reduce((s, d) => s + d.star * d.count, 0) / totalRatings).toFixed(2) : '—'} / 5
                    </span>
                  </div>
                </div>

                {/* Submission Trend */}
                <div className="card">
                  <div className="card-title" style={{ marginBottom: 16 }}>Submission Trend</div>
                  {trendData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={240}>
                      <LineChart data={trendData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                        <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                        <Tooltip />
                        <Line type="monotone" dataKey="count" stroke="#4f46e5" strokeWidth={2} dot={{ r: 4 }} name="Submissions" />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : <div className="empty-state"><p>No trend data</p></div>}
                </div>
              </div>

              {/* Detailed Question Analysis */}
              <div className="card" style={{ marginBottom: 20 }}>
                <div className="card-title" style={{ marginBottom: 16 }}>Detailed Question Analysis</div>
                {avgRatings.map((q, i) => (
                  <div key={q.id} style={{ padding: '14px 0', borderBottom: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
                      <div style={{ flex: 1 }}>
                        <span style={{ fontWeight: 700, color: 'var(--primary)', marginRight: 6 }}>Q{i + 1}.</span>
                        <span style={{ fontWeight: 600 }}>{q.text}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <StarRating value={Math.round(q.avg)} readonly size="sm" />
                        <span style={{ fontWeight: 700, fontSize: 16 }}>{q.avg}/5</span>
                        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>({q.count} ratings)</span>
                      </div>
                    </div>
                    <div className="progress-bar-wrap">
                      <div
                        className="progress-bar-fill"
                        style={{
                          width: `${(q.avg / 5) * 100}%`,
                          background: q.avg >= 4 ? 'var(--success)' : q.avg >= 3 ? '#eab308' : 'var(--danger)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Text Responses */}
              {textResponses.some(t => t.responses.length > 0) && (
                <div className="card">
                  <div className="card-title" style={{ marginBottom: 16 }}>Student Comments</div>
                  {textResponses.map(q => q.responses.length > 0 && (
                    <div key={q.id} style={{ marginBottom: 20 }}>
                      <div style={{ fontWeight: 700, marginBottom: 10, color: 'var(--text-secondary)', fontSize: 13 }}>
                        💬 {q.text}
                      </div>
                      {q.responses.map((resp, i) => (
                        <div key={i} style={{
                          padding: '10px 14px',
                          background: 'var(--surface-2)',
                          borderLeft: '3px solid var(--primary)',
                          borderRadius: '0 6px 6px 0',
                          marginBottom: 8,
                          fontSize: 14,
                          color: 'var(--text-secondary)',
                        }}>
                          "{resp}"
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              )}

              {/* Advanced Analytics Section */}
              <div style={{ marginTop: 28, marginBottom: 20 }}>
                <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 16, color: 'var(--text-primary)' }}>
                  📊 Advanced Analytics & Insights
                </div>
                <AdvancedAnalytics formId={selectedFormId} />
              </div>

              {/* Response Insights Section */}
              <div style={{ marginBottom: 20 }}>
                <ResponseInsights formId={selectedFormId} />
              </div>

              {/* Response Filter & Export Section */}
              <div style={{ marginBottom: 20 }}>
                <ResponseFilter formId={selectedFormId} />
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
