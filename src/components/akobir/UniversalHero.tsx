'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { OWNER } from '@/data/akobirPortfolio';

const ALCHE_EASE = [0.53, 0.25, 0.3, 0.99] as const;

export function UniversalHero({ onOpenContact }: { onOpenContact: () => void }) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const onReveal = () => setRevealed(true);
    window.addEventListener('akobir:intro-reveal', onReveal);
    // Safety fallback if loader is not present
    const fallback = window.setTimeout(() => setRevealed(true), 4200);
    return () => {
      window.removeEventListener('akobir:intro-reveal', onReveal);
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <section
      id="home"
      className="h-screen min-h-[700px] flex flex-col justify-between relative pt-20 sm:pt-24"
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
        <h1 className="font-black uppercase tracking-[-0.04em] leading-[0.82] text-center select-none w-full">
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: '110%' }}
              animate={revealed ? { y: '0%' } : { y: '110%' }}
              transition={{ duration: 1.1, ease: ALCHE_EASE, delay: 0 }}
              className="block text-[13.8vw] sm:text-[13.5vw] md:text-[13.2vw] lg:text-[13vw] whitespace-nowrap scale-x-[1.04]"
              style={{ color: 'var(--text-primary)' }}
            >
              EXPLORE MY
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: '110%' }}
              animate={revealed ? { y: '0%' } : { y: '110%' }}
              transition={{ duration: 1.1, ease: ALCHE_EASE, delay: 0.08 }}
              className="hero-heading-adaptive block text-[15.4vw] sm:text-[15.2vw] md:text-[15vw] lg:text-[14.8vw] whitespace-nowrap scale-x-[1.04]"
            >
              PORTFOLIO
            </motion.span>
          </span>
        </h1>
      </div>

      {/* Centered Fixed High-Res B&W Portrait — scales 1.06 -> 1 with opacity 0 -> 1 */}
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

      {/* Bottom & Mid-Flanking Editorial Elements */}
      <div className="relative z-20 mt-auto px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 flex justify-between items-end">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 1.0, ease: ALCHE_EASE, delay: 0.16 }}
        >
          <div className="flex flex-col gap-10 sm:gap-14">
            <div className="flex items-center gap-3">
              <div className="relative flex flex-col items-center">
                <span
                  className="w-[1px] h-12 sm:h-16 block"
                  style={{ backgroundColor: 'var(--border-subtle)' }}
                />
                <span
                  className="w-1.5 h-1.5 rounded-full absolute top-1/2 -translate-y-1/2"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
              </div>
              <p
                className="text-[10px] sm:text-xs font-medium uppercase tracking-[0.2em] leading-relaxed"
                style={{ color: 'var(--text-muted)' }}
              >
                BUSINESS ANALYST
                <br />
                &amp; VIBE CODER
              </p>
            </div>

            <a
              href="#about"
              aria-label="Scroll to About"
              className="group inline-flex items-center gap-3.5"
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
                className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em]"
                style={{ color: 'var(--text-muted)' }}
              >
                SCROLL DOWN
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
        >
          <div className="flex flex-col items-end gap-8 sm:gap-12 text-right">
            <div
              className="text-[10px] sm:text-xs font-medium uppercase tracking-[0.18em] leading-relaxed max-w-[200px] sm:max-w-[270px]"
              style={{ color: 'var(--text-muted)' }}
            >
              <p>CRAFTING HIGH-IMPACT DIGITAL</p>
              <p>PRODUCTS THAT STAND OUT FROM</p>
              <div className="flex items-center justify-end gap-2.5 mt-0.5">
                <span
                  className="hidden sm:inline-block w-12 h-[1px]"
                  style={{ backgroundColor: 'var(--border-subtle)' }}
                />
                <span>THE CROWD.</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-3 rounded-full px-6 py-3 sm:px-8 sm:py-3.5 text-xs font-bold uppercase tracking-[0.2em] shadow-lg hover:scale-105 active:scale-95 transition-transform cursor-pointer"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
                boxShadow: '0 10px 28px var(--accent-glow)',
              }}
            >
              <span>CONTACT ME</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
