'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Award,
  CheckCircle2,
  X,
  ShieldCheck,
  ExternalLink,
  ArrowLeft,
} from 'lucide-react';
import { AkobirLangProvider, useAkobirLang, type AkobirLang } from '@/context/AkobirLangContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { VibePlayer } from './VibePlayer';
import { LiquidGlassFilter } from './LiquidGlassFilter';
import { CertificatesIntro } from './CertificatesIntro';
import { CloudScrollHero } from './CloudScrollHero';
import { ClaudeScrollShowcase } from './ClaudeScrollShowcase';
import { CourseraScrollShowcase } from './CourseraScrollShowcase';
import { CourseraLaptopStage } from './CourseraLaptopStage';
import { CreditsFinaleStage } from './CreditsFinaleStage';
import { OWNER } from '@/data/akobirPortfolio';
import { assetPath } from '@/lib/assetPath';
import { buildCardIsoPath, getCardField } from '@/lib/cardInkMorph';

type CertGroup = 'claude' | 'coursera' | 'other';

interface CertificateItem {
  id: string;
  group: CertGroup;
  title: Record<AkobirLang, string>;
  issuer: string;
  year: string;
  badge: string;
  category: string;
  verifyUrl?: string;
  verifyProvider?: string;
  previewImage?: string;
  laptopImage?: string;
  description: Record<AkobirLang, string>;
}

const CLAUDE_CERTIFICATES: CertificateItem[] = [
  {
    id: 'C-01',
    group: 'claude',
    title: {
      en: 'Claude 101',
      uz: 'Claude 101',
      ru: 'Claude 101',
    },
    issuer: 'Claude Academy · Anthropic',
    year: 'Dec 24, 2026',
    badge: 'COMPLETION BADGE',
    category: 'CLAUDE ACADEMY',
    verifyUrl: 'https://academy.claude.com/verify/ed78a5a1650151ce2312eb1d1ad7324e',
    verifyProvider: 'Claude Academy',
    previewImage: assetPath('/images/certificates/claude-101.jpg'),
    description: {
      en: 'Official Claude Academy completion badge covering core Claude capabilities, effective prompting, reasoning workflows, and safe AI collaboration.',
      uz: 'Claude Academy rasmiy sertifikati: Claude imkoniyatlari, samarali prompt yozish, mantiqiy tahlil va xavfsiz AI hamkorligi asoslari.',
      ru: 'Официальный сертификат Claude Academy: ключевые возможности Claude, эффективный промптинг и рабочие процессы с ИИ.',
    },
  },
  {
    id: 'C-02',
    group: 'claude',
    title: {
      en: 'Claude Code 101',
      uz: 'Claude Code 101',
      ru: 'Claude Code 101',
    },
    issuer: 'Claude Academy · Anthropic',
    year: 'Dec 24, 2026',
    badge: 'COMPLETION BADGE',
    category: 'CLAUDE ACADEMY',
    verifyUrl: 'https://academy.claude.com/verify/5610a063380289f40e5d2cf4abc78722',
    verifyProvider: 'Claude Academy',
    previewImage: assetPath('/images/certificates/claude-code-101.jpg'),
    description: {
      en: 'Certified proficiency in agentic terminal coding with Claude Code — codebase exploration, multi-file editing, debugging, and automated workflows.',
      uz: 'Claude Code bilan terminalda agentik dasturlash bo‘yicha sertifikat — kod bazasini tahlil qilish, ko‘p faylli tahrirlash va avtomatlashtirish.',
      ru: 'Сертификат по агентной разработке в терминале с Claude Code: исследование кодовой базы, редактирование и автоматизация.',
    },
  },
  {
    id: 'C-03',
    group: 'claude',
    title: {
      en: 'Introduction to Claude Cowork',
      uz: 'Introduction to Claude Cowork',
      ru: 'Introduction to Claude Cowork',
    },
    issuer: 'Claude Academy · Anthropic',
    year: 'Dec 24, 2026',
    badge: 'COMPLETION BADGE',
    category: 'CLAUDE ACADEMY',
    verifyUrl: 'https://academy.claude.com/verify/bae57d3b844dd0a967ca2b182323afe4',
    verifyProvider: 'Claude Academy',
    previewImage: assetPath('/images/certificates/claude-cowork.jpg'),
    description: {
      en: 'Hands-on mastery of Claude Cowork for collaborative knowledge work, autonomous document pipelines, and structured team productivity.',
      uz: 'Claude Cowork yordamida jamoaviy ish oqimlari, hujjatlar bilan avtonom ishlash va samarali hamkorlik bo‘yicha rasmiy sertifikat.',
      ru: 'Практическое освоение Claude Cowork для совместной работы, автономных конвейеров документов и командной продуктивности.',
    },
  },
  {
    id: 'C-04',
    group: 'claude',
    title: {
      en: 'Introduction to Claude Tag',
      uz: 'Introduction to Claude Tag',
      ru: 'Introduction to Claude Tag',
    },
    issuer: 'Claude Academy · Anthropic',
    year: 'Dec 24, 2026',
    badge: 'COMPLETION BADGE',
    category: 'CLAUDE ACADEMY',
    verifyUrl: 'https://academy.claude.com/verify/015b6f4293364d2b2be488937fcb4d77',
    verifyProvider: 'Claude Academy',
    previewImage: assetPath('/images/certificates/claude-tag.jpg'),
    description: {
      en: 'Certified completion of Introduction to Claude Tag — structured context tagging, workspace organization, and precision AI workflows.',
      uz: 'Introduction to Claude Tag kursi sertifikati — kontekstni tizimli belgilash, ish muhitini tashkil etish va aniq AI ish oqimlari.',
      ru: 'Сертификат курса Introduction to Claude Tag — структурированная разметка контекста и точные AI-пайплайны.',
    },
  },
];

const COURSERA_CERTIFICATES: CertificateItem[] = [
  {
    id: 'CR-01',
    group: 'coursera',
    title: {
      en: 'Midjourney: Generative AI for Creatives (Specialization)',
      uz: 'Midjourney: Kreativlar uchun Generativ AI (Mutaxassislik)',
      ru: 'Midjourney: Генеративный AI для креаторов (Специализация)',
    },
    issuer: 'Coursera · Skillshare (3 Courses)',
    year: 'Dec 16, 2026',
    badge: 'SPECIALIZATION',
    category: 'COURSERA · AI',
    verifyUrl: 'https://coursera.org/verify/specialization/XKLDKKDT4G8L',
    verifyProvider: 'Coursera',
    previewImage: assetPath('/images/certificates/coursera-specialization.jpg'),
    laptopImage: assetPath('/images/certificates/coursera-specialization-wide.jpg'),
    description: {
      en: '3-course Specialization covering foundational AI art generation, artistic style refinement, and advanced Midjourney prompt engineering.',
      uz: '3 kurslik mutaxassislik: AI art generatsiyasi asoslari, badiiy uslubni shakllantirish va ilg‘or Midjourney prompt muhandisligi.',
      ru: 'Специализация из 3 курсов: основы генерации AI-арта, настройка художественного стиля и продвинутый промпт-инжиниринг в Midjourney.',
    },
  },
  {
    id: 'CR-02',
    group: 'coursera',
    title: {
      en: 'Midjourney for Beginners: Step-by-Step AI Art Guide',
      uz: 'Midjourney Boshlovchilar Uchun: Bosqichma-Bosqich AI Qo‘llanma',
      ru: 'Midjourney для начинающих: пошаговое руководство по AI-арту',
    },
    issuer: 'Coursera · Skillshare',
    year: 'Dec 16, 2026',
    badge: 'VERIFIED',
    category: 'COURSERA · AI',
    verifyUrl: 'https://coursera.org/verify/9VB4NI52AKIL',
    verifyProvider: 'Coursera',
    previewImage: assetPath('/images/certificates/coursera-beginners.jpg'),
    laptopImage: assetPath('/images/certificates/coursera-beginners-wide.jpg'),
    description: {
      en: 'Certified completion of core Midjourney workflows, lighting composition, and structured prompt architecture for digital products.',
      uz: 'Midjourney asosiy ish oqimlari, yorug‘lik kompozitsiyasi va raqamli mahsulotlar uchun tizimli prompt arxitekturasi bo‘yicha sertifikat.',
      ru: 'Сертифицированный курс по базовым пайплайнам Midjourney, композиции света и структуре промптов для цифровых продуктов.',
    },
  },
  {
    id: 'CR-03',
    group: 'coursera',
    title: {
      en: 'Midjourney Style Guide: AI Art Prompts for Creatives',
      uz: 'Midjourney Uslub Qo‘llanmasi: Kreativ AI Promptlar',
      ru: 'Стайл-гайд Midjourney: AI-промпты для креаторов',
    },
    issuer: 'Coursera · Skillshare',
    year: 'Dec 16, 2026',
    badge: 'VERIFIED',
    category: 'COURSERA · AI',
    verifyUrl: 'https://coursera.org/verify/XG6320K6Q26H',
    verifyProvider: 'Coursera',
    previewImage: assetPath('/images/certificates/coursera-style-guide.jpg'),
    laptopImage: assetPath('/images/certificates/coursera-style-guide-wide.jpg'),
    description: {
      en: 'Mastering consistent visual direction, aesthetic style tokens, and brand-aligned generative imagery in Midjourney.',
      uz: 'Midjourney’da izchil vizual yo‘nalish, estetik uslub tokenlari va brendga mos generativ tasvirlar yaratish mahorati.',
      ru: 'Освоение единого визуального стиля, эстетических токенов и брендовых генеративных изображений в Midjourney.',
    },
  },
];

const VERIFY_SUFFIX: Record<AkobirLang, string> = {
  en: 'Verify',
  uz: 'Tekshirish',
  ru: 'Проверить',
};

function CertificatesContent() {
  const { lang } = useAkobirLang();
  const [selected, setSelected] = useState<CertificateItem | null>(null);

  const modalRef = useRef<HTMLDivElement>(null);
  const inkSvgRef = useRef<SVGSVGElement>(null);
  const inkPathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';

    const el = modalRef.current;
    let raf = 0;
    if (el) {
      const rect = el.getBoundingClientRect();
      const W = rect.width || 860;
      const H = rect.height || 640;
      if (inkSvgRef.current) {
        inkSvgRef.current.setAttribute('viewBox', `0 0 ${W} ${H}`);
        inkSvgRef.current.style.display = 'block';
      }
      const field = getCardField(W, H, W * 0.5, 44);
      const start = performance.now();
      const dur = 500;
      el.style.clipPath = 'path("M0 0Z")';

      const tick = (now: number) => {
        const raw = Math.min(1, (now - start) / dur);
        const p = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
        const R = -20 + p * (field.maxT + 44);
        const svgPath = buildCardIsoPath(field, R);
        el.style.clipPath = `path(evenodd, "${svgPath}")`;
        if (inkPathRef.current) inkPathRef.current.setAttribute('d', svgPath);
        if (raw < 1) {
          raf = requestAnimationFrame(tick);
        } else {
          el.style.clipPath = 'none';
          if (inkSvgRef.current) inkSvgRef.current.style.display = 'none';
        }
      };
      raf = requestAnimationFrame(tick);
    }

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      if (raf) cancelAnimationFrame(raf);
      if (el) el.style.clipPath = 'none';
    };
  }, [selected]);

  return (
    <>
      <CertificatesIntro lang={lang} />

      <main className="relative min-h-screen text-white overflow-x-clip bg-black">
        {/* SCREEN 1: SCROLL-SCRUBBED CLOUD VIDEO */}
        <CloudScrollHero lang={lang} />

        {/* SCREEN 2: CLAUDE ACADEMY RETRO COMPUTER SCROLL SHOWCASE */}
        <ClaudeScrollShowcase
          certs={CLAUDE_CERTIFICATES}
          lang={lang}
          onSelectCert={(certId) => {
            const found = CLAUDE_CERTIFICATES.find((item) => item.id === certId);
            if (found) setSelected(found);
          }}
        />

        {/* SCREEN 3: COURSERA 4K SEARCH TRANSITION */}
        <CourseraScrollShowcase lang={lang} />

        {/* SCREEN 4: COURSERA MACBOOK STAGE + DYNAMIC SCROLL CERTIFICATES */}
        <CourseraLaptopStage
          certs={COURSERA_CERTIFICATES}
          lang={lang}
          onSelectCert={(certId) => {
            const found = COURSERA_CERTIFICATES.find((item) => item.id === certId);
            if (found) setSelected(found);
          }}
        />

        {/* SCREEN 5: 4K CINEMA CREDITS FINALE -> AUTO RETURN TO FIRST PAGE */}
        <CreditsFinaleStage />

        {/* Full-Bleed Gallery Lightbox */}
        {selected && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title[lang] ?? selected.title.en}
            className="fixed inset-0 z-[125] flex flex-col items-center justify-center p-4 sm:p-8"
          >
            <div
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-black/88 backdrop-blur-2xl"
            />

            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close certificate"
              className="fixed top-5 right-5 sm:top-8 sm:right-8 z-30 w-11 h-11 rounded-full border border-white/20 bg-black/60 backdrop-blur-xl text-white flex items-center justify-center cursor-pointer hover:bg-white hover:text-black transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div
              ref={modalRef}
              className="relative z-10 w-full max-w-5xl flex flex-col items-center"
              style={{
                color: '#f8fafc',
                willChange: 'clip-path',
              }}
            >
              <svg
                ref={inkSvgRef}
                aria-hidden
                viewBox="0 0 860 640"
                className="pointer-events-none absolute inset-0 w-full h-full z-40"
                style={{ display: 'none' }}
              >
                <path
                  ref={inkPathRef}
                  d=""
                  fill="none"
                  stroke={selected.group === 'coursera' ? '#0056D2' : '#D97757'}
                  strokeWidth="2.5"
                  style={{
                    filter:
                      selected.group === 'coursera'
                        ? 'drop-shadow(0 0 12px rgba(0, 86, 210, 0.55))'
                        : 'drop-shadow(0 0 12px rgba(217, 119, 87, 0.55))',
                  }}
                />
              </svg>

              {selected.previewImage ? (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="w-full flex items-center justify-center"
                >
                  <img
                    src={selected.previewImage}
                    alt={selected.title[lang] ?? selected.title.en}
                    className="max-h-[78vh] w-auto max-w-full rounded-2xl object-contain shadow-[0_40px_120px_rgba(0,0,0,0.9)] ring-1 ring-white/15"
                  />
                </div>
              ) : (
                <div className="w-full max-w-2xl rounded-3xl border border-white/15 bg-white/5 backdrop-blur-2xl p-8 text-center">
                  <span className="w-14 h-14 mx-auto rounded-2xl flex items-center justify-center bg-white/10 border border-white/15 mb-4">
                    <Award className="w-7 h-7 text-emerald-300" />
                  </span>
                  <p className="text-xs md:text-[11px] font-mono uppercase tracking-widest text-white/60">
                    {selected.issuer} · {selected.year}
                  </p>
                  <h3
                    className="text-2xl sm:text-4xl font-normal text-white mt-2"
                    style={{ fontFamily: 'var(--font-serif-display), Georgia, serif' }}
                  >
                    {selected.title[lang] ?? selected.title.en}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed mt-4 text-white/75">
                    {selected.description[lang] ?? selected.description.en}
                  </p>
                </div>
              )}

              <div className="mt-6 w-full max-w-3xl rounded-full border border-white/15 bg-black/65 backdrop-blur-xl px-5 py-3 flex flex-wrap items-center justify-between gap-3 shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="inline-flex items-center gap-1.5 text-xs md:text-[10px] font-mono uppercase tracking-[0.18em] px-2.5 py-1 rounded-full font-bold shrink-0 text-white"
                    style={{
                      backgroundColor: selected.group === 'coursera' ? '#0056D2' : '#D97757',
                    }}
                  >
                    <ShieldCheck className="w-3 h-3" />
                    {selected.year}
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-white truncate">
                    {selected.title[lang] ?? selected.title.en}
                  </span>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="hidden sm:inline text-[11px] font-mono text-white/55">
                    {OWNER.name}
                  </span>
                  {selected.verifyUrl ? (
                    <a
                      href={selected.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] md:min-h-0 items-center gap-1.5 px-4 py-1.5 rounded-full font-bold uppercase tracking-wider text-xs md:text-[10px] transition-transform hover:scale-[1.04] text-white"
                      style={{
                        backgroundColor: selected.group === 'coursera' ? '#0056D2' : '#D97757',
                      }}
                    >
                      <span>
                        {selected.verifyProvider ?? 'Official'} {VERIFY_SUFFIX[lang] ?? VERIFY_SUFFIX.en}
                      </span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </>
  );
}

function MinimalCertificatesBar() {
  const { lang } = useAkobirLang();
  const pathname = usePathname() || '/certificates';
  const cleanPath = pathname.replace(/\/+$/, '');
  const basePath = cleanPath.replace(/\/certificates$/, '') || '/';
  const homeLabel = lang === 'uz' ? 'Bosh sahifa' : lang === 'ru' ? 'На главную' : 'Home';

  return (
    <header className="pointer-events-none fixed top-0 inset-x-0 z-[90] px-4 sm:px-7 pt-4 sm:pt-5 flex items-center justify-between">
      <Link
        href={basePath}
        onClick={() => {
          const win = window as unknown as { __akobirIntroRevealed?: boolean };
          win.__akobirIntroRevealed = true;
          try {
            window.sessionStorage.setItem('akobir:skip-home-intro', '1');
          } catch {
            // ignore
          }
        }}
        className="pointer-events-auto inline-flex items-center gap-2 h-11 md:h-10 px-4 rounded-full liquid-glass-dark text-white/85 hover:text-white text-xs md:text-[11px] font-mono uppercase tracking-[0.18em] transition-transform hover:scale-[1.03]"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>{homeLabel}</span>
      </Link>

      <LanguageSwitcher onLightSurface={false} />
    </header>
  );
}

export function CertificatesClient({ initialLang = 'en' }: { initialLang?: AkobirLang }) {
  return (
    <AkobirLangProvider initialLang={initialLang}>
      <LiquidGlassFilter />
      <MinimalCertificatesBar />
      <CertificatesContent />
      <VibePlayer />
    </AkobirLangProvider>
  );
}
