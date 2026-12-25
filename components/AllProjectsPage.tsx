import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Github,
  Globe,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  GITHUB_PROJECTS,
  GitHubProjectItem,
  PROJECT_CATEGORIES,
  ProjectCategory,
} from '../data/githubProjectsData';
import { SITE_INFO } from '../data/portfolioData';
import { CornerCoralAccent } from './OrganicShapes';

interface AllProjectsPageProps {
  onBackHome: () => void;
}

const ProjectArchiveCard: React.FC<{ project: GitHubProjectItem }> = ({ project }) => {
  const isCoral = project.accent === 'coral';
  const primaryHref = project.liveUrl || project.repoUrl || SITE_INFO.socials.github;

  return (
    <article
      className={`${
        isCoral ? 'surface-card-accent' : 'surface-card'
      } rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col h-full hover:-translate-y-1 group`}
    >
      <a
        href={primaryHref}
        target="_blank"
        rel="noopener noreferrer"
        className="project-shot-frame relative aspect-[16/9] w-full flex items-center justify-center p-1.5 sm:p-2.5 border-b border-line-soft overflow-hidden"
        aria-label={`Open ${project.title}`}
      >
        <img
          src={project.screenshot}
          alt={project.screenshotAlt}
          className="project-shot-inner block max-w-full max-h-full w-auto h-auto object-contain rounded-lg sm:rounded-xl transition-transform duration-300 group-hover:scale-[1.03]"
          loading="lazy"
        />

        {/* Status badge */}
        <span
          className={`absolute top-2 left-2 sm:top-3 sm:left-3 inline-flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[9px] sm:text-[11px] font-bold shadow-sm backdrop-blur-sm ${
            project.isLive
              ? 'bg-surface/95 text-primary-dark border border-primary/25'
              : 'bg-surface/95 text-ink border border-line'
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              project.isLive ? 'bg-primary animate-pulse' : 'bg-accent'
            }`}
            aria-hidden="true"
          />
          {project.isLive ? 'Live' : 'Repo'}
        </span>

        {/* Primary language pill */}
        <span className="hidden sm:inline-block absolute top-3 right-3 px-2.5 py-1 rounded-full bg-surface/95 border border-line-soft text-[10.5px] font-bold text-muted shadow-sm backdrop-blur-sm">
          {project.language}
        </span>
      </a>

      <div className="p-2.5 sm:p-5 flex flex-col flex-grow">
        <div className="flex items-center justify-between gap-1.5 mb-0.5 sm:mb-1.5">
          <p className="text-[9.5px] sm:text-[11px] font-semibold text-muted truncate">
            {project.domainLabel || `github.com/Sudhaanshuu/${project.repoName}`}
          </p>
          <span className="sm:hidden text-[9px] font-bold text-primary-dark flex-shrink-0">
            {project.language}
          </span>
        </div>

        <h2 className="text-[13px] sm:text-lg font-extrabold text-ink tracking-tight leading-snug line-clamp-1">
          {project.title}
        </h2>

        <div className="mt-1 sm:mt-2 flex-grow">
          <p className="text-[10.5px] sm:text-sm text-muted leading-snug sm:leading-relaxed line-clamp-3 sm:line-clamp-none">
            {project.description}
          </p>
        </div>

        <div className="mt-2 sm:mt-3.5 flex flex-nowrap sm:flex-wrap gap-1 sm:gap-1.5 overflow-hidden">
          {project.tags.map((tag, idx) => (
            <span
              key={tag}
              className={`px-1.5 py-0.5 sm:px-2.5 rounded-md text-[8px] sm:text-[11px] font-semibold whitespace-nowrap truncate ${
                idx >= 2 ? 'hidden sm:inline-block' : ''
              } ${
                isCoral
                  ? 'badge-accent-soft'
                  : 'bg-primary-soft/55 text-primary-dark'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-2.5 sm:mt-4 pt-2 sm:pt-3.5 border-t border-line-soft flex items-center justify-between gap-1.5">
          {project.isLive && project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1 text-[10.5px] sm:text-xs font-bold transition-colors truncate ${
                isCoral
                  ? 'text-accent hover:text-primary-dark'
                  : 'text-primary-dark hover:text-accent'
              }`}
            >
              <span className="truncate">Live Demo</span>
              <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 flex-shrink-0" />
            </a>
          ) : (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[10.5px] sm:text-xs font-bold text-primary-dark hover:text-accent transition-colors truncate"
            >
              <Github className="w-3 h-3 sm:w-3.5 sm:h-3.5 flex-shrink-0" />
              <span className="truncate">Source Code</span>
              <ArrowUpRight className="w-3 h-3 flex-shrink-0" />
            </a>
          )}

          {project.isLive && project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} GitHub repository`}
              title="View GitHub repository"
              className="inline-flex items-center gap-1 px-2 py-1 sm:px-2.5 rounded-lg border border-line-soft bg-background text-[10px] sm:text-[11px] font-bold text-muted hover:text-ink hover:border-primary/40 transition-colors flex-shrink-0"
            >
              <Github className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span className="hidden sm:inline">Code</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

const AllProjectsPage: React.FC<AllProjectsPageProps> = ({ onBackHome }) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [liveOnly, setLiveOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const liveCount = useMemo(
    () => GITHUB_PROJECTS.filter((p) => p.isLive).length,
    []
  );
  const repoOnlyCount = GITHUB_PROJECTS.length - liveCount;

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: GITHUB_PROJECTS.length };
    for (const proj of GITHUB_PROJECTS) {
      counts[proj.category] = (counts[proj.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GITHUB_PROJECTS.filter((proj) => {
      if (liveOnly && !proj.isLive) return false;
      if (selectedCategory !== 'All' && proj.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        proj.title.toLowerCase().includes(q) ||
        proj.description.toLowerCase().includes(q) ||
        proj.language.toLowerCase().includes(q) ||
        proj.tags.some((t) => t.toLowerCase().includes(q)) ||
        (proj.repoName && proj.repoName.toLowerCase().includes(q))
      );
    });
  }, [liveOnly, searchQuery, selectedCategory]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setLiveOnly(false);
    setSearchQuery('');
  };

  return (
    <section className="relative bg-background pt-20 sm:pt-28 lg:pt-32 pb-12 sm:pb-20 overflow-x-clip">
      <CornerCoralAccent
        position="top-right"
        className="w-20 h-20 sm:w-44 sm:h-44 opacity-80"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        {/* Top Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5 sm:mb-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-line bg-surface text-xs sm:text-sm font-bold text-ink hover:text-accent hover:border-accent/40 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Back to Home</span>
          </button>

          <a
            href={`${SITE_INFO.socials.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full badge-soft text-xs sm:text-sm font-bold hover:border-primary/40 transition-colors"
          >
            <Github className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>github.com/sudhaanshuu</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Page Hero Header */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-lg badge-accent-soft text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.14em] mb-2.5 sm:mb-4">
            <Sparkles className="w-3.5 h-3.5 text-accent" />
            GitHub Portfolio Archive
          </span>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-ink tracking-tight leading-[1.12]">
            All Projects &amp; <span className="text-primary-dark">Live</span>{' '}
            <span className="text-accent">Deployments</span>
          </h1>

          <p className="mt-2.5 sm:mt-4 text-xs sm:text-base text-muted leading-relaxed">
            Curated showcase from 86+ repositories on{' '}
            <strong className="text-ink font-bold">@Sudhaanshuu</strong> — featuring{' '}
            <strong className="text-primary-dark font-bold">{liveCount} live web apps</strong>{' '}
            with verified previews and{' '}
            <strong className="text-accent font-bold">
              {repoOnlyCount} engineering repositories
            </strong>
            .
          </p>

          <div className="mt-4 sm:mt-6 flex flex-wrap gap-2 sm:gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-line bg-surface text-xs font-bold text-ink">
              <span className="w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
              {GITHUB_PROJECTS.length} Curated Builds
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-line bg-surface text-xs font-bold text-primary-dark">
              <Globe className="w-3.5 h-3.5" />
              {liveCount} Live Websites
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-line bg-surface text-xs font-bold text-accent">
              <Github className="w-3.5 h-3.5" />
              {repoOnlyCount} Systems &amp; AI Repos
            </span>
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="mt-6 sm:mt-10 surface-card-soft rounded-2xl sm:rounded-3xl p-3 sm:p-5">
          <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-4 items-stretch sm:items-center justify-between">
            <div className="relative flex-grow">
              <Search
                className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by project name, stack (React, Supabase, AI)..."
                aria-label="Search projects"
                className="input-field w-full pl-10 pr-9 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-ink"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setLiveOnly((prev) => !prev)}
              aria-pressed={liveOnly}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-colors whitespace-nowrap ${
                liveOnly
                  ? 'btn-primary border-transparent'
                  : 'bg-surface border-line text-ink hover:border-primary/40'
              }`}
            >
              <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Live Deployed Only ({liveCount})</span>
            </button>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5 sm:gap-2">
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-bold transition-colors ${
                    isSelected
                      ? 'bg-accent text-surface shadow-sm'
                      : 'bg-surface border border-line-soft text-muted hover:text-ink hover:border-primary/35'
                  }`}
                >
                  {category} ({categoryCounts[category] ?? 0})
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Count */}
        <div className="mt-4 sm:mt-6 flex items-center justify-between text-xs sm:text-sm font-semibold text-muted">
          <span>
            Showing <strong className="text-ink">{filteredProjects.length}</strong> of{' '}
            {GITHUB_PROJECTS.length} projects
          </span>
          {(selectedCategory !== 'All' || liveOnly || searchQuery) && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-accent hover:text-primary-dark font-bold transition-colors"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Projects Grid (2 columns on phone, 2-3 columns on tablet/desktop) */}
        {filteredProjects.length > 0 ? (
          <div className="mt-4 sm:mt-6 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-6">
            {filteredProjects.map((project) => (
              <ProjectArchiveCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="mt-8 surface-card rounded-2xl sm:rounded-3xl p-8 text-center">
            <p className="text-base sm:text-lg font-extrabold text-ink">
              No projects match &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-1.5 text-xs sm:text-sm text-muted">
              Try a different keyword or reset your category filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 btn-primary px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold"
            >
              Show All Projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default AllProjectsPage;
