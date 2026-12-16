'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ALL_PROJECTS } from '@/data/akobirPortfolio';

const ROW_1_BASE = ALL_PROJECTS.slice(0, 8);
const ROW_2_BASE = ALL_PROJECTS.slice(7);

const ROW_1 = [...ROW_1_BASE, ...ROW_1_BASE, ...ROW_1_BASE];
const ROW_2 = [...ROW_2_BASE, ...ROW_2_BASE, ...ROW_2_BASE];

export function ProjectsMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      setOffset((window.scrollY - sectionTop + window.innerHeight) * 0.28);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-24 overflow-hidden relative z-20"
      style={{ backgroundColor: 'var(--bg-page)' }}
    >
      <div className="flex flex-col gap-3">
        {/* Row 1: moves RIGHT on scroll */}
        <div
          className="flex gap-3 w-max"
          style={{
            transform: `translateX(${offset - 220}px)`,
            willChange: 'transform',
          }}
        >
          {ROW_1.map((proj, idx) => (
            <a
              key={`r1-${idx}`}
              href={proj.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative w-[340px] sm:w-[420px] h-[220px] sm:h-[270px] shrink-0 rounded-2xl overflow-hidden border border-white/15 bg-neutral-900"
            >
              <img
                src={proj.previewImage}
                alt={`${proj.name} preview`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0.88) 100%)',
                }}
              />
              <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                <span className="liquid-glass text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full text-white">
                  {proj.tag}
                </span>
                <span className="liquid-glass w-8 h-8 rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
              <div className="absolute inset-x-5 bottom-4">
                <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
                  {proj.name}
                </h3>
              </div>
            </a>
          ))}
        </div>

        {/* Row 2: moves LEFT on scroll */}
        <div
          className="flex gap-3 w-max"
          style={{
            transform: `translateX(${-(offset - 220)}px)`,
            willChange: 'transform',
          }}
        >
          {ROW_2.map((proj, idx) => (
            <a
              key={`r2-${idx}`}
              href={proj.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative w-[340px] sm:w-[420px] h-[220px] sm:h-[270px] shrink-0 rounded-2xl overflow-hidden border border-white/15 bg-neutral-900"
            >
              <img
                src={proj.previewImage}
                alt={`${proj.name} preview`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0.88) 100%)',
                }}
              />
              <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                <span className="liquid-glass text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full text-white">
                  {proj.tag}
                </span>
                <span className="liquid-glass w-8 h-8 rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
              <div className="absolute inset-x-5 bottom-4">
                <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
                  {proj.name}
                </h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
