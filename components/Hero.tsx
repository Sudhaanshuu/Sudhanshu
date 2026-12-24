import React, { useState } from 'react';
import { ArrowRight, Briefcase, Terminal } from 'lucide-react';
import { SITE_INFO } from '../data/portfolioData';
import { CornerCoralAccent, FloatingDots, OrganicBackdropBlob, SectionBadge } from './OrganicShapes';
import SeeMoreButton from './SeeMoreButton';

const Hero: React.FC = () => {
  const [showMore, setShowMore] = useState(false);

  return (
    <section
      id="home"
      className="relative bg-background pt-20 sm:pt-32 lg:pt-36 pb-6 sm:pb-14 lg:pb-16 overflow-x-clip overflow-y-visible scroll-mt-0"
    >
      <CornerCoralAccent
        position="top-right"
        className="w-20 h-20 sm:w-48 sm:h-48 lg:w-60 lg:h-60 opacity-95"
      />

      <div className="relative max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-12 gap-x-2.5 gap-y-3 sm:gap-x-6 sm:gap-y-4 lg:gap-x-8 lg:gap-y-0 items-center">
          {/* Top-Left Title Block (stays side-by-side with image on phone & tablet) */}
          <div className="col-span-7 lg:col-span-6 lg:self-end z-10 text-left">
            <SectionBadge
              variant="accent"
              icon={<Terminal className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-accent" />}
              className="mb-2 sm:mb-5 !px-2.5 !py-0.5 sm:!px-3.5 sm:!py-1.5 !text-[10px] sm:!text-[13px]"
            >
              Hi, I&apos;m
            </SectionBadge>

            <h1 className="text-[24px] min-[375px]:text-[28px] sm:text-5xl lg:text-6xl xl:text-[68px] font-extrabold leading-[1.04] tracking-tight">
              <span className="block text-ink">{SITE_INFO.brandFirst}</span>
              <span className="block text-accent">{SITE_INFO.brandLast}</span>
            </h1>

            <p className="mt-1.5 sm:mt-4 lg:mt-5 text-[11px] min-[375px]:text-xs sm:text-lg lg:text-[22px] font-bold text-ink leading-snug max-w-xl">
              {SITE_INFO.role}
            </p>
          </div>

          {/* Right 3D Developer Illustration (scales small in same row on phone; spans 2 rows on desktop) */}
          <div className="col-span-5 lg:col-span-6 lg:row-span-2 relative flex items-center justify-center">
            <div className="relative w-full max-w-[155px] min-[390px]:max-w-[175px] sm:max-w-[300px] lg:max-w-[590px] aspect-[4/3] flex items-center justify-center">
              <OrganicBackdropBlob
                variant="hero"
                className="absolute inset-0 w-[108%] h-[108%] -left-[4%] -top-[4%] opacity-95"
              />
              <FloatingDots className="hidden sm:block absolute -left-4 bottom-8 w-20 h-20 opacity-85" />
              <span
                className="hidden sm:block animate-pulse-dot pointer-events-none absolute top-6 right-12 w-3.5 h-3.5 rounded-full bg-accent opacity-65"
                aria-hidden="true"
              />
              <span
                className="hidden sm:block animate-pulse-dot pointer-events-none absolute bottom-10 left-8 w-3 h-3 rounded-full bg-primary opacity-55"
                style={{ animationDelay: '1.1s' }}
                aria-hidden="true"
              />

              <picture className="relative z-10 w-[94%] sm:w-[96%] flex justify-center">
                <source srcSet="/images/hero-developer.webp" type="image/webp" />
                <img
                  src="/images/hero-developer.png"
                  alt="3D illustration of Sudhanshu Kumar wearing glasses and a teal hoodie working on a silver laptop with an S monogram"
                  className="w-full h-auto object-contain illustration-blend animate-float-slow select-none"
                  width={1327}
                  height={1186}
                  fetchPriority="high"
                />
              </picture>
            </div>
          </div>

          {/* Bio, Meta & CTAs (full width under row 1 on mobile, continues left col on desktop) */}
          <div className="col-span-12 lg:col-span-6 lg:self-start z-10 text-left">
            <p
              className={`mt-0.5 sm:mt-2 lg:mt-3.5 text-xs sm:text-[15px] lg:text-base text-muted leading-relaxed max-w-xl ${
                showMore ? '' : 'line-clamp-2 sm:line-clamp-none'
              }`}
            >
              I build full-stack web products, run neural matting models directly in the browser
              with WebGPU/WASM, and audit web applications for practical security — from clean
              frontends to production APIs.
            </p>

            <div className="mt-1 sm:hidden">
              <SeeMoreButton
                expanded={showMore}
                onToggle={() => setShowMore((prev) => !prev)}
                variant="inline"
              />
            </div>

            <p
              className={`mt-2 sm:mt-4 text-[11px] sm:text-[13px] font-semibold tracking-wide text-primary-dark ${
                showMore ? 'block' : 'hidden sm:block'
              }`}
            >
              AI Engineer at TCS &middot; Creator of{' '}
              <a
                href="https://www.pixir.in"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-primary/40 underline-offset-4 hover:text-accent transition-colors"
              >
                Pixir.in
              </a>{' '}
              &middot; {SITE_INFO.location}
            </p>

            <div className="mt-3.5 sm:mt-7 lg:mt-8 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3.5">
              <a
                href="#projects"
                className="btn-primary inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 py-2.5 sm:px-7 sm:py-3.5 rounded-full text-xs sm:text-[15px] font-bold whitespace-nowrap"
              >
                <span>
                  View <span className="hidden sm:inline">My </span>Projects
                </span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2.5} />
              </a>
              <a
                href="#contact"
                className="btn-accent inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 py-2.5 sm:px-7 sm:py-3.5 rounded-full text-xs sm:text-[15px] font-bold whitespace-nowrap"
              >
                <Briefcase className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2.4} />
                Hire Me
              </a>
            </div>
          </div>
        </div>
      </div>

      <CornerCoralAccent
        position="bottom-right"
        className="w-16 h-16 sm:w-32 sm:h-32 opacity-85"
      />
    </section>
  );
};

export default Hero;
