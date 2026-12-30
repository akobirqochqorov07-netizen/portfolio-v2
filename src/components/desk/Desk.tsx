'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useDragControls,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  DESK,
  type DeskLang,
  type DeskLocaleContent,
  type DeskQuiz,
  type DeskVideo,
} from '@/data/communityConfig';
import { assetPath } from '@/lib/assetPath';
import { runLiquidWaveTransition } from '@/lib/liquidWaveLanguage';
import { CommunityIntroOverlay } from './CommunityIntroOverlay';

/* ---------- palette (5 colours) ---------- */
const INK = '#121110';
const PAPER = '#EDE6D6';
const MAT = '#1E3B2F';
const STICKY = '#F2C230';
const RED = '#C23B22';

const display: React.CSSProperties = {
  fontFamily: "'Bricolage Grotesque', var(--font-display), system-ui, sans-serif",
};
const hand: React.CSSProperties = {
  fontFamily: "'Caveat', var(--font-hand), cursive",
};
const body: React.CSSProperties = {
  fontFamily: "'Instrument Sans', var(--font-body), system-ui, sans-serif",
};

const PAPER_GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.92' numOctaves='3' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/><feComponentTransfer><feFuncA type='linear' slope='0.065'/></feComponentTransfer></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

const TOP_LEFT_LIGHT =
  'linear-gradient(135deg, rgba(255,252,244,0.26) 0%, rgba(255,252,244,0.04) 40%, rgba(18,17,16,0.06) 100%)';

const SHADOW_PAPER = '2px 3px 3px rgba(10,9,8,0.34), 10px 14px 26px rgba(10,9,8,0.42)';
const SHADOW_LIGHT = '1px 2px 3px rgba(10,9,8,0.22), 6px 9px 18px rgba(10,9,8,0.24)';

const TAPE_CLIPS = [
  'polygon(0 9%, 3% 0, 7% 11%, 11% 1%, 94% 0, 97% 12%, 100% 3%, 98% 48%, 100% 94%, 95% 100%, 9% 99%, 5% 89%, 0 98%, 2% 52%)',
  'polygon(2% 0, 98% 4%, 95% 28%, 100% 52%, 94% 78%, 99% 100%, 4% 96%, 0 70%, 5% 44%, 1% 20%)',
  'polygon(0 6%, 6% 0, 12% 7%, 18% 0, 92% 2%, 100% 10%, 96% 54%, 100% 92%, 90% 100%, 14% 97%, 7% 100%, 0 90%, 4% 46%)',
  'polygon(1% 2%, 96% 0, 100% 18%, 97% 46%, 100% 80%, 95% 100%, 6% 97%, 0 84%, 3% 56%, 0 24%)',
];

const STORE_KEY = 'webcraftix-desk-v5';
const LANGS: DeskLang[] = ['uz', 'ru', 'en'];

function readInitialLang(): DeskLang {
  if (typeof document === 'undefined') return 'uz';
  const match = document.cookie.match(/(?:^|;\s*)akobir-lang=(uz|ru|en)/);
  return (match?.[1] as DeskLang) ?? 'uz';
}

/* ---------- CHARACTERFUL DISTINCT STICKERS (each has its own unique physics!) ---------- */
type StickerPersonality =
  | 'laptop-levitate'
  | 'pencil-sketch'
  | 'clock-alarm'
  | 'book-wings'
  | 'magnifier-hunt'
  | 'wrist-write'
  | 'books-stack';

function useIsMobileViewport() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);
  return isMobile;
}

function CharacterSticker({
  name,
  personality,
  parallax = 40,
  className = '',
}: {
  name: string;
  personality: StickerPersonality;
  parallax?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const isMobile = useIsMobileViewport();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const py = useTransform(scrollYProgress, [0, 1], [parallax, -parallax]);

  const animClass = reduce || isMobile ? '' : `desk-st-${personality}`;

  return (
    <motion.div
      ref={ref}
      style={reduce || isMobile ? { zIndex: 15 } : { y: py, zIndex: 15 }}
      className={`select-none pointer-events-none md:pointer-events-auto ${className}`}
    >
      <motion.div
        drag={!isMobile}
        dragMomentum={false}
        whileHover={isMobile ? undefined : { scale: 1.1 }}
        whileTap={isMobile ? undefined : { scale: 0.95 }}
        className={isMobile ? '' : 'cursor-grab active:cursor-grabbing'}
      >
        <div className={`relative ${animClass}`}>
          {personality === 'clock-alarm' && !reduce && (
            <svg
              viewBox="0 0 120 44"
              aria-hidden
              className="desk-clock-waves pointer-events-none absolute -top-5 left-1/2 w-3/4 -translate-x-1/2"
              fill="none"
              stroke={RED}
              strokeWidth="3"
              strokeLinecap="round"
            >
              <path d="M18 32 C 10 20, 14 8, 28 6" />
              <path d="M10 38 C 0 22, 6 4, 24 2" opacity="0.65" />
              <path d="M102 32 C 110 20, 106 8, 92 6" />
              <path d="M110 38 C 120 22, 114 4, 96 2" opacity="0.65" />
            </svg>
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetPath(`/images/community/stickers/${name}.png`)}
            alt=""
            aria-hidden="true"
            draggable={false}
            loading="lazy"
            className="pointer-events-none block h-auto w-full object-contain"
            style={{
              filter:
                'drop-shadow(3px 4px 3px rgba(10,9,8,0.38)) drop-shadow(12px 18px 24px rgba(10,9,8,0.46))',
            }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ---------- 3D tilt + drag + remembered positions ---------- */
const DeskRefContext = createContext<React.RefObject<HTMLDivElement | null> | null>(null);

function readStore(): Record<string, { x: number; y: number }> {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
  } catch {
    return {};
  }
}

function DeskObject({
  id,
  rotate = 0,
  delay = 0,
  className = '',
  tape = true,
  tapeLeft = '50%',
  tapeVariant = 0,
  heavy = false,
  curl = false,
  tilt3d = true,
  motionClass = '',
  children,
}: {
  id: string;
  rotate?: number;
  delay?: number;
  className?: string;
  tape?: boolean;
  tapeLeft?: string;
  tapeVariant?: number;
  heavy?: boolean;
  curl?: boolean;
  tilt3d?: boolean;
  motionClass?: string;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const isMobile = useIsMobileViewport();
  const deskRef = useContext(DeskRefContext);
  const controls = useDragControls();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useSpring(0, { stiffness: 220, damping: 20 });
  const ry = useSpring(0, { stiffness: 220, damping: 20 });
  const moved = useRef(false);

  useEffect(() => {
    if (isMobile) {
      x.set(0);
      y.set(0);
    } else {
      const saved = readStore()[id];
      if (saved) {
        x.set(Math.max(-180, Math.min(180, saved.x)));
        y.set(Math.max(-180, Math.min(180, saved.y)));
      }
    }
    const onReset = () => {
      animate(x, 0, { type: 'spring', stiffness: 160, damping: 20 });
      animate(y, 0, { type: 'spring', stiffness: 160, damping: 20 });
    };
    window.addEventListener('desk:reset', onReset);
    return () => window.removeEventListener('desk:reset', onReset);
  }, [id, isMobile, x, y]);

  const save = useCallback(() => {
    const store = readStore();
    store[id] = { x: Math.round(x.get()), y: Math.round(y.get()) };
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(store));
    } catch {
      /* private mode */
    }
  }, [id, x, y]);

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || !tilt3d) return;
    const r = e.currentTarget.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    rx.set(-py * 9);
    ry.set(px * 10);
  };

  const onPointerLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  const spin = Math.round(delay * 100) % 2 === 0 ? 1 : -1;
  const clip = TAPE_CLIPS[tapeVariant % TAPE_CLIPS.length];
  const tapeAngle = (tapeVariant % 2 === 0 ? -1 : 1) * (3 + (tapeVariant % 3) * 1.6);

  return (
    <motion.div
      className={className}
      initial={false}
      animate={{ y: 0, opacity: 1, scale: 1, rotate: isMobile ? 0 : rotate }}
      transition={
        heavy
          ? { type: 'spring', stiffness: 280, damping: 25, mass: 1.2, delay }
          : { type: 'spring', stiffness: 155, damping: 16, mass: 0.9, delay }
      }
      style={{ perspective: 900 }}
    >
      <motion.div
        drag={!isMobile}
        dragListener={false}
        dragControls={controls}
        dragConstraints={deskRef ?? undefined}
        dragMomentum
        dragElastic={0.12}
        dragTransition={{ power: 0.18, timeConstant: 260 }}
        style={isMobile ? { transform: `rotate(${rotate}deg)` } : { x, y, rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        onDragStart={() => {
          moved.current = true;
        }}
        onDragEnd={() => {
          save();
          window.setTimeout(() => (moved.current = false), 60);
        }}
        onClickCapture={(e) => {
          if (moved.current) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        whileDrag={{ scale: 1.03, zIndex: 30, cursor: 'grabbing' }}
        className="relative"
      >
        <div className={`relative ${reduce ? '' : motionClass}`}>
          {curl && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1 right-1 z-0 h-8 w-24 rounded-full"
              style={{
                background: 'rgba(10,9,8,0.44)',
                transform: 'rotate(4deg)',
                filter: 'blur(5px)',
              }}
            />
          )}
          {tape && (
            <button
              type="button"
              aria-label="Drag handle"
              tabIndex={-1}
              onPointerDown={(e) => controls.start(e)}
              className="absolute -top-3 z-20 h-6 w-16 cursor-grab transition-transform hover:scale-110"
              style={{
                left: tapeLeft,
                touchAction: 'none',
                background:
                  'linear-gradient(135deg, rgba(252,246,232,0.86) 0%, rgba(226,216,192,0.72) 100%)',
                transform: `translateX(-50%) rotate(${tapeAngle}deg)`,
                clipPath: clip,
                boxShadow: '1px 2px 2px rgba(10,9,8,0.28), inset 0 1px 0 rgba(255,255,255,0.45)',
              }}
            />
          )}
          <div className="relative z-10">{children}</div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ---------- hand-drawn marks & small desk details ---------- */
function ScribbleUnderline({ color = RED, className = '' }: { color?: string; className?: string }) {
  return (
    <svg viewBox="0 0 200 14" className={className} aria-hidden fill="none" stroke={color} strokeWidth="3.2" strokeLinecap="round">
      <path className="desk-underline-wave" d="M3 9 C 30 2, 50 12, 80 6 S 140 3, 197 8" />
    </svg>
  );
}

function ScribbleArrow({ color = RED, className = '' }: { color?: string; className?: string }) {
  return (
    <svg viewBox="0 0 90 46" className={className} aria-hidden fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12 C 26 2, 54 10, 74 30" />
      <path d="M59 30 L76 32 L73 15" />
    </svg>
  );
}

function PaperClip({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 76" className={className} aria-hidden fill="none">
      <path
        d="M22 14 V56 C22 65 10 65 10 56 V16 C10 8 24 8 24 16 V50 C24 55 16 55 16 50 V22"
        stroke="rgba(10,9,8,0.45)"
        strokeWidth="3.6"
        strokeLinecap="round"
        transform="translate(2 2)"
      />
      <path
        d="M22 14 V56 C22 65 10 65 10 56 V16 C10 8 24 8 24 16 V50 C24 55 16 55 16 50 V22"
        stroke="#D4D2CC"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M10 18 V52"
        stroke="#FFFFFF"
        strokeOpacity="0.7"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PencilShaving({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 60" className={className} aria-hidden>
      <path
        d="M44 40 C26 42 12 30 16 18 C22 8 38 6 48 16 C58 8 74 14 76 28 C78 40 62 48 44 40 Z"
        fill="#D6B486"
        stroke="#7A5632"
        strokeWidth="1.6"
        style={{ filter: 'drop-shadow(2px 3px 3px rgba(10,9,8,0.35))' }}
      />
      <path
        d="M44 40 C36 30 32 22 24 16 M44 40 C42 28 46 20 50 16 M44 40 C56 32 64 28 74 28"
        stroke="#7A5632"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        fill="none"
      />
      <circle cx="44" cy="40" r="3" fill="#2A2622" />
    </svg>
  );
}

function CoffeeRing({ className = '', steam = false }: { className?: string; steam?: boolean }) {
  return (
    <svg viewBox="0 0 110 110" className={className} aria-hidden fill="none">
      <circle cx="55" cy="55" r="42" stroke="#6b4a2b" strokeWidth="4" strokeDasharray="110 14 48 9 72 11" opacity="0.36" />
      <circle cx="56" cy="56" r="38" stroke="#4d341c" strokeWidth="1.6" strokeDasharray="88 22 64 16" opacity="0.28" />
      <circle cx="55" cy="55" r="36" fill="#6b4a2b" opacity="0.09" />
      <circle cx="84" cy="24" r="3.2" fill="#6b4a2b" opacity="0.3" />
      <circle cx="22" cy="82" r="2.2" fill="#6b4a2b" opacity="0.25" />
      {steam && (
        <g stroke="#EDE6D6" strokeWidth="2.2" strokeLinecap="round">
          <path className="desk-steam desk-steam-1" d="M44 62 C 38 48, 50 36, 42 20" />
          <path className="desk-steam desk-steam-2" d="M56 64 C 50 48, 63 36, 56 16" />
          <path className="desk-steam desk-steam-3" d="M68 60 C 63 46, 74 36, 68 22" />
        </g>
      )}
    </svg>
  );
}

function PaperPlaneDoodle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 92 62" className={className} aria-hidden fill="none" stroke={INK} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <g>
        <path d="M12 28 L78 8 L52 50 L40 34 Z" />
        <path d="M78 8 L40 34 L38 46 L48 38" />
      </g>
      <path d="M4 52 C 16 48, 24 43, 33 37" strokeDasharray="3 4" stroke={RED} />
    </svg>
  );
}

/* ---------- CLEAN FULL-SCREEN SPREAD (no header bar or noisy pills!) ---------- */
function SpreadSection({
  id,
  image,
  scrim,
  lightGlow = 'rgba(242,194,48,0.14)',
  decorations,
  innerClassName = '',
  children,
}: {
  id: string;
  image: string;
  scrim: string;
  lightGlow?: string;
  decorations?: React.ReactNode;
  innerClassName?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const lampX = useSpring(50, { stiffness: 110, damping: 24 });
  const lampY = useSpring(35, { stiffness: 110, damping: 24 });
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsubX = lampX.on('change', (vx) => {
      if (spotRef.current) spotRef.current.style.setProperty('--lx', `${vx.toFixed(1)}%`);
    });
    const unsubY = lampY.on('change', (vy) => {
      if (spotRef.current) spotRef.current.style.setProperty('--ly', `${vy.toFixed(1)}%`);
    });
    return () => {
      unsubX();
      unsubY();
    };
  }, [lampX, lampY]);

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    if (!r.width || !r.height) return;
    lampX.set(((e.clientX - r.left) / r.width) * 100);
    lampY.set(((e.clientY - r.top) / r.height) * 100);
  };

  return (
    <section
      id={id}
      data-spread={id}
      onPointerMove={onMove}
      className="relative w-full scroll-mt-12 overflow-x-clip border-b border-black/40"
      style={{
        backgroundImage: `${PAPER_GRAIN}, linear-gradient(${scrim}, ${scrim}), url(${assetPath(image)})`,
        backgroundSize: '180px 180px, cover, cover',
        backgroundPosition: '0 0, center, center',
      }}
    >
      <div
        ref={spotRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={
          {
            '--lx': '50%',
            '--ly': '35%',
            background: `radial-gradient(560px circle at var(--lx) var(--ly), ${lightGlow}, transparent 72%)`,
          } as React.CSSProperties
        }
      />

      {decorations}

      <DeskRefContext.Provider value={ref}>
        <div
          ref={ref}
          className={`relative z-10 mx-auto max-w-[1160px] px-4 pb-14 pt-10 md:px-8 md:pb-20 md:pt-14 ${innerClassName}`}
        >
          {children}
        </div>
      </DeskRefContext.Provider>
    </section>
  );
}

/* ---------- SPREAD 01: hero portrait + bold display copy + tight 1-screen bento desk ---------- */
function Intro({ copy }: { copy: DeskLocaleContent }) {
  const reduce = useReducedMotion();
  return (
    <DeskObject id="intro" rotate={-1.2} delay={0} heavy tapeLeft="118px" tapeVariant={0}>
      <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start sm:gap-7">
        {/* Large commanding Polaroid portrait of Akobir */}
        <div
          className={`relative w-[200px] shrink-0 overflow-hidden p-2.5 pb-11 sm:w-[226px] lg:w-[244px] ${
            reduce ? '-rotate-2' : 'desk-polaroid-pendulum'
          }`}
          style={{
            transformOrigin: '50% 0%',
            backgroundImage: `${PAPER_GRAIN}, ${TOP_LEFT_LIGHT}`,
            backgroundColor: PAPER,
            boxShadow: SHADOW_PAPER,
          }}
        >
          <div
            className="relative aspect-[4/5] w-full overflow-hidden"
            style={{ background: '#cfc8b8', boxShadow: 'inset 1px 1px 3px rgba(0,0,0,0.24)' }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assetPath(DESK.photo)}
              alt={DESK.photoAlt}
              className="h-full w-full object-cover object-top mix-blend-multiply"
              loading="eager"
            />
          </div>
          <span
            className="absolute bottom-2 left-0 right-0 text-center text-[23px] font-bold leading-none"
            style={{ ...hand, color: INK }}
          >
            {DESK.name} · {copy.city}
          </span>
        </div>

        <div className="min-w-0 flex-1 pt-1 text-center sm:pt-2 sm:text-left" style={{ color: PAPER }}>
          <h1
            className="text-[40px] font-extrabold leading-[0.93] tracking-tight sm:text-[50px] lg:text-[58px]"
            style={display}
          >
            {copy.intro.helloPrefix}
            <br />
            {copy.intro.helloMe}{' '}
            <span className="relative inline-block">
              {DESK.name}.
              <ScribbleUnderline className="absolute -bottom-2.5 left-0 h-3.5 w-full" />
            </span>
          </h1>
          <p
            className="mt-5 max-w-[440px] text-[15px] leading-[1.48] sm:text-[16.5px]"
            style={{ ...body, color: 'rgba(237,230,214,.94)' }}
          >
            {copy.intro.line}
          </p>
          <p className="mt-3.5 text-[24px] leading-none sm:text-[27px]" style={{ ...hand, color: 'rgba(237,230,214,.9)' }}>
            <span className="line-through decoration-[#C23B22] decoration-2 opacity-65">{copy.intro.crossed}</span>{' '}
            <span style={{ color: STICKY }}>{copy.intro.alive}</span> {copy.intro.aliveSuffix}
          </p>
        </div>
      </div>
    </DeskObject>
  );
}

function Ticket({ copy }: { copy: DeskLocaleContent }) {
  const notch =
    'radial-gradient(circle 11px at 0 50%, #0000 97%, #000) left/51% 100% no-repeat, radial-gradient(circle 11px at 100% 50%, #0000 97%, #000) right/51% 100% no-repeat';
  return (
    <DeskObject id="ticket" rotate={1.2} delay={0.08} heavy tapeVariant={1} curl>
      <div className="relative">
        <PaperClip className="pointer-events-none absolute -top-6 right-8 z-30 h-14 w-6 rotate-[12deg]" />
        <a
          href={DESK.telegramHref}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex min-h-[196px] w-full text-left outline-none focus-visible:ring-2 focus-visible:ring-[#F2C230]"
          style={{
            backgroundImage: `${PAPER_GRAIN}, ${TOP_LEFT_LIGHT}`,
            backgroundColor: PAPER,
            color: INK,
            WebkitMask: notch,
            mask: notch,
            boxShadow: SHADOW_PAPER,
          }}
        >
          <span
            className="flex w-[56px] shrink-0 items-center justify-center border-r-2 border-dashed"
            style={{ borderColor: 'rgba(18,17,16,.38)' }}
          >
            <span className="-rotate-90 whitespace-nowrap text-[12px] font-bold tracking-[0.2em]" style={display}>
              {DESK.brand}
            </span>
          </span>
          <span className="relative flex-1 px-5 py-4">
            <span className="block text-[21px] leading-none" style={{ ...hand, color: RED }}>
              {copy.telegram.label}
            </span>
            <span className="mt-1 block text-[30px] font-extrabold leading-none tracking-tight sm:text-[34px]" style={display}>
              {DESK.telegramHandle}
            </span>
            <ul className="mt-3 space-y-1 text-[13.5px] leading-snug sm:text-[14px]" style={body}>
              {copy.telegram.lines.map((l) => (
                <li key={l}>— {l}</li>
              ))}
            </ul>
            <span
              className="absolute right-4 top-3.5 rotate-[11deg] rounded-sm border-2 px-2.5 py-0.5 text-[20px] font-bold leading-none"
              style={{ ...hand, color: RED, borderColor: RED }}
            >
              {copy.telegram.stamp}
            </span>
          </span>
        </a>
      </div>
    </DeskObject>
  );
}

function Sticky({ copy }: { copy: DeskLocaleContent }) {
  return (
    <DeskObject
      id="sticky"
      rotate={1.8}
      delay={0.14}
      className="sm:col-span-5"
      tapeVariant={2}
      curl
    >
      <a
        href={DESK.contactHref}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex h-full min-h-[156px] w-full flex-col justify-between p-4 outline-none focus-visible:ring-2 focus-visible:ring-[#F2C230]"
        style={{
          backgroundImage: `${PAPER_GRAIN}, linear-gradient(225deg, rgba(18,17,16,0.18) 0 12%, transparent 12%), ${TOP_LEFT_LIGHT}`,
          backgroundColor: STICKY,
          color: INK,
          boxShadow: SHADOW_PAPER,
          clipPath: 'polygon(0 0, 100% 0, 100% 87%, 87% 100%, 0 100%)',
        }}
      >
        <div>
          <span className="block text-[23px] font-bold leading-[1.04]" style={hand}>
            {copy.sticky.note}
          </span>
          <span className="mt-1 block text-[18px] leading-none opacity-80" style={hand}>
            <span className="line-through decoration-[#C23B22]">{copy.sticky.crossed}</span> {copy.sticky.better}
          </span>
        </div>
        <div className="mt-3 flex items-end justify-between gap-2">
          <span>
            <span className="block text-[23px] font-bold leading-none" style={{ ...hand, color: INK }}>
              {copy.sticky.cta}
            </span>
            <span className="block text-[12px] font-semibold opacity-75" style={body}>
              {DESK.contactHandle}
            </span>
          </span>
          <PaperPlaneDoodle className="h-11 w-16 shrink-0" />
        </div>
      </a>
    </DeskObject>
  );
}

/** Sleek horizontal contact-sheet Instagram card — zero wasted empty space */
function InstagramContactCard({ copy, id = 'insta' }: { copy: DeskLocaleContent; id?: string }) {
  const stills = DESK.instaCollage;
  return (
    <DeskObject id={id} rotate={-1.3} delay={0.18} tapeVariant={3} curl>
      <a
        href={DESK.instagramHref}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex w-full flex-col justify-between gap-3 p-4 outline-none focus-visible:ring-2 focus-visible:ring-[#F2C230]"
        style={{
          backgroundImage: `${PAPER_GRAIN}, ${TOP_LEFT_LIGHT}`,
          backgroundColor: PAPER,
          color: INK,
          boxShadow: SHADOW_PAPER,
          clipPath: 'polygon(0 5%, 3% 0, 7% 6%, 11% 0, 100% 0, 100% 100%, 0 100%)',
        }}
      >
        <div className="grid grid-cols-4 gap-2">
          {stills.map((s, idx) => (
            <div
              key={s}
              className="aspect-[3/4] overflow-hidden bg-[#2b2824]"
              style={{
                transform: `rotate(${idx % 2 === 0 ? -1.6 : 1.6}deg)`,
                boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.22)',
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetPath(s)}
                alt=""
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
            </div>
          ))}
        </div>
        <div className="flex items-end justify-between gap-2 pt-0.5">
          <div>
            <span className="block text-[21px] font-extrabold leading-tight sm:text-[23px]" style={display}>
              {DESK.instagramHandle}
            </span>
            <span className="block text-[17px] leading-none opacity-75" style={hand}>
              {copy.instagram.sub}
            </span>
          </div>
          <span className="flex shrink-0 items-center gap-1 text-[19px] font-bold leading-none" style={{ ...hand, color: RED }}>
            {copy.instagram.seeMore}
            <ScribbleArrow className="h-4 w-7 -rotate-6 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </a>
    </DeskObject>
  );
}

/** Subtle pocket-sized pinned mini prints (accent detail, never overpowers hero portrait) */
function MiniMoodboardPair({ copy }: { copy: DeskLocaleContent }) {
  return (
    <DeskObject
      id="mini-prints"
      rotate={-1}
      delay={0.24}
      tape={false}
      className="sm:col-span-3 flex items-center justify-center"
    >
      <div className="relative flex h-[152px] w-full items-center justify-center">
        <span
          aria-hidden
          className="absolute top-1 left-1/2 z-30 h-3 w-3 -translate-x-1/2 rounded-full"
          style={{ background: RED, boxShadow: '1px 2px 4px rgba(0,0,0,0.45)' }}
        />
        <div
          className="w-[98px] -rotate-[7deg] p-1.5 pb-4 transition-transform duration-300 hover:z-20 hover:scale-110 sm:w-[104px]"
          style={{ background: PAPER, boxShadow: SHADOW_LIGHT }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={assetPath(DESK.prints.thinkDifferent)} alt={copy.printNotes.thinkDifferent} className="aspect-[3/4] w-full object-cover" loading="lazy" />
        </div>
        <div
          className="-ml-4 mt-3 w-[98px] rotate-[8deg] p-1.5 pb-4 transition-transform duration-300 hover:z-20 hover:scale-110 sm:w-[104px]"
          style={{ background: PAPER, boxShadow: SHADOW_LIGHT }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={assetPath(DESK.prints.thinkBig)} alt={copy.printNotes.thinkBig} className="aspect-[3/4] w-full object-cover" loading="lazy" />
        </div>
      </div>
    </DeskObject>
  );
}

function TapedPrint({
  id,
  src,
  note,
  rotate = -1.8,
  delay = 0.16,
  tapeVariant = 1,
  aspect = 'aspect-[3/4]',
  paperBg = PAPER,
  noteColor = INK,
  cornerPin = false,
  className = '',
}: {
  id: string;
  src: string;
  note: string;
  rotate?: number;
  delay?: number;
  tapeVariant?: number;
  aspect?: string;
  paperBg?: string;
  noteColor?: string;
  cornerPin?: boolean;
  className?: string;
}) {
  return (
    <DeskObject
      id={id}
      rotate={rotate}
      delay={delay}
      className={className}
      tape={!cornerPin}
      tapeVariant={tapeVariant}
      curl
    >
      <div
        className="group relative p-2.5 pb-8"
        style={{
          backgroundImage: `${PAPER_GRAIN}, ${TOP_LEFT_LIGHT}`,
          backgroundColor: paperBg,
          boxShadow: SHADOW_PAPER,
        }}
      >
        {cornerPin && (
          <span
            aria-hidden
            className="absolute -top-2 left-1/2 z-20 h-3.5 w-3.5 -translate-x-1/2 rounded-full"
            style={{ background: RED, boxShadow: '1px 2px 4px rgba(0,0,0,0.4)' }}
          />
        )}
        <div
          className={`relative w-full overflow-hidden bg-[#1a1816] ${aspect}`}
          style={{ boxShadow: 'inset 0 0 0 1px rgba(18,17,16,0.16)' }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetPath(src)}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </div>
        <span
          className="absolute bottom-1.5 left-2.5 right-2.5 truncate text-center text-[19px] leading-none"
          style={{ ...hand, color: noteColor }}
        >
          {note}
        </span>
      </div>
    </DeskObject>
  );
}

/* ---------- SPREAD 02: SEAMLESS INFINITE 35mm CINEMA FILM STRIP + analog cassette ---------- */
function CellSprockets({ topLabel, bottom = false }: { topLabel: string; bottom?: boolean }) {
  return (
    <div aria-hidden className="flex flex-col gap-1 px-2 py-1.5">
      {!bottom && (
        <div className="flex items-center justify-between px-1 font-mono text-[9px] tracking-[0.2em] text-[#F2C230]/70">
          <span>WCX 400</span>
          <span>{topLabel}</span>
        </div>
      )}
      <div className="flex items-center justify-between gap-2">
        {Array.from({ length: 6 }).map((_, k) => (
          <span
            key={k}
            className="h-3.5 w-2.5 rounded-[3px]"
            style={{
              backgroundColor: PAPER,
              opacity: 0.9,
              boxShadow: 'inset 1px 1px 2px rgba(0,0,0,0.5)',
            }}
          />
        ))}
      </div>
      {bottom && (
        <div className="flex items-center justify-between px-1 font-mono text-[8.5px] tracking-[0.22em] text-[#F2C230]/55">
          <span>SAFETY FILM</span>
          <span>▸ {topLabel}</span>
        </div>
      )}
    </div>
  );
}

function InfiniteFilmCell({
  v,
  i,
  viewportRef,
}: {
  v: DeskVideo;
  i: number;
  viewportRef: React.RefObject<HTMLDivElement | null>;
}) {
  const reduce = useReducedMotion();
  const cellRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const horizVisibleRef = useRef(false);
  const vertVisibleRef = useRef(false);
  const [failed, setFailed] = useState(false);
  const code = `${String(i + 1).padStart(2, '0')}A`;

  useEffect(() => {
    const el = cellRef.current;
    const root = viewportRef.current;
    if (!el || !root || reduce) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        const vid = videoRef.current;
        if (!vid) return;
        horizVisibleRef.current = entry.isIntersecting;
        if (horizVisibleRef.current && vertVisibleRef.current) {
          const p = vid.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        } else {
          vid.pause();
        }
      },
      { root, rootMargin: '0px 140px 0px 140px', threshold: 0.01 },
    );
    const vertIo = new IntersectionObserver(
      ([entry]) => {
        const vid = videoRef.current;
        if (!vid) return;
        vertVisibleRef.current = entry.isIntersecting;
        if (horizVisibleRef.current && vertVisibleRef.current) {
          const p = vid.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        } else {
          vid.pause();
        }
      },
      { root: null, rootMargin: '100px 0px', threshold: 0.01 },
    );
    io.observe(el);
    vertIo.observe(el);
    return () => {
      io.disconnect();
      vertIo.disconnect();
    };
  }, [viewportRef, reduce]);

  return (
    <div
      ref={cellRef}
      className="flex w-[196px] shrink-0 select-none flex-col border-r border-white/[0.06] px-2 md:w-[236px]"
    >
      <CellSprockets topLabel={code} />

      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-[#1c1a17] ring-1 ring-white/10">
        {v.shot && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={assetPath(v.shot)}
            alt=""
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
        )}

        {v.clip && !failed && (
          <video
            ref={videoRef}
            src={assetPath(v.clip)}
            poster={v.shot ? assetPath(v.shot) : undefined}
            muted
            loop
            playsInline
            preload="none"
            onError={() => setFailed(true)}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />
        )}

        <span
          className="pointer-events-none absolute bottom-1.5 left-2 z-10 text-[18px] leading-none"
          style={{ ...hand, color: STICKY, textShadow: '0 1px 3px rgba(0,0,0,.95)' }}
        >
          {code}
        </span>
      </div>

      <CellSprockets topLabel={code} bottom />
    </div>
  );
}

function FilmStrip({ copy, dark = false }: { copy: DeskLocaleContent; dark?: boolean }) {
  const reduce = useReducedMotion();
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const offsetRef = useRef(0);
  const hoveredRef = useRef(false);
  const draggingRef = useRef(false);
  const lastXRef = useRef(0);
  const velRef = useRef(0);
  const inViewRef = useRef(true);

  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
      },
      { rootMargin: '200px 0px' },
    );
    io.observe(vp);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    let raf = 0;
    let prev = performance.now();

    const tick = (now: number) => {
      raf = window.requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      if (!inViewRef.current) return;

      const track = trackRef.current;
      if (!track) return;
      const half = track.scrollWidth / 2;
      if (half <= 0) return;

      if (!draggingRef.current) {
        const baseSpeed = reduce ? 0 : hoveredRef.current ? 16 : 52;
        offsetRef.current += (baseSpeed + velRef.current) * dt;
        velRef.current *= 0.92;
        if (Math.abs(velRef.current) < 0.5) velRef.current = 0;
      }

      if (offsetRef.current >= half) offsetRef.current -= half;
      if (offsetRef.current < 0) offsetRef.current += half;

      track.style.transform = `translate3d(${-offsetRef.current.toFixed(2)}px, 0, 0)`;
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [reduce]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    lastXRef.current = e.clientX;
    velRef.current = 0;
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    offsetRef.current -= dx;
    velRef.current = -dx * 24;
  };

  const endDrag = () => {
    draggingRef.current = false;
  };

  const looped = [...DESK.videos, ...DESK.videos];

  return (
    <DeskObject id="film" rotate={-0.6} delay={0.08} className="col-span-2 md:col-span-6" tape={false} tilt3d={false} heavy>
      <div className="mb-1.5 flex items-end justify-between px-1">
        <span className="text-[25px] leading-none" style={{ ...hand, color: dark ? PAPER : INK }}>
          {copy.film.label}
        </span>
        <span className="flex items-center gap-1 text-[19px] leading-none" style={{ ...hand, color: dark ? STICKY : RED }}>
          {copy.film.hint}
          <ScribbleArrow color={dark ? STICKY : RED} className="h-5 w-8 -rotate-6" />
        </span>
      </div>

      <div
        ref={viewportRef}
        onMouseEnter={() => {
          hoveredRef.current = true;
        }}
        onMouseLeave={() => {
          hoveredRef.current = false;
          endDrag();
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="relative cursor-grab overflow-hidden active:cursor-grabbing"
        style={{
          background: 'linear-gradient(180deg, #1b1916 0%, #110f0d 100%)',
          boxShadow: SHADOW_PAPER,
          borderRadius: '2px',
          touchAction: 'pan-y',
        }}
      >
        {/* Soft cinema edge vignettes so frames emerge & vanish smoothly */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 md:w-16"
          style={{ background: 'linear-gradient(90deg, rgba(17,15,13,0.85), transparent)' }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 md:w-16"
          style={{ background: 'linear-gradient(270deg, rgba(17,15,13,0.85), transparent)' }}
        />

        <div ref={trackRef} className="flex w-max will-change-transform">
          {looped.map((v, idx) => {
            const origIdx = idx % DESK.videos.length;
            return (
              <InfiniteFilmCell
                key={`cell-${idx}`}
                v={v}
                i={origIdx}
                viewportRef={viewportRef}
              />
            );
          })}
        </div>
      </div>
    </DeskObject>
  );
}

/** Clean detailed analog cassette SVG — NO jumping red equalizer bars! Dual-speed realistic tape reels. */
function Cassette() {
  const url = DESK.youtube;

  const art = (
    <div className="mx-auto max-w-[310px]">
      <svg
        viewBox="0 0 260 168"
        className="block w-full"
        aria-hidden
        style={{ filter: 'drop-shadow(2px 3px 3px rgba(10,9,8,0.38)) drop-shadow(10px 14px 20px rgba(10,9,8,0.44))' }}
      >
        <defs>
          <linearGradient id="cas-body" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#35312c" />
            <stop offset="50%" stopColor="#221f1c" />
            <stop offset="100%" stopColor="#141210" />
          </linearGradient>
          <linearGradient id="cas-label" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F5EFE0" />
            <stop offset="100%" stopColor="#E4DAC3" />
          </linearGradient>
        </defs>
        <rect x="6" y="8" width="248" height="152" rx="11" fill="url(#cas-body)" stroke="#0b0a09" strokeWidth="2.5" />
        <path d="M16 10 H244" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" strokeLinecap="round" />
        {[24, 30, 36, 42, 48].map((y) => (
          <React.Fragment key={y}>
            <rect x="10" y={y} width="5" height="2" rx="1" fill="#0b0a09" opacity="0.65" />
            <rect x="245" y={y} width="5" height="2" rx="1" fill="#0b0a09" opacity="0.65" />
          </React.Fragment>
        ))}
        {[
          [19, 21],
          [241, 21],
          [19, 147],
          [241, 147],
        ].map(([cx, cy]) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r="5" fill="#181614" stroke="#524d47" strokeWidth="1" />
            <path d={`M${cx - 3} ${cy} H${cx + 3} M${cx} ${cy - 3} V${cy + 3}`} stroke="#6b655e" strokeWidth="1" />
          </g>
        ))}
        <rect x="24" y="22" width="212" height="84" rx="5" fill="url(#cas-label)" />
        <rect x="24" y="70" width="212" height="10" fill={RED} />
        <rect x="24" y="80" width="212" height="6" fill={STICKY} />
        <line x1="36" y1="42" x2="224" y2="42" stroke="#121110" strokeOpacity="0.25" strokeWidth="1" />
        <text x="36" y="38" fontSize="14.5" fontWeight="800" fill={INK} style={display}>
          WebCraftix · A
        </text>
        <text x="196" y="38" fontSize="11.5" fontWeight="800" fill={RED} style={display}>
          C-60
        </text>
        <text x="36" y="54" fontSize="15.5" fill={INK} opacity="0.82" style={hand}>
          vibe coding mixtape
        </text>

        <rect x="58" y="56" width="144" height="36" rx="18" fill="#151311" stroke="#3a352f" strokeWidth="1.5" />
        <circle cx="88" cy="74" r="24" fill="#3a2315" opacity="0.82" />
        <circle cx="172" cy="74" r="19" fill="#3a2315" opacity="0.82" />

        {/* Left supply reel (fuller -> turns slightly slower) */}
        <g className="desk-reel-left" style={{ transformOrigin: '88px 74px' }}>
          <circle cx="88" cy="74" r="13" fill="#0d0c0b" stroke={PAPER} strokeOpacity="0.78" strokeWidth="1.5" />
          <circle cx="88" cy="74" r="6" fill="#2c2824" />
          <g stroke={PAPER} strokeWidth="2.2" strokeLinecap="round">
            <line x1="88" y1="62" x2="88" y2="68" />
            <line x1="88" y1="80" x2="88" y2="86" />
            <line x1="76" y1="74" x2="82" y2="74" />
            <line x1="94" y1="74" x2="100" y2="74" />
          </g>
        </g>

        {/* Right take-up reel (smaller spool -> turns faster!) */}
        <g className="desk-reel-right" style={{ transformOrigin: '172px 74px' }}>
          <circle cx="172" cy="74" r="13" fill="#0d0c0b" stroke={PAPER} strokeOpacity="0.78" strokeWidth="1.5" />
          <circle cx="172" cy="74" r="6" fill="#2c2824" />
          <g stroke={PAPER} strokeWidth="2.2" strokeLinecap="round">
            <line x1="172" y1="62" x2="172" y2="68" />
            <line x1="172" y1="80" x2="172" y2="86" />
            <line x1="160" y1="74" x2="166" y2="74" />
            <line x1="178" y1="74" x2="184" y2="74" />
          </g>
        </g>

        <path d="M56 160 L74 122 H186 L204 160 Z" fill="#171513" stroke="#0b0a09" strokeWidth="1.5" />
        <circle cx="88" cy="142" r="6.5" fill="#0b0a09" stroke="#3a352f" />
        <circle cx="172" cy="142" r="6.5" fill="#0b0a09" stroke="#3a352f" />
        <circle cx="116" cy="146" r="4" fill="#0b0a09" />
        <circle cx="144" cy="146" r="4" fill="#0b0a09" />
        <rect x="76" y="152" width="108" height="4" rx="1" fill="#4a2e1b" />
      </svg>
    </div>
  );

  return (
    <DeskObject id="cassette" rotate={-2.8} delay={0.14} className="col-span-2 md:col-span-2" tape={false}>
      {url ? (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="desk-cassette block outline-none focus-visible:ring-2 focus-visible:ring-[#F2C230]"
        >
          {art}
        </a>
      ) : (
        <div className="desk-cassette block">{art}</div>
      )}
    </DeskObject>
  );
}

/* ---------- Tactile taped phone screenshot card (used on Instagram & Community spreads) ---------- */
function PhoneScreenshotCard({
  id,
  src,
  alt,
  caption,
  rotate = 1.8,
  delay = 0.08,
  tapeVariant = 1,
  pinColor = RED,
}: {
  id: string;
  src: string;
  alt: string;
  caption: string;
  rotate?: number;
  delay?: number;
  tapeVariant?: number;
  pinColor?: string;
}) {
  return (
    <DeskObject id={id} rotate={rotate} delay={delay} tapeVariant={tapeVariant} curl className="mx-auto w-full max-w-[300px]">
      <div
        className="relative p-2.5 pb-9"
        style={{
          backgroundImage: `${PAPER_GRAIN}, ${TOP_LEFT_LIGHT}`,
          backgroundColor: PAPER,
          boxShadow: SHADOW_PAPER,
        }}
      >
        <span
          aria-hidden
          className="absolute -right-1.5 -top-1.5 z-20 h-3.5 w-3.5 rounded-full"
          style={{ background: pinColor, boxShadow: '1px 2px 4px rgba(0,0,0,0.45)' }}
        />
        <div
          className="relative overflow-hidden rounded-[18px] bg-[#0b0b0c] p-[5px]"
          style={{ boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.12), 0 4px 12px rgba(0,0,0,0.3)' }}
        >
          <div className="mx-auto mb-1 h-1 w-12 rounded-full bg-white/15" aria-hidden />
          <div className="overflow-hidden rounded-[13px] bg-black">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assetPath(src)}
              alt={alt}
              loading="lazy"
              className="block h-auto w-full object-cover"
            />
          </div>
        </div>
        <span
          className="absolute bottom-2 left-3 right-3 truncate text-center text-[20px] leading-none"
          style={{ ...hand, color: INK }}
        >
          {caption}
        </span>
      </div>
    </DeskObject>
  );
}

/* ---------- SPREAD 02: Instagram profile card (new B&W avatar + clean layout) ---------- */
function InstagramProfileCard({ copy }: { copy: DeskLocaleContent }) {
  return (
    <DeskObject id="ig-profile" rotate={-1} delay={0.04} heavy tapeVariant={2} curl>
      <div
        className="flex flex-col gap-6 p-6 sm:p-7"
        style={{
          backgroundImage: `${PAPER_GRAIN}, ${TOP_LEFT_LIGHT}`,
          backgroundColor: PAPER,
          color: INK,
          boxShadow: SHADOW_PAPER,
        }}
      >
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:gap-6">
          <div
            className="h-[132px] w-[132px] shrink-0 overflow-hidden rounded-full p-[3px] sm:h-[146px] sm:w-[146px]"
            style={{ background: `conic-gradient(from 210deg, ${RED}, ${STICKY}, ${RED})` }}
          >
            <div className="h-full w-full overflow-hidden rounded-full border-[3px] border-[#EDE6D6]" style={{ background: '#1c1a18' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetPath(DESK.igAvatar)}
                alt={DESK.photoAlt}
                className="h-full w-full object-cover object-top"
                loading="lazy"
              />
            </div>
          </div>

          <div className="min-w-0 text-center sm:text-left">
            <span className="block text-[22px] leading-none" style={{ ...hand, color: RED }}>
              {copy.ig.handleNote}
            </span>
            <h3 className="mt-1 text-[30px] font-extrabold leading-none tracking-tight sm:text-[38px]" style={display}>
              {DESK.instagramHandle}
            </h3>
            <p className="mt-1.5 text-[15px] font-bold leading-tight sm:text-[16px]" style={display}>
              {copy.ig.name}
            </p>
            <p
              className="mt-3 whitespace-pre-line font-mono text-[13px] leading-[1.55] opacity-85 sm:text-[14px]"
              style={{ letterSpacing: '0.02em' }}
            >
              {copy.ig.bioLines.join('\n')}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-dashed pt-5 sm:flex-row sm:items-end sm:justify-between" style={{ borderColor: 'rgba(18,17,16,.2)' }}>
          <ul className="space-y-1 text-[21px] leading-[1.12]" style={hand}>
            {copy.ig.funny.map((line) => (
              <li key={line} style={{ color: 'rgba(18,17,16,.84)' }}>
                — {line}
              </li>
            ))}
          </ul>
          <a
            href={DESK.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-[2px] px-5 py-2 text-[14px] font-extrabold outline-none transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-[#121110]"
            style={{ ...display, background: INK, color: PAPER }}
          >
            {copy.ig.cta}
          </a>
        </div>
      </div>
    </DeskObject>
  );
}

/* ---------- SPREAD 04: Telegram community manifesto, rules, screenshot & creative pinboard collage ---------- */
function CommunityIntro({ copy }: { copy: DeskLocaleContent }) {
  const reduce = useReducedMotion();
  const collageItems = [
    { id: 'col-thinkbig', src: DESK.prints.thinkBig, note: copy.community.collageNotes[0], rotate: -3.8, offset: 'md:mt-2', pin: RED, float: true },
    { id: 'col-explosion', src: DESK.prints.explosion, note: copy.community.collageNotes[1], rotate: 2.6, offset: 'md:mt-8', pin: INK, float: false },
    { id: 'col-franklin', src: DESK.prints.franklin, note: copy.community.collageNotes[2], rotate: -2.1, offset: 'md:mt-0', pin: RED, float: false },
    { id: 'col-oildesk', src: DESK.prints.oilDesk, note: copy.community.collageNotes[3], rotate: 3.4, offset: 'md:mt-6', pin: MAT, float: true },
  ];

  return (
    <div>
      <div className="grid items-start gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <DeskObject id="community-manifesto" rotate={-0.8} delay={0.04} heavy tapeVariant={0} curl>
            <div
              className="flex flex-col justify-between gap-5 p-6 sm:p-7"
              style={{
                backgroundImage: `${PAPER_GRAIN}, ${TOP_LEFT_LIGHT}`,
                backgroundColor: PAPER,
                color: INK,
                boxShadow: SHADOW_PAPER,
              }}
            >
              <div>
                <span className="block text-[22px] leading-none" style={{ ...hand, color: RED }}>
                  {copy.community.kicker}
                </span>
                <h2 className="mt-1 text-[36px] font-extrabold leading-[0.95] tracking-tight sm:text-[48px]" style={display}>
                  {copy.community.heading}
                </h2>
                <p className="mt-1.5 text-[26px] leading-none" style={{ ...hand, color: MAT }}>
                  {copy.community.sub}
                </p>
                <p className="mt-4 max-w-[560px] text-[15px] leading-[1.55] sm:text-[16px]" style={body}>
                  {copy.community.manifesto}
                </p>
              </div>
              <div>
                <a
                  href={DESK.telegramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center rounded-[2px] px-6 py-2.5 text-[15px] font-extrabold outline-none transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-[#121110]"
                  style={{ ...display, background: INK, color: PAPER }}
                >
                  {copy.community.cta} · {DESK.telegramHandle}
                </a>
              </div>
            </div>
          </DeskObject>

          <div>
            <span className="mb-3 block text-[24px] leading-none" style={{ ...hand, color: INK }}>
              {copy.community.rulesTitle}
            </span>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {copy.community.rules.map((rule, idx) => (
                <DeskObject
                  key={rule.title}
                  id={`community-rule-${idx}`}
                  rotate={idx % 2 === 0 ? -1.8 : 1.6}
                  delay={0.08 + idx * 0.05}
                  tapeVariant={idx}
                  curl
                >
                  <div
                    className="flex min-h-[124px] flex-col p-3.5"
                    style={{
                      backgroundImage: `${PAPER_GRAIN}, ${TOP_LEFT_LIGHT}`,
                      backgroundColor: idx % 3 === 0 ? STICKY : '#FAF6EC',
                      color: INK,
                      boxShadow: SHADOW_LIGHT,
                      border: '1px solid rgba(18,17,16,.12)',
                    }}
                  >
                    <span className="text-[21px] font-bold leading-none" style={{ ...hand, color: idx % 3 === 0 ? INK : RED }}>
                      {rule.title}
                    </span>
                    <p className="mt-1.5 text-[22px] leading-[1.08]" style={hand}>
                      {rule.text}
                    </p>
                  </div>
                </DeskObject>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 lg:pt-4">
          <PhoneScreenshotCard
            id="tg-channel-shot"
            src={DESK.tgScreenshot}
            alt={copy.community.heading}
            caption={copy.community.shotCaption}
            rotate={1.8}
            delay={0.1}
            tapeVariant={2}
            pinColor={MAT}
          />
        </div>
      </div>

      {/* Creative corkboard / fanned polaroid collage (replaces film strip!) */}
      <div className="mt-14">
        <div className="mb-4 flex items-end justify-between px-1">
          <span className="text-[26px] leading-none" style={{ ...hand, color: INK }}>
            {copy.community.stripLabel}
          </span>
          <span className="text-[20px] leading-none" style={{ ...hand, color: RED }}>
            {copy.community.stripHint}
          </span>
        </div>

        <div className="grid grid-cols-2 items-start gap-5 sm:gap-6 md:grid-cols-4 md:gap-7">
          {collageItems.map((item, idx) => (
            <DeskObject
              key={item.id}
              id={item.id}
              rotate={item.rotate}
              delay={0.06 * idx}
              tape={idx % 2 === 1}
              tapeVariant={idx}
              curl
              className={item.offset}
              motionClass={!reduce && item.float ? 'desk-post-float' : ''}
            >
              <div
                className="group relative p-2.5 pb-9 transition-transform duration-300 hover:-translate-y-1.5"
                style={{
                  backgroundImage: `${PAPER_GRAIN}, ${TOP_LEFT_LIGHT}`,
                  backgroundColor: idx === 1 ? '#FAF6EC' : PAPER,
                  boxShadow: SHADOW_PAPER,
                }}
              >
                {idx % 2 === 0 && (
                  <span
                    aria-hidden
                    className="absolute -top-2 left-1/2 z-20 h-3.5 w-3.5 -translate-x-1/2 rounded-full"
                    style={{ background: item.pin, boxShadow: '1px 2px 4px rgba(0,0,0,0.45)' }}
                  />
                )}
                <div
                  className="relative aspect-[3/4] w-full overflow-hidden bg-[#1a1816]"
                  style={{ boxShadow: 'inset 0 0 0 1px rgba(18,17,16,0.16)' }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={assetPath(item.src)}
                    alt={item.note}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <span
                  className="absolute bottom-2 left-2.5 right-2.5 truncate text-center text-[20px] leading-none"
                  style={{ ...hand, color: INK }}
                >
                  {item.note}
                </span>
              </div>
            </DeskObject>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- SPREAD 03: pinned pendulum topic slips + 3 playable quizzes ---------- */
function QuizCard({
  q,
  index,
  copy,
  onAnswer,
}: {
  q: DeskQuiz;
  index: number;
  copy: DeskLocaleContent;
  onAnswer: (id: string) => void;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const done = picked !== null;
  const right = picked === q.correct;

  return (
    <DeskObject
      id={`quiz-${q.id}`}
      rotate={index % 2 === 0 ? -1.2 : 1.4}
      delay={0.08 * index}
      className="col-span-2 md:col-span-2"
      tapeVariant={index + 1}
      curl
    >
      <div className="flex items-end gap-2">
        <span
          aria-hidden
          className="mb-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[14px] font-extrabold"
          style={{ ...display, background: STICKY, color: INK, boxShadow: SHADOW_LIGHT }}
        >
          W
        </span>
        <div
          className="relative max-w-full flex-1 rounded-[14px] rounded-bl-[3px] p-3.5"
          style={{
            backgroundImage: `${PAPER_GRAIN}, ${TOP_LEFT_LIGHT}`,
            backgroundColor: '#FAF6EC',
            color: INK,
            border: '1px solid rgba(18,17,16,.14)',
            boxShadow: SHADOW_LIGHT,
          }}
        >
          <p className="text-[18px] leading-none" style={{ ...hand, color: RED }}>
            {copy.quiz.qLabel} #{index + 1}
          </p>
          <p className="mt-1 text-[13.5px] font-semibold leading-snug" style={body}>
            {q.question}
          </p>
          <div className="mt-2.5 flex flex-col gap-1.5" role="group" aria-label={copy.quiz.qLabel}>
            {q.options.map((o, i) => {
              const isPick = picked === i;
              const isRight = done && i === q.correct;
              return (
                <button
                  key={o}
                  type="button"
                  disabled={done}
                  onClick={() => {
                    setPicked(i);
                    onAnswer(q.id);
                  }}
                  className="relative flex min-h-[44px] md:min-h-[38px] items-center justify-between rounded-md border-2 px-2.5 py-1.5 text-left text-[12.5px] font-semibold outline-none transition-all hover:translate-x-1 focus-visible:ring-2 focus-visible:ring-[#F2C230]"
                  style={{
                    ...body,
                    borderColor: isRight ? MAT : isPick ? RED : 'rgba(18,17,16,.22)',
                    background: isRight ? `${MAT}1E` : 'transparent',
                    cursor: done ? 'default' : 'pointer',
                  }}
                >
                  <span>{o}</span>
                  {done && (isRight || isPick) && (
                    <motion.svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4 shrink-0"
                      fill="none"
                      stroke={isRight ? MAT : RED}
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      {isRight ? (
                        <motion.path
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.35, ease: 'easeOut' }}
                          d="M3 13 C 7 15, 9 18, 10 20 C 13 12, 17 7, 22 3"
                        />
                      ) : (
                        <motion.path
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.3, ease: 'easeOut' }}
                          d="M4 4 L20 20 M20 4 L4 20"
                        />
                      )}
                    </motion.svg>
                  )}
                </button>
              );
            })}
          </div>
          <p
            className="mt-2 min-h-[22px] text-[18px] leading-tight"
            style={{ ...hand, color: done ? (right ? MAT : RED) : 'rgba(18,17,16,.55)' }}
            aria-live="polite"
          >
            {done ? (right ? q.right : q.wrong) : copy.quiz.hint}
          </p>
        </div>
      </div>
    </DeskObject>
  );
}

/* ---------- coffee stain easter egg with rising live steam ---------- */
function CoffeeStain({ copy }: { copy: DeskLocaleContent }) {
  const [taps, setTaps] = useState(0);
  const found = taps >= 3;
  return (
    <div className="col-span-2 flex flex-col items-center gap-2 pt-2 md:col-span-6">
      <button
        type="button"
        onClick={() => setTaps((t) => t + 1)}
        aria-label="Coffee ring"
        className="relative h-20 w-20 rounded-full outline-none transition-transform hover:scale-110 active:scale-95 focus-visible:ring-2 focus-visible:ring-[#F2C230]"
      >
        <CoffeeRing steam className="h-full w-full opacity-95" />
      </button>
      <p
        className="min-h-[26px] max-w-[340px] text-center text-[21px] leading-tight"
        style={{ ...hand, color: found ? STICKY : 'rgba(237,230,214,.74)' }}
        aria-live="polite"
      >
        {found ? copy.easterEgg : copy.footer}
      </p>
    </div>
  );
}

/* ---------- main multi-spread scrapbook ---------- */
export default function Desk() {
  const reduce = useReducedMotion();
  const [lang, setLang] = useState<DeskLang>('uz');
  const [activeSpread, setActiveSpread] = useState<string>('stol');
  const [answered, setAnswered] = useState<string[]>([]);

  useEffect(() => {
    const initial = readInitialLang();
    setLang(initial);
    document.documentElement.lang = initial;
  }, []);

  const switchLang = (next: DeskLang, e: React.MouseEvent<HTMLButtonElement>) => {
    if (next === lang) return;
    try {
      document.cookie = `akobir-lang=${next}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {
      /* ignore */
    }
    document.documentElement.lang = next;
    const r = e.currentTarget.getBoundingClientRect();
    runLiquidWaveTransition(
      r.left + r.width / 2,
      r.top + r.height / 2,
      () => setLang(next),
      next,
      lang,
    );
  };

  const copy = DESK.i18n[lang];

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
    document.body.style.overflow = '';
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        window.dispatchEvent(new Event('resize'));
      });
    }
  }, []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-spread]'));
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const id = (visible[0].target as HTMLElement).dataset.spread;
          if (id) setActiveSpread(id);
        }
      },
      { rootMargin: '-18% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const markAnswered = useCallback((id: string) => {
    setAnswered((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const resetDesk = () => {
    try {
      localStorage.removeItem(STORE_KEY);
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new Event('desk:reset'));
  };

  return (
    <div
      className="min-h-screen w-full"
      style={{
        overflowX: 'clip',
        backgroundColor: INK,
      }}
    >
      {/* Direct font stylesheet guarantee so dev server never falls back to system Arial */}
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Caveat:wght@500;700&family=Instrument+Sans:wght@400;500;600;700&display=swap"
      />

      <CommunityIntroOverlay src="/videos/community-intro.mp4" skipLabel={copy.nav.skipIntro} />

      <style>{`
        /* --- Cassette dual-speed physical reels --- */
        @keyframes deskspin { to { transform: rotate(360deg); } }
        .desk-reel-left { animation: deskspin 5.6s linear infinite; }
        .desk-reel-right { animation: deskspin 3.7s linear infinite; }
        .desk-cassette:hover .desk-reel-left { animation-duration: 2s; }
        .desk-cassette:hover .desk-reel-right { animation-duration: 1.3s; }

        /* --- Select hero/post accents only (everything else stays calm!) --- */
        @keyframes polaroid-swing {
          0%, 100% { transform: rotate(-3.5deg); }
          50% { transform: rotate(2deg); }
        }
        .desk-polaroid-pendulum { animation: polaroid-swing 5.6s cubic-bezier(.42,0,.58,1) infinite; }

        @keyframes post-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
        }
        .desk-post-float { animation: post-float 5.2s ease-in-out infinite; }

        @keyframes desksteam {
          0% { opacity: 0; transform: translateY(8px); }
          40% { opacity: .6; }
          100% { opacity: 0; transform: translateY(-16px); }
        }
        .desk-steam { opacity: 0; animation: desksteam 3s ease-out infinite; }
        .desk-steam-2 { animation-delay: 1s; }
        .desk-steam-3 { animation-delay: 2s; }

        /* --- 7 Distinct Sticker Personalities --- */
        @keyframes st-laptop {
          0%, 100% { transform: translateY(0) rotate(7deg) scale(1); }
          50% { transform: translateY(-16px) rotate(11deg) scale(1.03); }
        }
        .desk-st-laptop-levitate { animation: st-laptop 4.8s ease-in-out infinite; }

        @keyframes st-pencil {
          0%, 100% { transform: translate(0, 0) rotate(16deg); }
          25% { transform: translate(12px, -8px) rotate(8deg); }
          50% { transform: translate(22px, 2px) rotate(22deg); }
          75% { transform: translate(8px, 6px) rotate(12deg); }
        }
        .desk-st-pencil-sketch { transform-origin: 12% 88%; animation: st-pencil 3.6s ease-in-out infinite; }

        @keyframes st-clock {
          0%, 66%, 100% { transform: rotate(-10deg) translateY(0); }
          70% { transform: rotate(-20deg) translateY(-7px); }
          74% { transform: rotate(2deg) translateY(-8px); }
          78% { transform: rotate(-19deg) translateY(-7px); }
          82% { transform: rotate(1deg) translateY(-6px); }
          86% { transform: rotate(-16deg) translateY(-4px); }
          90% { transform: rotate(-6deg) translateY(-2px); }
        }
        .desk-st-clock-alarm { transform-origin: 50% 62%; animation: st-clock 3.6s ease-in-out infinite; }

        @keyframes clock-waves {
          0%, 65%, 94%, 100% { opacity: 0; transform: translate(-50%, 4px) scale(0.85); }
          72%, 86% { opacity: 1; transform: translate(-50%, -3px) scale(1.05); }
        }
        .desk-clock-waves { animation: clock-waves 3.6s ease-in-out infinite; }

        @keyframes st-book-wings {
          0%, 100% { transform: perspective(600px) rotateY(-12deg) rotateZ(7deg) translateY(0); }
          50% { transform: perspective(600px) rotateY(14deg) rotateZ(10deg) translateY(-12px); }
        }
        .desk-st-book-wings { animation: st-book-wings 5.2s ease-in-out infinite; }

        @keyframes st-magnifier {
          0%, 100% { transform: translate(0, 0) rotate(-15deg); }
          30% { transform: translate(24px, -16px) rotate(-4deg); }
          65% { transform: translate(10px, 12px) rotate(-21deg); }
        }
        .desk-st-magnifier-hunt { animation: st-magnifier 5.8s ease-in-out infinite; }

        @keyframes st-wrist {
          0%, 100% { transform: translate(0, 0) rotate(7deg); }
          20% { transform: translate(-10px, -4px) rotate(2deg); }
          45% { transform: translate(-20px, 2px) rotate(11deg); }
          70% { transform: translate(-8px, -6px) rotate(4deg); }
        }
        .desk-st-wrist-write { transform-origin: 88% 72%; animation: st-wrist 3.4s ease-in-out infinite; }

        @keyframes st-books-stack {
          0%, 100% { transform: translateY(0) rotate(-10deg); }
          50% { transform: translateY(-15px) rotate(-4deg); }
        }
        .desk-st-books-stack { animation: st-books-stack 5.4s ease-in-out infinite; }

        @media (prefers-reduced-motion: reduce) {
          .desk-reel-left, .desk-reel-right, .desk-polaroid-pendulum, .desk-post-float,
          .desk-steam, .desk-st-laptop-levitate, .desk-st-pencil-sketch, .desk-st-clock-alarm,
          .desk-clock-waves, .desk-st-book-wings, .desk-st-magnifier-hunt,
          .desk-st-wrist-write, .desk-st-books-stack {
            animation: none !important;
          }
        }
      `}</style>

      {/* Top menu styled as physical paper index tabs + UZ | RU | EN language switcher */}
      <nav
        aria-label="Pages"
        className="sticky top-0 z-40 w-full border-b px-3 pt-2 md:px-10"
        style={{
          background: '#171512',
          borderColor: 'rgba(237,230,214,.2)',
          boxShadow: '0 6px 18px rgba(0,0,0,0.45)',
        }}
      >
        <div className="mx-auto flex max-w-[1280px] flex-col gap-1.5 md:flex-row md:items-end md:justify-between">
          <div className="flex items-center justify-between gap-3 pb-1 md:pb-2">
            <a
              href={assetPath('/')}
              onClick={() => {
                try {
                  window.sessionStorage.setItem('akobir:skip-home-intro', '1');
                } catch {
                  /* ignore */
                }
              }}
              className="inline-flex min-h-[44px] items-center text-[20px] leading-none outline-none focus-visible:ring-2 focus-visible:ring-[#F2C230]"
              style={{ ...hand, color: 'rgba(237,230,214,.84)' }}
            >
              {copy.nav.back}
            </a>

            {/* Mobile: Language switcher + Reset */}
            <div className="flex items-center gap-2.5 md:hidden">
              <div
                role="group"
                aria-label="Language"
                className="inline-flex items-center rounded-[3px] border p-0.5"
                style={{ borderColor: 'rgba(237,230,214,0.22)', background: '#221F1B' }}
              >
                {LANGS.map((code) => {
                  const active = lang === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={(e) => switchLang(code, e)}
                      aria-pressed={active}
                      className="min-h-[44px] min-w-[44px] md:min-h-[38px] md:min-w-[38px] rounded-[2px] px-2.5 py-1.5 text-xs md:text-[11px] font-extrabold uppercase tracking-wider transition-colors"
                      style={{
                        ...display,
                        background: active ? STICKY : 'transparent',
                        color: active ? INK : 'rgba(237,230,214,0.72)',
                      }}
                    >
                      {code}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={resetDesk}
                className="inline-flex min-h-[44px] md:min-h-[40px] items-center text-[18px] leading-none outline-none focus-visible:ring-2 focus-visible:ring-[#F2C230]"
                style={{ ...hand, color: STICKY }}
              >
                {copy.nav.reset}
              </button>
            </div>
          </div>

          {/* Physical paper divider index tabs with clear mobile horizontal-scroll cue */}
          <div className="relative min-w-0">
            <div className="flex items-end gap-1 overflow-x-auto pr-8 md:pr-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {copy.spreads.map((s, idx) => {
                const active = activeSpread === s.id;
                return (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    onClick={() => setActiveSpread(s.id)}
                    className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-t-[8px] border border-b-0 px-3.5 py-1.5 text-[19px] font-bold leading-none outline-none transition-transform focus-visible:ring-2 focus-visible:ring-[#F2C230]"
                    style={{
                      ...hand,
                      background: active ? STICKY : idx % 2 === 0 ? '#DDD4BF' : '#E7DEC9',
                      color: INK,
                      borderColor: 'rgba(18,17,16,0.28)',
                      transform: active ? 'translateY(0)' : 'translateY(3px)',
                      boxShadow: active
                        ? '2px -2px 6px rgba(0,0,0,0.28)'
                        : 'inset 0 -3px 5px rgba(18,17,16,0.12)',
                    }}
                  >
                    {s.num} {s.label}
                  </a>
                );
              })}
            </div>
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 right-0 flex items-center pl-6 pr-1 md:hidden"
              style={{
                background: 'linear-gradient(90deg, rgba(23,21,18,0) 0%, rgba(23,21,18,0.92) 60%, #171512 100%)',
              }}
            >
              <span className="text-[18px] font-bold leading-none" style={{ ...hand, color: STICKY }}>
                →
              </span>
            </div>
          </div>

          {/* Desktop: UZ | RU | EN language switcher + Reset */}
          <div className="hidden items-center gap-4 pb-2 md:flex">
            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center rounded-[3px] border p-0.5"
              style={{ borderColor: 'rgba(237,230,214,0.24)', background: '#221F1B' }}
            >
              {LANGS.map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={(e) => switchLang(code, e)}
                    aria-pressed={active}
                    className="cursor-pointer rounded-[2px] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider transition-colors"
                    style={{
                      ...display,
                      background: active ? STICKY : 'transparent',
                      color: active ? INK : 'rgba(237,230,214,0.75)',
                    }}
                  >
                    {code}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={resetDesk}
              className="cursor-pointer text-[20px] leading-none outline-none focus-visible:ring-2 focus-visible:ring-[#F2C230]"
              style={{ ...hand, color: STICKY }}
            >
              {copy.nav.reset}
            </button>
          </div>
        </div>
      </nav>

      {/* Full-screen edge-to-edge scrapbook spreads */}
      <div className="flex w-full flex-col">
        {/* SPREAD 01 — Tight 1-screen Hero Desk: Akobir portrait + bold typography centerpiece */}
        <SpreadSection
          id="stol"
          image={DESK.backgrounds.desk}
          scrim="rgba(18, 22, 18, 0.48)"
          lightGlow="rgba(242,194,48,0.16)"
          innerClassName="lg:min-h-[calc(100svh-54px)] lg:flex lg:flex-col lg:justify-center !py-8 md:!py-10"
          decorations={
            <>
              <CharacterSticker
                name="laptop"
                personality="laptop-levitate"
                parallax={35}
                className="hidden md:block absolute -left-3 bottom-1 w-52 lg:left-0 lg:bottom-2 lg:w-64 xl:left-3 xl:w-72 2xl:w-80"
              />
              <CharacterSticker
                name="pencil"
                personality="pencil-sketch"
                parallax={-28}
                className="hidden md:block absolute -right-1 bottom-2 w-36 lg:right-2 lg:bottom-3 lg:w-48 xl:right-5 xl:w-56 2xl:w-64"
              />
              <PencilShaving className="pointer-events-none absolute bottom-5 right-40 z-0 hidden h-14 w-20 rotate-[14deg] lg:block xl:right-52" />
              <CoffeeRing className="pointer-events-none absolute left-4 top-4 z-0 hidden h-32 w-32 opacity-80 xl:block" />
            </>
          }
        >
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-7">
            {/* LEFT 7 COLS: Large Hero Portrait & Headline + Compact Bottom Utility Row */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-7">
              <Intro copy={copy} />

              <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-12">
                <Sticky copy={copy} />

                <DeskObject id="spread-note" rotate={1.1} delay={0.2} className="sm:col-span-4" tapeVariant={0} curl>
                  <div
                    className="flex h-full min-h-[156px] flex-col justify-between p-4"
                    style={{
                      backgroundImage: `${PAPER_GRAIN}, linear-gradient(135deg, rgba(255,255,255,0.08), transparent)`,
                      backgroundColor: MAT,
                      color: PAPER,
                      border: '1px dashed rgba(237,230,214,.38)',
                      boxShadow: SHADOW_PAPER,
                    }}
                  >
                    <span className="text-[19px] leading-none" style={{ ...hand, color: STICKY }}>
                      {copy.spreadNote.top}
                    </span>
                    <p className="mt-1.5 text-[21px] leading-[1.08]" style={hand}>
                      {copy.spreadNote.text}
                    </p>
                    <span
                      className="mt-2 inline-flex items-center gap-1 text-[19px] leading-none opacity-85"
                      style={{ ...hand, color: STICKY }}
                    >
                      {copy.spreadNote.jump} ↓
                    </span>
                  </div>
                </DeskObject>

                <MiniMoodboardPair copy={copy} />
              </div>
            </div>

            {/* RIGHT 5 COLS: Prominent Telegram Ticket + Sleek Horizontal Instagram Contact Sheet */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <Ticket copy={copy} />
              <InstagramContactCard copy={copy} />
            </div>
          </div>
        </SpreadSection>

        {/* SPREAD 02 — Dedicated Instagram Profile Page (kraft paper, zero sticker overlap) */}
        <SpreadSection
          id="instagram"
          image={DESK.backgrounds.kraft}
          scrim="rgba(237, 230, 214, 0.36)"
          lightGlow="rgba(255,250,235,0.32)"
          decorations={
            <CoffeeRing className="pointer-events-none absolute bottom-4 left-6 z-0 hidden h-32 w-32 lg:block" />
          }
        >
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col gap-6 lg:col-span-7">
              <div className="max-w-[600px]">
                <h2 className="text-[32px] font-extrabold leading-[0.95] tracking-tight sm:text-[42px]" style={{ ...display, color: INK }}>
                  {copy.ig.heading}
                </h2>
                <p className="mt-2.5 text-[15px] leading-snug" style={{ ...body, color: 'rgba(18,17,16,.86)' }}>
                  {copy.ig.sub}
                </p>
              </div>
              <InstagramProfileCard copy={copy} />
            </div>

            <div className="lg:col-span-5">
              <PhoneScreenshotCard
                id="ig-profile-shot"
                src={DESK.igScreenshot}
                alt={DESK.instagramHandle}
                caption={copy.ig.shotCaption}
                rotate={1.8}
                delay={0.1}
                tapeVariant={1}
                pinColor={RED}
              />
            </div>
          </div>
        </SpreadSection>

        {/* SPREAD 03 — Dedicated Videos & Cinema Strip Page (dark walnut desk, balanced 3-piece bottom row) */}
        <SpreadSection
          id="videolar"
          image={DESK.backgrounds.desk}
          scrim="rgba(18, 22, 18, 0.54)"
          lightGlow="rgba(242,194,48,0.16)"
          innerClassName="!pt-16 md:!pt-20 !pb-16 md:!pb-20"
        >
          <div className="mx-auto mb-8 max-w-[680px] text-center">
            <h2 className="text-[34px] font-extrabold leading-[0.95] tracking-tight sm:text-[46px]" style={{ ...display, color: PAPER }}>
              {copy.film.heading}
            </h2>
            <p className="mt-2.5 text-[15px] leading-snug sm:text-[16px]" style={{ ...body, color: 'rgba(237,230,214,.86)' }}>
              {copy.film.sub}
            </p>
          </div>

          <div className="grid grid-cols-2 items-center gap-x-4 gap-y-10 md:grid-cols-6 md:gap-x-6">
            <FilmStrip copy={copy} dark />
            <Cassette />
            <TapedPrint
              id="print-binoculars"
              src={DESK.prints.binoculars}
              note={copy.printNotes.binoculars}
              rotate={1.6}
              delay={0.16}
              tapeVariant={0}
              aspect="aspect-[4/5]"
              className="col-span-2 mx-auto w-full max-w-[270px] md:col-span-2"
            />
            <div className="col-span-2 flex items-center justify-center md:col-span-2">
              <CharacterSticker
                name="clock"
                personality="clock-alarm"
                parallax={22}
                className="w-52 sm:w-60 md:w-64 lg:w-72"
              />
            </div>
          </div>
        </SpreadSection>

        {/* SPREAD 04 — Dedicated Telegram Community Page (graph paper + real screenshot + pinboard collage) */}
        <SpreadSection
          id="community"
          image={DESK.backgrounds.graph}
          scrim="rgba(237, 230, 214, 0.30)"
          lightGlow="rgba(242,194,48,0.22)"
          decorations={
            <CharacterSticker
              name="book-open"
              personality="book-wings"
              parallax={38}
              className="hidden md:block absolute bottom-2 left-1 w-36 lg:bottom-4 lg:left-4 lg:w-48 xl:w-52"
            />
          }
        >
          <div className="pb-10 sm:pb-6">
            <CommunityIntro copy={copy} />
          </div>
        </SpreadSection>

        {/* SPREAD 05 — Dedicated Telegram Topics & Quiz Page (kraft paper) */}
        <SpreadSection
          id="quiz"
          image={DESK.backgrounds.kraft}
          scrim="rgba(237, 230, 214, 0.34)"
          lightGlow="rgba(255,250,235,0.28)"
          decorations={
            <>
              <CharacterSticker
                name="magnifier"
                personality="magnifier-hunt"
                parallax={-34}
                className="hidden md:block absolute bottom-2 left-1 w-36 lg:bottom-4 lg:left-6 lg:w-48 xl:w-52"
              />
              <CharacterSticker
                name="hand-pen"
                personality="wrist-write"
                parallax={-26}
                className="hidden md:block absolute bottom-2 right-1 w-40 lg:bottom-4 lg:right-6 lg:w-52 xl:w-56"
              />
            </>
          }
        >
          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="max-w-[520px]">
              <h2 className="text-[32px] font-extrabold leading-[0.95] tracking-tight sm:text-[42px]" style={{ ...display, color: INK }}>
                {copy.quiz.heading}
              </h2>
              <p className="mt-2 text-[14.5px] leading-snug" style={{ ...body, color: 'rgba(18,17,16,.84)' }}>
                {copy.quiz.sub}
              </p>
            </div>
            <span
              className="self-start rounded-sm border-2 px-2.5 py-1 text-[19px] font-bold leading-none sm:self-end"
              style={{ ...hand, color: RED, borderColor: RED }}
            >
              {answered.length} / {copy.quiz.items.length} {copy.quiz.doneLabel}
            </span>
          </div>

          {/* 5 real Telegram topics pinned cleanly (static, lifts smoothly on hover) */}
          <div className="mb-9 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-5">
            {copy.quiz.topics.map((topic, idx) => (
              <div
                key={topic.num}
                className="relative p-3.5 transition-transform duration-200 hover:-translate-y-1 hover:rotate-0"
                style={{
                  transform: `rotate(${topic.tilt}deg)`,
                  backgroundImage: `${PAPER_GRAIN}, ${TOP_LEFT_LIGHT}`,
                  backgroundColor: idx === 0 ? STICKY : '#FAF6EC',
                  color: INK,
                  border: '1px solid rgba(18,17,16,.14)',
                  boxShadow: SHADOW_LIGHT,
                }}
              >
                <span
                  aria-hidden
                  className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full"
                  style={{
                    background: idx === 0 ? INK : RED,
                    boxShadow: '1px 2px 3px rgba(0,0,0,0.35)',
                  }}
                />
                <span className="text-[19px] font-bold leading-none" style={{ ...hand, color: idx === 0 ? INK : RED }}>
                  {topic.num}.
                </span>
                <h3 className="mt-0.5 text-[16px] font-extrabold leading-tight" style={display}>
                  {topic.title}
                </h3>
                <p className="mt-1.5 text-[12px] leading-snug opacity-85" style={body}>
                  {topic.note}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-6 md:gap-x-5">
            {copy.quiz.items.map((q, i) => (
              <QuizCard key={`${q.id}-${lang}`} q={q} index={i} copy={copy} onAnswer={markAnswered} />
            ))}
          </div>

          {/* Taped zine clippings below quizzes */}
          <div className="mt-10 grid grid-cols-2 items-center gap-x-4 gap-y-8 pb-16 sm:pb-8 md:grid-cols-6 md:gap-x-6">
            <TapedPrint
              id="print-laptop-hand"
              src={DESK.prints.laptopHand}
              note={copy.printNotes.laptopHand}
              rotate={-1.6}
              delay={0.14}
              tapeVariant={2}
              aspect="aspect-[4/3]"
              className="col-span-2 mx-auto w-full max-w-[360px] md:col-span-3"
            />
            <TapedPrint
              id="print-scribble"
              src={DESK.prints.scribble}
              note={copy.printNotes.scribble}
              rotate={1.9}
              delay={0.18}
              tapeVariant={3}
              aspect="aspect-[4/3]"
              className="col-span-2 mx-auto w-full max-w-[360px] md:col-span-3"
            />
          </div>
        </SpreadSection>

        {/* SPREAD 06 — Dark walnut desk closing spread */}
        <SpreadSection
          id="aloqa"
          image={DESK.backgrounds.desk}
          scrim="rgba(18, 17, 16, 0.58)"
          lightGlow="rgba(242,194,48,0.16)"
          decorations={
            <CharacterSticker
              name="books"
              personality="books-stack"
              parallax={44}
              className="hidden md:block absolute right-2 top-4 w-44 lg:bottom-6 lg:left-6 lg:right-auto lg:top-auto lg:w-56 xl:w-64"
            />
          }
        >
          <div className="mb-7 max-w-[520px] md:pr-28">
            <h2 className="text-[32px] font-extrabold leading-[0.95] tracking-tight sm:text-[40px]" style={{ ...display, color: PAPER }}>
              {copy.about.heading}
            </h2>
            <p className="mt-2 text-[14px] leading-snug" style={{ ...body, color: 'rgba(237,230,214,.86)' }}>
              {copy.about.sub}
            </p>
          </div>

          <div className="grid grid-cols-2 items-start gap-x-4 gap-y-9 md:grid-cols-6 md:gap-x-6">
            <DeskObject id="builds" rotate={-1.5} delay={0.05} className="col-span-2 md:col-span-2" heavy tapeVariant={3} curl>
              <div className="relative">
                <PaperClip className="pointer-events-none absolute -top-6 left-8 z-30 h-14 w-6 rotate-[12deg]" />
                <div
                  className="p-5"
                  style={{
                    backgroundImage: `${PAPER_GRAIN}, ${TOP_LEFT_LIGHT}`,
                    backgroundColor: PAPER,
                    color: INK,
                    boxShadow: SHADOW_PAPER,
                  }}
                >
                  <p className="mb-3 text-[20px] leading-none" style={{ ...hand, color: RED }}>
                    {DESK.brand} {copy.about.listTitle}
                  </p>
                  <ul className="space-y-3">
                    {copy.about.builds.map((item) => (
                      <li key={item.title} className="flex items-start gap-2.5 border-b border-dashed pb-2 last:border-b-0 last:pb-0" style={{ borderColor: 'rgba(18,17,16,.2)' }}>
                        <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0" fill="none" stroke={MAT} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                          <path d="M3 13 C 7 15, 9 18, 10 20 C 13 12, 17 7, 22 3" />
                        </svg>
                        <div>
                          <span className="block text-[16px] font-extrabold leading-tight" style={display}>
                            {item.title}
                          </span>
                          <span className="block text-[13px] opacity-80" style={body}>
                            {item.detail}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </DeskObject>

            <TapedPrint
              id="print-presentation"
              src={DESK.prints.presentation}
              note={copy.printNotes.presentation}
              rotate={-1.2}
              delay={0.09}
              tapeVariant={0}
              aspect="aspect-[3/4]"
              className="col-span-2 mx-auto w-full max-w-[290px] md:col-span-2"
            />

            <DeskObject
              id="contact-card"
              rotate={1.8}
              delay={0.12}
              className="col-span-2 md:col-span-2"
              tapeVariant={1}
              curl
            >
              <div
                className="flex h-full flex-col justify-between gap-5 p-5"
                style={{
                  backgroundImage: `${PAPER_GRAIN}, linear-gradient(225deg, rgba(18,17,16,0.16) 0 11%, transparent 11%), ${TOP_LEFT_LIGHT}`,
                  backgroundColor: STICKY,
                  color: INK,
                  boxShadow: SHADOW_PAPER,
                  clipPath: 'polygon(0 0, 100% 0, 100% 90%, 91% 100%, 0 100%)',
                }}
              >
                <div>
                  <span className="text-[20px] leading-none opacity-85" style={hand}>
                    {copy.about.directLabel}
                  </span>
                  <p className="mt-2 text-[28px] font-bold leading-[1.05]" style={hand}>
                    {copy.sticky.note}
                  </p>
                </div>

                <div>
                  <a
                    href={DESK.contactHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] md:min-h-[42px] items-center rounded-[2px] px-5 py-2 text-[14px] font-extrabold outline-none transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-[#121110]"
                    style={{ ...display, background: INK, color: PAPER }}
                  >
                    {DESK.contactHandle}
                  </a>
                </div>
              </div>
            </DeskObject>

            <CoffeeStain copy={copy} />
          </div>
        </SpreadSection>
      </div>
    </div>
  );
}
