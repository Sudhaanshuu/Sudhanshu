import React from 'react';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Code2,
  CodeSquare,
  Github,
  Heart,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { FEATURED_LIVE_PROJECTS, SITE_INFO } from '../data/portfolioData';
import BrandMark from './BrandMark';
import { BotanicalLeafCluster } from './OrganicShapes';

const QUICK_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#blog', label: 'Blog' },
  { href: '#contact', label: 'Contact' },
];

const SOCIAL_LINKS = [
  { href: SITE_INFO.socials.github, label: 'GitHub', icon: Github, coral: false },
  { href: SITE_INFO.socials.linkedin, label: 'LinkedIn', icon: Linkedin, coral: true },
  { href: SITE_INFO.socials.leetcode, label: 'LeetCode', icon: Code2, coral: false },
  { href: SITE_INFO.socials.geeksforgeeks, label: 'GeeksforGeeks', icon: CodeSquare, coral: true },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-background border-t border-line overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-3 group">
              <BrandMark className="w-11 h-11 transition-transform duration-300 group-hover:scale-105" />
              <span className="leading-[1.08] font-extrabold text-xl tracking-tight text-ink">
                <span className="block">{SITE_INFO.brandFirst}</span>
                <span className="block text-accent">{SITE_INFO.brandLast}</span>
              </span>
            </a>

            <p className="mt-4 text-sm text-muted leading-relaxed max-w-xs">
              AI Engineer at TCS, Full Stack Developer, and Cybersecurity Enthusiast crafting
              privacy-first web tools, intelligent systems, and clean digital products.
            </p>

            <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full badge-accent-soft text-xs font-bold">
              <span
                className="w-2 h-2 rounded-full bg-accent animate-pulse-dot"
                aria-hidden="true"
              />
              Open to collaborations &amp; consulting
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {SOCIAL_LINKS.map(({ href, label, icon: Icon, coral }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className={`${
                    coral ? 'social-pill-coral' : 'social-pill'
                  } w-10 h-10 rounded-full flex items-center justify-center`}
                >
                  <Icon className="w-[18px] h-[18px]" strokeWidth={2.1} />
                </a>
              ))}
            </div>
          </div>

          {/* Explore Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[15px] font-extrabold text-ink mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-x-4 gap-y-2 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-medium text-muted hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Live Products & Links */}
          <div className="lg:col-span-3">
            <h3 className="text-[15px] font-extrabold text-ink mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
              Live Products
            </h3>
            <ul className="space-y-3 text-sm">
              {FEATURED_LIVE_PROJECTS.map((proj) => (
                <li key={proj.id}>
                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-card rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-2 group hover:-translate-y-0.5"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-ink group-hover:text-accent transition-colors truncate">
                        {proj.title}
                      </p>
                      <p className="text-[11px] font-medium text-muted truncate">
                        {proj.domainLabel}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-primary-dark group-hover:text-accent flex-shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & CTA Column */}
          <div className="lg:col-span-3">
            <h3 className="text-[15px] font-extrabold text-ink mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary-dark" aria-hidden="true" />
              Get In Touch
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="flex items-center gap-2.5 text-muted hover:text-accent font-semibold transition-colors"
                >
                  <span className="w-8 h-8 rounded-xl surface-icon-chip-accent flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4 text-accent" />
                  </span>
                  <span className="break-all">{SITE_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-muted hover:text-primary-dark font-semibold transition-colors"
                >
                  <span className="w-8 h-8 rounded-xl surface-icon-chip flex items-center justify-center flex-shrink-0">
                    <Linkedin className="w-4 h-4 text-primary-dark" />
                  </span>
                  <span>linkedin.com/in/sudhanshuu</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-muted font-semibold">
                <span className="w-8 h-8 rounded-xl surface-icon-chip flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-primary-dark" />
                </span>
                <span>{SITE_INFO.location}</span>
              </li>
            </ul>

            <a
              href="#contact"
              className="mt-5 btn-accent inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold"
            >
              Hire Me
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Bottom Legal & Utility Bar — right-padded on md+ to sit completely clear of the botanical leaf decoration */}
        <div className="mt-10 pt-6 pb-12 md:pb-1 md:pr-28 lg:pr-32 border-t border-line flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-xs sm:text-[13px] font-semibold text-ink">
            &copy; {new Date().getFullYear()} {SITE_INFO.brandFirst} {SITE_INFO.brandLast}. All
            rights reserved.
          </p>

          <p className="text-xs sm:text-sm font-semibold text-ink">
            {SITE_INFO.tagline.replace(/\s*world\.$/, '')}{' '}
            <span className="whitespace-nowrap inline-flex items-center gap-1.5 align-middle">
              world.
              <Heart
                className="w-4 h-4 text-accent fill-current flex-shrink-0"
                aria-hidden="true"
              />
            </span>
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full badge-soft text-xs font-bold text-primary-dark hover:bg-primary hover:text-surface transition-colors"
            aria-label="Back to top"
          >
            Back to Top
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Bottom-right botanical leaf decoration placed clear of Back to Top */}
      <BotanicalLeafCluster
        tone="dark"
        className="pointer-events-none select-none absolute -right-3 -bottom-4 sm:-right-3 sm:-bottom-5 w-16 h-16 sm:w-24 sm:h-24 lg:w-28 lg:h-28 opacity-45 md:opacity-80"
      />
    </footer>
  );
};

export default Footer;
