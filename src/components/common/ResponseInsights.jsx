import React from 'react';
import { useFeedback } from '../../context/FeedbackContext';

export default function ResponseInsights({ formId }) {
  const { getTextResponses, getCategoryAnalytics, getSentimentLevel } = useFeedback();

  const textResponses = getTextResponses(formId);
  const categoryAnalytics = getCategoryAnalytics(formId);

  return (
    <div style={{ animation: 'fadeInUp .4s ease both' }}>
      {/* Text Feedback Section */}
      {textResponses.length > 0 && (
        <div className="card" style={{ marginBottom: 20 }}>
          <div className="card-header">
            <div>
              <div className="card-title">💬 Feedback Comments & Insights</div>
              <div className="card-subtitle">Qualitative feedback from respondents</div>
            </div>
          </div>

          {textResponses.map((q, idx) => (
            q.responses.length > 0 && (
              <div key={q.id} style={{ marginBottom: idx !== textResponses.length - 1 ? 20 : 0, paddingBottom: 20, borderBottom: idx !== textResponses.length - 1 ? '1px solid var(--border)' : 'none' }}>
                <div style={{ marginBottom: 12 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 3 }}>
                    {q.text}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>
                    {q.responses.length} response{q.responses.length !== 1 ? 's' : ''}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {q.responses.slice(0, 5).map((resp, i) => (
                    <div
                      key={i}
                      style={{
                        padding: 12,
                        background: 'var(--surface-2)',
                        borderRadius: 'var(--radius-md)',
                        borderLeft: '3px solid var(--primary)',
                        fontSize: 13,
                        color: 'var(--text-secondary)',
                        lineHeight: 1.6,
                      }}
                    >
                      "{resp}"
                    </div>
                  ))}
                  {q.responses.length > 5 && (
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, padding: '8px 12px' }}>
                      +{q.responses.length - 5} more response{q.responses.length - 5 !== 1 ? 's' : ''}
                    </div>
                  )}
                </div>
              </div>
            )
          ))}
        </div>
      )}

      {/* Category Recommendations */}
      {categoryAnalytics.length > 0 && (
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">🎯 Improvement Areas by Category</div>
              <div className="card-subtitle">Categories that need attention or improvement</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {categoryAnalytics
              .sort((a, b) => a.avg - b.avg)
              .map((cat, idx) => {
                const sentiment = getSentimentLevel(cat.avg);
                const needsAttention = cat.avg < 3.5;

                return (
                  <div
                    key={idx}
                    style={{
                      padding: 14,
                      background: needsAttention ? 'var(--danger-light)' : cat.avg < 4 ? 'var(--warning-light)' : 'var(--success-light)',
                      borderRadius: 'var(--radius-md)',
                      borderLeft: `4px solid ${needsAttention ? 'var(--danger)' : cat.avg < 4 ? 'var(--warning)' : 'var(--success)'}`,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                      <div>
                        <div
                          style={{
                            fontSize: 13,
                            fontWeight: 700,
                            color: 'var(--text-primary)',
                            marginBottom: 3,
                          }}
                        >
                          {cat.category}
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                          {cat.questions.length} question{cat.questions.length !== 1 ? 's' : ''}
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: 20, fontWeight: 900, color: 'var(--text-primary)' }}>
                          {cat.avg.toFixed(1)}
                        </div>
                        <span className={`sentiment-indicator sentiment-${sentiment.color}`} style={{ marginTop: 4, display: 'inline-block' }}>
                          {sentiment.level}
                        </span>
                      </div>
                    </div>

                    {needsAttention && (
                      <div style={{ fontSize: 12, color: 'var(--danger)', fontWeight: 600, marginTop: 8, padding: '8px 10px', background: 'rgba(220,38,38,.1)', borderRadius: 'var(--radius)', display: 'inline-block' }}>
                        ⚠️ Attention Required: Rating below 3.5/5
                      </div>
                    )}
                  </div>
                );
              })}
          </div>
        </div>
      )}
    </div>
  );
}
