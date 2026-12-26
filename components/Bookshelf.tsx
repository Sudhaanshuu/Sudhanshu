import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Library,
} from 'lucide-react';
import {
  BOOKS_DATA,
  BookCategory,
  BookItem,
  BookSpineTheme,
} from '../data/portfolioData';
import { CornerCoralAccent, FloatingDots } from './OrganicShapes';
import Reveal from './Reveal';

type FilterOption = 'all' | BookCategory;

const MOBILE_PAGE_SIZE = 5;
const DESKTOP_PAGE_SIZE = 10;

const FILTER_OPTIONS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'psychology', label: 'Psychology' },
  { id: 'novel', label: 'Novels' },
  { id: 'technical', label: 'Technical' },
];

const SPINE_THEME_STYLES: Record<
  BookSpineTheme,
  {
    spine: string;
    band: string;
    cover: string;
    coverRule: string;
    badge: string;
  }
> = {
  'teal-deep': {
    spine: 'bg-gradient-to-b from-primary-dark via-[#06635F] to-[#05524F] text-surface',
    band: 'bg-primary-soft opacity-65',
    cover: 'bg-gradient-to-br from-primary-dark to-[#05524F] text-surface',
    coverRule: 'bg-primary-soft opacity-70',
    badge: 'badge-soft',
  },
  teal: {
    spine: 'bg-gradient-to-b from-[#078C85] via-[#077F79] to-primary-dark text-surface',
    band: 'bg-surface opacity-70',
    cover: 'bg-gradient-to-br from-[#078C85] to-primary-dark text-surface',
    coverRule: 'bg-surface opacity-70',
    badge: 'badge-soft',
  },
  coral: {
    spine: 'bg-gradient-to-b from-[#F55743] via-[#E84D3A] to-[#D4402E] text-surface',
    band: 'bg-surface opacity-70',
    cover: 'bg-gradient-to-br from-accent to-[#D84331] text-surface',
    coverRule: 'bg-surface opacity-70',
    badge: 'badge-accent-soft',
  },
  ink: {
    spine: 'bg-gradient-to-b from-ink via-[#0F323B] to-[#0B262D] text-primary-soft',
    band: 'bg-accent opacity-90',
    cover: 'bg-gradient-to-br from-ink to-[#0B262D] text-primary-soft',
    coverRule: 'bg-accent',
    badge: 'badge-soft',
  },
  cream: {
    spine: 'bg-gradient-to-b from-[#F9FDFC] via-[#EFF9F7] to-[#E2F3F0] text-ink border border-line',
    band: 'bg-primary opacity-75',
    cover: 'bg-gradient-to-br from-[#F9FDFC] to-[#E2F3F0] text-ink border border-line',
    coverRule: 'bg-primary',
    badge: 'badge-soft',
  },
};

const HEIGHT_CLASSES: Record<BookItem['heightLevel'], string> = {
  short: 'h-[208px] sm:h-[244px] lg:h-[248px]',
  medium: 'h-[224px] sm:h-[262px] lg:h-[266px]',
  tall: 'h-[240px] sm:h-[280px] lg:h-[284px]',
  extra: 'h-[252px] sm:h-[294px] lg:h-[298px]',
};

const WIDTH_CLASSES: Record<BookItem['widthLevel'], string> = {
  slim: 'w-[40px] sm:w-[50px] lg:w-[41px] xl:w-[49px]',
  standard: 'w-[45px] sm:w-[58px] lg:w-[47px] xl:w-[56px]',
  thick: 'w-[50px] sm:w-[64px] lg:w-[53px] xl:w-[64px]',
};

function chunkBooks(books: BookItem[], size: number): BookItem[][] {
  const rows: BookItem[][] = [];
  for (let i = 0; i < books.length; i += size) {
    rows.push(books.slice(i, i + size));
  }
  return rows;
}

function getIsDesktopViewport(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return true;
  }
  return window.matchMedia('(min-width: 768px)').matches;
}

interface BookSpineProps {
  book: BookItem;
  indexNumber: number;
  isSelected: boolean;
  allowTilt: boolean;
  onSelect: (id: string) => void;
}

const BookSpine: React.FC<BookSpineProps> = ({
  book,
  indexNumber,
  isSelected,
  allowTilt,
  onSelect,
}) => {
  const themeStyle = SPINE_THEME_STYLES[book.theme];
  const tiltClass =
    allowTilt && !isSelected
      ? book.tilt === 'right'
        ? 'rotate-[2.5deg] mx-1 sm:mx-1.5 hover:rotate-0'
        : book.tilt === 'left'
          ? '-rotate-[2.5deg] ml-1.5 sm:ml-2 hover:rotate-0'
          : ''
      : '';

  return (
    <button
      type="button"
      onClick={() => onSelect(book.id)}
      aria-pressed={isSelected}
      aria-label={`${book.title} by ${book.author} (${book.categoryLabel})`}
      className={`book-spine group flex-shrink-0 rounded-t-[6px] rounded-b-[3px] flex flex-col items-center justify-between py-2 sm:py-2.5 px-1 cursor-pointer focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
        themeStyle.spine
      } ${HEIGHT_CLASSES[book.heightLevel]} ${WIDTH_CLASSES[book.widthLevel]} ${tiltClass} ${
        isSelected
          ? '-translate-y-3 sm:-translate-y-4 ring-2 ring-accent ring-offset-2 ring-offset-background z-10'
          : 'hover:-translate-y-2.5'
      }`}
    >
      {isSelected && (
        <span
          className="absolute -top-3 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-accent"
          aria-hidden="true"
        />
      )}

      <span
        className={`w-[68%] h-[2.5px] rounded-full flex-shrink-0 ${themeStyle.band}`}
        aria-hidden="true"
      />

      <span className="flex-1 min-h-0 w-full flex items-center justify-center overflow-hidden py-1.5">
        <span className="book-spine-text max-h-full flex items-center gap-1.5 text-center select-none">
          <span className="text-[10px] sm:text-[12px] lg:text-[10.5px] xl:text-[12px] font-extrabold tracking-tight leading-none whitespace-nowrap">
            {book.spineTitle}
          </span>
          <span className="text-[8px] sm:text-[9.5px] lg:text-[8.5px] xl:text-[9.5px] font-semibold opacity-75 whitespace-nowrap">
            &middot; {book.spineAuthor}
          </span>
        </span>
      </span>

      <span className="flex flex-col items-center gap-1.5 flex-shrink-0 w-full">
        <span className="font-mono text-[8.5px] sm:text-[9.5px] font-bold opacity-75 leading-none tabular-nums">
          {String(indexNumber).padStart(2, '0')}
        </span>
        <span
          className={`w-[68%] h-[2.5px] rounded-full ${themeStyle.band}`}
          aria-hidden="true"
        />
      </span>
    </button>
  );
};

const ShelfLedge: React.FC = () => (
  <div className="relative w-full" aria-hidden="true">
    <div className="bookshelf-ledge h-3 sm:h-3.5 w-full rounded-full" />
    <div className="bookshelf-ledge-under h-2.5 sm:h-3 mx-3 rounded-b-xl" />
  </div>
);

const Bookend: React.FC<{ side: 'left' | 'right'; accent?: boolean }> = ({
  side,
  accent = false,
}) => (
  <div
    className={`hidden sm:flex flex-col justify-end flex-shrink-0 h-20 sm:h-24 w-2.5 rounded-t-sm shadow-sm ${
      side === 'left' ? 'mr-1' : 'ml-1.5'
    } ${accent ? 'bg-accent opacity-85' : 'bg-primary-dark opacity-85'}`}
    aria-hidden="true"
  >
    <span className="w-full h-1 bg-surface opacity-45 mb-2" />
  </div>
);

const Bookshelf: React.FC = () => {
  const [isDesktop, setIsDesktop] = useState<boolean>(getIsDesktopViewport);
  const pageSize = isDesktop ? DESKTOP_PAGE_SIZE : MOBILE_PAGE_SIZE;

  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [visibleCount, setVisibleCount] = useState<number>(pageSize);
  const [selectedId, setSelectedId] = useState<string>(BOOKS_DATA[0].id);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(min-width: 768px)');
    const handleChange = (e: MediaQueryListEvent) => {
      setIsDesktop(e.matches);
      setVisibleCount(e.matches ? DESKTOP_PAGE_SIZE : MOBILE_PAGE_SIZE);
    };
    setIsDesktop(mq.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  const categoryCounts = useMemo(
    () => ({
      all: BOOKS_DATA.length,
      psychology: BOOKS_DATA.filter((b) => b.category === 'psychology').length,
      novel: BOOKS_DATA.filter((b) => b.category === 'novel').length,
      technical: BOOKS_DATA.filter((b) => b.category === 'technical').length,
    }),
    []
  );

  const filteredBooks = useMemo(() => {
    if (activeFilter === 'all') return BOOKS_DATA;
    return BOOKS_DATA.filter((book) => book.category === activeFilter);
  }, [activeFilter]);

  const visibleBooks = useMemo(
    () => filteredBooks.slice(0, visibleCount),
    [filteredBooks, visibleCount]
  );

  const selectedBook = useMemo(
    () => visibleBooks.find((b) => b.id === selectedId) ?? visibleBooks[0],
    [visibleBooks, selectedId]
  );

  const selectedVisibleIndex = visibleBooks.findIndex((b) => b.id === selectedBook.id);
  const overallBookIndex = BOOKS_DATA.findIndex((b) => b.id === selectedBook.id);

  const remainingCount = Math.max(0, filteredBooks.length - visibleBooks.length);
  const nextBatchCount = Math.min(pageSize, remainingCount);
  const canCollapse = visibleBooks.length > pageSize;

  const compactRows = useMemo(() => chunkBooks(visibleBooks, 5), [visibleBooks]);
  const desktopRows = useMemo(() => chunkBooks(visibleBooks, 10), [visibleBooks]);

  const handleFilterChange = (filter: FilterOption) => {
    setActiveFilter(filter);
    setVisibleCount(pageSize);
    const nextList =
      filter === 'all'
        ? BOOKS_DATA
        : BOOKS_DATA.filter((book) => book.category === filter);
    const nextVisible = nextList.slice(0, pageSize);
    if (!nextVisible.some((b) => b.id === selectedId) && nextVisible.length > 0) {
      setSelectedId(nextVisible[0].id);
    }
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(filteredBooks.length, prev + pageSize));
  };

  const handleShowLess = () => {
    setVisibleCount(pageSize);
    const collapsed = filteredBooks.slice(0, pageSize);
    if (!collapsed.some((b) => b.id === selectedId) && collapsed.length > 0) {
      setSelectedId(collapsed[0].id);
    }
  };

  const handleStep = (direction: -1 | 1) => {
    if (visibleBooks.length <= 1) return;
    const nextIndex =
      (selectedVisibleIndex + direction + visibleBooks.length) % visibleBooks.length;
    setSelectedId(visibleBooks[nextIndex].id);
  };

  const activeTheme = SPINE_THEME_STYLES[selectedBook.theme];

  return (
    <section
      id="books"
      className="relative bg-background border-t border-line-soft py-8 sm:py-20 lg:py-24 overflow-x-clip scroll-mt-16 sm:scroll-mt-24"
    >
      <CornerCoralAccent
        position="bottom-left"
        className="w-14 h-14 sm:w-28 sm:h-28 opacity-75"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        {/* Section Header + Filter Pills */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3.5 sm:gap-4">
            <div>
              <span className="inline-block px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-lg badge-accent-soft text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.14em] mb-2.5 sm:mb-4">
                Reading Shelf
              </span>
              <h2 className="text-xl sm:text-4xl lg:text-[42px] font-extrabold text-ink tracking-tight leading-[1.14]">
                Books I&apos;ve <span className="text-primary-dark">Read</span> &amp;{' '}
                <span className="text-accent">Revisit</span>
              </h2>
              <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-base text-muted max-w-2xl">
                Psychology, fiction, cybersecurity, and AI books that shape how I reason,
                collaborate, and build software. Click any spine to pull it off the shelf.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div
              className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-0.5 sm:pb-0 sm:flex-wrap"
              role="group"
              aria-label="Filter books by category"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option.id;
                const count = categoryCounts[option.id];
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleFilterChange(option.id)}
                    aria-pressed={isActive}
                    className={`flex-shrink-0 px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[10.5px] sm:text-xs font-bold border transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-primary-dark text-surface border-primary-dark shadow-sm'
                        : 'bg-surface text-muted border-line hover:text-ink hover:border-primary/40'
                    }`}
                  >
                    {option.label}{' '}
                    <span className={isActive ? 'text-primary-soft' : 'text-muted/75'}>
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Shelf + Book Reader Grid */}
        <Reveal delayMs={80} className="mt-5 sm:mt-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-7 items-start">
            {/* Left: Vertical Bookshelf Stage + Pagination */}
            <div className="lg:col-span-8 surface-card-soft rounded-2xl sm:rounded-3xl p-3 sm:p-6 lg:p-6 xl:p-7 relative overflow-hidden flex flex-col justify-between">
              <FloatingDots className="hidden sm:block absolute right-5 top-5 w-20 h-16 opacity-60" />

              <div className="flex items-center justify-between gap-2 mb-3 sm:mb-5 relative z-10">
                <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold text-primary-dark tabular-nums">
                  <Library className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent flex-shrink-0" />
                  <span>
                    {visibleBooks.length < filteredBooks.length
                      ? `Showing ${visibleBooks.length} of ${filteredBooks.length} volumes`
                      : `${filteredBooks.length} ${
                          filteredBooks.length === 1 ? 'volume' : 'volumes'
                        } on shelf`}
                  </span>
                </div>
                <span className="text-[10.5px] sm:text-xs font-semibold text-muted">
                  Select a spine to inspect
                </span>
              </div>

              {/* Desktop (lg+): 10 books per shelf row */}
              <div className="hidden lg:flex flex-col gap-6 relative z-10 pt-4">
                {desktopRows.map((row, rowIdx) => (
                  <div key={`desktop-shelf-${rowIdx}`} className="flex flex-col justify-end">
                    <div className="flex items-end justify-center gap-1.5 xl:gap-2 px-2">
                      <Bookend side="left" />
                      {row.map((book) => {
                        const globalIdx = BOOKS_DATA.findIndex((b) => b.id === book.id) + 1;
                        return (
                          <BookSpine
                            key={book.id}
                            book={book}
                            indexNumber={globalIdx}
                            isSelected={book.id === selectedBook.id}
                            allowTilt={row.length >= 6}
                            onSelect={setSelectedId}
                          />
                        );
                      })}
                      <Bookend side="right" accent={rowIdx % 2 === 0} />
                    </div>
                    <ShelfLedge />
                  </div>
                ))}
              </div>

              {/* Mobile & Tablet (< lg): 5 books per shelf row */}
              <div className="lg:hidden space-y-5 relative z-10 pt-2">
                {compactRows.map((row, rowIdx) => (
                  <div key={`compact-shelf-${rowIdx}`} className="flex flex-col justify-end">
                    <div className="flex items-end justify-center gap-1 sm:gap-2 px-1">
                      <Bookend side="left" />
                      {row.map((book) => {
                        const globalIdx = BOOKS_DATA.findIndex((b) => b.id === book.id) + 1;
                        return (
                          <BookSpine
                            key={book.id}
                            book={book}
                            indexNumber={globalIdx}
                            isSelected={book.id === selectedBook.id}
                            allowTilt={false}
                            onSelect={setSelectedId}
                          />
                        );
                      })}
                      <Bookend side="right" accent={rowIdx % 2 === 1} />
                    </div>
                    <ShelfLedge />
                  </div>
                ))}
              </div>

              {/* Shelf Pagination Controls */}
              {(remainingCount > 0 || canCollapse) && (
                <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-line-soft flex flex-wrap items-center justify-center gap-2.5 relative z-10">
                  {remainingCount > 0 && (
                    <button
                      type="button"
                      onClick={handleLoadMore}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-[13px] font-bold badge-accent-soft hover:border-accent/50 transition-all"
                    >
                      <span>
                        {isDesktop ? 'Load more' : 'Show more'} (
                        {remainingCount > nextBatchCount
                          ? `${nextBatchCount} of ${remainingCount} remaining`
                          : `${nextBatchCount} more`}
                        )
                      </span>
                      <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </button>
                  )}

                  {canCollapse && (
                    <button
                      type="button"
                      onClick={handleShowLess}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-[13px] font-bold badge-soft hover:border-primary/45 transition-all"
                    >
                      <span>Show less</span>
                      <ChevronUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Right: Selected Book Detail Card */}
            <aside
              aria-live="polite"
              aria-label="Selected book details"
              className="lg:col-span-4 lg:sticky lg:top-24 lg:min-h-[420px] surface-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-3 sm:pb-4 border-b border-line-soft">
                  <span
                    className={`px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-extrabold uppercase tracking-wider ${activeTheme.badge}`}
                  >
                    {selectedBook.categoryLabel}
                  </span>
                  <span className="font-mono text-[11px] sm:text-xs font-bold text-muted tabular-nums">
                    #{String(overallBookIndex + 1).padStart(2, '0')} of {BOOKS_DATA.length}
                  </span>
                </div>

                <div className="mt-4 flex items-start gap-3.5 sm:gap-4">
                  <div
                    className={`w-16 sm:w-[74px] h-24 sm:h-[108px] flex-shrink-0 rounded-r-lg rounded-l-[3px] p-2 flex flex-col justify-between shadow-md relative overflow-hidden ${activeTheme.cover}`}
                    aria-hidden="true"
                  >
                    <span
                      className="absolute inset-y-0 left-0 w-1.5 bg-black/15"
                      aria-hidden="true"
                    />
                    <span className={`w-full h-1 rounded-full ${activeTheme.coverRule}`} />
                    <span className="text-[8.5px] sm:text-[9.5px] font-extrabold leading-tight line-clamp-3 pl-1">
                      {selectedBook.title}
                    </span>
                    <span className="text-[7px] font-semibold opacity-75 truncate pl-1">
                      {selectedBook.spineAuthor}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-base sm:text-xl font-extrabold text-ink leading-snug tracking-tight">
                      {selectedBook.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm font-bold text-primary-dark">
                      {selectedBook.author}
                    </p>
                  </div>
                </div>

                <div className="mt-4 sm:mt-5">
                  <p className="inline-flex items-center gap-1.5 text-[10.5px] sm:text-xs font-extrabold uppercase tracking-[0.12em] text-muted mb-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-accent" />
                    Why it stuck with me
                  </p>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {selectedBook.takeaway}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {selectedBook.themes.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-primary-soft/55 text-primary-dark text-[10.5px] sm:text-xs font-semibold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3.5 border-t border-line-soft flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  disabled={visibleBooks.length <= 1}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-line bg-surface text-xs font-bold text-ink hover:border-primary/45 hover:text-primary-dark disabled:opacity-40 transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  Prev
                </button>

                <span className="text-[11px] font-bold text-muted tabular-nums">
                  {selectedVisibleIndex + 1} / {visibleBooks.length}
                </span>

                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  disabled={visibleBooks.length <= 1}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-line bg-surface text-xs font-bold text-ink hover:border-accent/45 hover:text-accent disabled:opacity-40 transition-colors"
                >
                  Next
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </aside>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Bookshelf;
