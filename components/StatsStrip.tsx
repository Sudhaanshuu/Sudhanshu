import React from 'react';
import { HERO_STATS } from '../data/portfolioData';
import Reveal from './Reveal';

const StatsStrip: React.FC = () => {
  return (
    <section aria-label="Key highlights" className="relative bg-background py-2 sm:py-6">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <Reveal>
          <dl className="border-y border-line grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-line-soft">
            {HERO_STATS.map((stat, idx) => (
              <div
                key={stat.id}
                className={`py-3 sm:py-7 px-2.5 sm:px-6 flex flex-col justify-between ${
                  idx % 2 === 1 ? 'border-l border-line-soft lg:border-l' : ''
                } ${idx < 2 ? 'border-b lg:border-b-0 border-line-soft' : ''}`}
              >
                <dt className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.14em] text-muted">
                  {stat.label}
                </dt>
                <dd className="mt-1 sm:mt-2 text-xl sm:text-[34px] font-extrabold tracking-tight leading-none tabular-nums text-ink">
                  <span className={idx === 2 ? 'text-accent' : 'text-primary-dark'}>
                    {stat.value}
                  </span>
                </dd>
                <p className="mt-1 sm:mt-2 text-[10.5px] sm:text-xs text-muted leading-snug">
                  {stat.note}
                </p>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
};

export default StatsStrip;
