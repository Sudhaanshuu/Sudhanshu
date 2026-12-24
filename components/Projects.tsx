import React, { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { FEATURED_LIVE_PROJECTS } from '../data/portfolioData';
import Reveal from './Reveal';
import SeeMoreButton from './SeeMoreButton';

const INITIAL_MOBILE_PROJECTS = 2;

const Projects: React.FC = () => {
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const hiddenCount = Math.max(0, FEATURED_LIVE_PROJECTS.length - INITIAL_MOBILE_PROJECTS);

  return (
    <section
      id="projects"
      className="relative bg-background py-8 sm:py-20 lg:py-24 overflow-x-clip scroll-mt-16 sm:scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex items-end justify-between gap-3">
            <div>
              <span className="inline-block px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-lg badge-soft text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.14em] mb-2.5 sm:mb-4">
                Shipped Work
              </span>
              <h2 className="text-xl sm:text-4xl lg:text-[42px] font-extrabold text-ink tracking-tight">
                Live Products in <span className="text-accent">Production</span>
              </h2>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-1 sm:gap-1.5 text-xs sm:text-sm font-bold text-primary-dark hover:text-accent transition-colors group whitespace-nowrap flex-shrink-0"
            >
              Discuss a Project
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>

        <div className="mt-5 sm:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
          {FEATURED_LIVE_PROJECTS.map((project, idx) => {
            const isCoral = project.accent === 'coral';
            const isCardExpanded = Boolean(expandedCards[project.id]);
            const hiddenOnMobile = idx >= INITIAL_MOBILE_PROJECTS && !showAllProjects;

            return (
              <div
                key={project.id}
                className={hiddenOnMobile ? 'hidden md:block' : 'block'}
              >
                <article
                  className={`${
                    isCoral ? 'surface-card-accent' : 'surface-card'
                  } rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col h-full hover:-translate-y-1.5 group`}
                >
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-shot-frame h-[135px] sm:h-[244px] lg:h-[240px] w-full flex items-center justify-center p-2.5 sm:p-5 border-b border-line-soft overflow-hidden"
                    aria-label={`Visit ${project.title}`}
                  >
                    <picture className="flex items-center justify-center w-full h-full">
                      <source srcSet={project.screenshot.webp} type="image/webp" />
                      <img
                        src={project.screenshot.png}
                        alt={project.screenshot.alt}
                        className="project-shot-inner block max-w-full max-h-full w-auto h-auto object-contain rounded-lg sm:rounded-xl transition-transform duration-300 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </picture>
                  </a>

                  <div className="p-3.5 sm:p-6 flex flex-col flex-grow">
                    <p className="text-[10px] sm:text-[11.5px] font-semibold text-muted mb-1 sm:mb-2">
                      {project.caption}
                    </p>

                    <h3 className="text-base sm:text-xl font-extrabold text-ink tracking-tight">
                      {project.title}
                    </h3>

                    <p
                      className={`mt-1 sm:mt-2.5 text-xs sm:text-sm text-muted leading-relaxed flex-grow ${
                        isCardExpanded ? '' : 'line-clamp-2 sm:line-clamp-none'
                      }`}
                    >
                      {project.description}
                    </p>

                    <div className="mt-1 sm:hidden">
                      <SeeMoreButton
                        expanded={isCardExpanded}
                        onToggle={() => toggleCard(project.id)}
                        variant="inline"
                      />
                    </div>

                    <div className="mt-2.5 sm:mt-4 flex flex-wrap gap-1 sm:gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-2 py-0.5 sm:px-2.5 rounded-md text-[10px] sm:text-[11px] font-semibold whitespace-nowrap ${
                            isCoral
                              ? 'badge-accent-soft'
                              : 'bg-primary-soft/55 text-primary-dark'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-3 sm:mt-5 pt-2.5 sm:pt-4 border-t border-line-soft inline-flex items-center justify-between gap-2 text-xs sm:text-sm font-bold transition-colors ${
                        isCoral
                          ? 'text-accent hover:text-primary-dark'
                          : 'text-primary-dark hover:text-accent'
                      }`}
                    >
                      <span>Visit {project.domainLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </a>
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        {hiddenCount > 0 && (
          <div className="mt-4 md:hidden flex justify-center">
            <SeeMoreButton
              expanded={showAllProjects}
              onToggle={() => setShowAllProjects((prev) => !prev)}
              moreLabel={`See more (${hiddenCount} more project${hiddenCount > 1 ? 's' : ''})`}
              lessLabel="See less"
              variant="teal"
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
