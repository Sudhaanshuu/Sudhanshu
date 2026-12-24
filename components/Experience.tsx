import React from 'react';
import { Briefcase, GraduationCap, History, MapPin } from 'lucide-react';
import { EDUCATION_DATA, EXPERIENCE_DATA } from '../data/portfolioData';
import { CornerCoralAccent, OrganicBackdropBlob, SectionBadge } from './OrganicShapes';
import Reveal from './Reveal';

const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="relative section-tint-teal py-16 sm:py-20 lg:py-24 overflow-x-clip"
    >
      <CornerCoralAccent
        position="top-left"
        className="w-24 h-24 sm:w-32 sm:h-32 opacity-80"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-10 items-start">
          {/* Left Timeline Column */}
          <div className="lg:col-span-7">
            <Reveal>
              <SectionBadge
                variant="accent"
                icon={<History className="w-3.5 h-3.5 text-accent" />}
                className="mb-4"
              >
                My Journey
              </SectionBadge>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-ink leading-[1.12] tracking-tight">
                Experience &amp; <span className="text-accent">Education</span>
              </h2>
              <p className="mt-2.5 text-[15px] sm:text-base text-muted">
                A journey of engineering AI systems, shipping full-stack products, and giving back
                to open source.
              </p>
            </Reveal>

            {/* EXPERIENCE GROUP — Heading sits cleanly OUTSIDE the vertical timeline line (zero overlap!) */}
            <div className="mt-9">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-10 h-10 rounded-2xl surface-icon-chip-teal flex items-center justify-center flex-shrink-0">
                  <Briefcase className="w-5 h-5 text-surface" />
                </span>
                <h3 className="text-xl font-extrabold text-ink tracking-tight">Experience</h3>
              </div>

              <div className="relative pl-9 sm:pl-11 space-y-5">
                <div
                  className="timeline-line absolute left-[11px] top-6 bottom-6 w-[3px] rounded-full"
                  aria-hidden="true"
                />

                {EXPERIENCE_DATA.map((exp, idx) => {
                  const isAccent = idx === 0;
                  return (
                    <Reveal key={`${exp.company}-${exp.role}`} delayMs={idx * 70}>
                      <article
                        className={`relative ${
                          isAccent ? 'surface-card-accent' : 'surface-card'
                        } rounded-3xl`}
                      >
                        <span
                          className={`${
                            isAccent ? 'timeline-dot-accent' : 'timeline-dot'
                          } absolute -left-[34px] sm:-left-[42px] top-7 w-[18px] h-[18px] rounded-full`}
                          aria-hidden="true"
                        />
                        <div className="p-5 sm:p-6">
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                            <div>
                              <h4 className="text-lg font-extrabold text-ink leading-snug">
                                {exp.role}
                              </h4>
                              <p
                                className={`text-sm font-bold mt-0.5 ${
                                  isAccent ? 'text-accent' : 'text-primary-dark'
                                }`}
                              >
                                {exp.company}
                              </p>
                            </div>
                            <span
                              className={`${
                                isAccent ? 'badge-date-accent' : 'badge-date'
                              } self-start px-3.5 py-1 rounded-full text-xs font-bold whitespace-nowrap`}
                            >
                              {exp.duration}
                            </span>
                          </div>
                          <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
                            <MapPin
                              className={`w-3.5 h-3.5 ${isAccent ? 'text-accent' : 'text-primary'}`}
                            />
                            {exp.location}
                          </p>
                          <ul className="mt-3 space-y-1.5 text-sm text-muted leading-relaxed">
                            {exp.points.map((point) => (
                              <li key={point} className="flex items-start gap-2.5">
                                <span
                                  className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ${
                                    isAccent ? 'bg-accent' : 'bg-primary'
                                  }`}
                                  aria-hidden="true"
                                />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </div>

            {/* EDUCATION GROUP — Separate heading & timeline container (zero overlap!) */}
            <div className="mt-10">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-10 h-10 rounded-2xl surface-icon-chip-coral flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-5 h-5 text-surface" />
                </span>
                <h3 className="text-xl font-extrabold text-ink tracking-tight">Education</h3>
              </div>

              <div className="relative pl-9 sm:pl-11 space-y-5">
                <div
                  className="timeline-line absolute left-[11px] top-6 bottom-6 w-[3px] rounded-full"
                  aria-hidden="true"
                />

                {EDUCATION_DATA.map((edu, idx) => (
                  <Reveal key={edu.degree} delayMs={idx * 70}>
                    <article className="relative surface-card rounded-3xl">
                      <span
                        className={`${
                          idx === 0 ? 'timeline-dot-accent' : 'timeline-dot'
                        } absolute -left-[34px] sm:-left-[42px] top-7 w-[18px] h-[18px] rounded-full`}
                        aria-hidden="true"
                      />
                      <div className="p-5 sm:p-6">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                          <div>
                            <h4 className="text-lg font-extrabold text-ink leading-snug">
                              {edu.degree}
                            </h4>
                            <p className="text-sm font-bold text-primary-dark mt-0.5">
                              {edu.institution}
                            </p>
                          </div>
                          <span className="badge-date-accent self-start px-3.5 py-1 rounded-full text-xs font-bold whitespace-nowrap">
                            {edu.years}
                          </span>
                        </div>
                        <p className="mt-2.5 inline-flex items-center gap-2 px-3 py-1 rounded-full badge-soft text-xs font-bold">
                          CGPA: <span className="text-ink">{edu.cgpa}</span>
                        </p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          {/* Right 3D Trophy & Books Illustration (sticky on desktop) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col items-center">
            <Reveal delayMs={100} className="w-full max-w-[420px] sm:max-w-[460px]">
              <div className="relative aspect-[4/3] flex items-center justify-center">
                <OrganicBackdropBlob
                  variant="experience"
                  className="absolute inset-0 w-[108%] h-[108%] -left-[4%] -top-[4%]"
                />
                <span
                  className="animate-pulse-dot pointer-events-none absolute top-4 left-10 w-3.5 h-3.5 rounded-full bg-accent opacity-70"
                  aria-hidden="true"
                />
                <span
                  className="animate-pulse-dot pointer-events-none absolute bottom-8 right-6 w-3.5 h-3.5 rounded-full bg-primary opacity-50"
                  style={{ animationDelay: '1.2s' }}
                  aria-hidden="true"
                />

                <picture className="relative z-10 w-[94%] flex justify-center">
                  <source srcSet="/images/experience-trophy-books.webp" type="image/webp" />
                  <img
                    src="/images/experience-trophy-books.png"
                    alt="3D golden trophy resting on stacked teal hardcover books surrounded by botanical leaves"
                    className="w-full h-auto object-contain illustration-blend animate-float-slow select-none"
                    width={920}
                    height={785}
                    loading="eager"
                  />
                </picture>
              </div>

              <div className="mt-5 surface-card rounded-3xl p-6 text-center">
                <p className="text-xs font-extrabold uppercase tracking-widest text-accent">
                  Core Focus
                </p>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  Combining AI engineering at TCS, full-stack product craftsmanship, open-source
                  collaboration, and hands-on web security to ship dependable software.
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <span className="badge-soft px-3 py-1 rounded-full text-[11px] font-bold">
                    AI Engineering
                  </span>
                  <span className="badge-accent-soft px-3 py-1 rounded-full text-[11px] font-bold">
                    Cybersecurity
                  </span>
                  <span className="badge-ink-soft px-3 py-1 rounded-full text-[11px] font-bold">
                    Open Source
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
