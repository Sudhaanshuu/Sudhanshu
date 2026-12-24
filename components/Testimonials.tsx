import React from 'react';
import { ArrowUpRight, BookOpen, ExternalLink, HeartPulse, MessageSquareQuote, Scissors } from 'lucide-react';
import { LIVE_PRODUCT_BACKLINKS, SITE_INFO } from '../data/portfolioData';
import { SectionBadge } from './OrganicShapes';
import Reveal from './Reveal';

const Testimonials: React.FC = () => {
  return (
    <section
      id="testimonials"
      className="relative section-tint-teal py-16 sm:py-20 lg:py-24 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <SectionBadge
              variant="accent"
              icon={<MessageSquareQuote className="w-3.5 h-3.5 text-accent" />}
              className="mb-4"
            >
              Testimonials &amp; Ecosystem
            </SectionBadge>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-ink tracking-tight">
              What People <span className="text-accent">Say</span>
            </h2>
            <p className="mt-2 text-[15px] sm:text-base text-muted max-w-xl">
              Feedback slots connected to the live products and platforms I&apos;ve built — ready
              for verified client and user quotes as they come in.
            </p>
          </div>

          <a
            href={SITE_INFO.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap"
          >
            Add a Review on LinkedIn
            <ExternalLink className="w-4 h-4" />
          </a>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {LIVE_PRODUCT_BACKLINKS.map((item, idx) => {
            const isCoral = idx === 1;
            const isMulti = idx === 2;
            void isMulti;
            return (
              <Reveal key={item.id} delayMs={idx * 70}>
                <article
                  className={`${
                    isCoral ? 'surface-card-accent' : 'surface-card'
                  } rounded-3xl h-full flex flex-col hover:-translate-y-1.5 group`}
                >
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                          isCoral ? 'badge-accent-soft' : isMulti ? 'badge-ink-soft' : 'badge-soft'
                        }`}
                      >
                        {item.id === 'pixir-review' ? (
                          <Scissors className="w-3.5 h-3.5" />
                        ) : item.id === 'medicsys-review' ? (
                          <HeartPulse className="w-3.5 h-3.5" />
                        ) : (
                          <BookOpen className="w-3.5 h-3.5" />
                        )}
                        {item.tag}
                      </span>
                      <span className="text-[11px] font-bold text-muted uppercase tracking-wider">
                        Live Site
                      </span>
                    </div>

                    <div className="text-4xl font-extrabold leading-none text-accent opacity-70 mb-2" aria-hidden="true">
                      &ldquo;
                    </div>
                    <p className="text-sm text-muted leading-relaxed flex-grow">
                      {item.placeholderNote}
                    </p>

                    <div className="mt-5 pt-4 border-t border-line-soft flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-extrabold text-ink">{item.name}</p>
                        <p className="text-xs font-medium text-muted">{item.role}</p>
                      </div>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${item.name}`}
                        className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-xs font-bold transition-transform group-hover:scale-105 ${
                          isCoral ? 'btn-accent' : 'btn-primary'
                        }`}
                      >
                        Visit
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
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

export default Testimonials;
