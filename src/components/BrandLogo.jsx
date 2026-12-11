import React from 'react';

export default function BrandLogo({ variant = 'light', subtitle = 'ARTISANAL CULINARY HOUSE' }) {
  const isDarkSurface = variant === 'dark';

  return (
    <div className="d-inline-flex align-items-center gap-2 text-decoration-none">
      <svg
        width="40"
        height="40"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="flex-shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="16"
          fill={isDarkSurface ? '#241F1C' : '#171412'}
          stroke={isDarkSurface ? '#B88642' : '#E6DDD0'}
          strokeWidth="2"
        />
        <path
          d="M32 13C23.5 22.5 19.5 30.8 19.5 38.2C19.5 45.2 25.1 50.8 32 50.8C38.9 50.8 44.5 45.2 44.5 38.2C44.5 30.8 40.5 22.5 32 13Z"
          fill="#C84B31"
        />
        <path
          d="M32 23.5C27.8 28.6 25.8 33.4 25.8 37.8C25.8 41.3 28.6 44.2 32 44.2C35.4 44.2 38.2 41.3 38.2 37.8C38.2 33.4 36.2 28.6 32 23.5Z"
          fill="#E3B261"
        />
        <circle cx="32" cy="38.5" r="2.6" fill="#171412" />
      </svg>
      <div className="d-flex flex-column">
        <span
          className={`editorial-serif fw-bold lh-1 ${isDarkSurface ? 'text-white' : 'text-dark'}`}
          style={{ fontSize: '1.35rem', letterSpacing: '0.02em' }}
        >
          Ember <span className="text-terracotta">&amp;</span> Saffron
        </span>
        {subtitle && (
          <span
            className="text-uppercase fw-semibold"
            style={{
              fontSize: '0.6rem',
              letterSpacing: '0.16em',
              color: isDarkSurface ? '#E3B261' : '#6E655E',
              marginTop: '3px'
            }}
          >
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}
