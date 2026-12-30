'use client';

import React, { useEffect, useRef, useState } from 'react';
import { X, Printer, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { OWNER } from '@/data/akobirPortfolio';
import { useAkobirLang } from '@/context/AkobirLangContext';
import { buildCardIsoPath, getCardField } from '@/lib/cardInkMorph';
import { assetPath } from '@/lib/assetPath';

const RESUME_UI = {
  en: {
    title: 'CURRICULUM VITAE',
    print: 'Print / PDF',
    profile: 'Professional Profile',
    profileText:
      'Hybrid Frontend Developer, Business Analyst, and VibeCoder bridging product strategy with high-craft engineering. Specialized in React 19, Next.js 15, TypeScript, and Python while translating business requirements into structured PRDs, BPMN/UML models, and SQL/data analytics across fintech (PayFintech), energy dashboards (Greenbyt), and 3D e-commerce (Dikart).',
    experience: 'Working Experience',
    competencies: 'Core Competencies',
    skills: 'Technical & Analytical Skills',
    education: 'Education',
    languages: 'Languages',
    langList: 'Uzbek: Native · Russian: Fluent · English: Upper-Intermediate (IELTS 6.0)',
  },
  uz: {
    title: 'REZYUME / CV',
    print: 'Chop etish / PDF',
    profile: 'Professional Profil',
    profileText:
      'Mahsulot strategiyasini yuqori sifatli muhandislik bilan bog‘lovchi Frontend Dasturchi, Biznes-tahlilchi va VibeCoder. React 19, Next.js 15, TypeScript va Python bo‘yicha ixtisoslashgan; biznes talablarini PRD, BPMN/UML va SQL tahlilga aylantirib PayFintech, Greenbyt va Dikart loyihalarini yaratgan.',
    experience: 'Ish Tajribasi',
    competencies: 'Asosiy Kompetensiyalar',
    skills: 'Texnik va Tahliliy Ko‘nikmalar',
    education: 'Ta’lim',
    languages: 'Tillar',
    langList: 'O‘zbek: Ona tili · Rus: Erkin · Ingliz: Upper-Intermediate (IELTS 6.0)',
  },
  ru: {
    title: 'РЕЗЮМЕ / CV',
    print: 'Печать / PDF',
    profile: 'Профессиональный профиль',
    profileText:
      'Frontend-разработчик, бизнес-аналитик и VibeCoder, соединяющий продуктовую стратегию с современной инженерией. Специализация: React 19, Next.js 15, TypeScript и Python; перевод бизнес-требований в PRD, BPMN/UML и SQL-аналитику для PayFintech, Greenbyt и Dikart.',
    experience: 'Опыт работы',
    competencies: 'Ключевые компетенции',
    skills: 'Технические и аналитические навыки',
    education: 'Образование',
    languages: 'Языки',
    langList: 'Узбекский: Родной · Русский: Свободно · Английский: Upper-Intermediate (IELTS 6.0)',
  },
} as const;

export function ResumeModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { lang, t } = useAkobirLang();
  const ui = RESUME_UI[lang] ?? RESUME_UI.en;
  const sheetRef = useRef<HTMLDivElement>(null);
  const inkPathRef = useRef<SVGPathElement>(null);
  const inkSvgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';

    const el = sheetRef.current;
    let raf = 0;
    if (el) {
      const rect = el.getBoundingClientRect();
      const W = rect.width || 860;
      const H = rect.height || 680;
      if (inkSvgRef.current) {
        inkSvgRef.current.setAttribute('viewBox', `0 0 ${W} ${H}`);
        inkSvgRef.current.style.display = 'block';
      }
      const field = getCardField(W, H, W * 0.5, 44);
      const start = performance.now();
      const dur = 520;
      el.style.clipPath = 'path("M0 0Z")';

      const tick = (now: number) => {
        const raw = Math.min(1, (now - start) / dur);
        const p = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
        const R = -20 + p * (field.maxT + 44);
        const svgPath = buildCardIsoPath(field, R);
        el.style.clipPath = `path(evenodd, "${svgPath}")`;
        if (inkPathRef.current) {
          inkPathRef.current.setAttribute('d', svgPath);
        }
        if (raw < 1) {
          raf = requestAnimationFrame(tick);
        } else {
          el.style.clipPath = 'none';
          if (inkSvgRef.current) {
            inkSvgRef.current.style.display = 'none';
          }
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
  }, [open, onClose]);

  if (!open) return null;

  const jobs = [
    { id: '01', name: 'PayFintech', logo: assetPath('/images/companies/payfintech.png'), lightPill: true },
    { id: '02', name: 'Greenbyt', logo: assetPath('/images/companies/greenbyte.png'), lightPill: false },
    { id: '03', name: 'Humans & Uztelecom', logo: assetPath('/images/companies/humans.png'), lightPill: false },
    { id: '04', name: 'Comnet', logo: assetPath('/images/companies/comnet.png'), lightPill: true },
    { id: '05', name: 'Fly Media', logo: assetPath('/images/companies/flymedia.png'), lightPill: true },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Resume"
      className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-6"
    >
      {/* Blurred backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/65 backdrop-blur-md transition-opacity"
      />

      {/* Organic Ink-Morph Resume Sheet */}
      <div
        ref={sheetRef}
        className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[28px] border shadow-[0_40px_100px_rgba(0,0,0,0.55)] p-6 sm:p-9"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          color: 'var(--text-primary)',
          willChange: 'clip-path',
        }}
      >
        <svg
          ref={inkSvgRef}
          aria-hidden
          viewBox="0 0 860 680"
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

        {/* Top Bar */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C8FF00]" />
            <span className="text-xs md:text-[11px] font-mono uppercase tracking-[0.26em]" style={{ color: 'var(--text-muted)' }}>
              {ui.title}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[44px] md:min-h-0 items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors hover:border-[#C8FF00]"
              style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-card)' }}
            >
              <Printer className="w-3.5 h-3.5" />
              {ui.print}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="w-11 h-11 md:w-9 md:h-9 rounded-full border flex items-center justify-center cursor-pointer transition-colors hover:bg-[#C8FF00] hover:text-black hover:border-[#C8FF00]"
              style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-card)' }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Header Identity */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight">
              {OWNER.name}
            </h2>
            <p className="text-xs sm:text-sm uppercase tracking-[0.18em] font-bold mt-1" style={{ color: 'var(--accent-text)' }}>
              Frontend Developer & Business Analyst · VibeCoder
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-3 text-xs" style={{ color: 'var(--text-muted)' }}>
              <span className="inline-flex items-center gap-1">
                <Phone className="w-3.5 h-3.5" /> +998 90 027 20 76
              </span>
              <span className="inline-flex items-center gap-1">
                <Mail className="w-3.5 h-3.5" /> {OWNER.email}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> {OWNER.location}
              </span>
            </div>
          </div>
          <img
            src={assetPath('/images/akobir-portrait.webp')}
            alt={OWNER.name}
            className="w-20 h-20 rounded-2xl object-cover border shrink-0"
            style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-card)' }}
          />
        </div>

        {/* Professional Profile */}
        <div className="mt-6">
          <h3 className="text-xs md:text-[11px] uppercase tracking-[0.24em] font-bold mb-2" style={{ color: 'var(--accent-text)' }}>
            {ui.profile}
          </h3>
          <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            {ui.profileText}
          </p>
        </div>

        {/* Working Experience */}
        <div className="mt-6">
          <h3 className="text-xs md:text-[11px] uppercase tracking-[0.24em] font-bold mb-3" style={{ color: 'var(--accent-text)' }}>
            {ui.experience}
          </h3>
          <div className="grid grid-cols-1 gap-2.5">
            {jobs.map((job) => {
              const exp = (t.expData as Record<string, typeof t.expData['01']>)[job.id];
              return (
                <div
                  key={job.id}
                  className="rounded-2xl border p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-card)' }}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`h-10 rounded-xl flex items-center justify-center shrink-0 border overflow-hidden ${
                        job.id === '03'
                          ? 'w-10 p-1 bg-[#F4C400]'
                          : job.lightPill
                            ? 'w-16 px-1.5 py-1 bg-white'
                            : 'w-16 px-1.5 py-1 bg-[#090B0E]'
                      }`}
                      style={{ borderColor: 'var(--border-subtle)' }}
                    >
                      <img
                        src={job.logo}
                        alt={job.name}
                        className="max-w-full max-h-full object-contain"
                      />
                    </span>
                    <div>
                      <p className="text-xs sm:text-sm font-extrabold uppercase">
                        {job.name} <span className="font-normal opacity-70">· {exp?.role}</span>
                      </p>
                      <p className="text-xs mt-0.5 leading-snug" style={{ color: 'var(--text-muted)' }}>
                        {exp?.summary}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider shrink-0" style={{ color: 'var(--text-muted)' }}>
                    {exp?.period}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Education & Languages */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border p-4" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-card)' }}>
            <h3 className="text-[11px] uppercase tracking-[0.24em] font-bold mb-2" style={{ color: 'var(--accent-text)' }}>
              {ui.education}
            </h3>
            {t.educationItems.map((edu) => (
              <div key={edu.name} className="mb-2 last:mb-0">
                <p className="text-xs font-bold uppercase">{edu.name} ({edu.period})</p>
                <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{edu.detail}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border p-4 flex flex-col justify-between" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-card)' }}>
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.24em] font-bold mb-2" style={{ color: 'var(--accent-text)' }}>
                {ui.languages}
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {ui.langList}
              </p>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <a href={OWNER.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[11px] font-semibold hover:underline">
                GitHub <ExternalLink className="w-3 h-3" />
              </a>
              <a href={OWNER.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[11px] font-semibold hover:underline">
                LinkedIn <ExternalLink className="w-3 h-3" />
              </a>
              <a href={OWNER.telegram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[11px] font-semibold hover:underline">
                Telegram <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
