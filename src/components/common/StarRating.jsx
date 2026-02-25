import { useState } from 'react';

export default function StarRating({ value = 0, onChange, size = 'default', readonly = false }) {
  const [hovered, setHovered] = useState(0);
  const display = hovered || value;

  return (
    <div className="star-rating" role="group" aria-label="Star rating">
      {[1, 2, 3, 4, 5].map(star => (
        <span
          key={star}
          className={`star${size === 'sm' ? ' sm' : ''}${readonly ? ' readonly' : ''}${star <= display ? ' filled' : ' empty'}`}
          onClick={() => !readonly && onChange && onChange(star)}
          onMouseEnter={() => !readonly && setHovered(star)}
          onMouseLeave={() => !readonly && setHovered(0)}
          role={readonly ? undefined : 'button'}
          aria-label={`${star} star${star > 1 ? 's' : ''}`}
        >
          ★
        </span>
      ))}
    </div>
  );
}
