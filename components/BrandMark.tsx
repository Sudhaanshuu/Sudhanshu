import React from 'react';

interface BrandMarkProps {
  className?: string;
}

const BrandMark: React.FC<BrandMarkProps> = ({ className = 'w-10 h-10' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="brandSGrad" x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="var(--color-primary)" />
        <stop offset="100%" stopColor="var(--color-primary-dark)" />
      </linearGradient>
    </defs>
    <path
      d="M32.5 13.5C32.5 13.5 29.6 9.5 22.8 9.5C15.9 9.5 12 13.2 12 17.6C12 22.4 16.5 24.3 23.2 25.5C29.7 26.7 36 28.4 36 33.4C36 38.4 30.8 41.5 23.6 41.5C16.8 41.5 12.2 38 11.5 36.2"
      stroke="url(#brandSGrad)"
      strokeWidth="8.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M31.8 12.6C29.2 10.6 26.2 9.5 22.8 9.5C17.4 9.5 13.4 11.8 12.3 15.2"
      stroke="var(--color-primary-soft)"
      strokeWidth="2.2"
      strokeLinecap="round"
      opacity="0.55"
    />
  </svg>
);

export default BrandMark;
