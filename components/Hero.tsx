import React from 'react';
import { ArrowRight, Briefcase, Cpu, ShieldCheck, Terminal } from 'lucide-react';
import { SITE_INFO } from '../data/portfolioData';
import { CornerCoralAccent, FloatingDots, OrganicBackdropBlob, SectionBadge } from './OrganicShapes';

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative bg-background pt-28 sm:pt-32 lg:pt-36 pb-10 sm:pb-14 lg:pb-16 overflow-x-clip overflow-y-visible"
    >
      {/* Clean coral corner accents matching reference */}
      <CornerCoralAccent
        position="top-right"
        className="w-36 h-36 sm:w-48 sm:h-48 lg:w-60 lg:h-60 opacity-95"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 xl:col-span-6 z-10 text-left">
            <SectionBadge
              variant="accent"
              icon={<Terminal className="w-3.5 h-3.5 text-accent" />}
              className="mb-5"
            >
              Hi, I&apos;m
            </SectionBadge>

            <h1 className="text-[44px] sm:text-6xl xl:text-[68px] font-extrabold leading-[1.03] tracking-tight">
              <span className="block text-ink">{SITE_INFO.brandFirst}</span>
              <span className="block text-accent">{SITE_INFO.brandLast}</span>
            </h1>

            <p className="mt-4 sm:mt-5 text-lg sm:text-xl lg:text-[22px] font-bold text-ink leading-snug max-w-xl">
              {SITE_INFO.role}
            </p>

            <p className="mt-3.5 text-[15px] sm:text-base text-muted leading-relaxed max-w-xl">
              I engineer modern, scalable full-stack web experiences, build practical AI-powered
              utilities, and explore offensive &amp; defensive cybersecurity — from OWASP auditing
              and privacy-first architectures to turning bold ideas into fast, secure products that
              people actually trust and use every day.
            </p>

            {/* Quick specialty pills mixing teal, coral & ink */}
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold badge-soft">
                <Cpu className="w-3.5 h-3.5 text-primary" />
                AI Engineering
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold badge-accent-soft">
                <ShieldCheck className="w-3.5 h-3.5 text-accent" />
                Web Security &amp; Audits
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold badge-ink-soft">
                Full Stack Architecture
              </span>
            </div>

            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
              <a
                href="#projects"
                className="btn-primary inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-[15px] font-bold"
              >
                View My Projects
                <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
              </a>
              <a
                href="#contact"
                className="btn-accent inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-[15px] font-bold"
              >
                <Briefcase className="w-4 h-4" strokeWidth={2.4} />
                Hire Me
              </a>
            </div>
          </div>

          {/* Right 3D Developer Illustration (Swapped from About Me!) */}
          <div className="lg:col-span-6 xl:col-span-6 relative flex items-center justify-center">
            <div className="relative w-full max-w-[460px] sm:max-w-[540px] lg:max-w-[590px] aspect-[4/3] flex items-center justify-center">
              <OrganicBackdropBlob
                variant="hero"
                className="absolute inset-0 w-[108%] h-[108%] -left-[4%] -top-[4%] opacity-95"
              />
              <FloatingDots className="hidden sm:block absolute -left-4 bottom-8 w-20 h-20 opacity-85" />
              <span
                className="animate-pulse-dot pointer-events-none absolute top-6 right-12 w-3.5 h-3.5 rounded-full bg-accent opacity-65"
                aria-hidden="true"
              />
              <span
                className="animate-pulse-dot pointer-events-none absolute bottom-10 left-8 w-3 h-3 rounded-full bg-primary opacity-55"
                style={{ animationDelay: '1.1s' }}
                aria-hidden="true"
              />

              <picture className="relative z-10 w-[94%] sm:w-[96%] flex justify-center">
                <source srcSet="/images/about-developer.webp" type="image/webp" />
                <img
                  src="/images/about-developer.png"
                  alt="3D illustration of Sudhanshu Kumar wearing glasses and a teal hoodie working on a silver laptop with an S monogram"
                  className="w-full h-auto object-contain illustration-blend animate-float-slow select-none"
                  width={980}
                  height={876}
                  fetchPriority="high"
                />
              </picture>
            </div>
          </div>
        </div>
      </div>

      <CornerCoralAccent
        position="bottom-right"
        className="w-24 h-24 sm:w-32 sm:h-32 opacity-85"
      />
    </section>
  );
};

export default Hero;
