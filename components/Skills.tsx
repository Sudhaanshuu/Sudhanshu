import React, { useState } from 'react';
import { BrainCircuit, ChevronDown, Cloud, Code2, Database, Server, Wrench } from 'lucide-react';
import { FEATURED_TECH_STACK, SkillGroup, VERIFIED_SKILL_GROUPS } from '../data/portfolioData';
import { FloatingDots } from './OrganicShapes';
import { TechBadgeIcon } from './TechIcons';
import Reveal from './Reveal';
import SeeMoreButton from './SeeMoreButton';

const GroupIcon: React.FC<{ icon: SkillGroup['icon']; coral: boolean }> = ({ icon, coral }) => {
  const cls = `w-3.5 h-3.5 sm:w-4 sm:h-4 ${coral ? 'text-accent' : 'text-primary-dark'}`;
  switch (icon) {
    case 'code':
      return <Code2 className={cls} />;
    case 'server':
      return <Server className={cls} />;
    case 'database':
      return <Database className={cls} />;
    case 'brain':
      return <BrainCircuit className={cls} />;
    case 'wrench':
      return <Wrench className={cls} />;
    case 'cloud':
    default:
      return <Cloud className={cls} />;
  }
};

const Skills: React.FC = () => {
  const [showAllGroups, setShowAllGroups] = useState(true);
  const [mobileShowGroups, setMobileShowGroups] = useState(false);

  return (
    <section
      id="skills"
      className="relative section-tint-teal py-8 sm:py-20 lg:py-24 overflow-x-clip scroll-mt-16 sm:scroll-mt-24"
    >
      <FloatingDots className="hidden sm:block absolute right-6 lg:right-14 top-20 w-20 h-16 opacity-80" />

      <div className="relative max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
            <div>
              <span className="inline-block px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-lg badge-accent-soft text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.14em] mb-2.5 sm:mb-4">
                Technical Stack
              </span>
              <h2 className="text-xl sm:text-4xl lg:text-[42px] font-extrabold text-ink tracking-tight">
                Languages, <span className="text-primary-dark">Frameworks</span> &amp;{' '}
                <span className="text-accent">Tools</span>
              </h2>
              <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-base text-muted">
                Core technologies I use across full-stack web apps, applied AI, and security tooling.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowAllGroups((prev) => !prev)}
              className="hidden md:inline-flex self-start sm:self-auto items-center gap-1.5 px-4 py-2 rounded-full border border-line bg-surface text-sm font-bold text-ink hover:text-accent hover:border-accent/40 transition-colors"
              aria-expanded={showAllGroups}
            >
              {showAllGroups ? 'Compact View' : 'Full Matrix'}
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  showAllGroups ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>
        </Reveal>

        {/* Minimal horizontal icon rail */}
        <Reveal delayMs={60} className="mt-5 sm:mt-10">
          <div className="flex flex-wrap justify-center gap-1.5 sm:gap-3 lg:grid lg:grid-cols-7">
            {FEATURED_TECH_STACK.map((tech, idx) => (
              <div
                key={tech.id}
                className={`w-[calc(25%-5px)] sm:w-[calc(25%-9px)] lg:w-auto border border-line-soft bg-surface/90 rounded-xl sm:rounded-2xl px-0.5 py-2.5 sm:px-3 sm:py-4 flex flex-col items-center justify-center text-center transition-colors ${
                  idx % 3 === 0 ? 'hover:border-accent/45' : 'hover:border-primary/45'
                }`}
              >
                <TechBadgeIcon id={tech.id} className="w-5 h-5 sm:w-8 sm:h-8 mb-1 sm:mb-2" />
                <span className="text-[8.5px] min-[375px]:text-[9.5px] sm:text-[13px] font-bold text-ink leading-tight whitespace-nowrap max-w-full">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-3.5 md:hidden flex justify-center">
            <SeeMoreButton
              expanded={mobileShowGroups}
              onToggle={() => setMobileShowGroups((prev) => !prev)}
              moreLabel={`See more (${VERIFIED_SKILL_GROUPS.length} skill groups)`}
              lessLabel="See less"
              variant="teal"
            />
          </div>
        </Reveal>

        {/* Structured specification rows */}
        <div
          className={`mt-5 sm:mt-10 ${mobileShowGroups ? 'block' : 'hidden'} ${
            showAllGroups ? 'md:block' : 'md:hidden'
          }`}
        >
          <div className="border-t border-line grid grid-cols-1 md:grid-cols-2 gap-x-10">
            {VERIFIED_SKILL_GROUPS.map((group, idx) => (
              <div
                key={group.category}
                className="py-3 sm:py-5 border-b border-line-soft flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-3"
              >
                <div className="flex items-center gap-2 flex-shrink-0">
                  <GroupIcon icon={group.icon} coral={idx % 2 === 1} />
                  <h3 className="text-xs sm:text-sm font-extrabold text-ink">{group.category}</h3>
                </div>

                <div className="flex flex-wrap sm:justify-end gap-1 sm:gap-1.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md bg-surface/90 border border-line-soft text-[10.5px] sm:text-xs font-semibold text-ink/90"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
