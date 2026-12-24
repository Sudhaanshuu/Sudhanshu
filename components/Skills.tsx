import React, { useState } from 'react';
import { BrainCircuit, ChevronDown, Cloud, Code2, Database, Server, Wrench } from 'lucide-react';
import { FEATURED_TECH_STACK, SkillGroup, VERIFIED_SKILL_GROUPS } from '../data/portfolioData';
import { FloatingDots } from './OrganicShapes';
import { TechBadgeIcon } from './TechIcons';
import Reveal from './Reveal';

const GroupIcon: React.FC<{ icon: SkillGroup['icon']; coral: boolean }> = ({ icon, coral }) => {
  const cls = `w-4 h-4 ${coral ? 'text-accent' : 'text-primary-dark'}`;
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

  return (
    <section
      id="skills"
      className="relative section-tint-teal py-16 sm:py-20 lg:py-24 overflow-x-clip scroll-mt-20 sm:scroll-mt-24"
    >
      <FloatingDots className="hidden sm:block absolute right-6 lg:right-14 top-20 w-20 h-16 opacity-80" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="inline-block px-3.5 py-1.5 rounded-lg badge-accent-soft text-xs font-extrabold uppercase tracking-[0.14em] mb-4">
                Technical Stack
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-ink tracking-tight">
                Languages, <span className="text-primary-dark">Frameworks</span> &amp;{' '}
                <span className="text-accent">Tools</span>
              </h2>
              <p className="mt-2.5 text-[15px] sm:text-base text-muted">
                Core technologies I use across full-stack web apps, applied AI, and security tooling.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowAllGroups((prev) => !prev)}
              className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-line bg-surface text-sm font-bold text-ink hover:text-accent hover:border-accent/40 transition-colors"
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
        <Reveal delayMs={60} className="mt-8 sm:mt-10">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {FEATURED_TECH_STACK.map((tech, idx) => (
              <div
                key={tech.id}
                className={`border border-line-soft bg-surface/90 rounded-2xl px-3 py-4 flex flex-col items-center justify-center text-center transition-colors ${
                  idx % 3 === 0 ? 'hover:border-accent/45' : 'hover:border-primary/45'
                } ${
                  idx === FEATURED_TECH_STACK.length - 1
                    ? 'col-span-2 sm:col-span-2 lg:col-span-1'
                    : ''
                }`}
              >
                <TechBadgeIcon id={tech.id} className="w-8 h-8 mb-2" />
                <span className="text-[13px] font-bold text-ink leading-tight">{tech.name}</span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Structured specification rows */}
        {showAllGroups && (
          <Reveal delayMs={100} className="mt-10">
            <div className="border-t border-line grid grid-cols-1 md:grid-cols-2 gap-x-10">
              {VERIFIED_SKILL_GROUPS.map((group, idx) => (
                <div
                  key={group.category}
                  className="py-5 border-b border-line-soft flex flex-col sm:flex-row sm:items-baseline justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5 flex-shrink-0">
                    <GroupIcon icon={group.icon} coral={idx % 2 === 1} />
                    <h3 className="text-sm font-extrabold text-ink">{group.category}</h3>
                  </div>

                  <div className="flex flex-wrap sm:justify-end gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-md bg-surface/90 border border-line-soft text-xs font-semibold text-ink/90"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
};

export default Skills;
