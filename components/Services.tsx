import React from 'react';
import { SERVICES } from '../data/portfolioData';
import { FloatingDots, SectionBadge, WaveSeparator } from './OrganicShapes';
import { ServiceIcon3D } from './TechIcons';
import Reveal from './Reveal';
import { Layers } from 'lucide-react';

const SERVICE_STYLES = [
  {
    card: 'surface-card',
    stripe: 'stripe-teal',
    chip: 'surface-icon-chip',
    badge: 'badge-soft',
    titleAccent: 'text-primary-dark',
    dot: 'bg-primary',
  },
  {
    card: 'surface-card-accent',
    stripe: 'stripe-coral',
    chip: 'surface-icon-chip-accent',
    badge: 'badge-accent-soft',
    titleAccent: 'text-accent',
    dot: 'bg-accent',
  },
  {
    card: 'surface-card-multi',
    stripe: 'stripe-ink',
    chip: 'surface-icon-chip-ink',
    badge: 'badge-ink-soft',
    titleAccent: 'text-ink',
    dot: 'bg-primary-dark',
  },
  {
    card: 'surface-card-accent',
    stripe: 'stripe-mix',
    chip: 'surface-icon-chip-coral',
    badge: 'badge-accent-soft',
    titleAccent: 'text-accent',
    dot: 'bg-accent',
  },
];

const Services: React.FC = () => {
  return (
    <section
      id="services"
      className="relative bg-background pt-12 sm:pt-16 lg:pt-20 overflow-x-clip"
    >
      <FloatingDots className="hidden md:block absolute right-10 top-14 w-24 h-24 opacity-75" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 lg:pb-20">
        <Reveal className="text-center max-w-2xl mx-auto">
          <SectionBadge
            variant="accent"
            icon={<Layers className="w-3.5 h-3.5 text-accent" />}
            className="mb-4"
          >
            What I Do
          </SectionBadge>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-ink tracking-tight">
            Services I <span className="text-accent">Offer</span>
          </h2>
          <p className="mt-2.5 text-[15px] sm:text-base text-muted font-medium">
            Engineering fast, secure, intelligent, and thoughtfully crafted digital products.
          </p>
        </Reveal>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {SERVICES.map((service, index) => {
            const st = SERVICE_STYLES[index % SERVICE_STYLES.length];
            const darkIcon = index === 2 || index === 3;
            return (
              <Reveal key={service.id} delayMs={index * 70}>
                <article
                  className={`${st.card} rounded-3xl h-full flex flex-col hover:-translate-y-1.5 group`}
                >
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center mb-4">
                      <div
                        className={`w-14 h-14 rounded-2xl ${st.chip} flex items-center justify-center transition-transform duration-300 group-hover:scale-105`}
                      >
                        <ServiceIcon3D
                          type={service.icon}
                          className={`w-10 h-10 ${darkIcon ? 'brightness-110' : ''}`}
                        />
                      </div>
                    </div>

                    <h3 className={`text-lg font-extrabold tracking-tight ${st.titleAccent}`}>
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-semibold text-ink">
                      {service.description}
                    </p>
                    <p className="mt-2 text-[13px] text-muted leading-relaxed flex-grow">
                      {service.details}
                    </p>

                    <div className="mt-4 pt-3.5 border-t border-line-soft flex flex-wrap gap-1.5">
                      {service.highlights.map((tag) => (
                        <span
                          key={tag}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold ${st.badge}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} aria-hidden="true" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      <WaveSeparator className="h-14 sm:h-20 lg:h-24 -mb-px" variant="soft" />
    </section>
  );
};

export default Services;
