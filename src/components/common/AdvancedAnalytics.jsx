import React from 'react';
import { useFeedback } from '../../context/FeedbackContext';

export default function AdvancedAnalytics({ formId }) {
  const {
    getCategoryAnalytics,
    getSentimentLevel,
    getAverageRatings,
    getFormResponses,
  } = useFeedback();

  const categoryAnalytics = getCategoryAnalytics(formId);
  const averageRatings = getAverageRatings(formId);
  const responses = getFormResponses(formId);

  const overallAvg = averageRatings.length > 0
    ? (averageRatings.reduce((sum, r) => sum + r.avg, 0) / averageRatings.length).toFixed(1)
    : '0.0';

  const sentiment = getSentimentLevel(parseFloat(overallAvg));

  const responseQuality = {
    complete: responses.filter(r => r.answers.length > 8).length,
    partial: responses.filter(r => r.answers.length > 4 && r.answers.length <= 8).length,
    incomplete: responses.filter(r => r.answers.length <= 4).length,
  };

  const anonymousCount = responses.filter(r => r.isAnonymous).length;
  const identifiedCount = responses.length - anonymousCount;

  return (
    <div style={{ animation: 'fadeInUp .4s ease both' }}>
      {/* Sentiment Overview */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-header">
          <div>
            <div className="card-title">📊 Feedback Sentiment Analysis</div>
            <div className="card-subtitle">Overall satisfaction and sentiment indicators</div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div style={{ textAlign: 'center', padding: 20, background: 'var(--surface-2)', borderRadius: 'var(--radius-lg)' }}>
            <div style={{ fontSize: 56, marginBottom: 8 }}>{sentiment.icon}</div>
            <div style={{ fontSize: 24, fontWeight: 900, color: 'var(--text-primary)', marginBottom: 4 }}>{overallAvg}/5.0</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-secondary)' }}>{sentiment.level} Feedback</div>
            <div style={{ marginTop: 10, display: 'flex', justifyContent: 'center' }}>
              <span className={`sentiment-indicator sentiment-${sentiment.color}`}>
                {sentiment.level.toUpperCase()}
              </span>
            </div>
          </div>

          <div>
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 6 }}>Response Quality Distribution</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 16, height: 16, background: 'linear-gradient(135deg, #22c55e, #16a34a)', borderRadius: 3 }} />
                  <span style={{ fontSize: 12, flex: 1 }}>Complete Responses</span>
                  <span style={{ fontSize: 12, fontWeight: 700 }}>{responseQuality.complete}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 16, height: 16, background: 'linear-gradient(135deg, #f59e0b, #d97706)', borderRadius: 3 }} />
                  <span style={{ fontSize: 12, flex: 1 }}>Partial Responses</span>
                  <span style={{ fontSize: 12, fontWeight: 700 }}>{responseQuality.partial}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 16, height: 16, background: 'linear-gradient(135deg, #ef4444, #dc2626)', borderRadius: 3 }} />
                  <span style={{ fontSize: 12, flex: 1 }}>Incomplete Responses</span>
                  <span style={{ fontSize: 12, fontWeight: 700 }}>{responseQuality.incomplete}</span>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 16, fontSize: 12 }}>
              <div style={{ fontWeight: 700, color: 'var(--text-muted)', marginBottom: 6 }}>Response Anonymity</div>
              <div style={{ display: 'flex', gap: 8 }}>
                <div style={{ flex: 1, padding: 10, background: 'var(--primary-light)', borderRadius: 'var(--radius)', textAlign: 'center' }}>
                  <div style={{ fontSize: 16, fontWeight: 900, color: 'var(--primary)' }}>{identifiedCount}</div>
                  <div style={{ fontSize: 10, color: 'var(--primary)', fontWeight: 600 }}>Identified</div>
                </div>
                <div style={{ flex: 1, padding: 10, background: 'var(--surface-3)', borderRadius: 'var(--radius)', textAlign: 'center' }}>
                  <div style={{ fontSize: 16, fontWeight: 900, color: 'var(--text-secondary)' }}>{anonymousCount}</div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600 }}>Anonymous</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category-based Analytics */}
      {categoryAnalytics.length > 0 && (
        <div className="card" style={{ marginBottom: 20 }}>
          <div className="card-header">
            <div>
              <div className="card-title">🏷️ Feedback by Category</div>
              <div className="card-subtitle">Average ratings per feedback category</div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
            {categoryAnalytics.map((cat, idx) => (
              <div key={idx} className="analytics-card">
                <div className="analytics-title">{cat.category}</div>
                <div className="analytics-value">{cat.avg.toFixed(1)}</div>
                <div style={{ display: 'flex', gap: 4, marginBottom: 8 }}>
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        background: i < Math.round(cat.avg) ? 'var(--primary)' : 'var(--border)',
                      }}
                    />
                  ))}
                </div>
                <div className="analytics-subtitle">{cat.questions.length} questions</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Rating Distribution */}
      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">📈 Top Rated Areas</div>
            <div className="card-subtitle">Question-wise average ratings and response counts</div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {averageRatings.slice(0, 8).map((q, idx) => (
            <div key={q.id} style={{ borderBottom: idx !== averageRatings.length - 1 ? '1px solid var(--border)' : 'none', paddingBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', flex: 1 }}>{q.text}</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--primary)' }}>{q.avg}/5 ({q.count})</div>
              </div>
              <div style={{ display: 'flex', gap: 4, height: 6, background: 'var(--border)', borderRadius: 99, overflow: 'hidden' }}>
                <div
                  style={{
                    flex: q.avg,
                    background: `linear-gradient(90deg, var(--primary), var(--secondary))`,
                    borderRadius: 99,
                  }}
                />
                <div style={{ flex: 5 - q.avg, background: 'var(--border)' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
