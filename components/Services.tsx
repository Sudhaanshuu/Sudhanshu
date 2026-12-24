import React from 'react';
import { SERVICES } from '../data/portfolioData';
import { FloatingDots } from './OrganicShapes';
import { ServiceIcon3D } from './TechIcons';
import Reveal from './Reveal';

const Services: React.FC = () => {
  return (
    <section
      id="services"
      className="relative bg-background py-20 sm:py-24 lg:py-28 overflow-x-clip scroll-mt-20 sm:scroll-mt-24"
    >
      <FloatingDots className="hidden md:block absolute right-10 top-16 w-24 h-24 opacity-75" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl px-1 sm:px-0">
          <span className="inline-block px-3.5 py-1.5 rounded-lg badge-accent-soft text-xs font-extrabold uppercase tracking-[0.14em] mb-4">
            Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-ink tracking-tight leading-[1.14]">
            What I <span className="text-accent">Build</span> &amp;{' '}
            <span className="text-primary-dark">Deliver</span>
          </h2>
          <p className="mt-3.5 text-[15px] sm:text-base text-muted font-medium leading-relaxed">
            From frontend architecture to applied AI pipelines and web security reviews.
          </p>
        </Reveal>

        <Reveal delayMs={80} className="mt-10 sm:mt-14">
          <div className="border border-line rounded-3xl overflow-hidden bg-surface grid grid-cols-1 md:grid-cols-2">
            {SERVICES.map((service, index) => {
              const isCoral = index % 2 === 1;
              const cellBorders = [
                index < 2 ? 'md:border-b md:border-line-soft' : '',
                index % 2 === 0 ? 'md:border-r md:border-line-soft' : '',
                index < SERVICES.length - 1 ? 'border-b border-line-soft md:border-b-0' : '',
              ]
                .filter(Boolean)
                .join(' ');

              return (
                <article
                  key={service.id}
                  className={`p-8 sm:p-10 lg:p-11 flex flex-col justify-between transition-colors ${
                    isCoral ? 'hover:bg-accent/[0.03]' : 'hover:bg-primary-soft/25'
                  } ${cellBorders}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-6">
                      <span
                        className={`px-2.5 py-1 rounded-md font-mono text-xs font-extrabold tracking-widest ${
                          isCoral ? 'badge-accent-soft' : 'badge-soft'
                        }`}
                      >
                        0{index + 1}
                      </span>
                      <ServiceIcon3D type={service.icon} className="w-11 h-11 flex-shrink-0" />
                    </div>

                    <h3 className="text-xl font-extrabold tracking-tight text-ink">
                      {service.title}
                    </h3>
                    <p
                      className={`mt-1 text-sm font-bold ${
                        isCoral ? 'text-accent' : 'text-primary-dark'
                      }`}
                    >
                      {service.description}
                    </p>
                    <p className="mt-3 text-sm text-muted leading-relaxed">
                      {service.details}
                    </p>
                  </div>

                  <p className="mt-7 pt-4 border-t border-line-soft text-xs font-semibold text-ink/80 tracking-wide">
                    {service.highlights.join(' \u00B7 ')}
                  </p>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Services;
