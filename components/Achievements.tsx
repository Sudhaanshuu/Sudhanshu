import React from 'react';
import { Award, Cloud, Crown, FileBadge2, Medal, Trophy } from 'lucide-react';
import { ACHIEVEMENTS_DATA, AchievementItem } from '../data/portfolioData';
import { SectionBadge } from './OrganicShapes';
import Reveal from './Reveal';

const AchievementIcon: React.FC<{ icon: AchievementItem['icon'] }> = ({ icon }) => {
  const cls = 'w-6 h-6 text-surface';
  switch (icon) {
    case 'trophy':
      return <Trophy className={cls} strokeWidth={2.2} />;
    case 'medal':
      return <Medal className={cls} strokeWidth={2.2} />;
    case 'cloud':
      return <Cloud className={cls} strokeWidth={2.2} />;
    case 'crown':
      return <Crown className={cls} strokeWidth={2.2} />;
    case 'certificate':
      return <FileBadge2 className={cls} strokeWidth={2.2} />;
    case 'award':
    default:
      return <Award className={cls} strokeWidth={2.2} />;
  }
};

const ACH_STYLES = [
  { card: 'surface-card-accent', stripe: 'stripe-coral', chip: 'surface-icon-chip-coral', badge: 'badge-date-accent', issuer: 'text-accent' },
  { card: 'surface-card', stripe: 'stripe-teal', chip: 'surface-icon-chip-teal', badge: 'badge-date', issuer: 'text-primary-dark' },
  { card: 'surface-card-multi', stripe: 'stripe-ink', chip: 'surface-icon-chip-ink', badge: 'badge-ink-soft', issuer: 'text-ink' },
  { card: 'surface-card', stripe: 'stripe-mix', chip: 'surface-icon-chip-teal', badge: 'badge-date', issuer: 'text-primary-dark' },
  { card: 'surface-card-accent', stripe: 'stripe-coral', chip: 'surface-icon-chip-coral', badge: 'badge-date-accent', issuer: 'text-accent' },
  { card: 'surface-card-multi', stripe: 'stripe-teal', chip: 'surface-icon-chip-ink', badge: 'badge-ink-soft', issuer: 'text-ink' },
];

const Achievements: React.FC = () => {
  return (
    <section
      id="achievements"
      className="relative bg-background py-16 sm:py-20 lg:py-24 overflow-x-clip"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <SectionBadge
              variant="accent"
              icon={<Trophy className="w-3.5 h-3.5 text-accent" />}
              className="mb-4"
            >
              Milestones
            </SectionBadge>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-ink tracking-tight">
              Achievements &amp; <span className="text-accent">Recognition</span>
            </h2>
            <p className="mt-2 text-[15px] sm:text-base text-muted">
              Verified competitive ranks, hackathons, certifications, and championship honors.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ACHIEVEMENTS_DATA.map((item, idx) => {
            const st = ACH_STYLES[idx % ACH_STYLES.length];
            return (
              <Reveal key={item.id} delayMs={idx * 60}>
                <article
                  className={`${st.card} rounded-3xl h-full flex flex-col hover:-translate-y-1.5 group`}
                >
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div
                        className={`w-12 h-12 rounded-2xl ${st.chip} flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-105`}
                      >
                        <AchievementIcon icon={item.icon} />
                      </div>
                      <span className={`${st.badge} px-3 py-1 rounded-full text-xs font-bold`}>
                        {item.year ?? 'Verified'}
                      </span>
                    </div>
                    <h3 className="text-[17px] font-extrabold text-ink leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed flex-grow">
                      {item.detail}
                    </p>
                    {item.issuer && (
                      <div className="mt-4 pt-3 border-t border-line-soft">
                        <p className={`text-xs font-extrabold ${st.issuer}`}>{item.issuer}</p>
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
