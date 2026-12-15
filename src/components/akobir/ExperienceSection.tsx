'use client';

import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { EXPERIENCES, SKILLS } from '@/data/akobirPortfolio';

const PHASES = [
  '00 · ORIGIN & EDUCATION',
  '01 · PAYFINTECH (2025—NOW)',
  '02 · GREENBYT (2023—2024)',
  '03 · HUMANS & COMNET',
  '04 · CORE SKILLS MATRIX',
];

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activePhase, setActivePhase] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // Smooth horizontal spatial translation across 5 panels
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-76%']);
  const watermarkX = useTransform(scrollYProgress, [0, 1], ['5%', '-35%']);
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(4, Math.max(0, Math.floor(latest * 5)));
    setActivePhase(idx);
  });

  const scrollToPanel = (panelIdx: number) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const sectionTop = rect.top + window.scrollY;
    const scrollable = sectionRef.current.offsetHeight - window.innerHeight;
    const targetY = sectionTop + (panelIdx / 4) * scrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative h-[320vh] bg-[#070709] text-white border-t border-white/10"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between py-20 sm:py-24">
        {/* Moving Giant Parallax Watermark */}
        <motion.div
          style={{ x: watermarkX }}
          className="pointer-events-none select-none absolute top-1/2 -translate-y-1/2 left-0 whitespace-nowrap opacity-[0.03] z-0"
        >
          <span className="text-[22vw] font-black uppercase tracking-tighter text-white">
            PAYFINTECH · GREENBYT · PDP UNIVERSITY · NEXT.JS · ANALYTICS
          </span>
        </motion.div>

        {/* Top HUD Bar */}
        <div className="relative z-20 max-w-7xl w-full mx-auto px-6 md:px-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-fuchsia-400 animate-pulse" />
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.24em] text-white/70">
              {PHASES[activePhase]}
            </span>
          </div>

          <div className="w-40 sm:w-64 h-1 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              style={{ width: progressWidth }}
              className="h-full bg-gradient-to-r from-fuchsia-500 to-cyan-400"
            />
          </div>
        </div>

        {/* Horizontal Spatial Track */}
        <div className="relative z-10 flex-1 flex items-center overflow-hidden">
          <motion.div style={{ x }} className="flex items-stretch gap-6 sm:gap-10 px-6 md:px-14 w-max">
            {/* PANEL 1: Intro + Education */}
            <div className="w-[86vw] sm:w-[70vw] md:w-[58vw] lg:w-[46vw] shrink-0 rounded-[36px] border border-white/15 bg-white/[0.03] backdrop-blur-md p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <span className="text-[11px] uppercase tracking-[0.25em] px-3.5 py-1.5 rounded-full border border-white/15 text-white/70">
                  FOUNDATION &amp; JOURNEY
                </span>
                <h2
                  className="hero-heading font-black uppercase tracking-tight leading-[0.9] mt-6"
                  style={{ fontSize: 'clamp(2.5rem, 6vw, 76px)' }}
                >
                  WHERE I&apos;VE BEEN
                </h2>
                <p className="text-sm sm:text-base text-[#D7E2EA]/75 font-light mt-4 max-w-md leading-relaxed">
                  Scroll to travel horizontally through my 4+ years across fintech, energy
                  analytics, customer empathy, and software engineering.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
                <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                  <span className="text-[10px] uppercase tracking-widest text-cyan-300">
                    2023 — PRESENT
                  </span>
                  <p className="text-base font-bold uppercase text-white mt-1">PDP University</p>
                  <p className="text-xs text-white/60 mt-1">
                    Software Engineering &amp; Business Analytics
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                  <span className="text-[10px] uppercase tracking-widest text-white/50">
                    2012 — 2023
                  </span>
                  <p className="text-base font-bold uppercase text-white mt-1">
                    Specialized School №160
                  </p>
                  <p className="text-xs text-white/60 mt-1">Physics &amp; Mathematics Focus</p>
                </div>
              </div>
            </div>

            {/* PANELS 2–4: Real Work Experiences */}
            {EXPERIENCES.slice(0, 3).map((exp) => (
              <div
                key={exp.id}
                className="w-[86vw] sm:w-[70vw] md:w-[58vw] lg:w-[46vw] shrink-0 rounded-[36px] border border-white/15 bg-white/[0.03] backdrop-blur-md p-7 sm:p-10 flex flex-col justify-between relative overflow-hidden"
              >
                <span className="absolute -bottom-6 right-6 text-[130px] sm:text-[170px] font-black text-white/[0.04] leading-none pointer-events-none">
                  {exp.id}
                </span>

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs uppercase tracking-[0.22em] text-fuchsia-300/85">
                      {exp.period}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.2em] px-3 py-1 rounded-full border border-white/15 text-white/60">
                      {exp.phase}
                    </span>
                  </div>

                  <h3 className="text-3xl sm:text-5xl font-black uppercase text-white mt-5 tracking-tight">
                    {exp.company}
                  </h3>
                  <p className="text-sm sm:text-base uppercase tracking-wider text-white/65 mt-1">
                    {exp.role}
                  </p>
                  <p className="text-sm sm:text-base text-[#D7E2EA]/80 font-light mt-5 leading-relaxed max-w-lg">
                    {exp.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mt-8 relative z-10">
                  {exp.highlights.map((item) => (
                    <span
                      key={item}
                      className="text-xs uppercase tracking-wider px-4 py-2 rounded-full border border-white/15 bg-black/40 text-[#D7E2EA]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {/* PANEL 5: Comnet + Full 9-Skill Matrix */}
            <div className="w-[88vw] sm:w-[75vw] md:w-[62vw] lg:w-[50vw] shrink-0 rounded-[36px] border border-white/15 bg-white/[0.03] backdrop-blur-md p-7 sm:p-10 flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-cyan-300/85">
                    2022 COMNET · TECHNICAL STACK
                  </span>
                  <h3 className="text-2xl sm:text-4xl font-black uppercase text-white mt-1">
                    CORE SKILLS MATRIX
                  </h3>
                </div>
                <span className="text-xs uppercase tracking-widest text-white/50">9 SKILLS</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {SKILLS.map((skill) => (
                  <div
                    key={skill.name}
                    className="rounded-2xl border border-white/10 bg-black/40 p-3.5"
                  >
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-wider mb-2">
                      <span className="font-semibold text-white truncate">{skill.name}</span>
                      <span className="text-white/60">{skill.level}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-400"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Quick-Jump Navigation */}
        <div className="relative z-20 max-w-7xl w-full mx-auto px-6 md:px-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {['ORIGIN', 'PAYFINTECH', 'GREENBYT', 'SUPPORT', 'SKILLS'].map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => scrollToPanel(idx)}
                className={`px-4 py-1.5 rounded-full text-[11px] uppercase tracking-widest border transition-colors cursor-pointer ${
                  activePhase === idx
                    ? 'bg-white text-[#0C0C0C] border-white font-bold'
                    : 'border-white/20 text-white/65 hover:border-white/50 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <span className="text-[11px] uppercase tracking-[0.2em] text-white/40 hidden sm:inline">
            SCROLL TO EXPLORE →
          </span>
        </div>
      </div>
    </section>
  );
}
