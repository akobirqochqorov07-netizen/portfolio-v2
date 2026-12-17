'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, FileText } from 'lucide-react';
import { EXPERIENCES } from '@/data/akobirPortfolio';
import { TileMatrixBackdrop } from './TileMatrixBackdrop';
import { ResumeModal } from './ResumeModal';
import { buildCardIsoPath, getCardField } from '@/lib/cardInkMorph';
import { useAkobirLang } from '@/context/AkobirLangContext';
import { assetPath } from '@/lib/assetPath';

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
  '05': {
    impact: [
      {
        label: 'Commercial Reels & Production',
        detail: 'Filmed and edited high-retention short-form video campaigns for local brands.',
      },
      {
        label: 'Dynamic Cuts & Color Grading',
        detail: 'Crafted rhythmic pacing, lighting balance, and mobile-first visual hooks.',
      },
      {
        label: 'Client Brand Storytelling',
        detail: 'Turned agency briefs into engaging visual narratives tailored for social feeds.',
      },
    ],
    analysis: [],
    stack: [],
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
    id: '06',
    title: 'Education & Skills',
    subtitle: 'PDP University · Tech Stack',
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

const SKILL_LOGOS = [
  { name: 'HTML5', level: 95, logo: assetPath('/images/logos/html5.svg'), lightBg: false },
  { name: 'CSS3', level: 95, logo: assetPath('/images/logos/css3.svg'), lightBg: false },
  { name: 'Tailwind CSS', level: 95, logo: assetPath('/images/logos/tailwindcss.svg'), lightBg: false },
  { name: 'JavaScript', level: 90, logo: assetPath('/images/logos/javascript.svg'), lightBg: false },
  { name: 'TypeScript', level: 90, logo: assetPath('/images/logos/typescript.svg'), lightBg: false },
  { name: 'React', level: 90, logo: assetPath('/images/logos/react.svg'), lightBg: false },
  { name: 'Next.js', level: 90, logo: assetPath('/images/logos/nextjs.svg'), lightBg: true },
  { name: 'Figma', level: 80, logo: assetPath('/images/logos/figma.svg'), lightBg: false },
  { name: 'SQL & Agile', level: 85, logo: assetPath('/images/logos/sql.svg'), lightBg: false },
] as const;

const COMPANY_LOGOS: Record<string, { logo: string; lightBg: boolean; isSquare?: boolean }> = {
  '01': { logo: assetPath('/images/companies/payfintech.png'), lightBg: true },
  '02': { logo: assetPath('/images/companies/greenbyte.png'), lightBg: false },
  '03': { logo: assetPath('/images/companies/humans.png'), lightBg: false, isSquare: true },
  '04': { logo: assetPath('/images/companies/comnet.png'), lightBg: true },
  '05': { logo: assetPath('/images/companies/flymedia.png'), lightBg: true },
};

function StepCardBody({ step }: { step: StepItem }) {
  const { t, lang } = useAkobirLang();
  const skillsHeading =
    lang === 'uz' ? 'ASOSIY TEXNOLOGIYALAR' : lang === 'ru' ? 'СТЕК И ИНСТРУМЕНТЫ' : 'CORE STACK & TOOLS';

  if (step.kind === 'education_skills') {
    return (
      <div className="flex flex-col justify-between h-full gap-4">
        <div>
          <p
            className="text-[10px] uppercase tracking-[0.24em] font-semibold mb-2.5"
            style={{ color: 'var(--text-muted)' }}
          >
            {t.experience.education}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {t.educationItems.map((edu) => (
              <div
                key={edu.name}
                className="rounded-2xl border px-4 py-3"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-card)',
                }}
              >
                <span
                  className="text-[10px] uppercase tracking-[0.18em] font-semibold"
                  style={{ color: 'var(--accent-text)' }}
                >
                  {edu.period}
                </span>
                <p
                  className="text-sm font-extrabold uppercase mt-0.5"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {edu.name}
                </p>
                <p className="text-[11px] mt-0.5 leading-snug" style={{ color: 'var(--text-muted)' }}>
                  {edu.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p
            className="text-[10px] uppercase tracking-[0.24em] font-semibold mb-2.5"
            style={{ color: 'var(--text-muted)' }}
          >
            {skillsHeading}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {SKILL_LOGOS.map((skill) => (
              <div
                key={skill.name}
                className="rounded-xl border px-3 py-2.5 flex items-center gap-2.5 transition-colors hover:border-[#C8FF00]/50"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-card)',
                }}
              >
                <span
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                    skill.lightBg ? 'bg-white p-0.5' : ''
                  }`}
                >
                  <img
                    src={skill.logo}
                    alt={`${skill.name} logo`}
                    className="w-6 h-6 object-contain"
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className="text-[11px] font-bold truncate"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {skill.name}
                    </span>
                    <span
                      className="text-[9px] font-mono"
                      style={{ color: 'var(--accent-text)' }}
                    >
                      {skill.level}%
                    </span>
                  </div>
                  <div
                    className="w-full h-1 rounded-full mt-1 overflow-hidden"
                    style={{ backgroundColor: 'var(--border-subtle)' }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${skill.level}%`, backgroundColor: 'var(--accent)' }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const localized = (t.expData as Record<string, typeof t.expData['01']>)[step.id];
  const period = localized?.period ?? step.period;
  const phase = localized?.phase ?? step.phase;
  const role = localized?.role ?? step.role;
  const summary = localized?.summary ?? step.summary;
  const highlights = (localized?.impact ?? step.details.impact).slice(0, 3);
  const companyBrand = COMPANY_LOGOS[step.id];

  return (
    <div className="flex flex-col justify-between h-full gap-4">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {companyBrand && (
              <span
                className={`rounded-xl border flex items-center justify-center shrink-0 overflow-hidden ${
                  companyBrand.isSquare
                    ? 'w-12 h-12 p-1.5 bg-[#F4C400]'
                    : companyBrand.lightBg
                      ? 'h-12 px-3.5 bg-white'
                      : 'h-12 px-3.5 bg-[#07080A]'
                }`}
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <img
                  src={companyBrand.logo}
                  alt={`${step.title} logo`}
                  className={
                    companyBrand.isSquare
                      ? 'w-full h-full object-contain'
                      : 'h-7 w-auto max-w-[130px] object-contain'
                  }
                />
              </span>
            )}
            <span
              className="text-[11px] uppercase tracking-[0.22em] font-semibold"
              style={{ color: 'var(--text-muted)' }}
            >
              {period}
            </span>
          </div>
          <span
            className="text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full border"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
            }}
          >
            {phase}
          </span>
        </div>

        <h3
          className="text-3xl sm:text-4xl font-black uppercase tracking-tight mt-4 leading-none"
          style={{ color: 'var(--text-primary)' }}
        >
          {step.title}
        </h3>
        <p
          className="text-xs uppercase tracking-[0.2em] font-bold mt-1.5"
          style={{ color: 'var(--accent-text)' }}
        >
          {role}
        </p>
        <p
          className="text-xs sm:text-sm font-light leading-relaxed mt-3"
          style={{ color: 'var(--text-muted)' }}
        >
          {summary}
        </p>
      </div>

      {/* Clean Editorial Impact List (no nested box clutter, no tech-stack pills) */}
      <div className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
        {highlights.map((pt, idx) => (
          <div
            key={pt.label}
            className="py-3 flex items-baseline gap-3"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <span
              className="text-[10px] font-mono font-bold shrink-0"
              style={{ color: 'var(--accent-text)' }}
            >
              0{idx + 1}
            </span>
            <div className="min-w-0">
              <span
                className="text-xs font-extrabold uppercase tracking-wide"
                style={{ color: 'var(--text-primary)' }}
              >
                {pt.label}
              </span>
              <span className="text-xs font-light ml-2" style={{ color: 'var(--text-muted)' }}>
                — {pt.detail}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ExperienceSection() {
  const { t, lang } = useAkobirLang();
  const [active, setActive] = useState(0);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [prevActive, setPrevActive] = useState<number | null>(null);
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('impact');
  const [inkEdgePath, setInkEdgePath] = useState('');
  const [frameSize, setFrameSize] = useState({ w: 800, h: 500 });

  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const cardFrameRef = useRef<HTMLDivElement>(null);
  const incomingRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);
  const activeRef = useRef(0);
  activeRef.current = active;

  const switchStep = (nextIdx: number) => {
    if (nextIdx === activeRef.current) return;
    setPrevActive(activeRef.current);
    setActive(nextIdx);
    setInspectorTab('impact');
  };

  const selectStep = (nextIdx: number) => {
    switchStep(nextIdx);
    const sec = sectionRef.current;
    if (!sec || typeof window === 'undefined' || window.innerWidth < 1024) return;
    const maxScroll = sec.offsetHeight - window.innerHeight;
    if (maxScroll <= 0) return;
    const targetY = sec.offsetTop + ((nextIdx + 0.15) / STEPS.length) * maxScroll;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  useEffect(() => {
    let scrollRaf = 0;
    const onScroll = () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        const sec = sectionRef.current;
        if (!sec || window.innerWidth < 1024) return;
        const rect = sec.getBoundingClientRect();
        const maxScroll = sec.offsetHeight - window.innerHeight;
        if (maxScroll <= 0) return;
        // Only auto-advance while user is scrolling inside the sticky section
        if (rect.top <= 0 && rect.bottom >= window.innerHeight) {
          const progress = Math.max(0, Math.min(0.9999, -rect.top / maxScroll));
          const targetIdx = Math.floor(progress * STEPS.length);
          if (targetIdx !== activeRef.current) {
            switchStep(targetIdx);
          }
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
    };
  }, []);

  useEffect(() => {
    if (prevActive === null) return;
    const frame = cardFrameRef.current;
    const incoming = incomingRef.current;
    if (!frame || !incoming || reduce) {
      setPrevActive(null);
      setInkEdgePath('');
      return;
    }

    const rect = frame.getBoundingClientRect();
    const W = rect.width || 800;
    const H = rect.height || 500;
    setFrameSize({ w: W, h: H });

    // Erupt the organic ink-drop wave right from the left edge where Akobir's finger points
    const cx = 18;
    const cy = Math.round(H * 0.42);
    const field = getCardField(W, H, cx, cy);
    const dur = 680;
    const start = performance.now();

    incoming.style.clipPath = 'path("M0 0Z")';

    const tick = (now: number) => {
      const raw = Math.min(1, (now - start) / dur);
      const p = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
      const R = -20 + p * (field.maxT + 42);
      const svgPath = buildCardIsoPath(field, R);
      incoming.style.clipPath = `path(evenodd, "${svgPath}")`;
      setInkEdgePath(svgPath);

      if (raw < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        incoming.style.clipPath = 'none';
        setInkEdgePath('');
        setPrevActive(null);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafRef.current);
      if (incoming) incoming.style.clipPath = 'none';
    };
  }, [active, prevActive, reduce]);

  const prev = () => selectStep(active > 0 ? active - 1 : STEPS.length - 1);
  const next = () => selectStep(active < STEPS.length - 1 ? active + 1 : 0);

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-label="Experience"
      className="relative border-t lg:h-[520vh]"
      style={{
        backgroundColor: 'var(--bg-page)',
        color: 'var(--text-primary)',
        borderColor: 'var(--border-subtle)',
        overflowX: 'clip',
      }}
    >
      <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-end px-5 sm:px-8 md:px-10 pt-20 lg:pt-24 pb-0 relative">
        <TileMatrixBackdrop />

        <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col justify-end h-full">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-4 lg:mb-6">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: 'var(--accent)' }}
              />
              <span
                data-lw="word"
                className="text-[11px] uppercase tracking-[0.26em] font-semibold"
                style={{ color: 'var(--text-muted)' }}
              >
                {t.experience.eyebrow}
              </span>
            </div>
            <h2
              className="font-black uppercase tracking-tight leading-none"
              style={{ fontSize: 'clamp(2.5rem, 6.2vw, 5rem)' }}
            >
              <span data-lw="char" style={{ color: 'var(--text-primary)' }}>
                {t.experience.title1}{' '}
              </span>
              <span
                data-lw="char"
                className="italic pr-2"
                style={{
                  color: 'var(--accent-text)',
                  filter: 'drop-shadow(0 0 22px var(--accent-glow))',
                }}
              >
                {t.experience.title2}
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-end">
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-full text-xs font-extrabold uppercase tracking-wider cursor-pointer transition-transform hover:scale-105"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
                boxShadow: '0 0 20px -4px var(--accent-glow)',
              }}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{lang === 'uz' ? 'REZYUME' : lang === 'ru' ? 'РЕЗЮМЕ' : 'RESUME'}</span>
            </button>
            <span
              className="text-xs font-mono tracking-widest mr-1"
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

        {/* 2-Column Layout: Left Large Pinned Pointing Portrait -> Right Auto-Advancing Workplaces */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
          {/* Left: Large Pointing Portrait pinned in place while scrolling */}
          <div className="lg:col-span-6 relative flex items-end justify-center lg:justify-start">
            <div className="relative w-full max-w-[440px] sm:max-w-[520px] lg:max-w-[660px] flex items-end justify-center">
              {/* Subtle Acid-Lime studio rim glow behind portrait */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-6 bottom-6 top-10 rounded-full blur-3xl opacity-35"
                style={{
                  background:
                    'radial-gradient(circle at 50% 48%, var(--accent-glow) 0%, transparent 68%)',
                }}
              />

              <img
                src={assetPath('/images/akobir-pointing.png')}
                alt="Akobir pointing to work experience"
                className="relative z-10 w-full h-auto max-h-[460px] sm:max-h-[540px] lg:max-h-[720px] object-contain object-bottom select-none pointer-events-none drop-shadow-[0_24px_48px_rgba(0,0,0,0.45)]"
              />

              {/* Creative curved energy arc + soft aura at finger-tip (replaces straight line) */}
              <div
                aria-hidden
                className="hidden lg:block absolute z-20 pointer-events-none"
                style={{ left: '78%', top: '46%', width: '92px', height: '64px' }}
              >
                <span
                  className="absolute left-1 top-6 w-5 h-5 rounded-full blur-md opacity-70"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
                <svg viewBox="0 0 92 64" fill="none" className="w-full h-full overflow-visible">
                  <defs>
                    <linearGradient id="fingerArcGrad" x1="0" y1="32" x2="92" y2="12" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 8 34 Q 44 10 88 18"
                    stroke="url(#fingerArcGrad)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="5 5"
                  />
                  <circle cx="8" cy="34" r="4" fill="var(--accent)" />
                </svg>
              </div>
            </div>
          </div>

          {/* Right: Sleek Single-Line Pill Dock + Uniform Fixed-Height Card */}
          <div className="lg:col-span-6 flex flex-col gap-3.5 justify-end pb-8 lg:pb-8">
            {/* Clean Single-Line 5-Stage Pill Dock (Zero Wrapping / Zero Truncation) */}
            <div
              role="tablist"
              aria-label="Experience stages"
              className="flex sm:grid sm:grid-cols-6 gap-1 p-1.5 rounded-full border overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              {STEPS.map((step, i) => {
                const isActive = i === active;
                const shortTitle =
                  step.kind === 'education_skills'
                    ? t.experience.eduTitle.split(' ')[0]
                    : step.title.startsWith('Fly')
                      ? 'Fly Media'
                      : step.title.split(' ')[0];
                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => selectStep(i)}
                    className="shrink-0 h-9 px-3 sm:px-2 rounded-full flex items-center justify-center gap-1 text-[10px] font-bold uppercase tracking-wide whitespace-nowrap transition-all duration-200 cursor-pointer"
                    style={{
                      backgroundColor: isActive ? 'var(--accent)' : 'transparent',
                      color: isActive ? 'var(--accent-ink)' : 'var(--text-muted)',
                      boxShadow: isActive ? '0 0 18px -4px var(--accent-glow)' : undefined,
                    }}
                  >
                    <span className="font-mono text-[10px] opacity-80">{step.id}</span>
                    <span>{shortTitle}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Workplace Card Frame — Uniform Fixed Height across all 5 stages */}
            <div
              ref={cardFrameRef}
              className="relative min-h-[460px] lg:h-[470px] rounded-[32px] overflow-x-hidden overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden border shadow-[0_30px_80px_rgba(0,0,0,0.22)]"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              {/* Outgoing snapshot underneath during ink morph */}
              {prevActive !== null && (
                <div
                  aria-hidden
                  className="absolute inset-0 p-6 sm:p-9 md:p-10 pointer-events-none"
                  style={{ backgroundColor: 'var(--bg-surface)' }}
                >
                  <StepCardBody step={STEPS[prevActive]} />
                </div>
              )}

              {/* Incoming card clipped by 60fps Marching Squares Ink Path */}
              <div
                ref={incomingRef}
                className="relative h-full p-6 sm:p-9 md:p-10"
                style={{ backgroundColor: 'var(--bg-surface)' }}
              >
                <StepCardBody step={STEPS[active]} />
              </div>

              {/* Glowing Acid-Lime / Specular Meniscus Edge tracing the liquid contour */}
              {inkEdgePath && (
                <svg
                  aria-hidden
                  viewBox={`0 0 ${frameSize.w} ${frameSize.h}`}
                  className="pointer-events-none absolute inset-0 w-full h-full z-30"
                >
                  <path
                    d={inkEdgePath}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2"
                    strokeOpacity="0.85"
                    style={{ filter: 'drop-shadow(0 0 8px var(--accent-glow))' }}
                  />
                </svg>
              )}
            </div>
          </div>
        </div>
        </div>
      </div>
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
