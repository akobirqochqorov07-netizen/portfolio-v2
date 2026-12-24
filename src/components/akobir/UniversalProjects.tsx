'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { FadeIn } from '@/components/jack/FadeIn';
import { ALL_PROJECTS, type AllProjectItem } from '@/data/akobirPortfolio';
import { useAkobirLang } from '@/context/AkobirLangContext';
import { ProjectPinStage } from './ProjectPinStage';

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
];

// 4 chosen projects live in the scroll-pinned stage; the other 11 go to the carousel.
const PINNED_NAMES = ['Payfintech', 'Pully', 'Garant', 'Arlo AI'];
const PINNED = PINNED_NAMES.map((n) => ALL_PROJECTS.find((p) => p.name === n)).filter(Boolean) as AllProjectItem[];
const REST = ALL_PROJECTS.filter((p) => !PINNED_NAMES.includes(p.name));
const VISIBLE_CATEGORIES = CATEGORIES.filter((c) => c === 'All' || REST.some((p) => p.category === c));

export function UniversalProjects() {
  const { t } = useAkobirLang();
  const [selectedCategory, setSelectedCategory] = useState<'All' | AllProjectItem['category']>(
    'All',
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const dragStartX = useRef<number | null>(null);

  const filtered =
    selectedCategory === 'All'
      ? REST
      : REST.filter((p) => p.category === selectedCategory);

  const total = filtered.length;

  useEffect(() => {
    setActiveIndex(0);
  }, [selectedCategory]);

  const goTo = useCallback(
    (idx: number) => {
      if (total === 0) return;
      const wrapped = ((idx % total) + total) % total;
      setActiveIndex(wrapped);
    },
    [total],
  );

  const step = useCallback(
    (delta: number) => {
      goTo(activeIndex + delta);
    },
    [activeIndex, goTo],
  );

  const activeItem = filtered[activeIndex] ?? filtered[0];
  const activeDesc = activeItem
    ? ((t.projectDescs as Record<string, string>)[activeItem.name.replace(/\./g, '_')] ??
      activeItem.description)
    : '';

  return (
    <section
      id="projects"
      className="rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10 px-4 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-28 pb-24 [overflow-x:clip]"
      style={{ backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)' }}
    >
      {/* Ambient Radial Studio Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-[780px] h-[420px] rounded-full blur-[130px] opacity-[0.14]"
        style={{ background: 'var(--accent)' }}
      />

      {/* Section Header */}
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
          className="hero-heading-adaptive font-black uppercase text-center leading-none tracking-tight mb-10 sm:mb-12"
          style={{ fontSize: 'clamp(3rem, 11vw, 150px)' }}
        >
          {t.projects.heading}
        </h2>
      </FadeIn>

      {/* Scroll-pinned stage: shader wireframe -> screenshot, 4 projects */}
      <ProjectPinStage items={PINNED} openLabel={t.projects.openProject} />

      {/* Filter Bar + Live Counter HUD */}
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 sm:mb-10 relative z-10">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
          {VISIBLE_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className="px-4 py-2 rounded-full text-[11px] uppercase tracking-wider border transition-all cursor-pointer font-semibold"
                style={{
                  backgroundColor: active ? 'var(--accent)' : 'var(--bg-card)',
                  color: active ? 'var(--accent-ink)' : 'var(--text-muted)',
                  borderColor: active ? 'var(--accent)' : 'var(--border-subtle)',
                }}
              >
                {(t.categories as Record<string, string>)[cat] ?? cat}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span
            className="font-mono text-xs tracking-widest uppercase px-3.5 py-1.5 rounded-full border"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-muted)',
            }}
          >
            <strong style={{ color: 'var(--accent-text)' }}>
              {String(activeIndex + 1).padStart(2, '0')}
            </strong>{' '}
            / {String(total).padStart(2, '0')}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous project"
              className="w-9 h-9 rounded-full border flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-primary)',
              }}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next project"
              className="w-9 h-9 rounded-full border flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-primary)',
              }}
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 3D Kinetic Coverflow Stage */}
      <div
        role="region"
        aria-label="Projects 3D showcase"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
        onPointerDown={(e) => {
          dragStartX.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (dragStartX.current === null) return;
          const dx = e.clientX - dragStartX.current;
          dragStartX.current = null;
          if (dx < -45) step(1);
          else if (dx > 45) step(-1);
        }}
        className="relative mx-auto max-w-6xl h-[430px] sm:h-[490px] md:h-[530px] flex items-center justify-center select-none outline-none cursor-grab active:cursor-grabbing"
        style={{ perspective: '1500px' }}
      >
        {filtered.map((item, idx) => {
          // Circular shortest signed offset around activeIndex
          let offset = idx - activeIndex;
          if (offset > total / 2) offset -= total;
          if (offset < -total / 2) offset += total;

          const abs = Math.abs(offset);
          if (abs > 3) return null;

          const isCenter = offset === 0;
          const translateX = offset * 270;
          const translateZ = -abs * 140;
          const rotateY = offset * -22;
          const scale = isCenter ? 1 : Math.max(0.7, 1 - abs * 0.14);
          const opacity = isCenter ? 1 : Math.max(0.18, 0.72 - (abs - 1) * 0.28);
          const zIndex = 30 - abs * 5;

          const itemDesc =
            (t.projectDescs as Record<string, string>)[item.name.replace(/\./g, '_')] ??
            item.description;

          return (
            <motion.div
              key={item.name}
              initial={false}
              animate={{
                x: translateX,
                z: translateZ,
                rotateY,
                scale,
                opacity,
              }}
              transition={{
                type: 'spring',
                stiffness: 230,
                damping: 26,
                mass: 0.9,
              }}
              onClick={() => {
                if (!isCenter) goTo(idx);
              }}
              style={{
                zIndex,
                transformStyle: 'preserve-3d',
              }}
              className={`absolute w-[88vw] sm:w-[600px] md:w-[680px] aspect-[16/10] rounded-[28px] sm:rounded-[34px] overflow-hidden border shadow-[0_35px_90px_rgba(0,0,0,0.75)] ${
                isCenter
                  ? 'border-white/25 cursor-default'
                  : 'border-white/10 cursor-pointer hover:border-white/25'
              }`}
            >
              {/* Full-bleed Preview Image */}
              {item.previewImage ? (
                <img
                  src={item.previewImage}
                  alt={item.name}
                  draggable={false}
                  className="w-full h-full object-cover transition-transform duration-700"
                />
              ) : (
                <div className="w-full h-full bg-[#141414]" />
              )}

              {/* Architectural Vignette */}
              <div
                className="absolute inset-0 transition-opacity duration-300"
                style={{
                  background: isCenter
                    ? 'linear-gradient(180deg, rgba(10,10,10,0.28) 0%, rgba(10,10,10,0.12) 42%, rgba(8,8,8,0.92) 100%)'
                    : 'rgba(8,8,8,0.62)',
                }}
              />

              {/* Top HUD inside Card */}
              <div className="absolute top-4 sm:top-5 left-4 sm:left-6 right-4 sm:right-6 flex items-center justify-between pointer-events-none">
                <span className="font-mono text-xs tracking-widest px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white/85">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[#CCFF00]">
                  {item.tag}
                </span>
              </div>

              {/* Bottom Editorial Content (Full Detail on Center Card) */}
              {isCenter ? (
                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="max-w-md">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-white/60">
                      {item.category}
                    </p>
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-white mt-0.5">
                      {item.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/75 font-light leading-relaxed mt-1.5 line-clamp-2">
                      {itemDesc}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    {item.githubUrl && (
                      <a
                        href={item.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${item.name} GitHub`}
                        className="p-3 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white hover:border-[#CCFF00] hover:text-[#CCFF00] transition-colors"
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                    )}
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#CCFF00] text-[#0A0A0A] px-5 py-2.5 sm:px-6 sm:py-3 text-xs font-bold uppercase tracking-widest hover:scale-105 active:scale-95 transition-transform shadow-lg"
                    >
                      <span>{t.projects.openProject}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ) : (
                <div className="absolute bottom-4 left-5 right-5 pointer-events-none">
                  <p className="text-sm font-bold uppercase tracking-tight text-white/80 truncate">
                    {item.name}
                  </p>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Tactile 15-Project Magnetic Index Dock */}
      <div className="max-w-6xl mx-auto mt-6 sm:mt-8 relative z-10">
        <div
          className="rounded-3xl border p-2 sm:p-2.5 flex flex-wrap items-center justify-center gap-1.5"
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-card-strong)',
          }}
        >
          {filtered.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.name}
                type="button"
                onMouseEnter={() => goTo(idx)}
                onClick={() => goTo(idx)}
                className="group relative px-3.5 py-2 rounded-2xl text-xs transition-all duration-200 cursor-pointer flex items-center gap-2"
                style={{
                  backgroundColor: isActive ? 'var(--accent)' : 'transparent',
                  color: isActive ? 'var(--accent-ink)' : 'var(--text-muted)',
                }}
              >
                <span className="font-mono text-[10px] opacity-75">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span
                  className="font-bold uppercase tracking-tight"
                  style={{
                    color: isActive ? 'var(--accent-ink)' : 'var(--text-primary)',
                  }}
                >
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Project Quick Strip on Mobile / Keyboard Hint */}
        {activeItem && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-2 text-[11px] uppercase tracking-[0.2em]" style={{ color: 'var(--text-muted)' }}>
            <span>{activeDesc}</span>
            <span className="hidden sm:inline font-mono opacity-70">← / → DRAG OR HOVER DOCK</span>
          </div>
        )}
      </div>
    </section>
  );
}
