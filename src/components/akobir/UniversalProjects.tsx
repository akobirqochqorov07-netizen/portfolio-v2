'use client';

import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

function GithubIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}
import { FadeIn } from '@/components/jack/FadeIn';
import {
  ALL_PROJECTS,
  FEATURED_PROJECTS,
  type AllProjectItem,
  type ProjectCardData,
} from '@/data/akobirPortfolio';
import { useAkobirLang } from '@/context/AkobirLangContext';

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
        className="sticky top-24 w-full max-w-6xl rounded-[36px] sm:rounded-[48px] border-2 border-[#D7E2EA]/80 bg-[#0C0C0C] p-6 sm:p-8 md:p-10 shadow-2xl"
      >
        <div
          className={`rounded-[26px] sm:rounded-[34px] bg-gradient-to-br ${project.accent} border border-white/10 p-6 sm:p-8 md:p-10`}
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
                <span className="text-xs uppercase tracking-[0.22em] text-[#D7E2EA]/65">
                  {project.category}
                </span>
                <h3
                  className="font-black uppercase text-white tracking-tight mt-0.5"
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
                  className="p-3 rounded-full border border-white/25 text-[#D7E2EA] hover:bg-white/10 transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
              )}
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-6 py-2.5 sm:px-8 sm:py-3 text-xs sm:text-sm hover:bg-[#D7E2EA]/10 transition-colors"
              >
                <span>{liveLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Description & Tags */}
          <p className="text-sm sm:text-base md:text-lg text-[#D7E2EA]/85 font-light leading-relaxed max-w-3xl mt-6">
            {description}
          </p>

          <div className="flex flex-wrap gap-2 mt-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-black/45 border border-white/15 text-[#D7E2EA]"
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

  const filtered =
    selectedCategory === 'All'
      ? ALL_PROJECTS
      : ALL_PROJECTS.filter((p) => p.category === selectedCategory);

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

      {/* Complete 15-Project Archive */}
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <div
              key={item.name}
              className="group rounded-3xl border p-6 flex flex-col justify-between transition-colors"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-card-strong)',
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className="text-[11px] uppercase tracking-widest px-3 py-1 rounded-full border"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {item.tag}
                  </span>
                  <div className="flex items-center gap-2">
                    {item.githubUrl && (
                      <a
                        href={item.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${item.name} GitHub`}
                        className="p-1.5 transition-colors"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                    )}
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.name} Live`}
                      className="p-1.5 transition-colors"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
                <h4
                  className="text-xl font-bold uppercase"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {item.name}
                </h4>
                <p
                  className="text-sm font-light mt-2 leading-relaxed"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {(t.projectDescs as Record<string, string>)[item.name.replace(/\./g, '_')] ??
                    item.description}
                </p>
              </div>

              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-semibold transition-colors"
                style={{ color: 'var(--accent-text)' }}
              >
                <span data-lw="char">{t.projects.openProject}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
