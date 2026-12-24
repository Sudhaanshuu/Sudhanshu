import React, { useState } from 'react';
import { Award, Cloud, Crown, FileBadge2, Medal, Trophy } from 'lucide-react';
import { ACHIEVEMENTS_DATA, AchievementItem } from '../data/portfolioData';
import Reveal from './Reveal';
import SeeMoreButton from './SeeMoreButton';

const INITIAL_MOBILE_ACHIEVEMENTS = 3;

const AchievementIcon: React.FC<{ icon: AchievementItem['icon']; accent: boolean }> = ({
  icon,
  accent,
}) => {
  const cls = `w-4 h-4 sm:w-5 sm:h-5 ${accent ? 'text-accent' : 'text-primary-dark'}`;
  switch (icon) {
    case 'trophy':
      return <Trophy className={cls} strokeWidth={2} />;
    case 'medal':
      return <Medal className={cls} strokeWidth={2} />;
    case 'cloud':
      return <Cloud className={cls} strokeWidth={2} />;
    case 'crown':
      return <Crown className={cls} strokeWidth={2} />;
    case 'certificate':
      return <FileBadge2 className={cls} strokeWidth={2} />;
    case 'award':
    default:
      return <Award className={cls} strokeWidth={2} />;
  }
};

const Achievements: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const hiddenCount = Math.max(0, ACHIEVEMENTS_DATA.length - INITIAL_MOBILE_ACHIEVEMENTS);

  return (
    <section
      id="achievements"
      className="relative bg-background py-8 sm:py-20 lg:py-24 overflow-x-clip scroll-mt-16 sm:scroll-mt-24"
    >
      <div className="relative max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <Reveal>
          <span className="inline-block px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-lg badge-soft text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.14em] mb-2.5 sm:mb-4">
            Honors &amp; Milestones
          </span>
          <h2 className="text-xl sm:text-4xl lg:text-[42px] font-extrabold text-ink tracking-tight">
            Competitions, <span className="text-primary-dark">Ranks</span> &amp;{' '}
            <span className="text-accent">Certifications</span>
          </h2>
          <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-base text-muted">
            Competitive programming ranks, hackathons, and verified technical credentials.
          </p>
        </Reveal>

        <Reveal delayMs={80} className="mt-5 sm:mt-10">
          <ul className="border-t border-line grid grid-cols-1 lg:grid-cols-2 gap-x-12">
            {ACHIEVEMENTS_DATA.map((item, idx) => {
              const isCoral = idx % 2 === 0;
              const hiddenOnMobile = idx >= INITIAL_MOBILE_ACHIEVEMENTS && !showAll;

              return (
                <li
                  key={item.id}
                  className={`${
                    hiddenOnMobile ? 'hidden md:flex' : 'flex'
                  } py-3 sm:py-5 border-b border-line-soft items-start justify-between gap-2.5 sm:gap-4`}
                >
                  <div className="flex items-start gap-2.5 sm:gap-3.5 min-w-0">
                    <span className="mt-0.5 flex-shrink-0">
                      <AchievementIcon icon={item.icon} accent={isCoral} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[13px] sm:text-base font-extrabold text-ink leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-sm text-muted leading-snug sm:leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>

                  {(item.issuer || item.year) && (
                    <div className="text-right flex-shrink-0 tabular-nums">
                      {item.issuer && (
                        <p
                          className={`text-[10.5px] sm:text-xs font-bold ${
                            isCoral ? 'text-accent' : 'text-primary-dark'
                          }`}
                        >
                          {item.issuer}
                        </p>
                      )}
                      {item.year && (
                        <p className="mt-0.5 text-[10.5px] sm:text-xs font-semibold text-muted">
                          {item.year}
                        </p>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {hiddenCount > 0 && (
            <div className="mt-3.5 md:hidden flex justify-center">
              <SeeMoreButton
                expanded={showAll}
                onToggle={() => setShowAll((prev) => !prev)}
                moreLabel={`See more (${hiddenCount} more)`}
                lessLabel="See less"
                variant="teal"
              />
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
};

export default Achievements;
