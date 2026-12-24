import React from 'react';

interface PillProps {
  children: React.ReactNode;
  icon?: React.ReactNode;
  variant?: 'teal' | 'accent';
  className?: string;
}

export const SectionBadge: React.FC<PillProps> = ({
  children,
  icon,
  variant = 'teal',
  className = '',
}) => (
  <span
    className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-semibold tracking-wide ${
      variant === 'accent' ? 'badge-accent-soft' : 'badge-soft'
    } ${className}`}
  >
    {icon && <span className="flex-shrink-0">{icon}</span>}
    {children}
  </span>
);

export const CornerCoralAccent: React.FC<{
  position: 'top-right' | 'bottom-right' | 'top-left' | 'bottom-left';
  className?: string;
}> = ({ position, className = '' }) => {
  const posClasses = {
    'top-right': 'top-0 right-0 rotate-0',
    'bottom-right': 'bottom-0 right-0 rotate-90',
    'bottom-left': 'bottom-0 left-0 rotate-180',
    'top-left': 'top-0 left-0 -rotate-90',
  }[position];

  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none absolute ${posClasses} ${className}`}
      aria-hidden="true"
    >
      <path
        d="M84 0H220V162C190 144 166 112 152 78C136 40 112 14 84 0Z"
        fill="var(--color-accent)"
        opacity="0.78"
      />
      <path
        d="M128 0H220V98C194 82 172 60 158 34C150 20 139 8 128 0Z"
        fill="var(--color-accent)"
        opacity="0.45"
      />
    </svg>
  );
};

export const OrganicBackdropBlob: React.FC<{
  className?: string;
  variant?: 'hero' | 'about' | 'experience' | 'blog';
}> = ({ className = '', variant = 'hero' }) => {
  const gradId = `organicGrad-${variant}`;
  const gradId2 = `organicGradSoft-${variant}`;

  const paths = {
    hero: {
      back: 'M72,18 C142,-16 254,10 292,76 C332,146 312,248 240,286 C166,324 58,310 24,238 C-10,166 2,52 72,18 Z',
      front: 'M98,48 C166,18 246,48 274,108 C302,168 276,246 212,272 C148,298 68,266 44,204 C20,142 30,78 98,48 Z',
    },
    about: {
      back: 'M62,28 C128,-18 242,4 288,70 C336,140 318,242 252,284 C186,326 84,308 38,242 C-10,174 -4,74 62,28 Z',
      front: 'M96,52 C164,20 250,48 278,112 C306,176 280,252 214,274 C148,296 72,262 50,198 C28,134 28,84 96,52 Z',
    },
    experience: {
      back: 'M86,16 C162,-14 268,20 298,94 C328,168 292,258 218,290 C144,322 50,296 20,222 C-10,148 10,46 86,16 Z',
      front: 'M108,48 C178,24 256,58 276,124 C296,190 258,260 190,276 C122,292 52,254 38,190 C24,126 38,72 108,48 Z',
    },
    blog: {
      back: 'M64,26 C138,-14 248,6 292,74 C336,142 322,238 256,280 C190,322 86,314 38,248 C-10,182 -10,66 64,26 Z',
      front: 'M94,54 C162,26 248,50 278,110 C308,170 284,244 218,268 C152,292 74,262 50,202 C26,142 26,82 94,54 Z',
    },
  }[variant];

  return (
    <svg
      viewBox="0 0 320 310"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="320" y2="310" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--color-primary-soft)" stopOpacity="0.92" />
          <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0.22" />
        </linearGradient>
        <linearGradient id={gradId2} x1="40" y1="20" x2="290" y2="290" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--color-primary-soft)" stopOpacity="0.72" />
          <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0.34" />
        </linearGradient>
      </defs>
      <path d={paths.back} fill={`url(#${gradId})`} />
      <path d={paths.front} fill={`url(#${gradId2})`} />
    </svg>
  );
};

export const WaveSeparator: React.FC<{
  className?: string;
  flip?: boolean;
  variant?: 'soft' | 'deep';
}> = ({ className = '', flip = false, variant = 'soft' }) => {
  const gradId = `waveGrad-${variant}-${flip ? 'f' : 'n'}`;
  const gradId2 = `waveGrad2-${variant}-${flip ? 'f' : 'n'}`;

  return (
    <svg
      viewBox="0 0 1440 110"
      fill="none"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full block pointer-events-none select-none ${flip ? 'rotate-180' : ''} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
          <stop
            offset="0%"
            stopColor={variant === 'deep' ? 'var(--color-primary-dark)' : 'var(--color-primary)'}
            stopOpacity={variant === 'deep' ? '0.88' : '0.28'}
          />
          <stop
            offset="55%"
            stopColor="var(--color-primary-soft)"
            stopOpacity={variant === 'deep' ? '0.68' : '0.78'}
          />
          <stop
            offset="100%"
            stopColor="var(--color-primary)"
            stopOpacity={variant === 'deep' ? '0.62' : '0.22'}
          />
        </linearGradient>
        <linearGradient id={gradId2} x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
          <stop
            offset="0%"
            stopColor="var(--color-primary)"
            stopOpacity={variant === 'deep' ? '0.35' : '0.16'}
          />
          <stop offset="50%" stopColor="var(--color-primary-soft)" stopOpacity="0.48" />
          <stop
            offset="100%"
            stopColor="var(--color-primary)"
            stopOpacity={variant === 'deep' ? '0.45' : '0.18'}
          />
        </linearGradient>
      </defs>
      <path
        d="M0,48 C240,104 480,8 760,52 C1040,96 1260,18 1440,54 L1440,110 L0,110 Z"
        fill={`url(#${gradId2})`}
      />
      <path
        d="M0,74 C220,30 460,108 740,66 C1020,24 1260,92 1440,64 L1440,110 L0,110 Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
};

export const BotanicalLeafCluster: React.FC<{
  className?: string;
  tone?: 'light' | 'dark';
}> = ({ className = '', tone = 'dark' }) => {
  const leafMain = tone === 'dark' ? 'var(--color-primary)' : 'var(--color-primary-soft)';
  const leafDeep = tone === 'dark' ? 'var(--color-primary-dark)' : 'var(--color-primary)';
  const vein = tone === 'dark' ? 'var(--color-primary-soft)' : 'var(--color-surface)';

  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Center tall leaf */}
      <path
        d="M78 172 C56 120 62 56 106 16 C126 64 118 128 78 172 Z"
        fill={leafMain}
      />
      <path
        d="M78 170 C88 118 96 66 105 22"
        stroke={vein}
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.6"
      />
      {/* Left leaf */}
      <path
        d="M74 172 C28 144 8 92 26 44 C64 68 82 122 74 172 Z"
        fill={leafDeep}
        opacity="0.92"
      />
      <path
        d="M72 168 C52 124 38 86 28 50"
        stroke={vein}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.45"
      />
      {/* Right leaf */}
      <path
        d="M84 174 C118 148 154 112 164 68 C126 84 94 126 84 174 Z"
        fill={leafDeep}
        opacity="0.82"
      />
      <path
        d="M86 170 C112 132 138 102 159 73"
        stroke={vein}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.45"
      />
    </svg>
  );
};

export const FloatingDots: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`pointer-events-none select-none dot-grid rounded-xl ${className}`} aria-hidden="true" />
);
