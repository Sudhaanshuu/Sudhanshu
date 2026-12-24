import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BotanicalLeafCluster } from './OrganicShapes';
import Reveal from './Reveal';

const FinalCta: React.FC = () => {
  return (
    <section
      aria-label="Call to action"
      className="relative bg-background px-4 sm:px-6 lg:px-8 pt-4 pb-12 sm:pb-16 overflow-x-clip"
    >
      <Reveal className="max-w-7xl mx-auto">
        <div className="cta-banner-bg relative rounded-[32px] sm:rounded-[40px] px-6 sm:px-12 lg:px-16 py-14 sm:py-16 lg:py-20 text-center overflow-hidden">
          {/* Flowing organic wave overlays using only CSS vars */}
          <svg
            viewBox="0 0 1200 320"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none select-none absolute inset-0 w-full h-full"
            aria-hidden="true"
          >
            <path
              d="M0,210 C220,120 460,290 740,190 C960,110 1090,140 1200,90 L1200,320 L0,320 Z"
              fill="var(--color-primary-soft)"
              opacity="0.16"
            />
            <path
              d="M0,250 C260,180 540,320 860,220 C1020,170 1120,195 1200,150 L1200,320 L0,320 Z"
              fill="var(--color-primary-soft)"
              opacity="0.12"
            />
            <path
              d="M0,65 C180,20 340,110 560,60 C780,10 980,75 1200,25 L1200,0 L0,0 Z"
              fill="var(--color-primary-soft)"
              opacity="0.14"
            />
          </svg>

          {/* Botanical leaf cluster on left */}
          <BotanicalLeafCluster
            tone="dark"
            className="hidden sm:block absolute -left-4 -bottom-6 w-36 h-36 lg:w-44 lg:h-44 opacity-90"
          />

          {/* Subtle floating geometric accents on right */}
          <div
            className="pointer-events-none select-none hidden sm:block absolute right-10 lg:right-20 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          >
            <svg viewBox="0 0 120 120" fill="none" className="w-24 h-24 lg:w-28 lg:h-28 opacity-75">
              <rect x="64" y="24" width="16" height="16" rx="4" transform="rotate(24 64 24)" fill="var(--color-primary-soft)" />
              <circle cx="38" cy="54" r="6" fill="var(--color-surface)" opacity="0.85" />
              <path d="M84 68 L94 84 L74 84 Z" fill="var(--color-primary-soft)" opacity="0.7" />
              <circle cx="56" cy="88" r="4" fill="var(--color-accent)" opacity="0.9" />
            </svg>
          </div>

          {/* Copy & Coral CTA */}
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-surface tracking-tight leading-tight">
              Ready to Work Together?
            </h2>
            <p className="mt-3 text-base sm:text-lg text-primary-soft font-medium">
              Let&apos;s build something amazing together.
            </p>
            <div className="mt-7 sm:mt-8">
              <a
                href="#contact"
                className="btn-accent inline-flex items-center gap-2 px-8 py-4 rounded-full text-[15px] sm:text-base font-bold"
              >
                Contact Me
                <ArrowRight className="w-4 h-4" strokeWidth={2.6} />
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default FinalCta;
