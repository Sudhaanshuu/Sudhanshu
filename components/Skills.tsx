import React, { useState } from 'react';
import { BrainCircuit, ChevronDown, Cloud, Code2, Database, Server, Wrench } from 'lucide-react';
import { FEATURED_TECH_STACK, SkillGroup, VERIFIED_SKILL_GROUPS } from '../data/portfolioData';
import { FloatingDots, SectionBadge } from './OrganicShapes';
import { TechBadgeIcon } from './TechIcons';
import Reveal from './Reveal';

const GroupIcon: React.FC<{ icon: SkillGroup['icon'] }> = ({ icon }) => {
  const cls = 'w-5 h-5 text-surface';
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

const TECH_ACCENTS = [
  { card: 'surface-card-accent', stripe: 'stripe-coral', label: 'badge-accent-soft' },
  { card: 'surface-card', stripe: 'stripe-teal', label: 'badge-soft' },
  { card: 'surface-card-multi', stripe: 'stripe-mix', label: 'badge-soft' },
  { card: 'surface-card', stripe: 'stripe-ink', label: 'badge-ink-soft' },
  { card: 'surface-card', stripe: 'stripe-teal', label: 'badge-soft' },
  { card: 'surface-card-accent', stripe: 'stripe-coral', label: 'badge-accent-soft' },
  { card: 'surface-card-multi', stripe: 'stripe-mix', label: 'badge-ink-soft' },
];

const GROUP_STYLES = [
  { card: 'surface-card', stripe: 'stripe-teal', chip: 'surface-icon-chip-teal', pill: 'badge-soft', altPill: 'badge-accent-soft' },
  { card: 'surface-card-accent', stripe: 'stripe-coral', chip: 'surface-icon-chip-coral', pill: 'badge-accent-soft', altPill: 'badge-soft' },
  { card: 'surface-card-multi', stripe: 'stripe-ink', chip: 'surface-icon-chip-ink', pill: 'badge-ink-soft', altPill: 'badge-soft' },
  { card: 'surface-card-accent', stripe: 'stripe-mix', chip: 'surface-icon-chip-coral', pill: 'badge-soft', altPill: 'badge-accent-soft' },
  { card: 'surface-card', stripe: 'stripe-teal', chip: 'surface-icon-chip-teal', pill: 'badge-ink-soft', altPill: 'badge-soft' },
  { card: 'surface-card-multi', stripe: 'stripe-coral', chip: 'surface-icon-chip-ink', pill: 'badge-accent-soft', altPill: 'badge-ink-soft' },
];

const Skills: React.FC = () => {
  const [showAllGroups, setShowAllGroups] = useState(true);

  return (
    <section
      id="skills"
      className="relative section-tint-teal py-16 sm:py-20 lg:py-24 overflow-x-clip"
    >
      <FloatingDots className="hidden sm:block absolute right-6 lg:right-14 top-20 w-20 h-16 opacity-80" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <SectionBadge
                variant="accent"
                icon={<Code2 className="w-3.5 h-3.5 text-accent" />}
                className="mb-4"
              >
                My Skills
              </SectionBadge>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-ink tracking-tight">
                Tech Stack &amp; <span className="text-accent">Skills</span>
              </h2>
              <p className="mt-2 text-[15px] sm:text-base text-muted">
                A continuous learner crafting full-stack, AI, and security-first solutions.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowAllGroups((prev) => !prev)}
              className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-full badge-soft text-sm font-bold text-primary-dark hover:text-accent transition-colors"
              aria-expanded={showAllGroups}
            >
              {showAllGroups ? 'Hide Full Breakdown' : 'Show Full Breakdown'}
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  showAllGroups ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>
        </Reveal>

        {/* Reference-matched floating horizontal tech cards with multi-tone 55/25/20 accents */}
        <div className="mt-8 sm:mt-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3.5 sm:gap-4">
          {FEATURED_TECH_STACK.map((tech, idx) => {
            const st = TECH_ACCENTS[idx % TECH_ACCENTS.length];
            return (
              <Reveal
                key={tech.id}
                delayMs={idx * 45}
                className={
                  idx === FEATURED_TECH_STACK.length - 1
                    ? 'col-span-2 sm:col-span-2 lg:col-span-1'
                    : ''
                }
              >
                <div
                  className={`${st.card} rounded-2xl flex flex-col h-full hover:-translate-y-1.5 group`}
                >
                  <div className="px-3 py-5 flex flex-col items-center justify-center text-center flex-grow">
                    <div className="w-12 h-12 rounded-xl surface-icon-chip flex items-center justify-center mb-2.5 transition-transform duration-300 group-hover:scale-110">
                      <TechBadgeIcon id={tech.id} className="w-9 h-9" />
                    </div>
                    <span className="text-[13.5px] font-extrabold text-ink leading-tight">
                      {tech.name}
                    </span>
                    <span className={`mt-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold ${st.label}`}>
                      {tech.category}
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Organized verified skills with rich multi-tone cards */}
        {showAllGroups && (
          <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {VERIFIED_SKILL_GROUPS.map((group, idx) => {
              const st = GROUP_STYLES[idx % GROUP_STYLES.length];
              return (
                <Reveal key={group.category} delayMs={idx * 55}>
                  <article
                    className={`${st.card} rounded-3xl h-full flex flex-col hover:-translate-y-1`}
                  >
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex items-center gap-3 mb-4">
                        <div
                          className={`w-11 h-11 rounded-2xl ${st.chip} flex items-center justify-center flex-shrink-0`}
                        >
                          <GroupIcon icon={group.icon} />
                        </div>
                        <h3 className="text-[16px] font-extrabold text-ink leading-snug">
                          {group.category}
                        </h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {group.skills.map((skill, sIdx) => (
                          <span
                            key={skill}
                            className={`px-3 py-1.5 rounded-full text-xs font-bold ${
                              sIdx % 3 === 0 ? st.altPill : st.pill
                            }`}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Skills;
