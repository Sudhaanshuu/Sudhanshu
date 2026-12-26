import React, { useCallback, useEffect, useState } from 'react';
import Header, { AppRoute } from './components/Header';
import Hero from './components/Hero';
import StatsStrip from './components/StatsStrip';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import Bookshelf from './components/Bookshelf';
import Blog from './components/Blog';
import Contact from './components/Contact';
import FinalCta from './components/FinalCta';
import Footer from './components/Footer';
import AllProjectsPage from './components/AllProjectsPage';

function resolveRouteFromLocation(): AppRoute {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/projects' || window.location.hash === '#/projects') {
    return '/projects';
  }
  return '/';
}

const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(resolveRouteFromLocation);

  useEffect(() => {
    const onPopState = () => {
      setCurrentRoute(resolveRouteFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title =
      currentRoute === '/projects'
        ? 'All Projects & GitHub Builds — Sudhanshu Kumar'
        : 'Sudhanshu Kumar — Full Stack Developer & Cybersecurity Enthusiast';
  }, [currentRoute]);

  const navigateTo = useCallback(
    (route: AppRoute, hash?: string) => {
      const targetUrl =
        route === '/projects' ? '/projects' : hash ? `/#${hash}` : '/';

      if (window.location.pathname + window.location.hash !== targetUrl) {
        window.history.pushState({}, '', targetUrl);
      }

      const wasDifferentRoute = currentRoute !== route;
      setCurrentRoute(route);

      if (route === '/projects') {
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      const scrollToSection = () => {
        if (!hash || hash === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };

      if (wasDifferentRoute) {
        window.setTimeout(scrollToSection, 50);
      } else {
        scrollToSection();
      }
    },
    [currentRoute]
  );

  return (
    <div className="min-h-screen bg-background text-ink font-sans overflow-x-clip flex flex-col">
      <Header currentRoute={currentRoute} onNavigate={navigateTo} />
      <main className="flex-grow">
        {currentRoute === '/projects' ? (
          <AllProjectsPage onBackHome={() => navigateTo('/', 'projects')} />
        ) : (
          <>
            <Hero />
            <StatsStrip />
            <About />
            <Services />
            <Skills />
            <Projects onViewAllProjects={() => navigateTo('/projects')} />
            <Experience />
            <Achievements />
            <Bookshelf />
            <Blog />
            <Contact />
            <FinalCta />
          </>
        )}
      </main>
      <Footer currentRoute={currentRoute} onNavigate={navigateTo} />
    </div>
  );
};

export default App;
