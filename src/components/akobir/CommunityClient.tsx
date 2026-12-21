'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Camera, Users, Sparkles, Video, Code2, Flame } from 'lucide-react';
import { AkobirLangProvider, useAkobirLang, type AkobirLang } from '@/context/AkobirLangContext';
import { UniversalHeader } from './UniversalHeader';
import { VibePlayer } from './VibePlayer';
import { ContactModal } from './ContactModal';
import { LiquidGlassFilter } from './LiquidGlassFilter';
import { TileMatrixBackdrop } from './TileMatrixBackdrop';
import { OWNER } from '@/data/akobirPortfolio';
import { assetPath } from '@/lib/assetPath';

const COPY = {
  en: {
    eyebrow: 'INSTA MEDIA LIFE · WEBCRAFTIC COMMUNITY',
    title1: 'MEDIA &',
    title2: 'WEBCRAFTIC',
    subtitle:
      'Beyond client code — my visual storytelling on Instagram (@akbr.kv), mobile cinematography from Fly Media days, and WebCraftic: a community for Vibe Coders, designers, and young builders in Uzbekistan.',
    instaTag: 'INSTAGRAM · @AKBR.KV',
    instaTitle: 'Insta Media & Visual Life',
    instaDesc:
      'Behind-the-scenes coding nights in Tashkent, minimalist product shoots, mobilography reels, and real-time startup building stories.',
    instaCta: 'Follow @akbr.kv',
    instaPillars: [
      'Vibe Coding Reels & Setup Aesthetics',
      'Mobilography & Commercial Visuals',
      'Tashkent Tech & Founder Lifestyle',
      'Daily Product & UI Breakdowns',
    ],
    wcTag: 'TECH COMMUNITY · WEBCRAFTIC',
    wcTitle: 'WebCraftic Community',
    wcDesc:
      'A growing hub bringing together Vibe Coders, frontend engineers, and business analysts to ship real products, share prompts, and review UI craft.',
    wcCta: 'Join via Telegram',
    wcPillars: [
      'Weekly Vibe Coding & AI Build Sprints',
      'Live Portfolio & UI/UX Critiques',
      'Business Logic + Frontend Architecture',
      'Open Networking for Builders',
    ],
    highlightsTitle: 'FEATURED STORIES & COMMUNITY CHAPTERS',
    cards: [
      {
        num: '01',
        tag: 'REELS · MOBILOGRAPHY',
        title: 'Fly Media Roots & Visual Direction',
        desc: 'Applying commercial framing, lighting, and rhythmic storytelling to digital product launches.',
      },
      {
        num: '02',
        tag: 'WEBCRAFTIC · SPRINT',
        title: 'Ship Fast With AI & Clean Logic',
        desc: 'Turning ideas from PRD sketches into deployed Next.js apps inside community build sessions.',
      },
      {
        num: '03',
        tag: 'TASHKENT · LIFESTYLE',
        title: 'Late-Night Espresso & Deploys',
        desc: 'Capturing the real energy behind building fintech interfaces, basketball nights, and city aesthetics.',
      },
    ],
  },
  uz: {
    eyebrow: 'INSTA MEDIA HAYOT · WEBCRAFTIC JAMIYATI',
    title1: 'MEDIA &',
    title2: 'WEBCRAFTIC',
    subtitle:
      'Koddan tashqari hayotim — Instagram (@akbr.kv) dagi vizual kontentlarim, mobilografiya tajribam hamda O‘zbekistondagi Vibe Coder, dizayner va yosh yaratuvchilarni birlashtiruvchi WebCraftic jamiyati.',
    instaTag: 'INSTAGRAM · @AKBR.KV',
    instaTitle: 'Insta Media Hayotim',
    instaDesc:
      'Toshkentdagi tungi kod yozish jarayonlari, minimalist mahsulot syomkalari, mobilografiya reelslari va real startap hikoyalari.',
    instaCta: '@akbr.kv ga obuna bo‘lish',
    instaPillars: [
      'Vibe Coding Reels va Estetik Setup',
      'Mobilografiya va Tijoriy Kadrlar',
      'Toshkent Tech & Lifestyle Kundaligi',
      'Kunlik Mahsulot va UI Tahlillar',
    ],
    wcTag: 'TEXNO JAMIYAT · WEBCRAFTIC',
    wcTitle: 'WebCraftic Jamiyati',
    wcDesc:
      'Vibe Coderlar, frontend dasturchilar va biznes-tahlilchilarni real mahsulotlar yaratish, AI workflow va kuchli UI almashish uchun birlashtiruvchi hamjamiyat.',
    wcCta: 'Telegram orqali qo‘shilish',
    wcPillars: [
      'Haftalik Vibe Coding & AI Build Sprintlar',
      'Jonli Portfolio va UI/UX Tahlillar',
      'Biznes Mantiq + Frontend Arxitektura',
      'Yaratuvchilar uchun Ochiq Netvorking',
    ],
    highlightsTitle: 'ASOSIY YO‘NALISHLAR VA JAMIYAT HAYOTI',
    cards: [
      {
        num: '01',
        tag: 'REELS · MOBILOGRAFIYA',
        title: 'Fly Media Tajribasi va Vizual Did',
        desc: 'Tijoriy syomka, yorug‘lik va ritm hissini zamonaviy raqamli mahsulotlar taqdimotiga olib kirish.',
      },
      {
        num: '02',
        tag: 'WEBCRAFTIC · SPRINT',
        title: 'AI va Aniq Mantiq Bilan Tez Natija',
        desc: 'Jamiyat sprintlarida g‘oyani PRD chizmasidan tayyor Next.js ilovagacha olib chiqish.',
      },
      {
        num: '03',
        tag: 'TOSHKENT · LIFESTYLE',
        title: 'Tungi Kofe, Sport va Deploylar',
        desc: 'Fintech interfeyslar yaratish ortidagi real energiya, basketbol va shahar estetikasi.',
      },
    ],
  },
  ru: {
    eyebrow: 'INSTA МЕДИА · КОМЬЮНИТИ WEBCRAFTIC',
    title1: 'МЕДИА И',
    title2: 'WEBCRAFTIC',
    subtitle:
      'Жизнь за пределами кода — визуальный сторителлинг в Instagram (@akbr.kv), опыт мобилографии из Fly Media и WebCraftic: комьюнити для Vibe-кодеров, дизайнеров и разработчиков.',
    instaTag: 'INSTAGRAM · @AKBR.KV',
    instaTitle: 'Insta-жизнь и Медиа',
    instaDesc:
      'Закулисье ночного кодинга в Ташкенте, эстетичные съёмки продуктов, мобилография и реальные истории запуска проектов.',
    instaCta: 'Подписаться @akbr.kv',
    instaPillars: [
      'Vibe Coding Reels и эстетика сетапа',
      'Мобилография и коммерческие ролики',
      'Ташкентский Tech-лайфстайл',
      'Разборы продуктов и UI-деталей',
    ],
    wcTag: 'КОМЬЮНИТИ · WEBCRAFTIC',
    wcTitle: 'WebCraftic Community',
    wcDesc:
      'Сообщество, объединяющее Vibe-кодеров, фронтенд-разработчиков и бизнес-аналитиков для создания реальных продуктов и обмена опытом.',
    wcCta: 'Вступить в Telegram',
    wcPillars: [
      'Еженедельные Vibe Coding & AI спринты',
      'Разборы портфолио и UI/UX критика',
      'Бизнес-логика + Frontend архитектура',
      'Открытый нетворкинг для билдеров',
    ],
    highlightsTitle: 'КЛЮЧЕВЫЕ НАПРАВЛЕНИЯ',
    cards: [
      {
        num: '01',
        tag: 'REELS · МОБИЛОГРАФИЯ',
        title: 'Опыт Fly Media и визуальный вкус',
        desc: 'Перенос навыков коммерческой съёмки и монтажа в презентацию цифровых продуктов.',
      },
      {
        num: '02',
        tag: 'WEBCRAFTIC · СПРИНТ',
        title: 'От идеи до деплоя на скорости AI',
        desc: 'Совместные сессии по превращению PRD-идей в живые Next.js приложения.',
      },
      {
        num: '03',
        tag: 'ТАШКЕНТ · ЛАЙФСТАЙЛ',
        title: 'Ночные деплои, спорт и город',
        desc: 'Реальная энергия создания финтех-интерфейсов, баскетбол и ритм Ташкента.',
      },
    ],
  },
} as const;

function CommunityContent({ onOpenContact }: { onOpenContact: () => void }) {
  const { lang } = useAkobirLang();
  const c = COPY[lang] ?? COPY.en;

  return (
    <main className="relative pt-28 sm:pt-36 pb-24 px-5 sm:px-8 md:px-10">
      <TileMatrixBackdrop />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Eyebrow + Massive Title */}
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
          style={{ fontSize: 'clamp(2.8rem, 8.5vw, 7.5rem)' }}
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

        {/* Two Main Pillars: Insta Media + WebCraftic */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-12">
          {/* Insta Media Life */}
          <div
            className="rounded-[32px] border p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors hover:border-[#C8FF00]/50"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span
                  className="text-[10px] font-mono uppercase tracking-[0.22em] px-3 py-1 rounded-full border"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
                >
                  {c.instaTag}
                </span>
                <img
                  src={assetPath('/images/socials/instagram.png')}
                  alt="Instagram 3D"
                  className="w-10 h-10 object-contain"
                />
              </div>

              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight mt-5">
                {c.instaTitle}
              </h2>
              <p className="text-sm leading-relaxed mt-3" style={{ color: 'var(--text-muted)' }}>
                {c.instaDesc}
              </p>

              <ul className="mt-6 space-y-2.5">
                {c.instaPillars.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-xs sm:text-sm font-medium">
                    <Camera className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-text)' }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={OWNER.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full text-xs font-extrabold uppercase tracking-wider transition-transform hover:scale-[1.02]"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
                boxShadow: '0 0 22px -4px var(--accent-glow)',
              }}
            >
              <span>{c.instaCta}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* WebCraftic Community */}
          <div
            className="rounded-[32px] border p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors hover:border-[#C8FF00]/50"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span
                  className="text-[10px] font-mono uppercase tracking-[0.22em] px-3 py-1 rounded-full border"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
                >
                  {c.wcTag}
                </span>
                <span
                  className="w-10 h-10 rounded-2xl flex items-center justify-center"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                >
                  <Users className="w-5 h-5" />
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight mt-5">
                {c.wcTitle}
              </h2>
              <p className="text-sm leading-relaxed mt-3" style={{ color: 'var(--text-muted)' }}>
                {c.wcDesc}
              </p>

              <ul className="mt-6 space-y-2.5">
                {c.wcPillars.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-xs sm:text-sm font-medium">
                    <Sparkles className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-text)' }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={OWNER.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full border text-xs font-extrabold uppercase tracking-wider transition-colors hover:border-[#C8FF00]"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-card)',
                }}
              >
                <span>{c.wcCta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full border text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors hover:border-[#C8FF00]"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                Collab
              </button>
            </div>
          </div>
        </div>

        {/* Bottom 3 Story Chapters */}
        <p
          className="text-[11px] uppercase tracking-[0.24em] font-semibold mt-14 mb-5"
          style={{ color: 'var(--text-muted)' }}
        >
          {c.highlightsTitle}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {c.cards.map((card, i) => {
            const Icon = i === 0 ? Video : i === 1 ? Code2 : Flame;
            return (
              <div
                key={card.num}
                className="rounded-3xl border p-6 flex flex-col justify-between gap-4"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-card)',
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold" style={{ color: 'var(--accent-text)' }}>
                    {card.num} · {card.tag}
                  </span>
                  <Icon className="w-4 h-4" style={{ color: 'var(--accent-text)' }} />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold uppercase tracking-tight">{card.title}</h3>
                  <p className="text-xs leading-relaxed mt-2" style={{ color: 'var(--text-muted)' }}>
                    {card.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}

export function CommunityClient({ initialLang = 'en' }: { initialLang?: AkobirLang }) {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <AkobirLangProvider initialLang={initialLang}>
      <LiquidGlassFilter />
      <UniversalHeader onOpenContact={() => setContactOpen(true)} />
      <CommunityContent onOpenContact={() => setContactOpen(true)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      <VibePlayer />
    </AkobirLangProvider>
  );
}
