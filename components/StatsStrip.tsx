import React from 'react';
import { Award, MapPin, Rocket, Trophy } from 'lucide-react';
import { HERO_STATS, StatItem } from '../data/portfolioData';
import Reveal from './Reveal';

const StatIcon: React.FC<{ icon: StatItem['icon']; tone: 'teal' | 'coral' | 'ink' }> = ({
  icon,
  tone,
}) => {
  const cls = 'w-6 h-6 sm:w-7 sm:h-7 text-surface';
  switch (icon) {
    case 'rocket':
      return <Rocket className={cls} strokeWidth={2.2} />;
    case 'trophy':
      return <Trophy className={cls} strokeWidth={2.2} />;
    case 'award':
      return <Award className={cls} strokeWidth={2.2} />;
    case 'pin':
    default:
      return <MapPin className={cls} strokeWidth={2.2} />;
  }
  void tone;
};

const StatsStrip: React.FC = () => {
  const tones: Array<'coral' | 'teal' | 'ink'> = ['coral', 'teal', 'coral', 'ink'];

  return (
    <section aria-label="Key highlights" className="relative bg-background py-6 sm:py-8 lg:py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="surface-card rounded-[28px] overflow-hidden">
            <div className="grid grid-cols-2 lg:grid-cols-4">
              {HERO_STATS.map((stat, idx) => {
                const tone = tones[idx % tones.length];
                const borderClasses = [
                  idx % 2 === 0 ? 'border-r border-line-soft' : '',
                  idx < 2 ? 'border-b lg:border-b-0 border-line-soft' : '',
                  idx === 1 ? 'lg:border-r lg:border-line-soft' : '',
                ]
                  .filter(Boolean)
                  .join(' ');

                const chipCls =
                  tone === 'coral'
                    ? 'surface-icon-chip-coral'
                    : tone === 'ink'
                    ? 'surface-icon-chip-ink'
                    : 'surface-icon-chip-teal';

                const valueCls =
                  tone === 'coral'
                    ? 'text-accent'
                    : tone === 'teal'
                    ? 'text-primary-dark'
                    : 'text-ink';

                return (
                  <div
                    key={stat.id}
                    className={`stat-cell flex flex-col items-center justify-center text-center px-4 py-6 sm:py-7 lg:py-8 ${borderClasses}`}
                  >
                    <div
                      className={`w-12 h-12 rounded-2xl ${chipCls} flex items-center justify-center mb-3`}
                    >
                      <StatIcon icon={stat.icon} tone={tone} />
                    </div>
                    <p
                      className={`text-2xl sm:text-3xl font-extrabold tracking-tight leading-none ${valueCls}`}
                    >
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-xs sm:text-sm font-semibold text-muted">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default StatsStrip;
