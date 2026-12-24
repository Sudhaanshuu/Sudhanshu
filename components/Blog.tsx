import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Calendar, Clock } from 'lucide-react';
import { PIXIR_ARTICLES, SITE_INFO } from '../data/portfolioData';
import { CornerCoralAccent, OrganicBackdropBlob } from './OrganicShapes';
import Reveal from './Reveal';
import SeeMoreButton from './SeeMoreButton';

const INITIAL_MOBILE_ARTICLES = 2;

const Blog: React.FC = () => {
  const [showAllArticles, setShowAllArticles] = useState(false);
  const hiddenCount = Math.max(0, PIXIR_ARTICLES.length - INITIAL_MOBILE_ARTICLES);

  return (
    <section
      id="blog"
      className="relative section-tint-teal py-8 sm:py-20 lg:py-24 overflow-x-clip scroll-mt-16 sm:scroll-mt-24"
    >
      <CornerCoralAccent
        position="top-right"
        className="w-16 h-16 sm:w-32 sm:h-32 opacity-80"
      />

      <div className="relative max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-12 gap-x-2.5 gap-y-3 sm:gap-x-6 lg:gap-x-8 lg:gap-y-0 items-center">
          {/* Top-Left Title Block (stays side-by-side with illustration on phone & tablet) */}
          <Reveal className="col-span-7 lg:col-span-5 lg:self-end">
            <span className="inline-block px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-lg badge-accent-soft text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.14em] mb-2 sm:mb-4">
              Writing &middot; Pixir.in
            </span>
            <h2 className="text-[18px] min-[375px]:text-[20px] sm:text-3xl lg:text-[42px] font-extrabold text-ink leading-[1.14] tracking-tight">
              Notes &amp; <span className="text-accent">Engineering</span> Stories
            </h2>
          </Reveal>

          {/* Right 3D Document + Coral Pencil Illustration (small in same row on phone; spans 2 rows on desktop) */}
          <Reveal delayMs={100} className="col-span-5 lg:col-span-7 lg:row-span-2 flex justify-center">
            <div className="relative w-full max-w-[140px] min-[390px]:max-w-[165px] sm:max-w-[290px] lg:max-w-[520px] aspect-[4/3] flex items-center justify-center">
              <OrganicBackdropBlob
                variant="blog"
                className="absolute inset-0 w-[108%] h-[108%] -left-[4%] -top-[4%]"
              />
              <span
                className="hidden sm:block animate-pulse-dot pointer-events-none absolute top-8 left-12 w-3.5 h-3.5 rounded-full bg-accent opacity-65"
                aria-hidden="true"
              />
              <picture className="relative z-10 w-[94%] flex justify-center">
                <source srcSet="/images/blog-documents-pencil.webp" type="image/webp" />
                <img
                  src="/images/blog-documents-pencil.png"
                  alt="3D illustration of layered white article documents with image preview, a coral pencil, and botanical leaves"
                  className="w-full h-auto object-contain illustration-blend animate-float-gentle select-none"
                  width={920}
                  height={644}
                  loading="lazy"
                />
              </picture>
            </div>
          </Reveal>

          {/* Description & CTA */}
          <Reveal className="col-span-12 lg:col-span-5 lg:self-start">
            <p className="mt-0.5 sm:mt-4 text-xs sm:text-base text-muted leading-relaxed max-w-md">
              Build logs, AI licensing lessons, and practical browser-AI guides published on{' '}
              <a
                href={SITE_INFO.pixirBlogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-primary-dark hover:text-accent transition-colors"
              >
                pixir.in/blog
              </a>
              .
            </p>
            <div className="mt-3 sm:mt-7">
              <a
                href={SITE_INFO.pixirBlogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-1.5 sm:gap-2 px-4 py-2 sm:px-7 sm:py-3.5 rounded-full text-xs sm:text-[15px] font-bold"
              >
                Browse All Posts
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2.5} />
              </a>
            </div>
          </Reveal>
        </div>

        {/* Articles Grid (2 on mobile + See more; all 6 on md+) */}
        <div className="mt-6 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {PIXIR_ARTICLES.map((article, idx) => {
            const hiddenOnMobile = idx >= INITIAL_MOBILE_ARTICLES && !showAllArticles;

            return (
              <div
                key={article.id}
                className={hiddenOnMobile ? 'hidden md:block' : 'block'}
              >
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card rounded-xl sm:rounded-2xl p-3.5 sm:p-6 flex flex-col justify-between h-full hover:-translate-y-0.5 group"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 sm:gap-x-3 gap-y-1 text-[10px] sm:text-xs font-semibold text-muted mb-1.5 sm:mb-2">
                      <span
                        className={
                          idx % 2 === 1
                            ? 'text-accent font-bold'
                            : 'text-primary-dark font-bold'
                        }
                      >
                        {article.category}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        {article.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        {article.readTime}
                      </span>
                    </div>
                    <h3 className="text-[13.5px] sm:text-[17px] font-extrabold text-ink group-hover:text-primary-dark transition-colors leading-snug">
                      {article.title}
                    </h3>
                    <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-muted leading-snug sm:leading-relaxed line-clamp-2 sm:line-clamp-none">
                      {article.summary}
                    </p>
                  </div>

                  <span
                    className={`mt-2.5 sm:mt-4 inline-flex items-center gap-1 sm:gap-1.5 text-xs sm:text-sm font-bold ${
                      idx % 2 === 1
                        ? 'text-accent'
                        : 'text-primary-dark group-hover:text-accent'
                    } transition-colors`}
                  >
                    Read article
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              </div>
            );
          })}
        </div>

        {hiddenCount > 0 && (
          <div className="mt-3.5 md:hidden flex justify-center">
            <SeeMoreButton
              expanded={showAllArticles}
              onToggle={() => setShowAllArticles((prev) => !prev)}
              moreLabel={`See more (${hiddenCount} more articles)`}
              lessLabel="See less"
              variant="accent"
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default Blog;
