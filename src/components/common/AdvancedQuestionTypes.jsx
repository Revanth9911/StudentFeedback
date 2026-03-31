import React from 'react';

export default function AdvancedQuestionTypes({ question, value, onChange, isRequired, showError, errorMessage }) {
  const renderQuestionInput = () => {
    switch (question.type) {
      case 'rating':
        return (
          <div style={{ display: 'flex', gap: 8 }}>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => onChange(star)}
                style={{
                  fontSize: 28,
                  cursor: 'pointer',
                  background: 'none',
                  border: 'none',
                  opacity: value >= star ? 1 : 0.3,
                  transition: 'all .2s',
                  transform: value >= star ? 'scale(1.15)' : 'scale(1)',
                }}
              >
                ⭐
              </button>
            ))}
          </div>
        );

      case 'text':
        return (
          <textarea
            className="form-control"
            placeholder={question.placeholder || 'Type your response here...'}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            rows={3}
            style={{ minHeight: 100 }}
          />
        );

      case 'multiple_choice':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {(question.options || []).map((option, idx) => (
              <label
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: 12,
                  background: value === option ? 'var(--primary-light)' : 'var(--surface-2)',
                  borderRadius: 'var(--radius-md)',
                  border: value === option ? '2px solid var(--primary)' : '1px solid var(--border)',
                  cursor: 'pointer',
                  transition: 'all .2s',
                }}
              >
                <input
                  type="radio"
                  name={`q-${question.id}`}
                  value={option}
                  checked={value === option}
                  onChange={() => onChange(option)}
                  style={{ cursor: 'pointer' }}
                />
                <span style={{ fontSize: 14, fontWeight: 500 }}>{option}</span>
              </label>
            ))}
          </div>
        );

      case 'checkbox':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {(question.options || []).map((option, idx) => (
              <label
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: 12,
                  background: (value || []).includes(option) ? 'var(--primary-light)' : 'var(--surface-2)',
                  borderRadius: 'var(--radius-md)',
                  border: (value || []).includes(option) ? '2px solid var(--primary)' : '1px solid var(--border)',
                  cursor: 'pointer',
                  transition: 'all .2s',
                }}
              >
                <input
                  type="checkbox"
                  checked={(value || []).includes(option)}
                  onChange={(e) => {
                    const checkedValues = value || [];
                    if (e.target.checked) {
                      onChange([...checkedValues, option]);
                    } else {
                      onChange(checkedValues.filter((v) => v !== option));
                    }
                  }}
                  style={{ cursor: 'pointer' }}
                />
                <span style={{ fontSize: 14, fontWeight: 500 }}>{option}</span>
              </label>
            ))}
          </div>
        );

      case 'range':
        return (
          <div>
            <input
              type="range"
              min={question.min || 0}
              max={question.max || 100}
              step={question.step || 1}
              value={value || question.min || 0}
              onChange={(e) => onChange(Number(e.target.value))}
              style={{ width: '100%', height: 6, borderRadius: 3, cursor: 'pointer' }}
            />
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginTop: 12,
                fontSize: 12,
                color: 'var(--text-muted)',
              }}
            >
              <span>{question.minLabel || question.min || 0}</span>
              <span style={{ fontSize: 16, fontWeight: 800, color: 'var(--primary)' }}>{value || 0}</span>
              <span>{question.maxLabel || question.max || 100}</span>
            </div>
          </div>
        );

      case 'nps':
        return (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(40px, 1fr))', gap: 8 }}>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((score) => (
              <button
                key={score}
                onClick={() => onChange(score)}
                style={{
                  padding: 12,
                  borderRadius: 'var(--radius-md)',
                  border: value === score ? '2px solid var(--primary)' : '1px solid var(--border)',
                  background: value === score ? 'linear-gradient(135deg, var(--primary), var(--secondary))' : 'var(--surface-2)',
                  color: value === score ? '#fff' : 'var(--text-primary)',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all .2s',
                }}
              >
                {score}
              </button>
            ))}
            <div style={{ gridColumn: '1 / -1', fontSize: 11, color: 'var(--text-muted)', marginTop: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Not likely</span>
                <span>Very likely</span>
              </div>
            </div>
          </div>
        );

      case 'likert': {
        const likertOptions = question.options || ['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'];
        return (
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${likertOptions.length}, 1fr)`, gap: 8 }}>
            {likertOptions.map((option, idx) => (
              <button
                key={idx}
                onClick={() => onChange(idx + 1)}
                style={{
                  padding: 12,
                  borderRadius: 'var(--radius-md)',
                  border: value === idx + 1 ? '2px solid var(--primary)' : '1px solid var(--border)',
                  background: value === idx + 1 ? 'var(--primary-light)' : 'var(--surface-2)',
                  color: value === idx + 1 ? 'var(--primary)' : 'var(--text-secondary)',
                  fontWeight: value === idx + 1 ? 700 : 500,
                  cursor: 'pointer',
                  fontSize: 12,
                  transition: 'all .2s',
                  minHeight: 50,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                }}
              >
                {option}
              </button>
            ))}
          </div>
        );
      }

      default:
        return null;
    }
  };

  return (
    <div>
      {renderQuestionInput()}
      {showError && errorMessage && <div className="form-error" style={{ marginTop: 8 }}>⚠ {errorMessage}</div>}
    </div>
  );
}
