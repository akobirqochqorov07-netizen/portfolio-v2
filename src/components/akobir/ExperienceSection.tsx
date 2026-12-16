'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, CheckCircle2, Layers, Compass, Cpu } from 'lucide-react';
import { EXPERIENCES } from '@/data/akobirPortfolio';
import { LiquidSkillsChamber } from './LiquidSkillsChamber';
import { TileMatrixBackdrop } from './TileMatrixBackdrop';

const EASE = [0.22, 1, 0.36, 1] as const;

type InspectorTab = 'impact' | 'analysis' | 'stack';

interface RoleDetails {
  impact: { label: string; detail: string }[];
  analysis: { label: string; detail: string }[];
  stack: { name: string; role: string }[];
}

const ROLE_DETAILS: Record<string, RoleDetails> = {
  '01': {
    impact: [
      {
        label: 'Banking UI & Card Widgets',
        detail: 'Built responsive card management flows, account summaries, and secure form patterns.',
      },
      {
        label: 'Transaction Experience',
        detail: 'Streamlined multi-step transfer flows with clear validation and instant user feedback.',
      },
      {
        label: 'Cross-Device Consistency',
        detail: 'Delivered pixel-accurate interfaces across desktop banking and mobile viewports.',
      },
    ],
    analysis: [
      {
        label: 'PRD → UI State Mapping',
        detail: 'Translated complex fintech product requirements directly into deterministic UI states.',
      },
      {
        label: 'BPMN Flow Modeling',
        detail: 'Mapped payment edge cases, failure states, and approval steps before implementation.',
      },
    ],
    stack: [
      { name: 'Next.js & React', role: 'App Router & Modular UI' },
      { name: 'TypeScript', role: 'Strict Financial Types' },
      { name: 'Tailwind CSS', role: 'Design System & Dark UI' },
      { name: 'BPMN / PRD', role: 'Business Logic Modeling' },
    ],
  },
  '02': {
    impact: [
      {
        label: 'Energy Data Dashboards',
        detail: 'Developed real-time client dashboards for visualizing and monitoring energy metrics.',
      },
      {
        label: 'Modular Component System',
        detail: 'Engineered reusable React & Next.js building blocks for faster feature delivery.',
      },
      {
        label: 'Performance Optimization',
        detail: 'Reduced render bottlenecks and improved dark-mode responsiveness across devices.',
      },
    ],
    analysis: [
      {
        label: 'KPI & Metric Hierarchy',
        detail: 'Structured dense energy telemetry into scannable, decision-ready dashboard views.',
      },
      {
        label: 'Client Workflow Alignment',
        detail: 'Iterated directly on operator feedback to eliminate unnecessary reporting clicks.',
      },
    ],
    stack: [
      { name: 'React & Next.js', role: 'Dashboard Architecture' },
      { name: 'TypeScript', role: 'Data Visualization Types' },
      { name: 'Tailwind CSS', role: 'Responsive Dark Theme' },
      { name: 'Data Analytics', role: 'Telemetry & Charts' },
    ],
  },
  '03': {
    impact: [
      {
        label: 'High-Volume Problem Solving',
        detail: 'Resolved technical & account issues for hundreds of telecom and fintech users daily.',
      },
      {
        label: 'Fast Escalation Loops',
        detail: 'Reduced repeat tickets by writing clear, structured reproduction steps for engineers.',
      },
    ],
    analysis: [
      {
        label: 'User Pain-Point Discovery',
        detail: 'Identified recurring onboarding & billing friction points directly from live users.',
      },
      {
        label: 'Empathy-Driven UX',
        detail: 'Brought real-world customer communication clarity into every product I design today.',
      },
    ],
    stack: [
      { name: 'CRM & Ticketing', role: 'Issue Triage & SLAs' },
      { name: 'User Research', role: 'Live Friction Audits' },
      { name: 'Communication', role: 'Tech ↔ User Translation' },
    ],
  },
  '04': {
    impact: [
      {
        label: 'Gateway & Router Diagnostics',
        detail: 'Troubleshot broadband, DNS, and hardware router setups for residential & B2B clients.',
      },
      {
        label: 'Reliable Field Resolution',
        detail: 'Guided users step-by-step through network stabilization and hardware configuration.',
      },
    ],
    analysis: [
      {
        label: 'Root-Cause Triage',
        detail: 'Practiced systematic elimination—from physical line checks to protocol-level fixes.',
      },
    ],
    stack: [
      { name: 'TCP/IP & DNS', role: 'Network Diagnostics' },
      { name: 'Router Config', role: 'Gateway & NAT Setup' },
      { name: 'Broadband', role: 'Latency & Signal Triage' },
    ],
  },
};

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
      details: RoleDetails;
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
    details: ROLE_DETAILS[exp.id],
  })),
  {
    kind: 'education_skills',
    id: '05',
    title: 'Education & Skills',
    subtitle: 'PDP University · Liquid Lab',
    period: '2012 — PRESENT',
  },
];

const EDUCATION = [
  {
    period: '2023 — Present',
    name: 'PDP University',
    detail: 'Software Engineering & Business Analytics (4th-year)',
  },
  {
    period: '2012 — 2023',
    name: 'Specialized School №160',
    detail: 'Physics & Mathematics Focus',
  },
];

export function ExperienceSection() {
  const [active, setActive] = useState(0);
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('impact');
  const reduce = useReducedMotion();
  const current = STEPS[active];

  const prev = () => {
    setActive((i) => (i > 0 ? i - 1 : STEPS.length - 1));
    setInspectorTab('impact');
  };
  const next = () => {
    setActive((i) => (i < STEPS.length - 1 ? i + 1 : 0));
    setInspectorTab('impact');
  };

  return (
    <section
      id="experience"
      aria-label="Experience"
      className="relative overflow-hidden border-t px-5 sm:px-8 md:px-10 py-24 sm:py-32"
      style={{
        backgroundColor: 'var(--bg-page)',
        color: 'var(--text-primary)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      {/* MotionSites.ai-inspired interactive Tile-Matrix Canvas */}
      <TileMatrixBackdrop />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Mixed-style Section Header (MotionSites.ai kinetic bloom style) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: 'var(--accent)' }}
              />
              <span
                className="text-[11px] uppercase tracking-[0.26em] font-semibold"
                style={{ color: 'var(--text-muted)' }}
              >
                CAREER TIMELINE · 2022 — PRESENT
              </span>
            </div>
            <h2
              className="font-black uppercase tracking-tight leading-none"
              style={{ fontSize: 'clamp(2.5rem, 6.2vw, 5rem)' }}
            >
              <span style={{ color: 'var(--text-primary)' }}>WORK </span>
              <span
                className="italic pr-2"
                style={{
                  color: 'var(--accent-text)',
                  filter: 'drop-shadow(0 0 22px var(--accent-glow))',
                }}
              >
                EXPERIENCE
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-end">
            <span
              className="text-xs font-mono tracking-widest mr-2"
              style={{ color: 'var(--text-muted)' }}
            >
              {String(active + 1).padStart(2, '0')} / {String(STEPS.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous experience"
              className="w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-primary)',
              }}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next experience"
              className="w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-primary)',
              }}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 2-Column Layout: Left Hairline Spine Timeline + Right Interactive Role Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
          {/* Left: 1px Hairline Spine + Circular Step Nodes (/mcp style) */}
          <div className="lg:col-span-4 relative">
            {/* Vertical hairline spine on desktop */}
            <div
              aria-hidden
              className="hidden lg:block absolute left-[22px] top-6 bottom-6 w-px"
              style={{ backgroundColor: 'var(--border-subtle)' }}
            />

            <div
              role="tablist"
              aria-label="Experience stages"
              className="flex lg:flex-col gap-3 overflow-x-auto pb-2 lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {STEPS.map((step, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActive(i);
                      setInspectorTab('impact');
                    }}
                    className="group shrink-0 lg:shrink flex items-center gap-4 text-left cursor-pointer"
                  >
                    {/* Circular Node Badge */}
                    <span
                      className="relative z-10 w-11 h-11 rounded-full border flex items-center justify-center text-xs font-mono font-bold shrink-0 transition-all duration-200"
                      style={{
                        backgroundColor: isActive ? 'var(--accent)' : 'var(--bg-surface)',
                        color: isActive ? 'var(--accent-ink)' : 'var(--text-muted)',
                        borderColor: isActive ? 'var(--accent)' : 'var(--border-subtle)',
                        boxShadow: isActive ? '0 0 20px var(--accent-glow)' : undefined,
                      }}
                    >
                      {step.id}
                    </span>

                    {/* Label Card */}
                    <div
                      className="flex-1 rounded-2xl px-4 py-3.5 border transition-all duration-200"
                      style={{
                        backgroundColor: isActive ? 'var(--bg-card-strong)' : 'var(--bg-card)',
                        borderColor: isActive ? 'var(--accent)' : 'var(--border-subtle)',
                      }}
                    >
                      <span
                        className="block text-[10px] uppercase tracking-[0.2em] font-semibold"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {step.subtitle}
                      </span>
                      <span
                        className="block text-sm sm:text-base font-extrabold uppercase tracking-tight mt-0.5"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {step.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Interactive Role Inspector Card */}
          <div className="lg:col-span-8">
            <div
              className="h-full min-h-[470px] rounded-[32px] border p-6 sm:p-9 md:p-10 flex flex-col justify-between shadow-[0_30px_80px_rgba(0,0,0,0.22)]"
              style={{
                backgroundColor: 'var(--bg-card-strong)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <AnimatePresence mode="wait">
                {current.kind === 'experience' ? (
                  <motion.div
                    key={current.id}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    className="flex flex-col justify-between h-full gap-6"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span
                          className="text-xs uppercase tracking-[0.22em] font-semibold"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {current.period}
                        </span>
                        <span
                          className="text-[10px] uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full border"
                          style={{
                            borderColor: 'var(--border-subtle)',
                            backgroundColor: 'var(--bg-card)',
                            color: 'var(--text-primary)',
                          }}
                        >
                          {current.phase}
                        </span>
                      </div>

                      <h3
                        className="text-3xl sm:text-5xl font-black uppercase tracking-tight mt-5"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {current.title}
                      </h3>
                      <p
                        className="text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold mt-2"
                        style={{ color: 'var(--accent-text)' }}
                      >
                        {current.role}
                      </p>
                      <p
                        className="text-sm sm:text-base font-light leading-relaxed mt-4 max-w-2xl"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {current.summary}
                      </p>

                      {/* Dashed Divider + Segmented Role Inspector Switcher */}
                      <div
                        className="mt-6 pt-5 border-t border-dashed flex flex-wrap items-center justify-between gap-3"
                        style={{ borderColor: 'var(--border-subtle)' }}
                      >
                        <span
                          className="text-[10px] uppercase tracking-[0.24em] font-semibold"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          ROLE INSPECTOR
                        </span>
                        <div
                          className="inline-flex items-center rounded-full border p-1"
                          style={{
                            borderColor: 'var(--border-subtle)',
                            backgroundColor: 'var(--bg-card)',
                          }}
                        >
                          {(
                            [
                              { id: 'impact', label: 'Impact', icon: CheckCircle2 },
                              { id: 'analysis', label: 'Analysis', icon: Compass },
                              { id: 'stack', label: 'Stack', icon: Cpu },
                            ] as const
                          ).map((tab) => {
                            const Icon = tab.icon;
                            const isTab = inspectorTab === tab.id;
                            return (
                              <button
                                key={tab.id}
                                type="button"
                                onClick={() => setInspectorTab(tab.id)}
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-semibold transition-all cursor-pointer"
                                style={{
                                  backgroundColor: isTab ? 'var(--accent)' : 'transparent',
                                  color: isTab ? 'var(--accent-ink)' : 'var(--text-muted)',
                                }}
                              >
                                <Icon className="w-3.5 h-3.5" />
                                <span>{tab.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Morphing Tab Content */}
                      <div className="mt-4">
                        <AnimatePresence mode="wait">
                          {inspectorTab === 'impact' && (
                            <motion.div
                              key="impact"
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -6 }}
                              transition={{ duration: 0.2 }}
                              className="grid grid-cols-1 gap-2.5"
                            >
                              {current.details.impact.map((pt) => (
                                <div
                                  key={pt.label}
                                  className="rounded-2xl border p-4 flex items-start gap-3"
                                  style={{
                                    borderColor: 'var(--border-subtle)',
                                    backgroundColor: 'var(--bg-card)',
                                  }}
                                >
                                  <CheckCircle2
                                    className="w-4 h-4 shrink-0 mt-0.5"
                                    style={{ color: 'var(--accent)' }}
                                  />
                                  <div>
                                    <p
                                      className="text-xs sm:text-sm font-bold uppercase tracking-wide"
                                      style={{ color: 'var(--text-primary)' }}
                                    >
                                      {pt.label}
                                    </p>
                                    <p
                                      className="text-xs sm:text-sm font-light mt-1"
                                      style={{ color: 'var(--text-muted)' }}
                                    >
                                      {pt.detail}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </motion.div>
                          )}

                          {inspectorTab === 'analysis' && (
                            <motion.div
                              key="analysis"
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -6 }}
                              transition={{ duration: 0.2 }}
                              className="grid grid-cols-1 gap-2.5"
                            >
                              {current.details.analysis.map((pt) => (
                                <div
                                  key={pt.label}
                                  className="rounded-2xl border p-4 flex items-start gap-3"
                                  style={{
                                    borderColor: 'var(--accent)',
                                    backgroundColor: 'var(--bg-card)',
                                  }}
                                >
                                  <Compass
                                    className="w-4 h-4 shrink-0 mt-0.5"
                                    style={{ color: 'var(--accent)' }}
                                  />
                                  <div>
                                    <p
                                      className="text-xs sm:text-sm font-bold uppercase tracking-wide"
                                      style={{ color: 'var(--text-primary)' }}
                                    >
                                      {pt.label}
                                    </p>
                                    <p
                                      className="text-xs sm:text-sm font-light mt-1"
                                      style={{ color: 'var(--text-muted)' }}
                                    >
                                      {pt.detail}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </motion.div>
                          )}

                          {inspectorTab === 'stack' && (
                            <motion.div
                              key="stack"
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -6 }}
                              transition={{ duration: 0.2 }}
                              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                            >
                              {current.details.stack.map((item) => (
                                <div
                                  key={item.name}
                                  className="rounded-2xl border p-4 flex items-center gap-3"
                                  style={{
                                    borderColor: 'var(--border-subtle)',
                                    backgroundColor: 'var(--bg-card)',
                                  }}
                                >
                                  <Layers
                                    className="w-4 h-4 shrink-0"
                                    style={{ color: 'var(--accent)' }}
                                  />
                                  <div>
                                    <p
                                      className="text-xs sm:text-sm font-bold uppercase"
                                      style={{ color: 'var(--text-primary)' }}
                                    >
                                      {item.name}
                                    </p>
                                    <p
                                      className="text-xs mt-0.5"
                                      style={{ color: 'var(--text-muted)' }}
                                    >
                                      {item.role}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={current.id}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    className="flex flex-col justify-between h-full gap-7"
                  >
                    <div>
                      <p
                        className="text-[11px] uppercase tracking-[0.24em] font-semibold mb-3"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        EDUCATION
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {EDUCATION.map((edu) => (
                          <div
                            key={edu.name}
                            className="rounded-2xl border p-4"
                            style={{
                              borderColor: 'var(--border-subtle)',
                              backgroundColor: 'var(--bg-card)',
                            }}
                          >
                            <span
                              className="text-[10px] uppercase tracking-[0.2em] font-semibold"
                              style={{ color: 'var(--accent-text)' }}
                            >
                              {edu.period}
                            </span>
                            <p
                              className="text-base font-bold uppercase mt-1"
                              style={{ color: 'var(--text-primary)' }}
                            >
                              {edu.name}
                            </p>
                            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                              {edu.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <LiquidSkillsChamber />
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
