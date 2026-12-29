'use client';

import React from 'react';
import { MapPin } from 'lucide-react';
import { FadeIn } from '@/components/jack/FadeIn';
import { AnimatedText } from '@/components/jack/AnimatedText';
import { ContactButton } from '@/components/jack/Buttons';
import { OWNER } from '@/data/akobirPortfolio';
import { useAkobirLang } from '@/context/AkobirLangContext';

export function UniversalAbout({ onOpenContact }: { onOpenContact: () => void }) {
  const { t } = useAkobirLang();
  return (
    <section
      id="about-details"
      className="min-h-screen relative flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-24"
      style={{ backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)' }}
    >
      {/* 4 Corner 3D Icons */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute top-[6%] sm:top-[7%] left-[2%] sm:left-[6%] md:left-[8%] lg:left-[10%] pointer-events-none z-10"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
          alt="3D Moon Icon"
          loading="lazy"
          decoding="async"
          className="w-[100px] sm:w-[150px] md:w-[200px] h-auto object-contain opacity-90"
        />
      </FadeIn>

      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute bottom-[7%] sm:bottom-[8%] left-[3%] sm:left-[7%] md:left-[9%] lg:left-[11%] pointer-events-none z-10"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
          alt="3D Smiley Object"
          loading="lazy"
          decoding="async"
          className="w-[90px] sm:w-[130px] md:w-[170px] h-auto object-contain opacity-90"
        />
      </FadeIn>

      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="absolute top-[6%] sm:top-[7%] right-[2%] sm:right-[6%] md:right-[8%] lg:right-[10%] pointer-events-none z-10"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
          alt="3D Lego Icon"
          loading="lazy"
          decoding="async"
          className="w-[100px] sm:w-[150px] md:w-[200px] h-auto object-contain opacity-90"
        />
      </FadeIn>

      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="absolute bottom-[7%] sm:bottom-[8%] right-[3%] sm:right-[7%] md:right-[9%] lg:right-[11%] pointer-events-none z-10"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
          alt="3D Cursor Group"
          loading="lazy"
          decoding="async"
          className="w-[110px] sm:w-[160px] md:w-[210px] h-auto object-contain opacity-90"
        />
      </FadeIn>

      {/* Center Content */}
      <div className="relative z-20 flex flex-col items-center max-w-3xl mx-auto">
        <FadeIn delay={0} y={20}>
          <a
            href={OWNER.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] mb-6 hover:scale-105 transition-transform"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
            }}
          >
            <MapPin className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
            <span>
              {OWNER.location} · {OWNER.coordinates}
            </span>
          </a>
        </FadeIn>

        <FadeIn delay={0.05} y={40}>
          <h2
            data-lw="char"
            className="hero-heading-adaptive font-black uppercase leading-none tracking-tight text-center mb-10 sm:mb-12"
            style={{ fontSize: 'clamp(3rem, 11vw, 145px)' }}
          >
            {t.aboutDetails.heading}
          </h2>
        </FadeIn>

        <AnimatedText
          text={t.aboutDetails.bio}
          className="font-medium text-center leading-relaxed max-w-[600px]"
          style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)', color: 'var(--text-primary)' }}
        />

        {/* Philosophy Pillars */}
        <FadeIn delay={0.2} y={20} className="w-full mt-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div
              className="rounded-3xl border p-6"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-card-strong)',
              }}
            >
              <p
                data-lw="word"
                className="text-[11px] uppercase tracking-[0.2em] font-semibold mb-2"
                style={{ color: 'var(--accent-text)' }}
              >
                {t.aboutDetails.pillar1Tag}
              </p>
              <h3
                data-lw="word"
                className="text-lg font-bold uppercase"
                style={{ color: 'var(--text-primary)' }}
              >
                {t.aboutDetails.pillar1Title}
              </h3>
              <p
                data-lw="word"
                className="text-sm font-light mt-2 leading-relaxed"
                style={{ color: 'var(--text-muted)' }}
              >
                {t.aboutDetails.pillar1Desc}
              </p>
            </div>
            <div
              className="rounded-3xl border p-6"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-card-strong)',
              }}
            >
              <p
                data-lw="word"
                className="text-[11px] uppercase tracking-[0.2em] font-semibold mb-2"
                style={{ color: 'var(--accent-text)' }}
              >
                {t.aboutDetails.pillar2Tag}
              </p>
              <h3
                data-lw="word"
                className="text-lg font-bold uppercase"
                style={{ color: 'var(--text-primary)' }}
              >
                {t.aboutDetails.pillar2Title}
              </h3>
              <p
                data-lw="word"
                className="text-sm font-light mt-2 leading-relaxed"
                style={{ color: 'var(--text-muted)' }}
              >
                {t.aboutDetails.pillar2Desc}
              </p>
            </div>
          </div>
        </FadeIn>

        <div className="mt-12 sm:mt-16">
          <ContactButton onClick={onOpenContact} label={t.hero.contactMe} />
        </div>
      </div>
    </section>
  );
}
