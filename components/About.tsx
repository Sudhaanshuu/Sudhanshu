import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SITE_INFO } from '../data/portfolioData';
import { CornerCoralAccent, FloatingDots, OrganicBackdropBlob } from './OrganicShapes';
import Reveal from './Reveal';
import SeeMoreButton from './SeeMoreButton';

const ABOUT_FACTS = [
  { label: 'Current Role', value: 'AI Engineer at TCS', accent: false },
  { label: 'Education', value: 'B.Tech CSE, C.V. Raman Global University', accent: true },
  { label: 'Flagship Product', value: 'Pixir.in (On-Device AI)', accent: false },
  { label: 'Location', value: SITE_INFO.location, accent: true },
];

const About: React.FC = () => {
  const [showMore, setShowMore] = useState(false);

  return (
    <section
      id="about"
      className="relative bg-background py-8 sm:py-20 lg:py-24 overflow-x-clip scroll-mt-16 sm:scroll-mt-24"
    >
      <CornerCoralAccent
        position="bottom-right"
        className="w-16 h-16 sm:w-36 sm:h-36 opacity-85"
      />

      <div className="relative max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-12 gap-x-2.5 gap-y-3 sm:gap-x-6 sm:gap-y-4 lg:gap-x-10 lg:gap-y-0 items-center">
          {/* Top-Left Title Block (stays side-by-side with image on phone & tablet) */}
          <Reveal className="col-span-7 lg:col-span-6 lg:self-end">
            <span className="inline-block px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-lg badge-soft text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.14em] mb-2 sm:mb-4">
              About Me
            </span>

            <h2 className="text-[18px] min-[375px]:text-[20px] sm:text-3xl lg:text-[42px] font-extrabold text-ink leading-[1.16] tracking-tight">
              Software built for <span className="text-primary-dark">speed</span>, clarity, and{' '}
              <span className="text-accent">user privacy.</span>
            </h2>
          </Reveal>

          {/* Right 3D Laptop + Security Shield Illustration (small in same row on phone; spans 2 rows on desktop) */}
          <Reveal delayMs={100} className="col-span-5 lg:col-span-6 lg:row-span-2 flex justify-center">
            <div className="relative w-full max-w-[150px] min-[390px]:max-w-[170px] sm:max-w-[290px] lg:max-w-[560px] aspect-[4/3] flex items-center justify-center">
              <OrganicBackdropBlob
                variant="about"
                className="absolute inset-0 w-[108%] h-[108%] -left-[4%] -top-[4%]"
              />
              <FloatingDots className="hidden sm:block absolute left-2 top-6 w-16 h-16 opacity-75" />
              <span
                className="hidden sm:block animate-pulse-dot pointer-events-none absolute top-10 right-6 w-3.5 h-3.5 rounded-full bg-accent opacity-70"
                aria-hidden="true"
              />

              <picture className="relative z-10 w-[94%] flex justify-center">
                <source srcSet="/images/about-laptop-shield.webp" type="image/webp" />
                <img
                  src="/images/about-laptop-shield.png"
                  alt="3D illustration of a silver laptop displaying code symbols with a teal security shield and padlock surrounded by botanical leaves"
                  className="w-full h-auto object-contain illustration-blend animate-float-gentle select-none"
                  width={1254}
                  height={1254}
                  loading="eager"
                />
              </picture>
            </div>
          </Reveal>

          {/* Body, Facts & Actions */}
          <Reveal className="col-span-12 lg:col-span-6 lg:self-start">
            <p
              className={`mt-0.5 sm:mt-3 lg:mt-5 text-xs sm:text-[15px] lg:text-base text-muted leading-relaxed max-w-xl ${
                showMore ? '' : 'line-clamp-3 sm:line-clamp-none'
              }`}
            >
              I&apos;m Sudhanshu Kumar, an AI Engineer at TCS who enjoys taking products from
              early architecture to live deployment. Outside of enterprise automation, I build
              independent web tools like <strong className="text-ink font-bold">Pixir.in</strong>{' '}
              — an on-device WebGPU/WASM image matting utility designed so user files never leave
              the browser.
            </p>

            <div className={showMore ? 'block' : 'hidden sm:block'}>
              <p className="mt-2.5 sm:mt-3.5 text-xs sm:text-[15px] lg:text-base text-muted leading-relaxed max-w-xl">
                My background spans a Computer Science B.Tech from C.V. Raman Global University,
                full-stack product internships, and hands-on application security — focusing on
                clean codebases, resilient APIs, and interfaces without bloat.
              </p>

              {/* Plain structured quick facts with subtle 55/25/20 dot markers */}
              <dl className="mt-4 sm:mt-7 pt-3.5 sm:pt-6 border-t border-line-soft grid grid-cols-2 gap-x-4 sm:gap-x-8 gap-y-2.5 sm:gap-y-4 max-w-xl">
                {ABOUT_FACTS.map((fact) => (
                  <div key={fact.label}>
                    <dt className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.1em] sm:tracking-[0.14em] text-muted">
                      <span
                        className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                          fact.accent ? 'bg-accent' : 'bg-primary'
                        }`}
                        aria-hidden="true"
                      />
                      {fact.label}
                    </dt>
                    <dd className="mt-0.5 sm:mt-1 text-xs sm:text-sm font-bold text-ink">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-1.5 sm:hidden">
              <SeeMoreButton
                expanded={showMore}
                onToggle={() => setShowMore((prev) => !prev)}
                moreLabel="See more"
                lessLabel="See less"
                variant="inline"
              />
            </div>

            <div className="mt-4 sm:mt-8 grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3">
              <a
                href="#experience"
                className="btn-primary inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 py-2.5 sm:px-7 sm:py-3.5 rounded-full text-xs sm:text-[15px] font-bold whitespace-nowrap"
              >
                View Timeline
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2.5} />
              </a>
              <a
                href="#contact"
                className="btn-secondary inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 py-2.5 sm:px-7 sm:py-3.5 rounded-full text-xs sm:text-[15px] font-bold whitespace-nowrap"
              >
                Get in Touch
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
