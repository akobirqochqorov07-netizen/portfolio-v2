'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Eye } from 'lucide-react';
import type { AkobirLang } from '@/context/AkobirLangContext';
import { assetPath } from '@/lib/assetPath';

export interface CourseraLaptopCert {
  id: string;
  title: Record<AkobirLang, string>;
  issuer: string;
  year: string;
  badge: string;
  verifyUrl?: string;
  previewImage?: string;
  laptopImage?: string;
  description: Record<AkobirLang, string>;
}

interface SlideCopy {
  kicker: string;
  headlineDark: string;
  headlineBlue: string;
  pill: string;
  line1Pre: string;
  line1Blue: string;
  line2Pre: string;
  line2Blue: string;
  line3Pre: string;
  line3Blue: string;
}

const SLIDE_COPIES: Record<AkobirLang, SlideCopy[]> = {
  en: [
    {
      kicker: '01 · Coursera Specialization (3 Courses)',
      headlineDark: 'Midjourney',
      headlineBlue: '.',
      pill: 'Generative AI for Creatives · Dec 16, 2026',
      line1Pre: '3-course mastery in ',
      line1Blue: 'AI art,',
      line2Pre: 'artistic style & ',
      line2Blue: 'advanced',
      line3Pre: 'prompt ',
      line3Blue: 'engineering',
    },
    {
      kicker: '02 · Coursera · Skillshare Verified',
      headlineDark: 'Beginners',
      headlineBlue: '.',
      pill: 'Step-by-Step AI Art Guide · Dec 16, 2026',
      line1Pre: 'Core workflows, ',
      line1Blue: 'lighting',
      line2Pre: 'composition & ',
      line2Blue: 'structured',
      line3Pre: 'prompt ',
      line3Blue: 'architecture',
    },
    {
      kicker: '03 · Coursera · Skillshare Verified',
      headlineDark: 'Style Guide',
      headlineBlue: '.',
      pill: 'AI Art Prompts for Creatives · Dec 16, 2026',
      line1Pre: 'Consistent ',
      line1Blue: 'visual style,',
      line2Pre: 'aesthetic tokens & ',
      line2Blue: 'brand',
      line3Pre: 'generative ',
      line3Blue: 'imagery',
    },
  ],
  uz: [
    {
      kicker: '01 · Coursera Mutaxassislik (3 Kurs)',
      headlineDark: 'Midjourney',
      headlineBlue: '.',
      pill: 'Kreativlar uchun Generativ AI · 16 Dek, 2026',
      line1Pre: '3 kurslik ',
      line1Blue: 'AI art,',
      line2Pre: 'badiiy uslub va ',
      line2Blue: 'ilg‘or',
      line3Pre: 'prompt ',
      line3Blue: 'muhandisligi',
    },
    {
      kicker: '02 · Coursera · Skillshare Sertifikati',
      headlineDark: 'Beginners',
      headlineBlue: '.',
      pill: 'Bosqichma-Bosqich AI Qo‘llanma · 16 Dek, 2026',
      line1Pre: 'Asosiy ish oqimi, ',
      line1Blue: 'yorug‘lik',
      line2Pre: 'kompozitsiyasi va ',
      line2Blue: 'tizimli',
      line3Pre: 'prompt ',
      line3Blue: 'arxitekturasi',
    },
    {
      kicker: '03 · Coursera · Skillshare Sertifikati',
      headlineDark: 'Style Guide',
      headlineBlue: '.',
      pill: 'Kreativ AI Promptlar · 16 Dek, 2026',
      line1Pre: 'Izchil vizual ',
      line1Blue: 'yo‘nalish,',
      line2Pre: 'estetik tokenlar va ',
      line2Blue: 'brend',
      line3Pre: 'generativ ',
      line3Blue: 'tasvirlari',
    },
  ],
  ru: [
    {
      kicker: '01 · Специализация Coursera (3 курса)',
      headlineDark: 'Midjourney',
      headlineBlue: '.',
      pill: 'Генеративный AI для креаторов · 16 Дек, 2026',
      line1Pre: '3 курса по ',
      line1Blue: 'AI-арту,',
      line2Pre: 'художественному стилю и ',
      line2Blue: 'продвинутому',
      line3Pre: 'промпт-',
      line3Blue: 'инжинирингу',
    },
    {
      kicker: '02 · Сертификат Coursera · Skillshare',
      headlineDark: 'Beginners',
      headlineBlue: '.',
      pill: 'Пошаговый гайд по AI-арту · 16 Дек, 2026',
      line1Pre: 'Базовые пайплайны, ',
      line1Blue: 'композиция',
      line2Pre: 'света и чёткая ',
      line2Blue: 'структура',
      line3Pre: 'цифровых ',
      line3Blue: 'промптов',
    },
    {
      kicker: '03 · Сертификат Coursera · Skillshare',
      headlineDark: 'Style Guide',
      headlineBlue: '.',
      pill: 'AI-промпты для креаторов · 16 Дек, 2026',
      line1Pre: 'Единый визуальный ',
      line1Blue: 'стиль,',
      line2Pre: 'эстетические токены и ',
      line2Blue: 'бренд-',
      line3Pre: 'генеративная ',
      line3Blue: 'графика',
    },
  ],
};

// ---- MacBook display geometry (measured on the 1344x756 background) ----
const BG_WIDTH = 1344;
const SCREEN_CORNERS: [number, number][] = [
  [675.5, 253], // top-left
  [1191, 250], // top-right
  [1200.5, 570.5], // bottom-right
  [651, 568], // bottom-left
];
// Source plane (virtual screen) — matches the display aspect ratio for crisp rendering
const SCREEN_SRC_W = 1200;
const SCREEN_SRC_H = 736;

type Pt = number[];

/** CSS matrix3d that maps a WxH rectangle onto an arbitrary quad (p0=TL, p1=TR, p2=BR, p3=BL). */
function quadMatrix3d(w: number, h: number, p0: Pt, p1: Pt, p2: Pt, p3: Pt) {
  const [x0, y0] = p0;
  const [x1, y1] = p1;
  const [x2, y2] = p2;
  const [x3, y3] = p3;
  const dx1 = x1 - x2;
  const dx2 = x3 - x2;
  const dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2;
  const dy2 = y3 - y2;
  const dy3 = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / den;
  const hh = (dx1 * dy3 - dx3 * dy1) / den;
  const a = x1 - x0 + g * x1;
  const b = x3 - x0 + hh * x3;
  const d = y1 - y0 + g * y1;
  const e = y3 - y0 + hh * y3;
  // Unit square -> quad, pre-scaled so the source is w x h pixels
  const m = [a / w, d / w, 0, g / w, b / h, e / h, 0, hh / h, 0, 0, 1, 0, x0, y0, 0, 1];
  return `matrix3d(${m.map((v) => +v.toFixed(10)).join(',')})`;
}

export function CourseraLaptopStage({
  certs,
  lang,
  onSelectCert,
}: {
  certs: CourseraLaptopCert[];
  lang: AkobirLang;
  onSelectCert: (certId: string) => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = SLIDE_COPIES[lang] ?? SLIDE_COPIES.en;
  const activeCopy = slides[activeIndex] ?? slides[0];
  const activeCert = certs[activeIndex] ?? certs[0];

  const stageRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const mobileStageRef = useRef<HTMLDivElement>(null);
  const mobileScreenRef = useRef<HTMLDivElement>(null);
  const blackFadeRef = useRef<HTMLDivElement>(null);

  // Pin the certificate onto the MacBook display with an exact perspective (homography) transform.
  // Corners were measured pixel-by-pixel on the 1344x756 background (the display is a slight trapezoid).
  useEffect(() => {
    const pairs: [HTMLDivElement | null, HTMLDivElement | null][] = [
      [stageRef.current, screenRef.current],
      [mobileStageRef.current, mobileScreenRef.current],
    ];
    const cleanups: (() => void)[] = [];

    pairs.forEach(([stage, screen]) => {
      if (!stage || !screen) return;
      const apply = () => {
        const s = stage.clientWidth / BG_WIDTH;
        if (!s) return;
        const [p0, p1, p2, p3] = SCREEN_CORNERS.map(([x, y]) => [x * s, y * s]);
        screen.style.transform = quadMatrix3d(SCREEN_SRC_W, SCREEN_SRC_H, p0, p1, p2, p3);
      };
      apply();
      const ro = new ResizeObserver(apply);
      ro.observe(stage);
      cleanups.push(() => ro.disconnect());
    });

    return () => cleanups.forEach((fn) => fn());
  }, [activeCert?.id]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let rafId = 0;
    let alive = true;
    let lastIdx = 0;

    const tick = () => {
      if (!alive) return;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const scrollable = Math.max(1, section.offsetHeight - vh);
      const p = Math.min(1, Math.max(0, -rect.top / scrollable));

      let nextIdx = 0;
      if (p >= 0.64) nextIdx = 2;
      else if (p >= 0.30) nextIdx = 1;
      else nextIdx = 0;

      if (nextIdx !== lastIdx && nextIdx < certs.length) {
        lastIdx = nextIdx;
        setActiveIndex(nextIdx);
      }

      // Smoothly dim into cinema black at the very end (p: 0.86 -> 1.0) so it merges seamlessly into CreditsFinaleStage
      if (blackFadeRef.current) {
        const endFade = Math.min(1, Math.max(0, (p - 0.86) / 0.14));
        blackFadeRef.current.style.opacity = String(endFade);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      alive = false;
      cancelAnimationFrame(rafId);
    };
  }, [certs.length]);

  const jumpTo = (idx: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const targets = [0.08, 0.42, 0.78];
    const sectionTop = window.scrollY + section.getBoundingClientRect().top;
    const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: sectionTop + (targets[idx] ?? 0) * scrollable,
      behavior: 'smooth',
    });
  };

  return (
    <section
      ref={sectionRef}
      id="coursera-laptop-stage"
      className="relative h-[280vh] bg-[#eaf2ff] text-[#090d16]"
      style={{ fontFamily: 'var(--font-jakarta), sans-serif' }}
      aria-label="Coursera Interactive MacBook Stage"
    >
      <style>{`
        @keyframes courseraScreenFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes courseraFadeSlide {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#eaf2ff] flex items-center justify-center">
        {/* Seamless top feather blending from CourseraScrollShowcase */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-20 z-20"
          style={{
            background: 'linear-gradient(180deg, #eaf2ff 0%, transparent 100%)',
          }}
        />

        {/* DESKTOP / TABLET: Exact 16:9 Cover-Scaled Stage so Certificate locks 1:1 inside MacBook screen */}
        <div
          ref={stageRef}
          className="hidden md:block relative w-[max(100vw,177.78vh)] h-[max(100vh,56.25vw)] shrink-0"
        >
          <img
            src={assetPath('/images/certificates/coursera-laptop-bg.jpg')}
            alt="Coursera MacBook Showcase"
            className="w-full h-full object-cover select-none pointer-events-none"
          />

          {/* Certificate mapped exactly onto the MacBook display (perspective-correct, edge-to-edge) */}
          {activeCert?.previewImage && (
            <div
              ref={screenRef}
              onClick={() => onSelectCert(activeCert.id)}
              title={activeCert.title[lang] ?? activeCert.title.en}
              className="group absolute left-0 top-0 cursor-pointer overflow-hidden bg-white"
              style={{
                width: `${SCREEN_SRC_W}px`,
                height: `${SCREEN_SRC_H}px`,
                transformOrigin: '0 0',
                willChange: 'transform',
              }}
            >
              <img
                key={activeCert.id}
                src={activeCert.laptopImage ?? activeCert.previewImage}
                alt={activeCert.title[lang] ?? activeCert.title.en}
                className="w-full h-full object-cover object-center"
                style={{ animation: 'courseraScreenFade 0.45s ease-out both' }}
              />
              {/* Subtle LCD glass sheen */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(120deg, rgba(255,255,255,0.14) 0%, transparent 35%, rgba(0,0,0,0.035) 100%)',
                }}
              />
              {/* MacBook camera notch — same position/size as in the photo */}
              <div
                aria-hidden
                className="pointer-events-none absolute top-0 bg-[#07080b] rounded-b-[10px]"
                style={{ left: '43%', width: '11.8%', height: '2.3%' }}
              />
              <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-6 right-6 px-5 py-2 rounded-full bg-[#0056D2] text-white text-lg font-bold inline-flex items-center gap-2 shadow-lg">
                <Eye className="w-5 h-5" />
                Inspect
              </span>
            </div>
          )}
        </div>

        {/* MOBILE: Clean Vertical Layout with MacBook Backdrop + Certificate */}
        <div className="md:hidden absolute inset-0 z-0 pointer-events-none">
          <img
            src={assetPath('/images/certificates/coursera-laptop-bg.jpg')}
            alt=""
            aria-hidden
            className="w-full h-full object-cover object-[76%_65%] opacity-35"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(234,242,255,0.92) 0%, rgba(234,242,255,0.72) 55%, rgba(234,242,255,0.94) 100%)',
            }}
          />
        </div>

        {/* Left-Side Dynamic Editorial Typography (Matching Uploaded Poster Style) */}
        <div className="relative md:absolute inset-0 z-30 max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-16 flex flex-col justify-center pointer-events-none">
          <div className="w-full md:max-w-[44%] pointer-events-auto">
            <div
              key={activeIndex}
              style={{ animation: 'courseraFadeSlide 0.42s cubic-bezier(0.22,1,0.36,1) both' }}
            >
              {/* Small Kicker */}
              <p className="text-lg sm:text-2xl font-medium tracking-tight text-[#090d16]">
                {activeCopy.kicker}
              </p>

              {/* Monumental Lowercase/Display Title */}
              <h2 className="text-5xl sm:text-6xl lg:text-[5.2rem] font-extrabold tracking-[-0.045em] leading-[0.94] mt-0.5">
                <span className="text-[#090d16]">{activeCopy.headlineDark}</span>
                <span className="text-[#0056D2]">{activeCopy.headlineBlue}</span>
              </h2>

              {/* Outlined Pill CTA */}
              <button
                type="button"
                onClick={() => activeCert && onSelectCert(activeCert.id)}
                className="mt-4 inline-flex min-h-[44px] md:min-h-0 items-center gap-2 px-4 py-1.5 rounded-full border border-[#090d16]/75 hover:border-[#0056D2] hover:bg-[#0056D2] hover:text-white text-xs sm:text-sm font-medium text-[#090d16] transition-all cursor-pointer"
              >
                <span>{activeCopy.pill}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

              {/* Bold 3-Line Statement with Coursera Blue Highlights */}
              <p className="mt-7 sm:mt-9 text-2xl sm:text-3xl lg:text-[2.35rem] font-bold tracking-[-0.03em] leading-[1.12] text-[#090d16]">
                <span className="block">
                  {activeCopy.line1Pre}
                  <span className="text-[#0056D2]">{activeCopy.line1Blue}</span>
                </span>
                <span className="block">
                  {activeCopy.line2Pre}
                  <span className="text-[#0056D2]">{activeCopy.line2Blue}</span>
                </span>
                <span className="block">
                  {activeCopy.line3Pre}
                  <span className="text-[#0056D2]">{activeCopy.line3Blue}</span>
                </span>
              </p>
            </div>

            {/* Mobile-only Certificate inside MacBook on Stone */}
            {activeCert?.previewImage && (
              <div
                onClick={() => onSelectCert(activeCert.id)}
                className="md:hidden mt-4 relative w-full aspect-[10/9] rounded-2xl overflow-hidden shadow-lg ring-1 ring-[#0056D2]/20 bg-[#eaf2ff] cursor-pointer"
              >
                <div
                  ref={mobileStageRef}
                  className="relative w-[195%] aspect-video -left-[88%] -top-[20%] shrink-0"
                >
                  <img
                    src={assetPath('/images/certificates/coursera-laptop-bg.jpg')}
                    alt="Coursera MacBook Showcase"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div
                    ref={mobileScreenRef}
                    className="absolute left-0 top-0 overflow-hidden bg-white"
                    style={{
                      width: `${SCREEN_SRC_W}px`,
                      height: `${SCREEN_SRC_H}px`,
                      transformOrigin: '0 0',
                      willChange: 'transform',
                    }}
                  >
                    <img
                      key={activeCert.id}
                      src={activeCert.laptopImage ?? activeCert.previewImage}
                      alt={activeCert.title[lang] ?? activeCert.title.en}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Bottom coursera.org + Interactive 01 02 03 Switcher */}
            <div className="mt-8 sm:mt-12 flex items-center gap-5">
              <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#0056D2]">
                <span className="w-6 h-[1.5px] bg-[#0056D2]" />
                <span>coursera.org</span>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-mono">
                {certs.map((c, idx) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => jumpTo(idx)}
                    className={`min-h-[44px] min-w-[44px] md:min-h-0 md:min-w-0 inline-flex items-center justify-center px-2 py-0.5 rounded-full cursor-pointer transition-all ${
                      idx === activeIndex
                        ? 'bg-[#0056D2] text-white font-bold'
                        : 'text-[#090d16]/45 hover:text-[#0056D2]'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* End-of-section fade to pure cinema black for seamless merge into CreditsFinaleStage */}
        <div
          ref={blackFadeRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 z-40 bg-black opacity-0"
        />
      </div>
    </section>
  );
}
