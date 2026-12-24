import React from 'react';

interface IconProps {
  className?: string;
}

/* Strictly using the 8 centralized CSS variables (--color-*) */

export const TechBadgeIcon: React.FC<{ id: string; className?: string }> = ({
  id,
  className = 'w-9 h-9',
}) => {
  switch (id) {
    case 'java':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M21 7c3 3-3 5.5 0 9M27 5c3.5 3.5-3.2 6.2 0 10.5"
            stroke="var(--color-accent)"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M14 21h18v11a8 8 0 0 1-8 8h-2a8 8 0 0 1-8-8V21Z"
            fill="var(--color-primary-soft)"
            stroke="var(--color-primary-dark)"
            strokeWidth="2.6"
          />
          <path
            d="M32 23h3.5a4.5 4.5 0 0 1 0 9H32"
            stroke="var(--color-primary-dark)"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M11 41h26"
            stroke="var(--color-primary)"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 8c-7 0-9 3-9 7v4h10v2H12c-3.5 0-6 2.8-6 7.5S8.5 36 12 36h4v-5c0-4 3-7 7-7h10c3 0 5-2 5-5V15c0-4-3.5-7-14-7Z"
            fill="var(--color-primary)"
          />
          <path
            d="M24 40c7 0 9-3 9-7v-4H23v-2h13c3.5 0 6-2.8 6-7.5S39.5 12 36 12h-4v5c0 4-3 7-7 7H15c-3 0-5 2-5 5v4c0 4 3.5 7 14 7Z"
            fill="var(--color-accent)"
            opacity="0.88"
          />
          <circle cx="19.5" cy="13.5" r="1.8" fill="var(--color-surface)" />
          <circle cx="28.5" cy="34.5" r="1.8" fill="var(--color-surface)" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="3.6" fill="var(--color-primary)" />
          <ellipse cx="24" cy="24" rx="18" ry="7.2" stroke="var(--color-primary)" strokeWidth="2.4" />
          <ellipse
            cx="24"
            cy="24"
            rx="18"
            ry="7.2"
            transform="rotate(60 24 24)"
            stroke="var(--color-primary-dark)"
            strokeWidth="2.4"
          />
          <ellipse
            cx="24"
            cy="24"
            rx="18"
            ry="7.2"
            transform="rotate(120 24 24)"
            stroke="var(--color-primary)"
            strokeWidth="2.4"
            opacity="0.82"
          />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="var(--color-text)" />
          <path
            d="M17 32V16l17.5 22"
            stroke="var(--color-surface)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M31 16v10"
            stroke="var(--color-surface)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 6 39 14.5v19L24 42 9 33.5v-19L24 6Z"
            fill="var(--color-primary-soft)"
            stroke="var(--color-primary)"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M18 30V18l12 12V18"
            stroke="var(--color-primary-dark)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'cybersecurity':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 6 39 12v12c0 10.5-6.6 16.5-15 19-8.4-2.5-15-8.5-15-19V12L24 6Z"
            fill="var(--color-primary)"
          />
          <path
            d="M24 9.5 35.5 14v10c0 8.2-4.8 13-11.5 15.2V9.5Z"
            fill="var(--color-primary-dark)"
            opacity="0.32"
          />
          <path
            d="m17.5 24.5 4.2 4.2 8.8-9.2"
            stroke="var(--color-surface)"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'cloud':
    default:
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M15.5 36h18a8.5 8.5 0 0 0 1.4-16.9A11 11 0 0 0 13.7 21 7.5 7.5 0 0 0 15.5 36Z"
            fill="var(--color-primary)"
          />
          <path
            d="M16 32h16.5a5.5 5.5 0 0 0 .8-10.9A7.8 7.8 0 0 0 18.2 22a4.6 4.6 0 0 0-2.2 10Z"
            fill="var(--color-primary-soft)"
            opacity="0.45"
          />
        </svg>
      );
  }
};

export const ProjectBrandIcon: React.FC<{
  type: 'leaf' | 'shield' | 'cube';
  className?: string;
}> = ({ type, className = 'w-12 h-12' }) => {
  if (type === 'leaf') {
    return (
      <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="projLeafG" x1="8" y1="6" x2="48" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--color-primary)" />
            <stop offset="100%" stopColor="var(--color-primary-dark)" />
          </linearGradient>
        </defs>
        <path
          d="M14 44 C10 26 20 12 44 10 C46 32 34 46 14 44 Z"
          fill="url(#projLeafG)"
        />
        <path
          d="M14 44 C22 33 32 23 41 13"
          stroke="var(--color-primary-soft)"
          strokeWidth="2.8"
          strokeLinecap="round"
          opacity="0.8"
        />
      </svg>
    );
  }

  if (type === 'shield') {
    return (
      <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="projShieldG" x1="10" y1="6" x2="46" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--color-primary)" />
            <stop offset="100%" stopColor="var(--color-primary-dark)" />
          </linearGradient>
        </defs>
        <path
          d="M28 6 46 13v15c0 12.2-7.8 19.6-18 22.8C17.8 47.6 10 40.2 10 28V13L28 6Z"
          fill="url(#projShieldG)"
        />
        <path
          d="M28 11 41.5 16.2V27.6c0 9.4-5.6 15.2-13.5 18V11Z"
          fill="var(--color-primary-soft)"
          opacity="0.18"
        />
        <path
          d="m20 28.5 5.4 5.4 10.6-11"
          stroke="var(--color-surface)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
      <path d="M28 7 47 18 28 29 9 18 28 7Z" fill="var(--color-primary-soft)" />
      <path d="M9 18 28 29v20L9 38V18Z" fill="var(--color-accent)" />
      <path d="M47 18 28 29v20l19-11V18Z" fill="var(--color-primary-dark)" />
      <path d="M28 7 47 18 28 29 9 18 28 7Z" stroke="var(--color-primary)" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
};

export const ServiceIcon3D: React.FC<{
  type: 'web' | 'security' | 'ai' | 'design';
  className?: string;
}> = ({ type, className = 'w-12 h-12' }) => {
  switch (type) {
    case 'web':
      return (
        <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="12" width="40" height="27" rx="5" fill="var(--color-primary-dark)" />
          <rect x="12" y="16" width="32" height="19" rx="2.5" fill="var(--color-primary)" />
          <rect x="15" y="19" width="26" height="4" rx="2" fill="var(--color-primary-soft)" opacity="0.7" />
          <rect x="15" y="26" width="12" height="6" rx="1.5" fill="var(--color-surface)" opacity="0.75" />
          <rect x="30" y="26" width="11" height="6" rx="1.5" fill="var(--color-primary-soft)" opacity="0.55" />
          <path d="M5 42h46a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z" fill="var(--color-primary-soft)" stroke="var(--color-primary)" strokeWidth="1.8" />
        </svg>
      );
    case 'security':
      return (
        <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
          <path d="M28 7 45 14v14c0 11.4-7.2 18.2-17 21.2C18.2 46.2 11 39.4 11 28V14L28 7Z" fill="var(--color-primary)" />
          <path d="M28 11 41 16.4V27.6c0 9-5.2 14.4-13 17V11Z" fill="var(--color-primary-dark)" opacity="0.28" />
          <path d="m20 28 5.2 5.2L36 22.4" stroke="var(--color-surface)" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'ai':
      return (
        <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
          <path d="M22 8v5M28 8v5M34 8v5M22 43v5M28 43v5M34 43v5M8 22h5M8 28h5M8 34h5M43 22h5M43 28h5M43 34h5" stroke="var(--color-primary)" strokeWidth="2.8" strokeLinecap="round" />
          <rect x="13" y="13" width="30" height="30" rx="7" fill="var(--color-primary-dark)" />
          <rect x="17" y="17" width="22" height="22" rx="4.5" fill="var(--color-primary-soft)" />
          <text
            x="28"
            y="33"
            textAnchor="middle"
            fontSize="14"
            fontWeight="800"
            fill="var(--color-primary-dark)"
          >
            AI
          </text>
        </svg>
      );
    case 'design':
    default:
      return (
        <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
          <path
            d="M28 9C16.8 9 8 17.6 8 28c0 10.4 8.2 19 19 19 3.6 0 6-2.4 6-5.2 0-1.6-.8-3-.8-4.4 0-2.6 2-4.6 4.8-4.6H41c4.4 0 7.8-3.4 7.8-8C48.8 15.8 39.4 9 28 9Z"
            fill="var(--color-primary)"
          />
          <circle cx="19" cy="24" r="3.4" fill="var(--color-primary-soft)" />
          <circle cx="26" cy="17.5" r="3.2" fill="var(--color-surface)" />
          <circle cx="35.5" cy="19.5" r="3.2" fill="var(--color-accent)" />
          <circle cx="19.5" cy="34" r="3.2" fill="var(--color-primary-dark)" />
        </svg>
      );
  }
};

export const WaveHandBadgeIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M7 11.5V6.5a1.5 1.5 0 0 1 3 0V11M10 10V4.5a1.5 1.5 0 0 1 3 0V10M13 10.5V6a1.5 1.5 0 0 1 3 0v6M16 11.5V8.5a1.5 1.5 0 0 1 3 0v5.5c0 4-3 7-7 7h-.5a6.5 6.5 0 0 1-5.8-3.6L3.6 13.3a1.5 1.5 0 0 1 2.7-1.3L7 13.5"
      stroke="var(--color-accent)"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
