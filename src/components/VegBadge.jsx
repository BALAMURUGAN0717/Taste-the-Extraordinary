import React from 'react';

export default function VegBadge({ isVeg, showText = false, className = '' }) {
  return (
    <div className={`d-inline-flex align-items-center gap-2 ${className}`}>
      <span 
        className={`diet-indicator ${isVeg ? 'veg' : 'non-veg'}`}
        title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      >
        <span className="diet-dot" />
      </span>
      {showText && (
        <span className={`small fw-semibold ${isVeg ? 'text-success' : 'text-danger'}`}>
          {isVeg ? 'Veg' : 'Non-Veg'}
        </span>
      )}
    </div>
  );
}
