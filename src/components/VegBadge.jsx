import React from 'react';

export default function VegBadge({ isVeg, showText = false, className = '' }) {
  return (
    <span className={`d-inline-flex align-items-center gap-2 ${className}`}>
      <span
        className={`diet-indicator ${isVeg ? 'veg' : 'non-veg'}`}
        title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      >
        <span className="diet-dot" />
      </span>
      {showText && (
        <span className={`small fw-semibold ${isVeg ? 'text-sage' : 'text-danger'}`}>
          {isVeg ? 'Pure Veg' : 'Non-Veg'}
        </span>
      )}
    </span>
  );
}
