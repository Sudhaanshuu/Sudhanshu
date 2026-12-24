import React from 'react';
import { ChevronDown } from 'lucide-react';

interface SeeMoreButtonProps {
  expanded: boolean;
  onToggle: () => void;
  moreLabel?: string;
  lessLabel?: string;
  variant?: 'teal' | 'accent' | 'inline';
  className?: string;
}

const SeeMoreButton: React.FC<SeeMoreButtonProps> = ({
  expanded,
  onToggle,
  moreLabel = 'See more',
  lessLabel = 'See less',
  variant = 'teal',
  className = '',
}) => {
  if (variant === 'inline') {
    return (
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        className={`inline-flex items-center gap-1 text-[11px] font-bold text-primary-dark hover:text-accent transition-colors ${className}`}
      >
        <span>{expanded ? lessLabel : moreLabel}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${
            expanded ? 'rotate-180' : ''
          }`}
        />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={expanded}
      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${
        variant === 'accent'
          ? 'badge-accent-soft hover:border-accent/45'
          : 'badge-soft hover:border-primary/45'
      } ${className}`}
    >
      <span>{expanded ? lessLabel : moreLabel}</span>
      <ChevronDown
        className={`w-3.5 h-3.5 transition-transform duration-200 ${
          expanded ? 'rotate-180' : ''
        }`}
      />
    </button>
  );
};

export default SeeMoreButton;
