'use client';

import React, { useMemo } from 'react';
import { FadeIn } from '@/components/jack/FadeIn';
import { ALL_PROJECTS, type AllProjectItem } from '@/data/akobirPortfolio';
import { useAkobirLang } from '@/context/AkobirLangContext';
import { ProjectPinStage } from './ProjectPinStage';
import GlassFolder, { type FolderFile } from '@/components/ui/glass-folder-cards';
import { OrbitHero } from '@/components/ui/orbit-cards-hero';
import { assetPath } from '@/lib/assetPath';

// 4 chosen projects live in the scroll-pinned stage; the other 11 are grouped into 3 folders.
const PINNED_NAMES = ['Payfintech', 'Pully', 'Garant', 'Arlo AI'];
const PINNED = PINNED_NAMES.map((n) => ALL_PROJECTS.find((p) => p.name === n)).filter(
  Boolean,
) as AllProjectItem[];
const REST = ALL_PROJECTS.filter((p) => !PINNED_NAMES.includes(p.name));

export function UniversalProjects() {
  const { t, lang } = useAkobirLang();

  const toFolderFiles = (items: AllProjectItem[]): FolderFile[] =>
    items.map((item) => ({
      name: item.name,
      meta: item.tag,
      image: item.previewImage,
      href: item.liveUrl,
    }));

  const countLabel = (n: number) =>
    lang === 'uz' ? `${n} ta loyiha` : lang === 'ru' ? `${n} проекта` : `${n} projects`;

  const folders = useMemo(
    () => [
      {
        id: 'ai-platforms',
        title: lang === 'uz' ? 'AI & Platformalar' : lang === 'ru' ? 'AI и Платформы' : 'AI & Platforms',
        tone: 'light' as const,
        art: 'aurora' as const,
        seed: 3,
        action: 'add' as const,
        labelPlacement: 'bottom-left' as const,
        appearDelay: 0,
        items: REST.slice(0, 4),
      },
      {
        id: 'business-saas',
        title: lang === 'uz' ? 'Biznes & Kataloglar' : lang === 'ru' ? 'Бизнес и Каталоги' : 'Business & SaaS',
        tone: 'light' as const,
        art: 'none' as const,
        seed: 7,
        action: 'more' as const,
        labelPlacement: 'top-left' as const,
        appearDelay: 140,
        items: REST.slice(4, 8),
      },
      {
        id: 'travel-brands',
        title: lang === 'uz' ? 'Sayohat & Brendlar' : lang === 'ru' ? 'Туризм и Бренды' : 'Travel & Brands',
        tone: 'dark' as const,
        art: 'ember' as const,
        seed: 11,
        action: 'none' as const,
        labelPlacement: 'top-right' as const,
        appearDelay: 280,
        items: REST.slice(8),
      },
    ],
    [lang],
  );

  const getDesc = (item: AllProjectItem) =>
    (t.projectDescs as Record<string, string>)[item.name.replace(/\./g, '_')] ??
    item.description;

  const orbitCards = useMemo(() => {
    if (lang === 'uz') {
      return {
        left: {
          titleLine1: 'Vibe Coding',
          titleLine2: 'bilan tez launch.',
          descLine1: 'G‘oyadan tayyor',
          descLine2: 'mahsulotgacha.',
        },
        right: {
          titleLine1: '15+ real',
          titleLine2: 'loyihalar.',
          descLine1: 'AI, SaaS va Web',
          descLine2: 'ekotizimlar.',
        },
      };
    }
    if (lang === 'ru') {
      return {
        left: {
          titleLine1: 'Vibe Coding',
          titleLine2: 'быстрый запуск.',
          descLine1: 'От идеи до',
          descLine2: 'живого продукта.',
        },
        right: {
          titleLine1: '15+ реальных',
          titleLine2: 'проектов.',
          descLine1: 'AI, SaaS и Web',
          descLine2: 'экосистемы.',
        },
      };
    }
    return {
      left: {
        titleLine1: 'Vibe Coding',
        titleLine2: 'at full speed.',
        descLine1: 'From raw idea to',
        descLine2: 'shipped product.',
      },
      right: {
        titleLine1: '15+ shipped',
        titleLine2: 'projects.',
        descLine1: 'AI, SaaS & Web',
        descLine2: 'ecosystems.',
      },
    };
  }, [lang]);

  return (
    <section
      id="projects"
      className="rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10 px-4 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-28 pb-24 [overflow-x:clip]"
      style={{ backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)' }}
    >
      {/* Ambient Radial Studio Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-[780px] h-[420px] rounded-full blur-[130px] opacity-[0.14]"
        style={{ background: 'var(--accent)' }}
      />

      {/* Section Header */}
      <FadeIn delay={0} y={40}>
        <p
          data-lw="word"
          className="text-center text-[11px] uppercase tracking-[0.28em] mb-3"
          style={{ color: 'var(--text-muted)' }}
        >
          {t.projects.eyebrow}
        </p>
        <h2
          data-lw="char"
          className="hero-heading-adaptive font-black uppercase text-center leading-none tracking-tight mb-10 sm:mb-12"
          style={{ fontSize: 'clamp(3rem, 11vw, 150px)' }}
        >
          {t.projects.heading}
        </h2>
      </FadeIn>

      {/* Scroll-pinned stage: shader wireframe -> screenshot, 4 projects */}
      <ProjectPinStage items={PINNED} openLabel={t.projects.openProject} />

      {/* 3 Glassmorphism Folders containing the remaining 11 projects */}
      <div className="mt-10 sm:mt-14 mx-auto max-w-[1180px]">
        <div className="grid grid-cols-1 items-end justify-items-center gap-x-10 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
          {folders.map((folder) => (
            <GlassFolder
              key={`${folder.id}-${lang}`}
              label={folder.title}
              meta={countLabel(folder.items.length)}
              tone={folder.tone}
              art={folder.art}
              seed={folder.seed}
              action={folder.action}
              onAction={folder.action === 'add' ? (_isOpen, toggleOpen) => toggleOpen() : undefined}
              labelPlacement={folder.labelPlacement}
              appearDelay={folder.appearDelay}
              files={toFolderFiles(folder.items)}
              menu={
                folder.action === 'more'
                  ? folder.items.map((item) => ({
                      label: item.name,
                      onSelect: () => window.open(item.liveUrl, '_blank', 'noopener,noreferrer'),
                    }))
                  : undefined
              }
              width={320}
            />
          ))}
        </div>
      </div>

      {/* Minimal Orbit Showcase: person + orbiting 3D cards + 2 connected side cards */}
      <div className="mt-10 sm:mt-14 -mx-4 sm:-mx-8 md:-mx-10 -mb-24">
        <OrbitHero
          personImage={assetPath('/images/akobir-orbit.webp')}
          personAlt="Akobir Qo'chqorov"
          leftCard={orbitCards.left}
          rightCard={orbitCards.right}
        />
      </div>
    </section>
  );
}
