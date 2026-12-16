'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { EXPERIENCES, SKILLS } from '@/data/akobirPortfolio';

const EASE = [0.22, 1, 0.36, 1] as const;

type StepItem =
  | {
      kind: 'experience';
      id: string;
      title: string;
      subtitle: string;
      period: string;
      phase: string;
      role: string;
      summary: string;
      highlights: string[];
    }
  | {
      kind: 'education_skills';
      id: string;
      title: string;
      subtitle: string;
      period: string;
    };

const STEPS: StepItem[] = [
  ...EXPERIENCES.map((exp) => ({
    kind: 'experience' as const,
    id: exp.id,
    title: exp.company,
    subtitle: exp.period,
    period: exp.period,
    phase: exp.phase,
    role: exp.role,
    summary: exp.summary,
    highlights: exp.highlights,
  })),
  {
    kind: 'education_skills',
    id: '05',
    title: 'Education & Skills',
    subtitle: 'PDP University · 9 Skills',
    period: '2012 — PRESENT',
  },
];

const EDUCATION = [
  {
    period: '2023 — Present',
    name: 'PDP University',
    detail: 'Software Engineering & Business Analytics',
  },
  {
    period: '2012 — 2023',
    name: 'Specialized School №160',
    detail: 'Physics & Mathematics Focus',
  },
];

export function ExperienceSection() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = STEPS[active];

  const prev = () => setActive((i) => (i > 0 ? i - 1 : STEPS.length - 1));
  const next = () => setActive((i) => (i < STEPS.length - 1 ? i + 1 : 0));

  return (
    <section
      id="experience"
      aria-label="Experience"
      className="relative bg-[#070709] text-white border-t border-white/10 px-5 sm:px-8 md:px-10 py-24 sm:py-32"
    >
      <div className="max-w-6xl mx-auto">
        {/* Unmistakable Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#B983FF]" />
              <span className="text-[11px] uppercase tracking-[0.26em] text-white/55 font-semibold">
                CAREER TIMELINE · 2022 — PRESENT
              </span>
            </div>
            <h2
              className="hero-heading font-black uppercase tracking-tight leading-none"
              style={{ fontSize: 'clamp(2.6rem, 6.5vw, 5.2rem)' }}
            >
              EXPERIENCE
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-end">
            <span className="text-xs font-mono tracking-widest text-white/50 mr-2">
              {String(active + 1).padStart(2, '0')} / {String(STEPS.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous experience"
              className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.03] flex items-center justify-center text-white/80 hover:bg-white hover:text-[#0C0C0C] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next experience"
              className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.03] flex items-center justify-center text-white/80 hover:bg-white hover:text-[#0C0C0C] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Clean 2-Column Layout: Left Timeline Rail + Right Focused Detail Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Timeline List */}
          <div
            role="tablist"
            aria-label="Experience stages"
            className="lg:col-span-4 flex lg:flex-col gap-2.5 overflow-x-auto pb-2 lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {STEPS.map((step, i) => {
              const isActive = i === active;
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(i)}
                  className={`shrink-0 lg:shrink text-left rounded-2xl px-5 py-4 border transition-all duration-200 cursor-pointer flex items-center justify-between gap-4 ${
                    isActive
                      ? 'bg-white text-[#0C0C0C] border-white shadow-[0_10px_30px_rgba(255,255,255,0.08)]'
                      : 'bg-white/[0.025] text-white border-white/10 hover:border-white/25 hover:bg-white/[0.05]'
                  }`}
                >
                  <div>
                    <span
                      className={`block text-[10px] uppercase tracking-[0.2em] font-semibold ${
                        isActive ? 'text-[#0C0C0C]/60' : 'text-white/45'
                      }`}
                    >
                      {step.subtitle}
                    </span>
                    <span className="block text-base sm:text-lg font-extrabold uppercase tracking-tight mt-0.5">
                      {step.title}
                    </span>
                  </div>
                  <span
                    className={`text-xs font-mono font-bold ${
                      isActive ? 'text-[#0C0C0C]/50' : 'text-white/25'
                    }`}
                  >
                    {step.id}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Focused Detail Card */}
          <div className="lg:col-span-8">
            <div className="h-full min-h-[380px] rounded-[32px] border border-white/15 bg-white/[0.03] p-7 sm:p-10 md:p-12 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                {current.kind === 'experience' ? (
                  <motion.div
                    key={current.id}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    className="flex flex-col justify-between h-full"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="text-xs uppercase tracking-[0.22em] text-white/60 font-semibold">
                          {current.period}
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full border border-white/15 text-white/75">
                          {current.phase}
                        </span>
                      </div>

                      <h3 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white mt-6">
                        {current.title}
                      </h3>
                      <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#B983FF] font-semibold mt-2">
                        {current.role}
                      </p>

                      <p className="text-base sm:text-lg text-[#D7E2EA]/80 font-light leading-relaxed mt-6 max-w-2xl">
                        {current.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2.5 mt-10 pt-6 border-t border-white/10">
                      {current.highlights.map((item) => (
                        <span
                          key={item}
                          className="text-xs uppercase tracking-wider px-4 py-2 rounded-full border border-white/15 bg-black/30 text-[#D7E2EA]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={current.id}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    className="flex flex-col justify-between h-full gap-8"
                  >
                    {/* Education Row */}
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.24em] text-white/50 font-semibold mb-4">
                        EDUCATION
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {EDUCATION.map((edu) => (
                          <div
                            key={edu.name}
                            className="rounded-2xl border border-white/10 bg-black/30 p-4"
                          >
                            <span className="text-[10px] uppercase tracking-[0.2em] text-[#B983FF] font-semibold">
                              {edu.period}
                            </span>
                            <p className="text-base font-bold uppercase text-white mt-1">
                              {edu.name}
                            </p>
                            <p className="text-xs text-white/60 mt-1">{edu.detail}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Skills Matrix */}
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.24em] text-white/50 font-semibold mb-4">
                        CORE SKILLS ({SKILLS.length})
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {SKILLS.map((skill) => (
                          <div
                            key={skill.name}
                            className="rounded-xl border border-white/10 bg-black/30 p-3"
                          >
                            <div className="flex items-center justify-between text-[11px] uppercase tracking-wider mb-2 gap-2">
                              <span className="font-semibold text-white">{skill.name}</span>
                              <span className="text-white/55 shrink-0">{skill.level}%</span>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-[#B983FF] to-white"
                                style={{ width: `${skill.level}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
