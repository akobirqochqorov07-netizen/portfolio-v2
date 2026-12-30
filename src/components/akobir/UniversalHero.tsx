'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { OWNER } from '@/data/akobirPortfolio';
import { useAkobirLang } from '@/context/AkobirLangContext';
import { LiquidMetalButton } from '@/components/ui/liquid-metal-button';

const ALCHE_EASE = [0.53, 0.25, 0.3, 0.99] as const;

export function UniversalHero({ onOpenContact }: { onOpenContact: () => void }) {
  const { t, lang } = useAkobirLang();
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const win = window as unknown as { __akobirIntroRevealed?: boolean };
    if (win.__akobirIntroRevealed) {
      setRevealed(true);
    }
    const onReveal = () => setRevealed(true);
    window.addEventListener('akobir:intro-reveal', onReveal);
    const fallback = window.setTimeout(() => setRevealed(true), 4200);
    return () => {
      window.removeEventListener('akobir:intro-reveal', onReveal);
      window.clearTimeout(fallback);
    };
  }, []);

  // Keep consistent visual width & height across EN / UZ / RU
  const line2Size =
    lang === 'uz'
      ? 'text-[13.5vw] sm:text-[13.2vw] md:text-[13vw] lg:text-[12.8vw]'
      : lang === 'ru'
        ? 'text-[13.2vw] sm:text-[13vw] md:text-[12.8vw] lg:text-[12.6vw]'
        : 'text-[15.4vw] sm:text-[15.2vw] md:text-[15vw] lg:text-[14.8vw]';

  return (
    <section
      id="home"
      className="h-[100svh] md:h-screen min-h-[640px] md:min-h-[700px] flex flex-col justify-between relative pt-28 sm:pt-28 md:pt-24"
      style={{
        overflowX: 'clip',
        background: 'var(--hero-bg)',
        color: 'var(--text-primary)',
      }}
    >
      {/* Large Subtle Thin Architectural Circle Ring behind Portrait */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden z-0">
        <div
          data-hero-circle
          className="w-[92vw] sm:w-[74vw] md:w-[64vw] lg:w-[56vw] aspect-square rounded-full border translate-y-10"
          style={{ borderColor: 'var(--border-subtle)' }}
        />
      </div>

      {/* Massive Edge-to-Edge Stacked Heading — slides up from yPercent 110% inside masks */}
      <div className="px-3 sm:px-5 md:px-7 relative z-0 mt-0">
        <h1 className="font-black uppercase tracking-[-0.04em] leading-[0.84] text-center select-none w-full">
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: '110%' }}
              animate={revealed ? { y: '0%' } : { y: '110%' }}
              transition={{ duration: 1.1, ease: ALCHE_EASE, delay: 0 }}
              data-lw="char"
              className="block text-[13.8vw] sm:text-[13.5vw] md:text-[13.2vw] lg:text-[13vw] whitespace-nowrap scale-x-[1.04]"
              style={{ color: 'var(--text-primary)' }}
            >
              {t.hero.line1}
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: '110%' }}
              animate={revealed ? { y: '0%' } : { y: '110%' }}
              transition={{ duration: 1.1, ease: ALCHE_EASE, delay: 0.08 }}
              data-lw="char"
              data-lw-gradient="hero-heading-adaptive"
              className={`hero-heading-adaptive block ${line2Size} whitespace-nowrap scale-x-[1.04]`}
            >
              {t.hero.line2}
            </motion.span>
          </span>
        </h1>
      </div>

      {/* Centered Fixed High-Res B&W Portrait — stays in front of the hero title (z-10) */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 bottom-0 pointer-events-none flex justify-center w-full">
        <motion.div
          initial={{ scale: 1.06, opacity: 0 }}
          animate={revealed ? { scale: 1, opacity: 1 } : { scale: 1.06, opacity: 0 }}
          transition={{ duration: 1.1, ease: ALCHE_EASE, delay: 0.05 }}
          className="flex justify-center"
        >
          <img
            src={OWNER.portrait3DUrl}
            alt="Akobir Qo'chqorov Portrait"
            className="h-[62vh] sm:h-[70vh] md:h-[75vh] lg:h-[77vh] w-auto max-w-none object-contain select-none"
            draggable={false}
          />
        </motion.div>
      </div>

      {/* Mobile readability gradient over lower portrait */}
      <div
        aria-hidden
        className="md:hidden pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-[44%] bg-gradient-to-t from-black/95 via-black/70 to-transparent"
      />

      {/* Bottom & Mid-Flanking Editorial Elements */}
      <div className="relative z-20 mt-auto px-5 md:px-10 pb-6 sm:pb-8 md:pb-10 flex flex-col gap-4 md:flex-row md:justify-between md:items-end">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 1.0, ease: ALCHE_EASE, delay: 0.16 }}
          className="w-full md:w-auto"
        >
          <div className="flex flex-col gap-3 md:gap-14">
            <div className="flex items-center gap-3">
              <div className="relative flex flex-col items-center">
                <span
                  className="w-[1px] h-10 sm:h-16 block"
                  style={{ backgroundColor: 'var(--border-subtle)' }}
                />
                <span
                  className="w-1.5 h-1.5 rounded-full absolute top-1/2 -translate-y-1/2"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
              </div>
              <p
                className="text-xs font-medium uppercase tracking-[0.06em] md:tracking-[0.2em] leading-relaxed"
                style={{ color: 'var(--text-primary)' }}
              >
                <span data-lw="word">{t.hero.roleLine1}</span>
                <br />
                <span data-lw="word">{t.hero.roleLine2}</span>
              </p>
            </div>

            <a
              href="#about"
              aria-label={t.hero.scrollDown}
              className="hidden md:inline-flex group items-center gap-3.5"
              style={{ color: 'var(--text-primary)' }}
            >
              <span
                className="w-10 h-10 rounded-full border flex items-center justify-center group-hover:scale-110 transition-all"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-card)',
                }}
              >
                <ArrowDown className="w-4 h-4" />
              </span>
              <span
                data-lw="char"
                className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em]"
                style={{ color: 'var(--text-muted)' }}
              >
                {t.hero.scrollDown}
              </span>
              <span
                className="hidden sm:block w-24 md:w-32 h-[1px]"
                style={{ backgroundColor: 'var(--border-subtle)' }}
              />
            </a>
          </div>
        </motion.div>

        {/* Right Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 1.0, ease: ALCHE_EASE, delay: 0.22 }}
          className="w-full md:w-auto"
        >
          <div className="flex flex-col items-start md:items-end gap-4 md:gap-12 text-left md:text-right">
            <p
              data-lw="word"
              className="text-xs font-medium uppercase tracking-[0.05em] md:tracking-[0.18em] leading-relaxed max-w-none md:max-w-[270px]"
              style={{ color: 'rgba(255,255,255,0.88)' }}
            >
              {t.hero.tagline}
            </p>

            <div className="flex w-full md:w-auto items-center justify-between md:justify-end gap-3">
              <a
                href="#about"
                aria-label={t.hero.scrollDown}
                className="md:hidden inline-flex min-h-[44px] items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.08em]"
                style={{ color: '#FFFFFF' }}
              >
                <span className="w-11 h-11 rounded-full border border-white/25 bg-black/50 flex items-center justify-center">
                  <ArrowDown className="w-4 h-4" />
                </span>
                <span>{t.hero.scrollDown}</span>
              </a>

              <LiquidMetalButton
                label={t.hero.contactMe}
                onClick={onOpenContact}
                icon={<ArrowUpRight className="w-4 h-4 shrink-0" />}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
