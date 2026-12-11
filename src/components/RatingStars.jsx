import React from 'react';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

export default function RatingStars({
  rating = 0,
  max = 5,
  size = 13,
  showNumber = true,
  reviewCount = null
}) {
  const safeRating = Math.min(max, Math.max(0, Number(rating || 0)));
  const fullStars = Math.floor(safeRating);
  const hasHalfStar = safeRating % 1 >= 0.4;
  const emptyStars = Math.max(0, max - fullStars - (hasHalfStar ? 1 : 0));

  return (
    <div className="d-inline-flex align-items-center gap-1" style={{ fontSize: `${size}px` }}>
      <div className="d-flex align-items-center text-brass">
        {[...Array(fullStars)].map((_, i) => (
          <FaStar key={`full-${i}`} />
        ))}
        {hasHalfStar && <FaStarHalfAlt key="half" />}
        {[...Array(emptyStars)].map((_, i) => (
          <FaRegStar key={`empty-${i}`} className="text-stone opacity-50" />
        ))}
      </div>
      {showNumber && (
        <span className="ms-1 fw-bold text-dark" style={{ fontSize: `${Math.max(12, size)}px` }}>
          {safeRating.toFixed(1)}
        </span>
      )}
      {reviewCount !== null && (
        <span className="text-stone small ms-1">({reviewCount})</span>
      )}
    </div>
  );
}
