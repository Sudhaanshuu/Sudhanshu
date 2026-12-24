import React from 'react';
import { ArrowRight, BookOpen, ExternalLink, FolderKanban, HeartPulse, Scissors } from 'lucide-react';
import { FEATURED_LIVE_PROJECTS, LiveProjectItem } from '../data/portfolioData';
import { SectionBadge } from './OrganicShapes';
import Reveal from './Reveal';

const RealProjectIcon: React.FC<{ id: LiveProjectItem['id']; isCoral: boolean }> = ({
  id,
  isCoral,
}) => {
  const cls = `w-5 h-5 ${isCoral ? 'text-accent' : 'text-primary-dark'}`;
  if (id === 'pixir') return <Scissors className={cls} strokeWidth={2.2} />;
  if (id === 'medicsys') return <HeartPulse className={cls} strokeWidth={2.2} />;
  return <BookOpen className={cls} strokeWidth={2.2} />;
};

const Projects: React.FC = () => {
  return (
    <section
      id="projects"
      className="relative bg-background py-16 sm:py-20 lg:py-24 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <SectionBadge
                variant="accent"
                icon={<FolderKanban className="w-3.5 h-3.5 text-accent" />}
                className="mb-3"
              >
                Live Showcase
              </SectionBadge>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
                Featured <span className="text-accent">Projects</span>
              </h2>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-ink hover:text-accent transition-colors group"
            >
              Build Something Together
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURED_LIVE_PROJECTS.map((project, idx) => {
            const isCoral = project.accent === 'coral';
            return (
              <Reveal key={project.id} delayMs={idx * 75}>
                <article className="surface-card rounded-3xl overflow-hidden flex flex-col h-full hover:-translate-y-1.5 group">
                  {/* Fixed-height padded showcase frame: all 3 cards align to the exact same pixel while showing 100% of every screenshot */}
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-shot-frame h-[220px] sm:h-[244px] lg:h-[240px] w-full flex items-center justify-center p-4 sm:p-5 border-b border-line-soft overflow-hidden"
                    aria-label={`Visit ${project.title}`}
                  >
                    {project.screenshot && (
                      <picture className="flex items-center justify-center w-full h-full">
                        <source srcSet={project.screenshot.webp} type="image/webp" />
                        <img
                          src={project.screenshot.png}
                          alt={project.screenshot.alt}
                          className="project-shot-inner block max-w-full max-h-full w-auto h-auto object-contain rounded-xl transition-transform duration-300 group-hover:scale-[1.03]"
                          loading="lazy"
                        />
                      </picture>
                    )}
                  </a>

                  <div className="p-6 flex flex-col flex-grow">
                    <p className="text-[11.5px] font-semibold text-muted mb-3">
                      {project.caption}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-3.5">
                      {project.tags.slice(0, 3).map((tag, tIdx) => (
                        <span
                          key={tag}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap ${
                            tIdx === 1 ? 'badge-accent-soft' : 'badge-soft'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                          isCoral ? 'surface-icon-chip-accent' : 'surface-icon-chip'
                        }`}
                      >
                        <RealProjectIcon id={project.id} isCoral={isCoral} />
                      </div>
                      <h3 className="text-xl font-extrabold text-ink tracking-tight">
                        {project.title}
                      </h3>
                    </div>

                    <p className="mt-2.5 text-sm text-muted leading-relaxed flex-grow">
                      {project.description}
                    </p>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-5 inline-flex items-center gap-2 text-sm font-bold transition-colors ${
                        isCoral
                          ? 'text-accent hover:text-primary-dark'
                          : 'text-primary-dark hover:text-accent'
                      }`}
                    >
                      Visit {project.domainLabel}
                      <ExternalLink className="w-4 h-4" />
                    </a>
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

export default Projects;
