import React, { useState } from 'react';
import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_DATA, EXPERIENCE_DATA } from '../data/portfolioData';
import { CornerCoralAccent, OrganicBackdropBlob } from './OrganicShapes';
import Reveal from './Reveal';
import SeeMoreButton from './SeeMoreButton';

const INITIAL_MOBILE_EXPERIENCE = 2;

const Experience: React.FC = () => {
  const [showAllExp, setShowAllExp] = useState(false);

  return (
    <section
      id="experience"
      className="relative section-tint-teal py-8 sm:py-20 lg:py-24 overflow-x-clip scroll-mt-16 sm:scroll-mt-24"
    >
      <CornerCoralAccent
        position="top-left"
        className="w-14 h-14 sm:w-32 sm:h-32 opacity-80"
      />

      <div className="relative max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-12 gap-x-2.5 gap-y-4 sm:gap-x-6 lg:gap-x-10 lg:gap-y-0 items-start">
          {/* Top-Left Section Header (stays side-by-side with illustration on phone & tablet) */}
          <Reveal className="col-span-7 lg:col-span-7 self-center lg:self-start">
            <span className="inline-block px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-lg badge-accent-soft text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.14em] mb-2 sm:mb-4">
              Career &amp; Education
            </span>
            <h2 className="text-[18px] min-[375px]:text-[20px] sm:text-3xl lg:text-[42px] font-extrabold text-ink leading-[1.14] tracking-tight">
              Experience &amp; <span className="text-accent">Academic</span> Background
            </h2>
            <p className="mt-1.5 sm:mt-2.5 text-[11px] sm:text-base text-muted leading-snug sm:leading-relaxed">
              Roles in enterprise AI engineering, full-stack product delivery, and open source.
            </p>
          </Reveal>

          {/* Right 3D Trophy & Books Illustration (small beside heading on phone; sticky on desktop) */}
          <div className="col-span-5 lg:col-span-5 lg:row-span-2 lg:sticky lg:top-28 flex flex-col items-center self-center lg:self-start">
            <Reveal delayMs={100} className="w-full max-w-[140px] min-[390px]:max-w-[165px] sm:max-w-[260px] lg:max-w-[460px]">
              <div className="relative aspect-[854/729] flex items-center justify-center">
                <OrganicBackdropBlob
                  variant="experience"
                  className="absolute inset-0 w-[108%] h-[108%] -left-[4%] -top-[4%]"
                />
                <span
                  className="hidden sm:block animate-pulse-dot pointer-events-none absolute top-4 left-10 w-3.5 h-3.5 rounded-full bg-accent opacity-70"
                  aria-hidden="true"
                />
                <span
                  className="hidden sm:block animate-pulse-dot pointer-events-none absolute bottom-8 right-6 w-3.5 h-3.5 rounded-full bg-primary opacity-50"
                  style={{ animationDelay: '1.2s' }}
                  aria-hidden="true"
                />

                <picture className="relative z-10 w-[94%] flex justify-center">
                  <source srcSet="/images/experience-trophy-books.webp" type="image/webp" />
                  <img
                    src="/images/experience-trophy-books.png"
                    alt="3D golden trophy resting on stacked teal hardcover books surrounded by botanical leaves"
                    className="w-full h-auto object-contain illustration-blend animate-float-slow select-none"
                    width={854}
                    height={729}
                    loading="eager"
                  />
                </picture>
              </div>
            </Reveal>
          </div>

          {/* Left Timelines Column */}
          <div className="col-span-12 lg:col-span-7">
            {/* Experience Timeline */}
            <div className="mt-1 sm:mt-9">
              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-5">
                <span className="w-7 h-7 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl surface-icon-chip-teal flex items-center justify-center flex-shrink-0">
                  <Briefcase className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-surface" />
                </span>
                <h3 className="text-base sm:text-xl font-extrabold text-ink tracking-tight">
                  Experience
                </h3>
              </div>

              <div className="relative pl-6 sm:pl-11 space-y-3 sm:space-y-5">
                <div
                  className="timeline-line absolute left-[6px] sm:left-[11px] top-4 bottom-4 sm:top-6 sm:bottom-6 w-[2px] sm:w-[3px] rounded-full"
                  aria-hidden="true"
                />

                {EXPERIENCE_DATA.map((exp, idx) => {
                  const isAccent = idx === 0;
                  const hiddenOnMobile = idx >= INITIAL_MOBILE_EXPERIENCE && !showAllExp;

                  return (
                    <div
                      key={`${exp.company}-${exp.role}`}
                      className={hiddenOnMobile ? 'hidden md:block' : 'block'}
                    >
                      <article
                        className={`relative ${
                          isAccent ? 'surface-card-accent' : 'surface-card'
                        } rounded-2xl sm:rounded-3xl`}
                      >
                        <span
                          className={`${
                            isAccent ? 'timeline-dot-accent' : 'timeline-dot'
                          } absolute -left-[24px] sm:-left-[42px] top-4 sm:top-7 w-3.5 h-3.5 sm:w-[18px] sm:h-[18px] rounded-full`}
                          aria-hidden="true"
                        />
                        <div className="p-3.5 sm:p-6">
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1.5 sm:gap-2.5">
                            <div>
                              <h4 className="text-sm sm:text-lg font-extrabold text-ink leading-snug">
                                {exp.role}
                              </h4>
                              <p
                                className={`text-xs sm:text-sm font-bold mt-0.5 ${
                                  isAccent ? 'text-accent' : 'text-primary-dark'
                                }`}
                              >
                                {exp.company}
                              </p>
                            </div>
                            <span
                              className={`${
                                isAccent ? 'badge-date-accent' : 'badge-date'
                              } self-start px-2.5 py-0.5 sm:px-3.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold whitespace-nowrap`}
                            >
                              {exp.duration}
                            </span>
                          </div>
                          <p className="mt-1.5 sm:mt-2 inline-flex items-center gap-1 sm:gap-1.5 text-[10.5px] sm:text-xs font-semibold text-muted">
                            <MapPin
                              className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${
                                isAccent ? 'text-accent' : 'text-primary'
                              }`}
                            />
                            {exp.location}
                          </p>
                          <ul className="mt-2 sm:mt-3 space-y-1 sm:space-y-1.5 text-[11.5px] sm:text-sm text-muted leading-relaxed">
                            {exp.points.map((point, pIdx) => (
                              <li
                                key={point}
                                className={`${
                                  pIdx >= 2 && !showAllExp ? 'hidden md:flex' : 'flex'
                                } items-start gap-2 sm:gap-2.5`}
                              >
                                <span
                                  className={`w-1.5 h-1.5 rounded-full mt-1.5 sm:mt-2 flex-shrink-0 ${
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
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 md:hidden flex justify-center">
                <SeeMoreButton
                  expanded={showAllExp}
                  onToggle={() => setShowAllExp((prev) => !prev)}
                  moreLabel="See more experience"
                  lessLabel="See less"
                  variant="accent"
                />
              </div>
            </div>

            {/* Education Timeline */}
            <div className="mt-6 sm:mt-10">
              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-5">
                <span className="w-7 h-7 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl surface-icon-chip-coral flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-surface" />
                </span>
                <h3 className="text-base sm:text-xl font-extrabold text-ink tracking-tight">
                  Education
                </h3>
              </div>

              <div className="relative pl-6 sm:pl-11 space-y-2.5 sm:space-y-5">
                <div
                  className="timeline-line absolute left-[6px] sm:left-[11px] top-4 bottom-4 sm:top-6 sm:bottom-6 w-[2px] sm:w-[3px] rounded-full"
                  aria-hidden="true"
                />

                {EDUCATION_DATA.map((edu, idx) => (
                  <Reveal key={edu.degree} delayMs={idx * 70}>
                    <article className="relative surface-card rounded-2xl sm:rounded-3xl">
                      <span
                        className={`${
                          idx === 0 ? 'timeline-dot-accent' : 'timeline-dot'
                        } absolute -left-[24px] sm:-left-[42px] top-4 sm:top-7 w-3.5 h-3.5 sm:w-[18px] sm:h-[18px] rounded-full`}
                        aria-hidden="true"
                      />
                      <div className="p-3.5 sm:p-6">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1.5 sm:gap-2.5">
                          <div>
                            <h4 className="text-[13.5px] sm:text-lg font-extrabold text-ink leading-snug">
                              {edu.degree}
                            </h4>
                            <p className="text-xs sm:text-sm font-bold text-primary-dark mt-0.5">
                              {edu.institution}
                            </p>
                          </div>
                          <span className="badge-date-accent self-start px-2.5 py-0.5 sm:px-3.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold whitespace-nowrap">
                            {edu.years}
                          </span>
                        </div>
                        <p className="mt-1.5 sm:mt-2.5 text-[11px] sm:text-xs font-bold text-muted">
                          CGPA: <span className="text-ink">{edu.cgpa}</span>
                        </p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
