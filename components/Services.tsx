import React, { useState } from 'react';
import { SERVICES } from '../data/portfolioData';
import { FloatingDots } from './OrganicShapes';
import { ServiceIcon3D } from './TechIcons';
import Reveal from './Reveal';
import SeeMoreButton from './SeeMoreButton';

const Services: React.FC = () => {
  const [showMoreDetails, setShowMoreDetails] = useState(false);

  return (
    <section
      id="services"
      className="relative bg-background py-8 sm:py-24 lg:py-28 overflow-x-clip scroll-mt-16 sm:scroll-mt-24"
    >
      <FloatingDots className="hidden md:block absolute right-10 top-16 w-24 h-24 opacity-75" />

      <div className="relative z-10 max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl px-0.5 sm:px-0">
          <span className="inline-block px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-lg badge-accent-soft text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.14em] mb-2.5 sm:mb-4">
            Capabilities
          </span>
          <h2 className="text-xl sm:text-4xl lg:text-[42px] font-extrabold text-ink tracking-tight leading-[1.14]">
            What I <span className="text-accent">Build</span> &amp;{' '}
            <span className="text-primary-dark">Deliver</span>
          </h2>
          <p className="mt-1.5 sm:mt-3.5 text-xs sm:text-base text-muted font-medium leading-relaxed">
            From frontend architecture to applied AI pipelines and web security reviews.
          </p>
        </Reveal>

        <Reveal delayMs={80} className="mt-5 sm:mt-14">
          <div className="border border-line rounded-2xl sm:rounded-3xl overflow-hidden bg-surface grid grid-cols-2">
            {SERVICES.map((service, index) => {
              const isCoral = index % 2 === 1;
              const cellBorders = [
                index < 2 ? 'border-b border-line-soft' : '',
                index % 2 === 0 ? 'border-r border-line-soft' : '',
              ]
                .filter(Boolean)
                .join(' ');

              return (
                <article
                  key={service.id}
                  className={`p-3 sm:p-10 lg:p-11 flex flex-col justify-between transition-colors ${
                    isCoral ? 'hover:bg-accent/[0.03]' : 'hover:bg-primary-soft/25'
                  } ${cellBorders}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 sm:gap-4 mb-2.5 sm:mb-6">
                      <span
                        className={`px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded-md font-mono text-[10px] sm:text-xs font-extrabold tracking-widest ${
                          isCoral ? 'badge-accent-soft' : 'badge-soft'
                        }`}
                      >
                        0{index + 1}
                      </span>
                      <ServiceIcon3D
                        type={service.icon}
                        className="w-6 h-6 sm:w-11 sm:h-11 flex-shrink-0"
                      />
                    </div>

                    <h3 className="text-[13px] sm:text-xl font-extrabold tracking-tight text-ink leading-tight">
                      {service.title}
                    </h3>
                    <p
                      className={`mt-0.5 sm:mt-1 text-[11px] sm:text-sm font-bold leading-snug ${
                        isCoral ? 'text-accent' : 'text-primary-dark'
                      }`}
                    >
                      {service.description}
                    </p>
                    <p
                      className={`mt-1.5 sm:mt-3 text-[11px] sm:text-sm text-muted leading-snug sm:leading-relaxed ${
                        showMoreDetails ? '' : 'line-clamp-2 sm:line-clamp-none'
                      }`}
                    >
                      {service.details}
                    </p>
                  </div>

                  <p
                    className={`mt-2.5 sm:mt-7 pt-2 sm:pt-4 border-t border-line-soft text-[10px] sm:text-xs font-semibold text-ink/80 tracking-wide ${
                      showMoreDetails ? 'block' : 'hidden sm:block'
                    }`}
                  >
                    {service.highlights.join(' \u00B7 ')}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-3 sm:hidden flex justify-center">
            <SeeMoreButton
              expanded={showMoreDetails}
              onToggle={() => setShowMoreDetails((prev) => !prev)}
              moreLabel="See more details"
              lessLabel="See less"
              variant="accent"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Services;
