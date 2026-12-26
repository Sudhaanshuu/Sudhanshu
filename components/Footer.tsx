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
import { GITHUB_PROJECTS } from '../data/githubProjectsData';
import BrandMark from './BrandMark';
import { BotanicalLeafCluster } from './OrganicShapes';
import { AppRoute } from './Header';

interface FooterProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, hash?: string) => void;
}

const QUICK_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#books', label: 'Books' },
  { href: '#blog', label: 'Blog' },
  { href: '#contact', label: 'Contact' },
];

const SOCIAL_LINKS = [
  { href: SITE_INFO.socials.github, label: 'GitHub', icon: Github, coral: false },
  { href: SITE_INFO.socials.linkedin, label: 'LinkedIn', icon: Linkedin, coral: true },
  { href: SITE_INFO.socials.leetcode, label: 'LeetCode', icon: Code2, coral: false },
  { href: SITE_INFO.socials.geeksforgeeks, label: 'GeeksforGeeks', icon: CodeSquare, coral: true },
];

const Footer: React.FC<FooterProps> = ({ currentRoute, onNavigate }) => {
  const handleSectionLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate('/', sectionId);
  };

  const handleAllProjectsLink = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate('/projects');
  };

  return (
    <footer className="relative bg-background border-t border-line overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-8 sm:pt-14 pb-6 sm:pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-8 items-start">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="/#home"
              onClick={(e) => handleSectionLink(e, 'home')}
              className="inline-flex items-center gap-2.5 sm:gap-3 group"
            >
              <BrandMark className="w-8 h-8 sm:w-11 sm:h-11 transition-transform duration-300 group-hover:scale-105" />
              <span className="leading-[1.08] font-extrabold text-base sm:text-xl tracking-tight text-ink">
                <span className="block">{SITE_INFO.brandFirst}</span>
                <span className="block text-accent">{SITE_INFO.brandLast}</span>
              </span>
            </a>

            <p className="mt-2.5 sm:mt-4 text-xs sm:text-sm text-muted leading-relaxed max-w-xs">
              AI Engineer at TCS, Full Stack Developer, and Cybersecurity Enthusiast crafting
              privacy-first web tools, intelligent systems, and clean digital products.
            </p>

            <div className="mt-3 sm:mt-4 inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full badge-accent-soft text-[11px] sm:text-xs font-bold">
              <span
                className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-accent animate-pulse-dot"
                aria-hidden="true"
              />
              Open to collaborations &amp; consulting
            </div>

            <div className="mt-3.5 sm:mt-5 flex flex-wrap items-center gap-2 sm:gap-2.5">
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
                  } w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center`}
                >
                  <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" strokeWidth={2.1} />
                </a>
              ))}
            </div>
          </div>

          {/* Explore Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm sm:text-[15px] font-extrabold text-ink mb-2.5 sm:mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
              Quick Links
            </h3>
            <ul className="grid grid-cols-3 sm:grid-cols-2 lg:grid-cols-1 gap-x-3 sm:gap-x-4 gap-y-1.5 sm:gap-y-2 text-xs sm:text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={`/${link.href}`}
                    onClick={(e) => handleSectionLink(e, link.href.slice(1))}
                    className="font-medium text-muted hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/projects"
                  onClick={handleAllProjectsLink}
                  className="font-bold text-primary-dark hover:text-accent transition-colors"
                >
                  All Builds
                </a>
              </li>
            </ul>
          </div>

          {/* Live Products & Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm sm:text-[15px] font-extrabold text-ink mb-2.5 sm:mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
              Live Products
            </h3>
            <ul className="space-y-2 sm:space-y-2.5 text-xs sm:text-sm">
              {FEATURED_LIVE_PROJECTS.slice(0, 4).map((proj) => (
                <li key={proj.id}>
                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-card rounded-xl sm:rounded-2xl px-3 py-2 sm:px-3.5 sm:py-2.5 flex items-center justify-between gap-2 group hover:-translate-y-0.5"
                  >
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-extrabold text-ink group-hover:text-accent transition-colors truncate">
                        {proj.title}
                      </p>
                      <p className="text-[10px] sm:text-[11px] font-medium text-muted truncate">
                        {proj.domainLabel}
                      </p>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary-dark group-hover:text-accent flex-shrink-0" />
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="/projects"
              onClick={handleAllProjectsLink}
              className="mt-2.5 sm:mt-3 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-primary-dark hover:text-accent transition-colors"
            >
              <span>Explore all {GITHUB_PROJECTS.length} GitHub builds</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Contact & CTA Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm sm:text-[15px] font-extrabold text-ink mb-2.5 sm:mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary-dark" aria-hidden="true" />
              Get In Touch
            </h3>
            <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
              <li>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="flex items-center gap-2 sm:gap-2.5 text-muted hover:text-accent font-semibold transition-colors"
                >
                  <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl surface-icon-chip-accent flex items-center justify-center flex-shrink-0">
                    <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent" />
                  </span>
                  <span className="break-all">{SITE_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 sm:gap-2.5 text-muted hover:text-primary-dark font-semibold transition-colors"
                >
                  <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl surface-icon-chip flex items-center justify-center flex-shrink-0">
                    <Linkedin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary-dark" />
                  </span>
                  <span>linkedin.com/in/sudhanshuu</span>
                </a>
              </li>
              <li className="flex items-center gap-2 sm:gap-2.5 text-muted font-semibold">
                <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl surface-icon-chip flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary-dark" />
                </span>
                <span>{SITE_INFO.location}</span>
              </li>
            </ul>

            <a
              href="/#contact"
              onClick={(e) => handleSectionLink(e, 'contact')}
              className="mt-3.5 sm:mt-5 btn-accent inline-flex items-center gap-1.5 sm:gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold"
            >
              Hire Me
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </a>
          </div>
        </div>

        {/* Bottom Legal & Utility Bar — right-padded on md+ to sit completely clear of the botanical leaf decoration */}
        <div className="mt-6 sm:mt-10 pt-4 sm:pt-6 pb-8 md:pb-1 md:pr-28 lg:pr-32 border-t border-line flex flex-col md:flex-row items-center justify-between gap-2.5 sm:gap-4 text-center md:text-left">
          <p className="text-[11px] sm:text-[13px] font-semibold text-ink">
            &copy; {new Date().getFullYear()} {SITE_INFO.brandFirst} {SITE_INFO.brandLast}. All
            rights reserved.
          </p>

          <p className="text-[11px] sm:text-sm font-semibold text-ink">
            {SITE_INFO.tagline.replace(/\s*world\.$/, '')}{' '}
            <span className="whitespace-nowrap inline-flex items-center gap-1 sm:gap-1.5 align-middle">
              world.
              <Heart
                className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent fill-current flex-shrink-0"
                aria-hidden="true"
              />
            </span>
          </p>

          <a
            href={currentRoute === '/projects' ? '/projects' : '/#home'}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              if (currentRoute === '/projects') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              } else {
                onNavigate('/', 'home');
              }
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full badge-soft text-[11px] sm:text-xs font-bold text-primary-dark hover:bg-primary hover:text-surface transition-colors"
            aria-label="Back to top"
          >
            Back to Top
            <ArrowUp className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </a>
        </div>
      </div>

      {/* Bottom-right botanical leaf decoration placed clear of Back to Top */}
      <BotanicalLeafCluster
        tone="dark"
        className="pointer-events-none select-none absolute -right-3 -bottom-4 sm:-right-3 sm:-bottom-5 w-14 h-14 sm:w-24 sm:h-24 lg:w-28 lg:h-28 opacity-45 md:opacity-80"
      />
    </footer>
  );
};

export default Footer;
