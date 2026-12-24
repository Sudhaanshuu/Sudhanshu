import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { FEATURED_LIVE_PROJECTS } from '../data/portfolioData';
import Reveal from './Reveal';

const Projects: React.FC = () => {
  return (
    <section
      id="projects"
      className="relative bg-background py-16 sm:py-20 lg:py-24 overflow-x-clip scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="inline-block px-3.5 py-1.5 rounded-lg badge-soft text-xs font-extrabold uppercase tracking-[0.14em] mb-4">
                Shipped Work
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-ink tracking-tight">
                Live Products in <span className="text-accent">Production</span>
              </h2>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-primary-dark hover:text-accent transition-colors group"
            >
              Discuss a Project
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURED_LIVE_PROJECTS.map((project, idx) => {
            const isCoral = project.accent === 'coral';
            return (
              <Reveal key={project.id} delayMs={idx * 75}>
                <article
                  className={`${
                    isCoral ? 'surface-card-accent' : 'surface-card'
                  } rounded-3xl overflow-hidden flex flex-col h-full hover:-translate-y-1.5 group`}
                >
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-shot-frame h-[220px] sm:h-[244px] lg:h-[240px] w-full flex items-center justify-center p-4 sm:p-5 border-b border-line-soft overflow-hidden"
                    aria-label={`Visit ${project.title}`}
                  >
                    <picture className="flex items-center justify-center w-full h-full">
                      <source srcSet={project.screenshot.webp} type="image/webp" />
                      <img
                        src={project.screenshot.png}
                        alt={project.screenshot.alt}
                        className="project-shot-inner block max-w-full max-h-full w-auto h-auto object-contain rounded-xl transition-transform duration-300 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </picture>
                  </a>

                  <div className="p-6 flex flex-col flex-grow">
                    <p className="text-[11.5px] font-semibold text-muted mb-2">
                      {project.caption}
                    </p>

                    <h3 className="text-xl font-extrabold text-ink tracking-tight">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-muted leading-relaxed flex-grow">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-2.5 py-0.5 rounded-md text-[11px] font-semibold whitespace-nowrap ${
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
                      className={`mt-5 pt-4 border-t border-line-soft inline-flex items-center justify-between gap-2 text-sm font-bold transition-colors ${
                        isCoral
                          ? 'text-accent hover:text-primary-dark'
                          : 'text-primary-dark hover:text-accent'
                      }`}
                    >
                      <span>Visit {project.domainLabel}</span>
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
