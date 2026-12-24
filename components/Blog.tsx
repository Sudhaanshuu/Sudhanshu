import React from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Calendar, Clock } from 'lucide-react';
import { PIXIR_ARTICLES, SITE_INFO } from '../data/portfolioData';
import { CornerCoralAccent, OrganicBackdropBlob, SectionBadge } from './OrganicShapes';
import Reveal from './Reveal';

const FEATURED_ARTICLES = PIXIR_ARTICLES.slice(0, 3);

const Blog: React.FC = () => {
  return (
    <section
      id="blog"
      className="relative bg-background py-16 sm:py-20 lg:py-24 overflow-x-clip"
    >
      <CornerCoralAccent
        position="top-right"
        className="w-24 h-24 sm:w-32 sm:h-32 opacity-80"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row matching reference bottom-right panel */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <Reveal className="lg:col-span-5">
            <SectionBadge
              variant="accent"
              icon={<BookOpen className="w-3.5 h-3.5 text-accent" />}
              className="mb-4"
            >
              My Blog · Pixir.in
            </SectionBadge>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold leading-[1.1] tracking-tight">
              <span className="block text-ink">Thoughts &amp;</span>
              <span className="block text-accent">Insights</span>
            </h2>
            <p className="mt-4 text-[15px] sm:text-base text-muted leading-relaxed max-w-md">
              Engineering stories, AI licensing notes, and practical guides published on{' '}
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
            <div className="mt-7">
              <a
                href={SITE_INFO.pixirBlogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-[15px] font-bold"
              >
                View All Posts
                <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
              </a>
            </div>
          </Reveal>

          {/* Right 3D Document + Coral Pencil Illustration */}
          <Reveal delayMs={100} className="lg:col-span-7 flex justify-center">
            <div className="relative w-full max-w-[440px] sm:max-w-[520px] aspect-[4/3] flex items-center justify-center">
              <OrganicBackdropBlob
                variant="blog"
                className="absolute inset-0 w-[108%] h-[108%] -left-[4%] -top-[4%]"
              />
              <span
                className="animate-pulse-dot pointer-events-none absolute top-8 left-12 w-3.5 h-3.5 rounded-full bg-accent opacity-65"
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
        </div>

        {/* 3 simple, clean rectangular article tiles */}
        <div className="mt-12 space-y-3.5">
          {FEATURED_ARTICLES.map((article, idx) => (
            <Reveal key={article.id} delayMs={idx * 60}>
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card rounded-2xl px-5 sm:px-6 py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:-translate-y-0.5 group"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-muted mb-1.5">
                    <span className={idx === 1 ? 'text-accent font-bold' : 'text-primary-dark font-bold'}>
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {article.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {article.readTime}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-ink group-hover:text-primary-dark transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted line-clamp-1">
                    {article.summary}
                  </p>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 self-start sm:self-center text-sm font-bold whitespace-nowrap flex-shrink-0 ${
                    idx === 1 ? 'text-accent' : 'text-primary-dark group-hover:text-accent'
                  } transition-colors`}
                >
                  Read
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
