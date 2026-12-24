import React from 'react';
import { SectionBadge } from './OrganicShapes';

interface SectionTitleProps {
  subtitle: string;
  title: string;
  accentWord?: string;
  className?: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({
  subtitle,
  title,
  accentWord,
  className = '',
}) => {
  return (
    <div className={className}>
      <SectionBadge className="mb-3">{subtitle}</SectionBadge>
      <h2 className="text-3xl lg:text-4xl font-extrabold text-ink tracking-tight">
        {title}{' '}
        {accentWord && <span className="text-accent">{accentWord}</span>}
      </h2>
    </div>
  );
};

export default SectionTitle;
