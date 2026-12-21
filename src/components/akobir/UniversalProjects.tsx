'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FadeIn } from '@/components/jack/FadeIn';
import {
  ALL_PROJECTS,
  FEATURED_PROJECTS,
  type AllProjectItem,
  type ProjectCardData,
} from '@/data/akobirPortfolio';
import { useAkobirLang } from '@/context/AkobirLangContext';

function GithubIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

const CATEGORIES: Array<'All' | AllProjectItem['category']> = [
  'All',
  'Fintech',
  'AI & Ed-Tech',
  'Web & SaaS',
  'Services & Hospitality',
];

function StackingProjectCard({
  project,
  index,
  totalCards,
  description,
  liveLabel,
}: {
  project: ProjectCardData;
  index: number;
  totalCards: number;
  description: string;
  liveLabel: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start start'],
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div ref={containerRef} className="h-[68vh] sm:h-[72vh] flex items-start justify-center">
      <motion.div
        style={{
          scale,
          top: `calc(5.5rem + ${index * 22}px)`,
        }}
        className="group sticky top-24 w-full max-w-6xl rounded-[36px] sm:rounded-[48px] border border-white/15 bg-[#0A0A0A] p-4 sm:p-6 md:p-7 shadow-[0_30px_80px_rgba(0,0,0,0.65)]"
      >
        <div
          className="relative overflow-hidden rounded-[26px] sm:rounded-[34px] bg-[#131313] border border-white/[0.08] group-hover:border-[#CCFF00]/30 transition-colors duration-300 p-6 sm:p-8 md:p-10"
          style={{
            backgroundImage:
              'radial-gradient(ellipse at top left, rgba(255,255,255,0.055), transparent 55%)',
          }}
        >
          {/* Top Row */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4 sm:gap-8">
              <span
                className="font-black text-[#D7E2EA] leading-none"
                style={{ fontSize: 'clamp(2.5rem, 8vw, 108px)' }}
              >
                {project.num}
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00]" />
                  <span className="text-xs uppercase tracking-[0.22em] text-white/55">
                    {project.category}
                  </span>
                </div>
                <h3
                  className="font-black uppercase text-white tracking-tight mt-1"
                  style={{ fontSize: 'clamp(1.25rem, 3vw, 2.5rem)' }}
                >
                  {project.name}
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} GitHub`}
                  className="p-3 rounded-full border border-white/15 bg-white/[0.03] text-white/80 hover:border-[#CCFF00]/50 hover:text-[#CCFF00] transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
              )}
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.04] text-white font-medium uppercase tracking-widest px-6 py-2.5 sm:px-8 sm:py-3 text-xs sm:text-sm hover:bg-[#CCFF00] hover:text-[#0A0A0A] hover:border-[#CCFF00] transition-all duration-200"
              >
                <span>{liveLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Description & Tags */}
          <p className="text-sm sm:text-base md:text-lg text-white/70 font-light leading-relaxed max-w-3xl mt-6">
            {description}
          </p>

          <div className="flex flex-wrap gap-2 mt-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-white/75"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function UniversalProjects() {
  const { t } = useAkobirLang();
  const [selectedCategory, setSelectedCategory] = useState<'All' | AllProjectItem['category']>(
    'All',
  );
  const [activeIndex, setActiveIndex] = useState(0);

  const filtered =
    selectedCategory === 'All'
      ? ALL_PROJECTS
      : ALL_PROJECTS.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    setActiveIndex(0);
  }, [selectedCategory]);

  const activeItem = filtered[activeIndex] ?? filtered[0];
  const activeDesc = activeItem
    ? ((t.projectDescs as Record<string, string>)[activeItem.name.replace(/\./g, '_')] ??
      activeItem.description)
    : '';

  return (
    <section
      id="projects"
      className="rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-24"
      style={{ backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)' }}
    >
      <FadeIn delay={0} y={40}>
        <p
          data-lw="word"
          className="text-center text-[11px] uppercase tracking-[0.28em] mb-3"
          style={{ color: 'var(--text-muted)' }}
        >
          {t.projects.eyebrow}
        </p>
        <h2
          data-lw="char"
          className="hero-heading-adaptive font-black uppercase text-center leading-none tracking-tight mb-14 sm:mb-20"
          style={{ fontSize: 'clamp(3rem, 11vw, 150px)' }}
        >
          {t.projects.heading}
        </h2>
      </FadeIn>

      {/* Sticky Stacking Featured Cards */}
      <div className="flex flex-col">
        {FEATURED_PROJECTS.map((project, index) => (
          <StackingProjectCard
            key={project.num}
            project={project}
            index={index}
            totalCards={FEATURED_PROJECTS.length}
            description={
              (t.projectDescs as Record<string, string>)[project.name.replace(/\./g, '_')] ??
              project.description
            }
            liveLabel={t.projects.liveProject}
          />
        ))}
      </div>

      {/* Complete 15-Project Archive — Compact Interactive Index + Live Preview Lens */}
      <div
        className="max-w-6xl mx-auto mt-16 sm:mt-24 pt-16 border-t"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p
              data-lw="word"
              className="text-[11px] uppercase tracking-[0.25em]"
              style={{ color: 'var(--text-muted)' }}
            >
              {t.projects.archiveEyebrow}
            </p>
            <h3
              data-lw="char"
              className="text-3xl sm:text-5xl font-black uppercase mt-2"
              style={{ color: 'var(--text-primary)' }}
            >
              {t.projects.archiveHeading} ({ALL_PROJECTS.length})
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className="px-4 py-2 rounded-full text-xs uppercase tracking-wider border transition-colors cursor-pointer font-semibold"
                style={{
                  backgroundColor: selectedCategory === cat ? 'var(--accent)' : 'var(--bg-card)',
                  color: selectedCategory === cat ? 'var(--accent-ink)' : 'var(--text-muted)',
                  borderColor: selectedCategory === cat ? 'var(--accent)' : 'var(--border-subtle)',
                }}
              >
                {(t.categories as Record<string, string>)[cat] ?? cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Ultra-Compact 15-Row Interactive Index */}
          <div
            className="lg:col-span-7 rounded-[28px] border overflow-hidden divide-y"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-card-strong)',
            }}
          >
            {filtered.map((item, idx) => {
              const isActive = idx === activeIndex;
              const numLabel = String(idx + 1).padStart(2, '0');
              return (
                <div
                  key={item.name}
                  role="button"
                  tabIndex={0}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className="group relative flex items-center justify-between gap-3 px-4 sm:px-5 py-3 transition-all duration-200 cursor-pointer outline-none"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: isActive ? 'var(--bg-card)' : 'transparent',
                  }}
                >
                  {/* Active lime left rail */}
                  <span
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] rounded-r-full transition-all duration-200"
                    style={{
                      height: isActive ? '62%' : '0%',
                      backgroundColor: 'var(--accent)',
                    }}
                  />

                  <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                    <span
                      className="font-mono text-xs tabular-nums shrink-0 transition-colors"
                      style={{
                        color: isActive ? 'var(--accent-text)' : 'var(--text-muted)',
                      }}
                    >
                      {numLabel}
                    </span>
                    <span
                      className="font-bold uppercase tracking-tight text-sm sm:text-base truncate transition-transform duration-200 group-hover:translate-x-1"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {item.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                    <span
                      className="hidden sm:inline-block text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full border"
                      style={{
                        borderColor: isActive ? 'var(--accent)' : 'var(--border-subtle)',
                        color: isActive ? 'var(--accent-text)' : 'var(--text-muted)',
                      }}
                    >
                      {item.tag}
                    </span>

                    {item.githubUrl && (
                      <a
                        href={item.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`${item.name} GitHub`}
                        className="p-1.5 rounded-full hover:bg-white/10 transition-colors"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`${item.name} Live`}
                      className="p-1.5 rounded-full transition-colors"
                      style={{
                        color: isActive ? 'var(--accent-text)' : 'var(--text-muted)',
                      }}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Sticky Live Preview Lens */}
          {activeItem && (
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div
                className="rounded-[28px] border p-4 sm:p-5 overflow-hidden shadow-2xl"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-card-strong)',
                }}
              >
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#0B0B0B] border border-white/10">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeItem.name}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0"
                    >
                      {activeItem.previewImage ? (
                        <img
                          src={activeItem.previewImage}
                          alt={activeItem.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xs uppercase tracking-widest text-white/40">
                          {activeItem.name}
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                    </motion.div>
                  </AnimatePresence>

                  {/* Top HUD overlay */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-white/85">
                      {String(activeIndex + 1).padStart(2, '0')} /{' '}
                      {String(filtered.length).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[#CCFF00]">
                      {activeItem.tag}
                    </span>
                  </div>
                </div>

                {/* Active Project Details */}
                <div className="mt-4 px-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span
                        className="text-[10px] uppercase tracking-[0.22em]"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {activeItem.category}
                      </span>
                      <h4
                        className="text-xl sm:text-2xl font-black uppercase tracking-tight mt-0.5"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {activeItem.name}
                      </h4>
                    </div>
                  </div>

                  <p
                    className="text-xs sm:text-sm font-light leading-relaxed mt-2 min-h-[2.75rem]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {activeDesc}
                  </p>

                  <div className="mt-4 pt-4 border-t flex items-center justify-between gap-3" style={{ borderColor: 'var(--border-subtle)' }}>
                    <a
                      href={activeItem.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-widest transition-transform hover:scale-[1.02] active:scale-[0.98]"
                      style={{
                        backgroundColor: 'var(--accent)',
                        color: 'var(--accent-ink)',
                      }}
                    >
                      <span>{t.projects.openProject}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>

                    {activeItem.githubUrl && (
                      <a
                        href={activeItem.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider border transition-colors"
                        style={{
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-muted)',
                        }}
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
