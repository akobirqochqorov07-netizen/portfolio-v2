'use client';

import React from 'react';
import { ArrowDownRight } from 'lucide-react';
import { FadeIn } from '@/components/jack/FadeIn';
import { ContactButton } from '@/components/jack/Buttons';
import { OWNER } from '@/data/akobirPortfolio';

export function UniversalHero({ onOpenContact }: { onOpenContact: () => void }) {
  return (
    <section
      id="home"
      className="h-screen min-h-[700px] flex flex-col justify-between relative bg-[#FAFAFA] text-[#111111] pt-24 sm:pt-28"
      style={{ overflowX: 'clip' }}
    >
      {/* Massive Editorial Stacked Heading (kshitijdinni.me style) */}
      <div className="overflow-hidden px-4 md:px-10 relative z-0 mt-1 sm:mt-3">
        <FadeIn delay={0.1} y={40}>
          <h1 className="font-black uppercase tracking-tight leading-[0.85] text-center select-none">
            <span className="block text-[#121212] text-[12.5vw] sm:text-[11.5vw] md:text-[10.5vw] lg:text-[9.8vw]">
              EXPLORE MY
            </span>
            <span
              className="block text-[13vw] sm:text-[12vw] md:text-[11.2vw] lg:text-[10.5vw]"
              style={{
                background: 'linear-gradient(180deg, #1A1A1A 0%, #E5E5E5 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              PORTFOLIO
            </span>
          </h1>
        </FadeIn>
      </div>

      {/* Centered Fixed B&W Portrait (larger, rock-solid position) */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[320px] sm:w-[410px] md:w-[490px] lg:w-[560px] bottom-0 pointer-events-none">
        <FadeIn delay={0.25} y={24}>
          <div className="relative">
            <img
              src={OWNER.portrait3DUrl}
              alt="Akobir Qo'chqorov Portrait"
              className="w-full h-auto object-contain select-none"
              draggable={false}
              style={{
                maskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
              }}
            />
          </div>
        </FadeIn>
      </div>

      {/* Bottom Flanking Columns */}
      <div className="flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 relative z-20 mt-auto">
        <FadeIn delay={0.3} y={20}>
          <div className="flex flex-col gap-3">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#111111]/80">
              BUSINESS ANALYST &amp; VIBE CODER · TASHKENT
            </p>
            <a
              href="#about"
              aria-label="Scroll to About"
              className="w-11 h-11 rounded-full border border-[#111111]/30 flex items-center justify-center text-[#111111] hover:scale-110 hover:border-[#111111] transition-all bg-white/60 backdrop-blur-sm"
            >
              <ArrowDownRight className="w-4 h-4" />
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.4} y={20}>
          <div className="flex flex-col items-end gap-3 text-right">
            <p
              className="text-[#111111]/80 font-medium uppercase tracking-wide leading-snug max-w-[180px] sm:max-w-[260px] md:max-w-[300px]"
              style={{ fontSize: 'clamp(0.7rem, 1.1vw, 0.95rem)' }}
            >
              CRAFTING HIGH-IMPACT DIGITAL PRODUCTS THAT STAND OUT FROM THE CROWD.
            </p>
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#111111]/70">
                <a href="#services" className="hover:text-[#111111] transition-colors">
                  BUSINESS ANALYSIS
                </a>
                <span>•</span>
                <a href="#experience" className="hover:text-[#111111] transition-colors">
                  VIBE CODING
                </a>
              </div>
              <ContactButton onClick={onOpenContact} />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
