import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SITE_INFO } from '../data/portfolioData';
import { CornerCoralAccent, FloatingDots, OrganicBackdropBlob } from './OrganicShapes';
import Reveal from './Reveal';

const ABOUT_FACTS = [
  { label: 'Current Role', value: 'AI Engineer at TCS', accent: false },
  { label: 'Education', value: 'B.Tech CSE, C.V. Raman Global University', accent: true },
  { label: 'Flagship Product', value: 'Pixir.in (On-Device AI)', accent: false },
  { label: 'Location', value: SITE_INFO.location, accent: true },
];

const About: React.FC = () => {
  return (
    <section
      id="about"
      className="relative bg-background pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 lg:pb-24 overflow-x-clip scroll-mt-20 sm:scroll-mt-24"
    >
      <CornerCoralAccent
        position="bottom-right"
        className="w-28 h-28 sm:w-36 sm:h-36 opacity-85"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <Reveal className="lg:col-span-6 order-2 lg:order-1">
            <span className="inline-block px-3.5 py-1.5 rounded-lg badge-soft text-xs font-extrabold uppercase tracking-[0.14em] mb-4">
              About Me
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-ink leading-[1.14] tracking-tight">
              Software built for <span className="text-primary-dark">speed</span>, clarity, and{' '}
              <span className="text-accent">user privacy.</span>
            </h2>

            <p className="mt-5 text-[15px] sm:text-base text-muted leading-relaxed max-w-xl">
              I&apos;m Sudhanshu Kumar, an AI Engineer at TCS who enjoys taking products from
              early architecture to live deployment. Outside of enterprise automation, I build
              independent web tools like <strong className="text-ink font-bold">Pixir.in</strong>{' '}
              — an on-device WebGPU/WASM image matting utility designed so user files never leave
              the browser.
            </p>
            <p className="mt-3.5 text-[15px] sm:text-base text-muted leading-relaxed max-w-xl">
              My background spans a Computer Science B.Tech from C.V. Raman Global University,
              full-stack product internships, and hands-on application security — focusing on clean
              codebases, resilient APIs, and interfaces without bloat.
            </p>

            {/* Plain structured quick facts with subtle 55/25/20 dot markers */}
            <dl className="mt-7 pt-6 border-t border-line-soft grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 max-w-xl">
              {ABOUT_FACTS.map((fact) => (
                <div key={fact.label}>
                  <dt className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        fact.accent ? 'bg-accent' : 'bg-primary'
                      }`}
                      aria-hidden="true"
                    />
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#experience"
                className="btn-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-[15px] font-bold"
              >
                View Timeline
                <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
              </a>
              <a
                href="#contact"
                className="btn-secondary inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-[15px] font-bold"
              >
                Get in Touch
              </a>
            </div>
          </Reveal>

          {/* Right 3D Laptop + Security Shield Illustration */}
          <Reveal delayMs={100} className="lg:col-span-6 order-1 lg:order-2 flex justify-center">
            <div className="relative w-full max-w-[440px] sm:max-w-[520px] lg:max-w-[560px] aspect-[4/3] flex items-center justify-center">
              <OrganicBackdropBlob
                variant="about"
                className="absolute inset-0 w-[108%] h-[108%] -left-[4%] -top-[4%]"
              />
              <FloatingDots className="hidden sm:block absolute left-2 top-6 w-16 h-16 opacity-75" />
              <span
                className="animate-pulse-dot pointer-events-none absolute top-10 right-6 w-3.5 h-3.5 rounded-full bg-accent opacity-70"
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
        </div>
      </div>
    </section>
  );
};

export default About;
