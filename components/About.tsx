import React from 'react';
import { ArrowRight, CheckCircle2, UserRound } from 'lucide-react';
import { ABOUT_ATTRIBUTES, VERIFIED_METRICS } from '../data/portfolioData';
import { CornerCoralAccent, FloatingDots, OrganicBackdropBlob, SectionBadge } from './OrganicShapes';
import Reveal from './Reveal';

const About: React.FC = () => {
  return (
    <section
      id="about"
      className="relative bg-background pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 lg:pb-24 overflow-x-clip"
    >
      <CornerCoralAccent
        position="bottom-right"
        className="w-28 h-28 sm:w-36 sm:h-36 opacity-85"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Copy Column */}
          <Reveal className="lg:col-span-6 order-2 lg:order-1">
            <SectionBadge
              icon={<UserRound className="w-3.5 h-3.5 text-primary-dark" />}
              className="mb-4"
            >
              About Me
            </SectionBadge>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-ink leading-[1.12] tracking-tight">
              Passionate Developer{' '}
              <span className="block sm:inline">
                with a <span className="text-accent">Vision</span>
              </span>
            </h2>

            <p className="mt-4 sm:mt-5 text-[15px] sm:text-base text-muted leading-relaxed max-w-xl">
              I&apos;m Sudhanshu Kumar, an AI Engineer at TCS and a dedicated full-stack developer
              with a deep passion for cybersecurity and privacy-first software. I love turning
              ambitious ideas into reliable, fast web products — from client-side AI tools like{' '}
              <strong className="text-ink font-bold">Pixir.in</strong> to security-focused
              engineering and real-world platforms.
            </p>
            <p className="mt-3 text-[15px] sm:text-base text-muted leading-relaxed max-w-xl">
              With a strong foundation in Computer Science, hands-on experience in modern web
              ecosystems, machine learning, and application security, I approach every problem with
              curiosity, clean architecture, and a commitment to building technology that makes a
              meaningful impact.
            </p>

            {/* Three signature attributes alternating teal & coral */}
            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-2.5 max-w-xl">
              {ABOUT_ATTRIBUTES.map((attr, idx) => (
                <li
                  key={attr}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl text-ink font-bold text-sm ${
                    idx === 1 ? 'badge-accent-soft' : 'badge-soft'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                      idx === 1 ? 'bg-accent' : 'bg-primary'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-surface" strokeWidth={2.6} />
                  </span>
                  <span>{attr}</span>
                </li>
              ))}
            </ul>

            {/* Verified academic & coding milestones */}
            <div className="mt-6 grid grid-cols-3 gap-3 max-w-md">
              {VERIFIED_METRICS.map((item, idx) => (
                <div
                  key={item.label}
                  className={`${
                    idx === 1 ? 'surface-card-accent' : 'surface-card-soft'
                  } rounded-2xl px-3 py-3.5 text-center`}
                >
                  <p
                    className={`text-lg sm:text-xl font-extrabold leading-none ${
                      idx === 1 ? 'text-accent' : 'text-primary-dark'
                    }`}
                  >
                    {item.value}
                  </p>
                  <p className="mt-1.5 text-[11px] font-medium text-muted leading-tight">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#experience"
                className="btn-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-[15px] font-bold"
              >
                Know More About Me
                <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
              </a>
              <a
                href="#contact"
                className="btn-secondary inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-[15px] font-bold"
              >
                Let&apos;s Collaborate
              </a>
            </div>
          </Reveal>

          {/* Right 3D Laptop + Security Shield Illustration (Swapped from Hero!) */}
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
                <source srcSet="/images/hero-laptop-shield.webp" type="image/webp" />
                <img
                  src="/images/hero-laptop-shield.png"
                  alt="3D illustration of a silver laptop displaying code symbols with a teal security shield and padlock surrounded by botanical leaves"
                  className="w-full h-auto object-contain illustration-blend animate-float-gentle select-none"
                  width={980}
                  height={978}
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
