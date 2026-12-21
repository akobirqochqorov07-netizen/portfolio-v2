'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Award, CheckCircle2, Eye, X, ShieldCheck, ExternalLink } from 'lucide-react';
import { AkobirLangProvider, useAkobirLang, type AkobirLang } from '@/context/AkobirLangContext';
import { UniversalHeader } from './UniversalHeader';
import { VibePlayer } from './VibePlayer';
import { ContactModal } from './ContactModal';
import { LiquidGlassFilter } from './LiquidGlassFilter';
import { TileMatrixBackdrop } from './TileMatrixBackdrop';
import { OWNER } from '@/data/akobirPortfolio';
import { assetPath } from '@/lib/assetPath';
import { buildCardIsoPath, getCardField } from '@/lib/cardInkMorph';

interface CertificateItem {
  id: string;
  title: Record<AkobirLang, string>;
  issuer: string;
  year: string;
  badge: string;
  category: string;
  verifyUrl?: string;
  previewImage?: string;
  description: Record<AkobirLang, string>;
}

const CERTIFICATES: CertificateItem[] = [
  {
    id: '01',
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
    previewImage: assetPath('/images/certificates/coursera-specialization.jpg'),
    description: {
      en: '3-course Specialization covering foundational AI art generation, artistic style refinement, and advanced Midjourney prompt engineering.',
      uz: '3 kurslik mutaxassislik: AI art generatsiyasi asoslari, badiiy uslubni shakllantirish va ilg‘or Midjourney prompt muhandisligi.',
      ru: 'Специализация из 3 курсов: основы генерации AI-арта, настройка художественного стиля и продвинутый промпт-инжиниринг в Midjourney.',
    },
  },
  {
    id: '02',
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
    previewImage: assetPath('/images/certificates/coursera-beginners.jpg'),
    description: {
      en: 'Certified completion of core Midjourney workflows, lighting composition, and structured prompt architecture for digital products.',
      uz: 'Midjourney asosiy ish oqimlari, yorug‘lik kompozitsiyasi va raqamli mahsulotlar uchun tizimli prompt arxitekturasi bo‘yicha sertifikat.',
      ru: 'Сертифицированный курс по базовым пайплайнам Midjourney, композиции света и структуре промптов для цифровых продуктов.',
    },
  },
  {
    id: '03',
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
    previewImage: assetPath('/images/certificates/coursera-style-guide.jpg'),
    description: {
      en: 'Mastering consistent visual direction, aesthetic style tokens, and brand-aligned generative imagery in Midjourney.',
      uz: 'Midjourney’da izchil vizual yo‘nalish, estetik uslub tokenlari va brendga mos generativ tasvirlar yaratish mahorati.',
      ru: 'Освоение единого визуального стиля, эстетических токенов и брендовых генеративных изображений в Midjourney.',
    },
  },
  {
    id: '04',
    title: {
      en: 'IELTS 6.0 — English Proficiency',
      uz: 'IELTS 6.0 — Ingliz Tili Sertifikati',
      ru: 'IELTS 6.0 — Сертификат английского языка',
    },
    issuer: 'IELTS Official · Upper-Intermediate (B2)',
    year: '2024',
    badge: 'BAND 6.0',
    category: 'LANGUAGE',
    description: {
      en: 'Certified Upper-Intermediate English proficiency for international technical documentation, stakeholder interviews, and product presentations.',
      uz: 'Xalqaro texnik hujjatlar, mijozlar bilan muloqot va mahsulot taqdimotlari uchun tasdiqlangan Upper-Intermediate daraja.',
      ru: 'Подтверждённый уровень Upper-Intermediate для международной технической документации и презентации продуктов.',
    },
  },
  {
    id: '05',
    title: {
      en: 'Business Analytics & Software Engineering',
      uz: 'Biznes-tahlil va Dasturiy Injiniring',
      ru: 'Бизнес-аналитика и Программная инженерия',
    },
    issuer: 'PDP University · Tashkent',
    year: '2023 — PRESENT',
    badge: '4TH YEAR',
    category: 'DEGREE TRACK',
    description: {
      en: 'University specialization covering BPMN, UML, SQL & database foundations, software architecture, and product management.',
      uz: 'BPMN, UML, SQL va ma’lumotlar bazasi asoslari, dasturiy arxitektura va mahsulot boshqaruvi bo‘yicha universitet yo‘nalishi.',
      ru: 'Университетская специализация: BPMN, UML, SQL и базы данных, архитектура ПО и продакт-менеджмент.',
    },
  },
  {
    id: '06',
    title: {
      en: 'Advanced Physics & Mathematics Track',
      uz: 'Chuqurlashtirilgan Fizika va Matematika',
      ru: 'Углублённая физика и математика',
    },
    issuer: 'Specialized School №160 · Tashkent',
    year: '2012 — 2023',
    badge: 'HONORS',
    category: 'FOUNDATION',
    description: {
      en: '11-year analytical foundation in mathematical logic, algorithmic problem solving, and quantitative reasoning.',
      uz: 'Matematik mantiq, algoritmik fikrlash va analitik masalalar yechish bo‘yicha 11 yillik poydevor.',
      ru: '11-летняя аналитическая база по математической логике и алгоритмическому мышлению.',
    },
  },
];

const COPY = {
  en: {
    eyebrow: 'CREDENTIALS · VERIFIED MILESTONES',
    title1: 'CERTIFICATES &',
    title2: 'CREDENTIALS',
    subtitle:
      'Official Coursera & Skillshare certifications, IELTS 6.0, and university credentials — hover to tilt in 3D or click any card to inspect the full document.',
    featuredLabel: 'OFFICIAL COURSERA CERTIFICATES (CLICK TO INSPECT)',
    academicLabel: 'ACADEMIC & LANGUAGE MILESTONES',
    inspect: 'Inspect Document',
    holder: 'Awarded to',
  },
  uz: {
    eyebrow: 'SERTIFIKATLAR · TASDIQLANGAN YUTUQLAR',
    title1: 'SERTIFIKATLAR VA',
    title2: 'MALAKALAR',
    subtitle:
      'Rasmiy Coursera & Skillshare sertifikatlari, IELTS 6.0 va universitet yutuqlari — 3D ko‘rish uchun ustiga boring yoki to‘liq hujjatni ochish uchun bosing.',
    featuredLabel: 'RASMIY COURSERA SERTIFIKATLARI (KO‘RISH UCHUN BOSING)',
    academicLabel: 'TA’LIM VA TIL YUTUQLARI',
    inspect: 'Hujjatni ko‘rish',
    holder: 'Egasiga berilgan',
  },
  ru: {
    eyebrow: 'СЕРТИФИКАТЫ · ПОДТВЕРЖДЁННЫЙ ОПЫТ',
    title1: 'СЕРТИФИКАТЫ И',
    title2: 'КВАЛИФИКАЦИИ',
    subtitle:
      'Официальные сертификаты Coursera & Skillshare, IELTS 6.0 и академические достижения — наведите для 3D-эффекта или нажмите для просмотра документа.',
    featuredLabel: 'ОФИЦИАЛЬНЫЕ СЕРТИФИКАТЫ COURSERA (НАЖМИТЕ ДЛЯ ПРОСМОТРА)',
    academicLabel: 'АКАДЕМИЧЕСКИЕ И ЯЗЫКОВЫЕ ДОСТИЖЕНИЯ',
    inspect: 'Открыть документ',
    holder: 'Выдан',
  },
} as const;

function HoloCertCard({
  cert,
  lang,
  inspectLabel,
  onSelect,
}: {
  cert: CertificateItem;
  lang: AkobirLang;
  inspectLabel: string;
  onSelect: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 12,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  return (
    <div
      ref={ref}
      onClick={onSelect}
      onPointerMove={onMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })}
      className="group relative rounded-[28px] border p-4 flex flex-col justify-between gap-4 cursor-pointer transition-[border-color,box-shadow] duration-300 hover:border-[#C8FF00]/70 hover:shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-surface)',
        transform: tilt.active
          ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(6px)`
          : 'perspective(900px) rotateX(0deg) rotateY(0deg)',
        transition: tilt.active ? 'transform 100ms ease-out' : 'transform 450ms cubic-bezier(0.22,1,0.36,1)',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Real Certificate Preview Frame */}
      <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-black/10 bg-white shadow-inner">
        <img
          src={cert.previewImage}
          alt={cert.title[lang] ?? cert.title.en}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {tilt.active && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(240px circle at ${tilt.gx}% ${tilt.gy}%, rgba(200, 255, 0, 0.22), transparent 70%)`,
            }}
          />
        )}
        <span
          className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[9px] font-extrabold uppercase tracking-wider shadow-md"
          style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
        >
          {cert.badge}
        </span>
      </div>

      <div className="px-1">
        <div className="flex items-center justify-between text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
          <span>{cert.id} · {cert.issuer}</span>
          <span>{cert.year}</span>
        </div>
        <h3 className="text-base sm:text-lg font-black uppercase tracking-tight mt-2 leading-snug">
          {cert.title[lang] ?? cert.title.en}
        </h3>
        <div className="mt-3 pt-3 border-t flex items-center justify-between" style={{ borderColor: 'var(--border-subtle)' }}>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider group-hover:text-[#C8FF00] transition-colors">
            <Eye className="w-3.5 h-3.5" />
            {inspectLabel}
          </span>
          {cert.verifyUrl && (
            <span className="text-[10px] font-mono uppercase tracking-wider" style={{ color: 'var(--accent-text)' }}>
              COURSERA ↗
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function CertificatesContent() {
  const { lang } = useAkobirLang();
  const c = COPY[lang] ?? COPY.en;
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

  const visualCerts = CERTIFICATES.filter((item) => item.previewImage);
  const milestoneCerts = CERTIFICATES.filter((item) => !item.previewImage);

  return (
    <main className="relative pt-28 sm:pt-36 pb-24 px-5 sm:px-8 md:px-10">
      <TileMatrixBackdrop />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="flex items-center gap-2.5 mb-4">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
          <span
            className="text-[11px] uppercase tracking-[0.26em] font-semibold"
            style={{ color: 'var(--text-muted)' }}
          >
            {c.eyebrow}
          </span>
        </div>

        <h1
          className="font-black uppercase tracking-tight leading-none"
          style={{ fontSize: 'clamp(2.5rem, 7.8vw, 6.8rem)' }}
        >
          <span>{c.title1} </span>
          <span
            className="italic pr-2"
            style={{
              color: 'var(--accent-text)',
              filter: 'drop-shadow(0 0 24px var(--accent-glow))',
            }}
          >
            {c.title2}
          </span>
        </h1>

        <p
          className="text-sm sm:text-lg font-light leading-relaxed max-w-3xl mt-6"
          style={{ color: 'var(--text-muted)' }}
        >
          {c.subtitle}
        </p>

        {/* Official Coursera Visual Certificates */}
        <p
          className="text-[11px] uppercase tracking-[0.24em] font-semibold mt-12 mb-5"
          style={{ color: 'var(--accent-text)' }}
        >
          {c.featuredLabel}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {visualCerts.map((cert) => (
            <HoloCertCard
              key={cert.id}
              cert={cert}
              lang={lang}
              inspectLabel={c.inspect}
              onSelect={() => setSelected(cert)}
            />
          ))}
        </div>

        {/* Academic & Language Milestones */}
        <p
          className="text-[11px] uppercase tracking-[0.24em] font-semibold mt-14 mb-5"
          style={{ color: 'var(--text-muted)' }}
        >
          {c.academicLabel}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {milestoneCerts.map((cert) => (
            <div
              key={cert.id}
              onClick={() => setSelected(cert)}
              className="group rounded-[28px] border p-6 flex flex-col justify-between gap-5 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:border-[#C8FF00]/60"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold" style={{ color: 'var(--accent-text)' }}>
                    {cert.id} · {cert.category}
                  </span>
                  <span
                    className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--accent-ink)',
                    }}
                  >
                    {cert.badge}
                  </span>
                </div>

                <h2 className="text-lg font-black uppercase tracking-tight mt-4 leading-snug">
                  {cert.title[lang] ?? cert.title.en}
                </h2>
                <p className="text-xs font-semibold mt-1" style={{ color: 'var(--accent-text)' }}>
                  {cert.issuer}
                </p>
                <p className="text-xs leading-relaxed mt-2.5" style={{ color: 'var(--text-muted)' }}>
                  {cert.description[lang] ?? cert.description.en}
                </p>
              </div>

              <div
                className="pt-3.5 border-t flex items-center justify-between"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                  {cert.year}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider group-hover:text-[#C8FF00] transition-colors">
                  <Eye className="w-3.5 h-3.5" />
                  {c.inspect}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full Visual Certificate Lightbox */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title[lang] ?? selected.title.en}
          className="fixed inset-0 z-[125] flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={() => setSelected(null)}
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
          />
          <div
            ref={modalRef}
            className="relative z-10 w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-[32px] border p-5 sm:p-8 shadow-[0_40px_100px_rgba(0,0,0,0.65)]"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--accent)',
              color: 'var(--text-primary)',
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
                stroke="var(--accent)"
                strokeWidth="2.5"
                style={{ filter: 'drop-shadow(0 0 10px var(--accent-glow))' }}
              />
            </svg>

            <div className="flex items-center justify-between gap-3 mb-5">
              <span
                className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.22em] px-3 py-1 rounded-full"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                {selected.badge} · {selected.year}
              </span>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close certificate"
                className="w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer hover:bg-[#C8FF00] hover:text-black"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Real Certificate Document Image when available */}
            {selected.previewImage ? (
              <div className="w-full rounded-2xl overflow-hidden border border-white/15 bg-white shadow-2xl flex items-center justify-center p-2">
                <img
                  src={selected.previewImage}
                  alt={selected.title[lang] ?? selected.title.en}
                  className="max-h-[56vh] w-auto mx-auto object-contain"
                />
              </div>
            ) : (
              <div className="mt-2 flex items-center gap-3">
                <span
                  className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
                >
                  <Award className="w-6 h-6" style={{ color: 'var(--accent-text)' }} />
                </span>
                <div>
                  <p className="text-[11px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>
                    {selected.issuer} · {selected.year}
                  </p>
                  <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight mt-0.5">
                    {selected.title[lang] ?? selected.title.en}
                  </h3>
                </div>
              </div>
            )}

            <p className="text-xs sm:text-sm leading-relaxed mt-5" style={{ color: 'var(--text-muted)' }}>
              {selected.description[lang] ?? selected.description.en}
            </p>

            <div
              className="mt-5 pt-4 border-t flex flex-wrap items-center justify-between gap-3 text-xs"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <span style={{ color: 'var(--text-muted)' }}>
                {c.holder}: <strong style={{ color: 'var(--text-primary)' }}>{OWNER.name}</strong>
              </span>
              {selected.verifyUrl ? (
                <a
                  href={selected.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-extrabold uppercase tracking-wider text-[11px]"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                >
                  <span>Coursera Verify</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-1 font-bold" style={{ color: 'var(--accent-text)' }}>
                  <CheckCircle2 className="w-4 h-4" /> Verified
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export function CertificatesClient({ initialLang = 'en' }: { initialLang?: AkobirLang }) {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <AkobirLangProvider initialLang={initialLang}>
      <LiquidGlassFilter />
      <UniversalHeader onOpenContact={() => setContactOpen(true)} />
      <CertificatesContent />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      <VibePlayer />
    </AkobirLangProvider>
  );
}
