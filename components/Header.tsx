import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import BrandMark from './BrandMark';
import { NAV_ITEMS, SITE_INFO } from '../data/portfolioData';

export type AppRoute = '/' | '/projects';

interface HeaderProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, hash?: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentRoute, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeId, setActiveId] = useState(currentRoute === '/projects' ? 'projects' : 'home');
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 20);

      if (currentRoute === '/projects') {
        setActiveId('projects');
        return;
      }

      if (window.innerHeight + y >= document.documentElement.scrollHeight - 48) {
        setActiveId('contact');
        return;
      }

      const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 68;
      const activationY = headerHeight + Math.min(110, Math.round(window.innerHeight * 0.14));

      const orderedSections = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        return el ? { id: item.id, top: el.getBoundingClientRect().top } : null;
      })
        .filter((entry): entry is { id: string; top: number } => entry !== null)
        .sort((a, b) => a.top - b.top);

      let current = 'home';
      for (const section of orderedSections) {
        if (section.top <= activationY) {
          current = section.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [currentRoute]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setIsMenuOpen(false);
    if (currentRoute === '/projects' && sectionId === 'projects') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setActiveId(sectionId);
    onNavigate('/', sectionId);
  };

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setIsMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 w-full surface-nav transition-all duration-300 ${
        isScrolled ? 'surface-nav-scrolled' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="h-14 sm:h-[68px] flex items-center justify-between gap-3 sm:gap-4">
          {/* Brand */}
          <a
            href="/#home"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0 group"
            aria-label={`${SITE_INFO.brandFirst} ${SITE_INFO.brandLast} Home`}
          >
            <BrandMark className="w-8 h-8 sm:w-10 sm:h-10 transition-transform duration-300 group-hover:scale-105" />
            <span className="leading-[1.08] font-extrabold text-[13.5px] sm:text-base tracking-tight text-ink">
              <span className="block">{SITE_INFO.brandFirst}</span>
              <span className="block text-accent">{SITE_INFO.brandLast}</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`/${item.href}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`relative px-3.5 py-2 text-[14px] font-semibold transition-colors ${
                    isActive ? 'text-primary-dark' : 'text-ink hover:text-accent'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-3.5 right-3.5 bottom-0.5 h-[2.5px] rounded-full stripe-mix transition-all duration-200 origin-center ${
                      isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <a
              href="/#contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="hidden sm:inline-flex items-center gap-1.5 btn-accent px-5 py-2.5 rounded-full text-[13.5px] font-bold tracking-wide"
            >
              Let&apos;s Talk
              <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
            </a>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl badge-accent-soft text-accent transition-transform active:scale-95"
            >
              {isMenuOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Menu className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Full-width crisp Mobile Drawer */}
      {isMenuOpen && (
        <nav
          className="lg:hidden border-t border-line bg-surface px-3.5 sm:px-6 py-3 sm:py-4 shadow-lg"
          aria-label="Mobile navigation"
        >
          <div className="max-w-7xl mx-auto flex flex-col gap-0.5 sm:gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`/${item.href}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`flex items-center justify-between px-3.5 py-2 sm:px-4 sm:py-3 rounded-xl text-sm sm:text-[15px] font-semibold transition-colors ${
                    isActive
                      ? 'badge-accent-soft text-ink'
                      : 'text-ink hover:bg-primary-soft'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
                  )}
                </a>
              );
            })}
            <a
              href="/#contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="mt-2 sm:hidden inline-flex items-center justify-center gap-2 btn-accent px-4 py-2.5 rounded-full text-sm font-bold"
            >
              Let&apos;s Talk
              <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
