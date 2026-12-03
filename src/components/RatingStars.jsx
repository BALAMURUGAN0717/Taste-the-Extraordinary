import React from 'react';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

export default function RatingStars({ rating = 0, max = 5, size = 14, showNumber = true, reviewCount = null }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.4;
  const emptyStars = Math.max(0, max - fullStars - (hasHalfStar ? 1 : 0));

  return (
    <div className="d-inline-flex align-items-center gap-1 text-warning" style={{ fontSize: `${size}px` }}>
      <div className="d-flex align-items-center">
        {[...Array(fullStars)].map((_, i) => (
          <FaStar key={`full-${i}`} />
        ))}
        {hasHalfStar && <FaStarHalfAlt key="half" />}
        {[...Array(emptyStars)].map((_, i) => (
          <FaRegStar key={`empty-${i}`} className="text-muted opacity-50" />
        ))}
      </div>
      {showNumber && (
        <span className="ms-1 fw-bold text-dark" style={{ fontSize: `${Math.max(12, size)}px` }}>
          {Number(rating).toFixed(1)}
        </span>
      )}
      {reviewCount !== null && (
        <span className="text-muted small ms-1">
          ({reviewCount})
        </span>
      )}
    </div>
  );
}
