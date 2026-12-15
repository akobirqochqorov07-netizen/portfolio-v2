'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EXPERIENCES, SKILLS } from '@/data/akobirPortfolio';

/* ------------------------------------------------------------------ */
/* Data — built from existing portfolio content (no invented history)  */
/* ------------------------------------------------------------------ */

type Experience = (typeof EXPERIENCES)[number];

type TimelineItem =
  | { kind: 'origin'; key: string; pill: string; label: string; watermark: string }
  | {
      kind: 'experience';
      key: string;
      pill: string;
      label: string;
      watermark: string;
      exp: Experience;
      extra?: Experience;
    }
  | { kind: 'skills'; key: string; pill: string; label: string; watermark: string };

const [PAYFINTECH, GREENBYT, HUMANS, COMNET] = EXPERIENCES;

const ITEMS: TimelineItem[] = [
  {
    kind: 'origin',
    key: 'origin',
    pill: 'Origin',
    label: '00 · Origin & Education',
    watermark: PAYFINTECH.company,
  },
  {
    kind: 'experience',
    key: 'payfintech',
    pill: 'PayFintech',
    label: '01 · PayFintech',
    watermark: PAYFINTECH.company,
    exp: PAYFINTECH,
  },
  {
    kind: 'experience',
    key: 'greenbyt',
    pill: 'Greenbyt',
    label: '02 · Greenbyt',
    watermark: GREENBYT.company,
    exp: GREENBYT,
  },
  {
    kind: 'experience',
    key: 'support',
    pill: 'Support',
    label: '03 · Support & Infrastructure',
    watermark: 'Uztelecom',
    exp: HUMANS,
    extra: COMNET,
  },
  {
    kind: 'skills',
    key: 'skills',
    pill: 'Skills',
    label: '04 · Core Skills Matrix',
    watermark: 'Skills',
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

const SKILL_CATEGORIES = Array.from(new Set(SKILLS.map((s) => s.category))).join(' · ');

/* ------------------------------------------------------------------ */
/* Design tokens                                                       */
/* ------------------------------------------------------------------ */

const FONT = 'var(--font-inter), Inter, ui-sans-serif, system-ui, -apple-system, sans-serif';
const EASE = [0.22, 1, 0.36, 1] as const;
const LAST = ITEMS.length - 1;

/** Two panels visible side-by-side on desktop, separated by a 28px gap. */
const CARD_W = 'calc((min(100vw - 80px, 1320px) - 28px) / 2)';

const PANEL_STYLE: React.CSSProperties = {
  background:
    'linear-gradient(150deg, rgba(255,255,255,0.065) 0%, rgba(255,255,255,0.018) 42%, rgba(255,255,255,0.035) 100%)',
  boxShadow:
    'inset 0 1px 0 rgba(255,255,255,0.09), 0 40px 90px -30px rgba(0,0,0,0.9), 0 0 0 1px rgba(0,0,0,0.4)',
};

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/* ------------------------------------------------------------------ */
/* Small primitives                                                    */
/* ------------------------------------------------------------------ */

function PurpleDot({ size = 'sm' }: { size?: 'sm' | 'md' }) {
  return (
    <span
      aria-hidden
      className={`inline-block shrink-0 rounded-full bg-[#B983FF] ${
        size === 'md' ? 'h-2 w-2' : 'h-1.5 w-1.5'
      }`}
      style={{ boxShadow: '0 0 10px rgba(185,131,255,0.65)' }}
    />
  );
}

function Backdrop() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 45% at 28% 42%, rgba(255,255,255,0.045), transparent 70%), radial-gradient(ellipse 45% 40% at 78% 32%, rgba(255,255,255,0.035), transparent 72%), radial-gradient(ellipse 80% 40% at 50% 100%, rgba(255,255,255,0.025), transparent 70%)',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay"
        style={{ backgroundImage: GRAIN }}
      />
    </>
  );
}

/** Sculptural monochrome 3D chrome ribbon matching the reference right-panel texture. */
function ChromeRibbon({ rotate = 0 }: { rotate?: number }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-y-0 right-0 w-[62%] overflow-hidden opacity-90"
      style={{
        WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, #000 55%)',
        maskImage: 'linear-gradient(90deg, transparent 0%, #000 55%)',
      }}
    >
      <svg
        viewBox="0 0 400 500"
        fill="none"
        className="h-full w-full object-cover"
        style={{ transform: `rotate(${rotate * 0.2}deg) scale(1.12)` }}
        preserveAspectRatio="xMaxYMid slice"
      >
        <defs>
          <linearGradient id="chromeA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0A0A0A" />
            <stop offset="32%" stopColor="#525252" />
            <stop offset="52%" stopColor="#F5F5F5" />
            <stop offset="72%" stopColor="#262626" />
            <stop offset="100%" stopColor="#050505" />
          </linearGradient>
          <linearGradient id="chromeB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D4D4D4" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#2E2E2E" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <path
          d="M240,-40 C120,60 150,210 290,260 C410,305 390,440 240,540 L430,540 L430,-40 Z"
          fill="url(#chromeA)"
          opacity="0.75"
        />
        <path
          d="M295,-30 C190,95 210,230 330,295 C415,342 365,455 280,530"
          stroke="url(#chromeB)"
          strokeWidth="44"
          strokeLinecap="round"
          opacity="0.65"
        />
        <path
          d="M330,-20 C225,110 250,230 365,305 C420,342 395,465 315,530"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="3"
          fill="none"
        />
        <ellipse
          cx="330"
          cy="240"
          rx="125"
          ry="175"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.5"
          fill="rgba(0,0,0,0.55)"
        />
      </svg>
    </div>
  );
}

function Panel({
  children,
  index,
  active,
}: {
  children: React.ReactNode;
  index: number;
  active: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <motion.article
      ref={ref}
      onPointerMove={onPointerMove}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={reduce ? undefined : { y: -4 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, delay: Math.min(index, 1) * 0.12, ease: EASE }}
      className={`group relative h-full overflow-hidden rounded-[28px] border transition-colors duration-500 ${
        active ? 'border-white/[0.22]' : 'border-white/[0.12]'
      } hover:border-white/30`}
      style={PANEL_STYLE}
    >
      {/* pointer-responsive soft light */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.07), transparent 60%)',
        }}
      />
      {/* top specular hairline */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-8 top-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.32), transparent)',
        }}
      />
      {children}
    </motion.article>
  );
}

/* ------------------------------------------------------------------ */
/* Card contents                                                       */
/* ------------------------------------------------------------------ */

function OriginCard() {
  return (
    <div className="relative z-10 flex h-full flex-col p-6 sm:p-8 xl:p-10">
      <span className="self-start rounded-full border border-white/15 bg-white/[0.03] px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/75">
        Foundation &amp; Journey
      </span>

      <h2
        className="mt-6 font-black uppercase leading-[0.92] tracking-[-0.045em] sm:mt-7"
        style={{ fontSize: 'clamp(2.1rem, 4vw, 4rem)' }}
      >
        <span className="text-white">Where I&apos;ve </span>
        <span className="text-white/45">Been</span>
      </h2>

      <p className="mt-5 max-w-[30rem] text-[14px] leading-relaxed text-white/70 sm:text-[15px]">
        Scroll to travel horizontally through my 4+ years across fintech, energy analytics,
        customer empathy, and software engineering.
      </p>

      <div className="mt-auto grid grid-cols-1 gap-3 pt-8 sm:grid-cols-2">
        {EDUCATION.map((edu) => (
          <div
            key={edu.name}
            className="group/edu relative rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.05]"
          >
            <ArrowUpRight
              aria-hidden
              className="absolute right-4 top-4 h-4 w-4 text-white/55 transition-all duration-300 group-hover/edu:-translate-y-0.5 group-hover/edu:translate-x-0.5 group-hover/edu:text-white"
            />
            <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60">
              {edu.period}
              <PurpleDot />
            </span>
            <p className="mt-3 pr-6 text-sm font-extrabold uppercase tracking-[-0.01em] text-white">
              {edu.name}
            </p>
            <p className="mt-1 text-xs text-white/55">{edu.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ExperienceCard({
  exp,
  extra,
  index,
}: {
  exp: Experience;
  extra?: Experience;
  index: number;
}) {
  const longName = exp.company.length > 12;
  return (
    <>
      <ChromeRibbon rotate={index * 38} />

      <div className="relative z-10 flex h-full flex-col p-6 sm:p-8 xl:p-10">
        <div className="flex items-start justify-between gap-4">
          <span className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/70">
            {exp.period}
            <PurpleDot />
          </span>
          <span className="shrink-0 rounded-full border border-white/15 bg-black/40 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80 backdrop-blur-sm">
            {exp.phase}
          </span>
        </div>

        <h3
          className="mt-6 font-black uppercase leading-[0.92] tracking-[-0.04em] text-white sm:mt-7"
          style={{
            fontSize: longName ? 'clamp(1.8rem, 2.7vw, 2.7rem)' : 'clamp(2rem, 3.6vw, 3.6rem)',
          }}
        >
          {exp.company}
        </h3>
        <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.2em] text-white/60 sm:text-xs">
          {exp.role}
        </p>
        <p className="mt-5 max-w-[34rem] text-[14px] leading-relaxed text-white/70 sm:text-[15px]">
          {exp.summary}
        </p>

        <ul className="mt-6 flex flex-wrap gap-2.5">
          {exp.highlights.map((h) => (
            <li
              key={h}
              className="rounded-full border border-white/20 bg-black/20 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/85 transition-colors duration-300 hover:border-white/40 sm:text-[10.5px]"
            >
              {h}
            </li>
          ))}
        </ul>

        {extra && (
          <div className="mt-auto pt-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60">
                  {extra.period}
                  <PurpleDot />
                </span>
                <span className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white/45">
                  {extra.phase}
                </span>
              </div>
              <p className="mt-2 text-sm font-extrabold uppercase text-white">
                {extra.company}
                <span className="ml-2 text-xs font-medium normal-case text-white/55">
                  — {extra.role}
                </span>
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-white/55">{extra.summary}</p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.14em] text-white/45">
                {extra.highlights.join(' · ')}
              </p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

function SkillsCard() {
  return (
    <>
      <ChromeRibbon rotate={160} />
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-10 right-6 select-none font-black leading-none tracking-[-0.06em] text-white/[0.045]"
        style={{ fontSize: 'clamp(8rem, 13vw, 13rem)' }}
      >
        05
      </span>

      <div className="relative z-10 flex h-full flex-col p-6 sm:p-8 xl:p-10">
        <div className="flex items-start justify-between gap-4">
          <span className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/70">
            Technical Stack
            <PurpleDot />
          </span>
          <span className="shrink-0 rounded-full border border-white/15 bg-black/40 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80 backdrop-blur-sm">
            {SKILLS.length} Skills
          </span>
        </div>

        <h3
          className="mt-6 font-black uppercase leading-[0.92] tracking-[-0.04em] text-white sm:mt-7"
          style={{ fontSize: 'clamp(2rem, 3.4vw, 3.4rem)' }}
        >
          Core Skills Matrix
        </h3>
        <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.2em] text-white/60 sm:text-xs">
          {SKILL_CATEGORIES}
        </p>

        <ul className="mt-auto grid grid-cols-2 gap-2.5 pt-7 sm:grid-cols-3">
          {SKILLS.map((skill) => (
            <li
              key={skill.name}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 transition-colors duration-300 hover:border-white/25"
            >
              <div className="mb-2.5 flex items-start justify-between gap-2 text-[10px] font-semibold uppercase leading-tight tracking-[0.06em]">
                <span className="text-white">{skill.name}</span>
                <span className="shrink-0 text-white/50">{skill.level}%</span>
              </div>
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full origin-left rounded-full bg-gradient-to-r from-white/60 to-white"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: skill.level / 100 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: EASE }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

function TimelineCard({ item, index, active }: { item: TimelineItem; index: number; active: boolean }) {
  return (
    <Panel index={index} active={active}>
      {item.kind === 'origin' && <OriginCard />}
      {item.kind === 'experience' && <ExperienceCard exp={item.exp} extra={item.extra} index={index} />}
      {item.kind === 'skills' && <SkillsCard />}
    </Panel>
  );
}

/* ------------------------------------------------------------------ */
/* Section chrome: label row, pills, watermark                         */
/* ------------------------------------------------------------------ */

function LabelRow({ label }: { label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: EASE }}
      className="flex items-center gap-4"
    >
      <PurpleDot size="md" />
      <div className="relative h-4 min-w-[22rem] overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={label}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="absolute left-0 top-0 whitespace-nowrap text-[11px] font-semibold uppercase leading-4 tracking-[0.28em] text-white/70"
          >
            {label}
          </motion.span>
        </AnimatePresence>
      </div>
      <span
        aria-hidden
        className="ml-auto hidden h-px w-1/2 md:block"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.16) 40%, rgba(255,255,255,0.08))' }}
      />
    </motion.div>
  );
}

function PillNav({
  active,
  onSelect,
  layoutId,
}: {
  active: number;
  onSelect: (i: number) => void;
  layoutId: string;
}) {
  return (
    <div role="tablist" aria-label="Experience timeline navigation" className="flex items-center gap-2.5">
      {ITEMS.map((item, i) => {
        const isActive = i === active;
        return (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={`Go to ${item.label}`}
            onClick={() => onSelect(i)}
            className={`relative shrink-0 rounded-full px-5 py-2 text-[10.5px] font-bold uppercase tracking-[0.16em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] ${
              isActive ? 'text-[#0A0A0A]' : 'text-white/75 hover:text-white'
            }`}
          >
            {isActive ? (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 rounded-full bg-white shadow-[0_8px_24px_rgba(255,255,255,0.12)]"
                transition={{ type: 'spring', stiffness: 380, damping: 34 }}
              />
            ) : (
              <span className="absolute inset-0 rounded-full border border-white/15 bg-white/[0.03] transition-colors duration-300 hover:border-white/30" />
            )}
            <span className="relative z-10">{item.pill}</span>
          </button>
        );
      })}
    </div>
  );
}

function Watermark({ text, x }: { text: string; x?: MotionValue<string> }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[clamp(90px,15vw,250px)] select-none overflow-hidden"
      style={{
        WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 30%)',
        maskImage: 'linear-gradient(to bottom, transparent 0%, #000 30%)',
      }}
    >
      <motion.div style={{ x }} className="absolute inset-y-0 -left-[3vw] right-0">
        <AnimatePresence initial={false}>
          <motion.span
            key={text}
            initial={{ opacity: 0, y: '16%' }}
            animate={{ opacity: 1, y: '0%' }}
            exit={{ opacity: 0, y: '-10%' }}
            transition={{ duration: 0.9, ease: EASE }}
            className="absolute bottom-[-0.32em] left-0 whitespace-nowrap font-black uppercase leading-none tracking-[-0.055em]"
            style={{
              fontSize: 'clamp(7rem, 21vw, 22rem)',
              color: 'transparent',
              backgroundImage:
                'linear-gradient(180deg, rgba(255,255,255,0.085) 0%, rgba(255,255,255,0.02) 80%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
            }}
          >
            {text}
          </motion.span>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Desktop — vertical scroll drives a cinematic horizontal track       */
/* ------------------------------------------------------------------ */

function DesktopTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const stepRef = useRef(0);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 32, mass: 0.35, restDelta: 0.0005 });
  const progress = reduce ? scrollYProgress : smooth;

  // 0 → 0.75 travels card-by-card (4 stops), 0.75 → 1 holds on the final pair.
  const x = useMotionValue(0);
  const applyX = useCallback(
    (p: number) => {
      x.set(-(Math.min(p, 0.75) / 0.25) * stepRef.current);
    },
    [x],
  );
  useMotionValueEvent(progress, 'change', applyX);

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const i = Math.min(LAST, Math.max(0, Math.round(p * LAST)));
    setActive((prev) => (prev === i ? prev : i));
  });

  const watermarkX = useTransform(progress, [0, 1], reduce ? ['0%', '0%'] : ['2%', '-14%']);

  // Measure the distance between two consecutive cards.
  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track || track.children.length < 2) return;
      const a = track.children[0] as HTMLElement;
      const b = track.children[1] as HTMLElement;
      stepRef.current = b.offsetLeft - a.offsetLeft;
      applyX(progress.get());
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [applyX, progress]);

  // Trackpad horizontal swipes advance the timeline.
  useEffect(() => {
    const el = stickyRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 2) {
        e.preventDefault();
        window.scrollBy({ top: e.deltaX, behavior: 'auto' });
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  const goTo = useCallback(
    (i: number) => {
      const el = sectionRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const scrollable = el.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + (i / LAST) * scrollable, behavior: reduce ? 'auto' : 'smooth' });
    },
    [reduce],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(Math.min(LAST, active + 1));
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(Math.max(0, active - 1));
    }
  };

  return (
    <div ref={sectionRef} className="relative hidden lg:block" style={{ height: '340vh' }}>
      <div
        ref={stickyRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Experience timeline"
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="sticky top-0 flex h-screen flex-col overflow-hidden focus:outline-none"
      >
        <Backdrop />
        <Watermark text={ITEMS[active].watermark} x={watermarkX} />

        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-10 pt-[clamp(84px,12vh,124px)]">
          <LabelRow label={ITEMS[active].label} />
        </div>

        <div className="relative z-10 flex min-h-0 flex-1 items-center py-[clamp(12px,2.5vh,24px)]">
          <motion.ul
            ref={trackRef}
            style={{ x, paddingLeft: 'max(40px, calc((100vw - 1320px) / 2))' }}
            className="flex w-max items-stretch gap-7 will-change-transform"
          >
            {ITEMS.map((item, i) => (
              <li
                key={item.key}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${ITEMS.length}: ${item.label}`}
                className="min-h-[clamp(320px,44vh,430px)]"
                style={{ width: CARD_W }}
              >
                <TimelineCard item={item} index={i} active={i === active} />
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
          className="relative z-10 mx-auto flex w-full max-w-[1400px] items-center gap-5 px-10 pb-[clamp(18px,4.5vh,44px)]"
        >
          <span aria-hidden className="h-px w-8 bg-white/15" />
          <PillNav active={active} onSelect={goTo} layoutId="exp-pill-desktop" />
          <span
            aria-hidden
            className="h-px flex-1"
            style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.14), rgba(255,255,255,0.04))' }}
          />
          <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/60">
            Scroll to explore →
          </span>
        </motion.div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tablet & mobile — native swipe with scroll-snap                     */
/* ------------------------------------------------------------------ */

function MobileTimeline() {
  const scrollerRef = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
        const items = Array.from(el.children) as HTMLElement[];
        let next = 0;
        if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) {
          next = items.length - 1;
        } else {
          let best = Infinity;
          items.forEach((c, i) => {
            const d = Math.abs(c.offsetLeft - pad - el.scrollLeft);
            if (d < best) {
              best = d;
              next = i;
            }
          });
        }
        setActive((prev) => (prev === next ? prev : next));
      });
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('scroll', onScroll);
    };
  }, []);

  const goTo = useCallback(
    (i: number) => {
      const el = scrollerRef.current;
      if (!el) return;
      const card = el.children[i] as HTMLElement | undefined;
      if (!card) return;
      const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
      el.scrollTo({ left: card.offsetLeft - pad, behavior: reduce ? 'auto' : 'smooth' });
    },
    [reduce],
  );

  return (
    <div className="relative overflow-hidden pb-24 pt-20 sm:pb-28 sm:pt-24 lg:hidden">
      <Backdrop />
      <Watermark text={ITEMS[active].watermark} />

      <div className="relative z-10 px-5 sm:px-8">
        <LabelRow label={ITEMS[active].label} />
      </div>

      <ul
        ref={scrollerRef}
        aria-label="Experience timeline"
        className="relative z-10 mt-8 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto scroll-pl-5 px-5 pb-4 [scrollbar-width:none] sm:scroll-pl-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
      >
        {ITEMS.map((item, i) => (
          <li
            key={item.key}
            aria-label={`${i + 1} of ${ITEMS.length}: ${item.label}`}
            className="w-[86vw] max-w-[560px] shrink-0 snap-start sm:w-[68vw]"
          >
            <TimelineCard item={item} index={i} active={i === active} />
          </li>
        ))}
      </ul>

      <div className="relative z-10 mt-6 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:px-8 [&::-webkit-scrollbar]:hidden">
        <PillNav active={active} onSelect={goTo} layoutId="exp-pill-mobile" />
      </div>
      <p className="relative z-10 mt-4 px-5 text-[10px] font-semibold uppercase tracking-[0.26em] text-white/45 sm:px-8">
        Swipe to explore ←→
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                              */
/* ------------------------------------------------------------------ */

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-label="Experience"
      className="relative bg-[#050505] text-white"
      style={{ fontFamily: FONT }}
    >
      {/* soft hand-off from the previous section */}
      <div aria-hidden className="h-24 bg-gradient-to-b from-[#0C0C0C] to-[#050505]" />
      <DesktopTimeline />
      <MobileTimeline />
      {/* soft hand-off into the next section */}
      <div aria-hidden className="h-24 bg-gradient-to-b from-[#050505] to-[#0C0C0C]" />
    </section>
  );
}
