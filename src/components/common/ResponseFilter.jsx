import React, { useState } from 'react';
import { useFeedback } from '../../context/FeedbackContext';
import { useToast } from '../../context/ToastContext';

export default function ResponseFilter({ formId }) {
  const { getFilteredResponses, exportResponsesAsCSV, getFormResponses } = useFeedback();
  const toast = useToast();
  const [filters, setFilters] = useState({
    anonymous: undefined,
    dateFrom: '',
    dateTo: '',
  });

  const allResponses = getFormResponses(formId);
  const filteredResponses = getFilteredResponses(formId, filters);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({ anonymous: undefined, dateFrom: '', dateTo: '' });
  };

  const handleExportCSV = () => {
    const csv = exportResponsesAsCSV(formId);
    if (!csv) {
      toast.error('No responses to export');
      return;
    }

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(csv));
    element.setAttribute('download', `feedback-responses-${formId}-${new Date().toISOString().split('T')[0]}.csv`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast.success('Responses exported successfully');
  };

  return (
    <div style={{ animation: 'fadeInUp .4s ease both' }}>
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-header">
          <div>
            <div className="card-title">🔍 Response Filters & Export</div>
            <div className="card-subtitle">Filter and export feedback responses</div>
          </div>
          <button className="btn btn-primary btn-sm" onClick={handleExportCSV} style={{ gap: 6 }}>
            📥 Export to CSV
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16, marginBottom: 16 }}>
          {/* Anonymous Filter */}
          <div className="form-group">
            <label className="form-label">Response Type</label>
            <select
              className="form-control"
              value={filters.anonymous === undefined ? '' : filters.anonymous ? 'anonymous' : 'identified'}
              onChange={(e) => {
                const val = e.target.value;
                handleFilterChange('anonymous', val === '' ? undefined : val === 'anonymous');
              }}
            >
              <option value="">All Responses</option>
              <option value="identified">Identified Only</option>
              <option value="anonymous">Anonymous Only</option>
            </select>
          </div>

          {/* Date From */}
          <div className="form-group">
            <label className="form-label">From Date</label>
            <input
              type="date"
              className="form-control"
              value={filters.dateFrom}
              onChange={(e) => handleFilterChange('dateFrom', e.target.value)}
            />
          </div>

          {/* Date To */}
          <div className="form-group">
            <label className="form-label">To Date</label>
            <input
              type="date"
              className="form-control"
              value={filters.dateTo}
              onChange={(e) => handleFilterChange('dateTo', e.target.value)}
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-secondary btn-sm" onClick={resetFilters}>
            ↻ Reset Filters
          </button>
          <div style={{ flex: 1 }} />
          <div style={{ fontSize: 12, color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>
            Showing {filteredResponses.length} of {allResponses.length} responses
          </div>
        </div>
      </div>

      {/* Filter Results Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, marginBottom: 20 }}>
        <div className="analytics-card">
          <div className="analytics-title">Total Responses</div>
          <div className="analytics-value">{filteredResponses.length}</div>
          <div className="analytics-subtitle">Matching current filters</div>
        </div>
        <div className="analytics-card">
          <div className="analytics-title">Identified</div>
          <div className="analytics-value">{filteredResponses.filter(r => !r.isAnonymous).length}</div>
          <div className="analytics-subtitle">Non-anonymous responses</div>
        </div>
        <div className="analytics-card">
          <div className="analytics-title">Anonymous</div>
          <div className="analytics-value">{filteredResponses.filter(r => r.isAnonymous).length}</div>
          <div className="analytics-subtitle">Anonymous responses</div>
        </div>
        <div className="analytics-card">
          <div className="analytics-title">With Comments</div>
          <div className="analytics-value">{filteredResponses.filter(r => r.answers.some(a => typeof a.value === 'string')).length}</div>
          <div className="analytics-subtitle">Responses with text feedback</div>
        </div>
      </div>

      {/* Filtered Responses Table */}
      <div className="card">
        <div className="card-header">
          <div className="card-title">Response Details</div>
        </div>
        {filteredResponses.length > 0 ? (
          <div style={{ overflowX: 'auto' }}>
            <table className="professional-table">
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Type</th>
                  <th>Submitted Date</th>
                  <th>Answers</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredResponses.map((response, idx) => (
                  <tr key={idx}>
                    <td style={{ fontSize: 12, fontWeight: 600 }}>
                      {response.isAnonymous ? (
                        <span className="anonymous-badge">🔒 Anonymous</span>
                      ) : (
                        `#${response.studentId}`
                      )}
                    </td>
                    <td>
                      <span className={`status-pill status-${response.isAnonymous ? 'submitted' : 'submitted'}`}>
                        {response.isAnonymous ? 'Anonymous' : 'Identified'}
                      </span>
                    </td>
                    <td style={{ fontSize: 12 }}>{response.submittedAt}</td>
                    <td style={{ fontSize: 12 }}>
                      <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{response.answers.length} answers</span>
                    </td>
                    <td>
                      <span className="response-quality-badge quality-complete">
                        ✓ Complete
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state" style={{ padding: '40px 20px' }}>
            <div className="empty-icon">🔍</div>
            <h3>No responses match your filters</h3>
            <p>Try adjusting your filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
