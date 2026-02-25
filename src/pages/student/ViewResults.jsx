import { useState } from 'react';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { useFeedback } from '../../context/FeedbackContext';
import { useAuth } from '../../context/AuthContext';
import StarRating from '../../components/common/StarRating';

export default function ViewResults() {
  const { forms, courses, instructors, getFormResponses, getAverageRatings, getTextResponses, getRatingDistribution } = useFeedback();
  const { currentUser } = useAuth();
  const [selectedFormId, setSelectedFormId] = useState(forms[0]?.id ?? null);

  const formsWithResponses = forms.filter(f => getFormResponses(f.id).length > 0);
  const selectedForm = forms.find(f => f.id === selectedFormId);
  const formResponses = selectedFormId ? getFormResponses(selectedFormId) : [];
  const avgRatings = selectedFormId ? getAverageRatings(selectedFormId) : [];
  const textResponses = selectedFormId ? getTextResponses(selectedFormId) : [];

  const firstRatingQ = selectedForm?.questions.find(q => q.type === 'rating');
  const ratingDist = firstRatingQ ? getRatingDistribution(selectedFormId, firstRatingQ.id) : [];
  const totalRatingDist = ratingDist.reduce((s, d) => s + d.count, 0);

  const getTargetName = (form) => {
    if (!form) return '';
    if (form.type === 'course') return courses.find(c => c.id === form.targetId)?.name;
    if (form.type === 'instructor') return instructors.find(i => i.id === form.targetId)?.name;
    return 'Institutional Services';
  };

  const typeColor = { course: '#4f46e5', instructor: '#059669', institution: '#d97706' };
  const typeLabel = { course: 'Course', instructor: 'Instructor', institution: 'Institution' };

  const radarData = avgRatings.map(q => ({ subject: q.text.length > 28 ? q.text.slice(0, 28) + '…' : q.text, value: q.avg, fullMark: 5 }));
  const barData = avgRatings.map((q, i) => ({ name: `Q${i + 1}`, avg: q.avg, fullQuestion: q.text }));

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <div className="page-title">Aggregated Feedback Results</div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>
            View anonymized, aggregated feedback to understand course and instructor performance.
          </div>
        </div>
        <div style={{ minWidth: 280 }}>
          <label className="form-label">Select Form</label>
          <select
            className="form-control"
            value={selectedFormId || ''}
            onChange={e => setSelectedFormId(Number(e.target.value))}
          >
            {forms.map(f => (
              <option key={f.id} value={f.id}>{f.title} ({getFormResponses(f.id).length} responses)</option>
            ))}
          </select>
        </div>
      </div>

      {!selectedForm ? (
        <div className="card"><div className="empty-state"><div className="empty-icon">📊</div><h3>Select a form to view results</h3></div></div>
      ) : (
        <>
          {/* Form Banner */}
          <div className="card" style={{ marginBottom: 20, borderLeft: `4px solid ${typeColor[selectedForm.type]}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 18 }}>{selectedForm.title}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 4 }}>{getTargetName(selectedForm)}</div>
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <div className="stat-card" style={{ padding: '10px 16px', margin: 0 }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 22, fontWeight: 800 }}>{formResponses.length}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Responses</div>
                  </div>
                </div>
                <div className="stat-card" style={{ padding: '10px 16px', margin: 0 }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 22, fontWeight: 800 }}>
                      {avgRatings.length ? (avgRatings.reduce((s, q) => s + q.avg, 0) / avgRatings.length).toFixed(1) : '—'}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Overall Avg</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {formResponses.length === 0 ? (
            <div className="card">
              <div className="empty-state">
                <div className="empty-icon">📭</div>
                <h3>No responses yet</h3>
                <p>This form hasn't received any responses yet.</p>
              </div>
            </div>
          ) : (
            <>
              {/* Charts */}
              {avgRatings.length > 0 && (
                <div className="grid-2" style={{ marginBottom: 20 }}>
                  <div className="card">
                    <div className="card-title" style={{ marginBottom: 16 }}>Performance Overview</div>
                    <ResponsiveContainer width="100%" height={260}>
                      <RadarChart data={radarData}>
                        <PolarGrid stroke="#e2e8f0" />
                        <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#64748b' }} />
                        <PolarRadiusAxis angle={90} domain={[0, 5]} tick={{ fontSize: 10 }} />
                        <Radar name="Avg" dataKey="value" stroke={typeColor[selectedForm.type]} fill={typeColor[selectedForm.type]} fillOpacity={0.2} strokeWidth={2} />
                        <Tooltip formatter={v => [v.toFixed(2), 'Avg Rating']} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="card">
                    <div className="card-title" style={{ marginBottom: 16 }}>Ratings per Question</div>
                    <ResponsiveContainer width="100%" height={260}>
                      <BarChart data={barData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                        <YAxis domain={[0, 5]} tick={{ fontSize: 11 }} />
                        <Tooltip formatter={v => [v.toFixed(2), 'Avg']} labelFormatter={(l, p) => p?.[0]?.payload?.fullQuestion || l} />
                        <Bar dataKey="avg" fill={typeColor[selectedForm.type]} radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}

              {/* Detailed breakdown */}
              <div className="card" style={{ marginBottom: 20 }}>
                <div className="card-title" style={{ marginBottom: 16 }}>Question Breakdown</div>
                {avgRatings.map((q, i) => (
                  <div key={q.id} style={{ padding: '14px 0', borderBottom: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
                      <div>
                        <span style={{ fontWeight: 700, color: typeColor[selectedForm.type], marginRight: 6 }}>Q{i + 1}.</span>
                        <span style={{ fontWeight: 600 }}>{q.text}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <StarRating value={Math.round(q.avg)} readonly size="sm" />
                        <span style={{ fontWeight: 700 }}>{q.avg}/5</span>
                        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>({q.count})</span>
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

              {/* Rating Distribution */}
              {firstRatingQ && (
                <div className="card" style={{ marginBottom: 20 }}>
                  <div className="card-title" style={{ marginBottom: 4 }}>Rating Distribution</div>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 14 }}>{firstRatingQ.text}</div>
                  {ratingDist.map(d => (
                    <div key={d.star} className="rating-bar-row">
                      <div className="rating-bar-label">{d.star}★</div>
                      <div className="rating-bar-wrap">
                        <div className={`rating-bar-fill star-${d.star}`} style={{ width: totalRatingDist ? `${(d.count / totalRatingDist) * 100}%` : '0%' }} />
                      </div>
                      <div className="rating-bar-count">{d.count}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Text Comments */}
              {textResponses.some(t => t.responses.length > 0) && (
                <div className="card">
                  <div className="card-title" style={{ marginBottom: 16 }}>Student Comments (Anonymized)</div>
                  {textResponses.map(q => q.responses.length > 0 && (
                    <div key={q.id} style={{ marginBottom: 20 }}>
                      <div style={{ fontWeight: 700, marginBottom: 10, fontSize: 13, color: 'var(--text-secondary)' }}>
                        💬 {q.text}
                      </div>
                      {q.responses.map((r, i) => (
                        <div key={i} style={{
                          padding: '10px 14px', background: 'var(--surface-2)',
                          borderLeft: `3px solid ${typeColor[selectedForm.type]}`,
                          borderRadius: '0 6px 6px 0', marginBottom: 8,
                          fontSize: 14, color: 'var(--text-secondary)',
                        }}>
                          "{r}"
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}
