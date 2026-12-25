import React, { useState } from 'react';
import { ArrowRight, ExternalLink, Layers, Pause, Play } from 'lucide-react';
import { FEATURED_LIVE_PROJECTS, LiveProjectItem } from '../data/portfolioData';
import { GITHUB_PROJECTS } from '../data/githubProjectsData';
import Reveal from './Reveal';

interface ProjectsProps {
  onViewAllProjects: () => void;
}

const ProjectCarouselCard: React.FC<{
  project: LiveProjectItem;
  isClone?: boolean;
}> = ({ project, isClone = false }) => {
  const isCoral = project.accent === 'coral';

  return (
    <article
      className={`${
        isCoral ? 'surface-card-accent' : 'surface-card'
      } w-[calc((100vw-38px)/2)] max-w-[195px] sm:max-w-none sm:w-[264px] lg:w-[292px] flex-shrink-0 rounded-2xl sm:rounded-[22px] overflow-hidden flex flex-col hover:-translate-y-1 group`}
    >
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={isClone ? -1 : undefined}
        className="project-shot-frame h-[82px] min-[400px]:h-[92px] sm:h-[156px] lg:h-[168px] w-full flex items-center justify-center p-1.5 sm:p-2.5 border-b border-line-soft overflow-hidden"
        aria-label={`Visit ${project.title}`}
      >
        <picture className="flex items-center justify-center w-full h-full">
          <source srcSet={project.screenshot.webp} type="image/webp" />
          <img
            src={project.screenshot.png || project.screenshot.webp}
            alt={project.screenshot.alt}
            className="project-shot-inner block max-w-full max-h-full w-auto h-auto object-contain rounded-lg sm:rounded-xl transition-transform duration-300 group-hover:scale-[1.03]"
            loading="eager"
            decoding="async"
          />
        </picture>
      </a>

      <div className="p-2.5 sm:p-4 lg:p-5 flex flex-col flex-grow">
        <p className="text-[9px] sm:text-[10.5px] font-semibold text-muted mb-0.5 sm:mb-1 truncate">
          {project.caption}
        </p>

        <h3 className="text-[12.5px] sm:text-base font-extrabold text-ink tracking-tight leading-snug line-clamp-1">
          {project.title}
        </h3>

        <div className="mt-1 sm:mt-1.5 flex-grow">
          <p className="text-[10px] sm:text-xs text-muted leading-snug sm:leading-relaxed line-clamp-2">
            {project.description}
          </p>
        </div>

        <div className="mt-2 sm:mt-3 flex flex-nowrap sm:flex-wrap gap-1 overflow-hidden">
          {project.tags.map((tag, tagIdx) => (
            <span
              key={tag}
              className={`px-1.5 py-0.5 sm:px-2 rounded-md text-[8px] sm:text-[10px] font-semibold whitespace-nowrap truncate ${
                tagIdx >= 2 ? 'hidden sm:inline-block' : ''
              } ${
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
          tabIndex={isClone ? -1 : undefined}
          className={`mt-2 sm:mt-3.5 pt-1.5 sm:pt-3 border-t border-line-soft inline-flex items-center justify-between gap-1.5 text-[10px] sm:text-xs font-bold transition-colors ${
            isCoral
              ? 'text-accent hover:text-primary-dark'
              : 'text-primary-dark hover:text-accent'
          }`}
        >
          <span className="truncate">
            <span className="sm:hidden">{project.domainLabel}</span>
            <span className="hidden sm:inline">Visit {project.domainLabel}</span>
          </span>
          <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 flex-shrink-0" />
        </a>
      </div>
    </article>
  );
};

const Projects: React.FC<ProjectsProps> = ({ onViewAllProjects }) => {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section
      id="projects"
      className="relative bg-background py-8 sm:py-20 lg:py-24 overflow-x-clip scroll-mt-16 sm:scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="inline-block px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-lg badge-soft text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.14em] mb-2.5 sm:mb-4">
                Shipped Work
              </span>
              <h2 className="text-xl sm:text-4xl lg:text-[42px] font-extrabold text-ink tracking-tight">
                Live Products in <span className="text-accent">Production</span>
              </h2>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-pressed={isPaused}
                aria-label={isPaused ? 'Resume project carousel' : 'Pause project carousel'}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-full border border-line bg-surface text-[11px] sm:text-xs font-bold text-muted hover:text-primary-dark hover:border-primary/40 transition-colors"
              >
                {isPaused ? (
                  <>
                    <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-primary-dark" />
                    <span className="hidden sm:inline">Play</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-accent" />
                    <span className="hidden sm:inline">Pause</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onViewAllProjects}
                className="hidden sm:inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-primary-dark hover:text-accent transition-colors group whitespace-nowrap flex-shrink-0"
              >
                All Projects ({GITHUB_PROJECTS.length})
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Continuous Round-and-Round Carousel (fits 2 cards side-by-side on phone, ~3 on desktop) */}
        <div
          className="projects-marquee-wrapper mt-5 sm:mt-10 py-2 -mx-0.5 px-0.5"
          data-paused={isPaused ? 'true' : 'false'}
        >
          {/* Subtle edge fade gradients on larger screens */}
          <div
            className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-8 lg:w-12 bg-gradient-to-r from-background to-transparent z-10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-8 lg:w-12 bg-gradient-to-l from-background to-transparent z-10"
            aria-hidden="true"
          />

          <div className="projects-marquee-track">
            {/* Primary track */}
            <div className="flex shrink-0 gap-2.5 sm:gap-4 pr-2.5 sm:pr-4">
              {FEATURED_LIVE_PROJECTS.map((project) => (
                <ProjectCarouselCard key={project.id} project={project} />
              ))}
            </div>

            {/* Duplicate track for seamless continuous round-and-round loop */}
            <div
              className="flex shrink-0 gap-2.5 sm:gap-4 pr-2.5 sm:pr-4"
              aria-hidden="true"
            >
              {FEATURED_LIVE_PROJECTS.map((project) => (
                <ProjectCarouselCard
                  key={`${project.id}-clone`}
                  project={project}
                  isClone
                />
              ))}
            </div>
          </div>
        </div>

        {/* Prominent View All Projects CTA */}
        <div className="mt-5 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4">
          <button
            type="button"
            onClick={onViewAllProjects}
            className="btn-accent w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-8 sm:py-3.5 rounded-full text-xs sm:text-[15px] font-bold"
          >
            <Layers className="w-4 h-4" />
            <span>View All Projects ({GITHUB_PROJECTS.length})</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-bold text-primary-dark hover:text-accent transition-colors px-4 py-2"
          >
            Discuss a Project
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
