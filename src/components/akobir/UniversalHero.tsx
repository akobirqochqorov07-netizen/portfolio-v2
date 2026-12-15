'use client';

import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { FadeIn } from '@/components/jack/FadeIn';
import { OWNER } from '@/data/akobirPortfolio';

export function UniversalHero({ onOpenContact }: { onOpenContact: () => void }) {
  return (
    <section
      id="home"
      className="h-screen min-h-[700px] flex flex-col justify-between relative text-[#111111] pt-24 sm:pt-28"
      style={{
        overflowX: 'clip',
        background: 'radial-gradient(circle at 50% 45%, #F7F7F7 0%, #E7E7E7 100%)',
      }}
    >
      {/* Subtle Thin Architectural Circle Ring behind Portrait */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden z-0">
        <div className="w-[72vw] sm:w-[56vw] md:w-[46vw] lg:w-[42vw] aspect-square rounded-full border border-black/[0.09] translate-y-6" />
      </div>

      {/* Massive Edge-to-Edge Stacked Heading */}
      <div className="overflow-hidden px-3 sm:px-6 md:px-8 relative z-0 mt-1 sm:mt-2">
        <FadeIn delay={0.08} y={32}>
          <h1 className="font-black uppercase tracking-[-0.03em] leading-[0.86] text-center select-none w-full">
            <span className="block text-[#111111] text-[13.5vw] sm:text-[13.2vw] md:text-[12.8vw] lg:text-[12.6vw] whitespace-nowrap">
              EXPLORE MY
            </span>
            <span
              className="block text-[15vw] sm:text-[14.8vw] md:text-[14.5vw] lg:text-[14.2vw] whitespace-nowrap"
              style={{
                background: 'linear-gradient(180deg, #4A4A4A 0%, #D2D2D2 100%)',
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

      {/* Centered Fixed High-Res B&W Portrait overlapping bottom of EXPLORE MY & PORTFOLIO */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[330px] sm:w-[430px] md:w-[510px] lg:w-[590px] bottom-0 pointer-events-none">
        <FadeIn delay={0.22} y={24}>
          <img
            src={OWNER.portrait3DUrl}
            alt="Akobir Qo'chqorov Portrait"
            className="w-full h-auto object-contain select-none"
            draggable={false}
          />
        </FadeIn>
      </div>

      {/* Bottom & Mid-Flanking Editorial Elements */}
      <div className="relative z-20 mt-auto px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 flex justify-between items-end">
        {/* Left Column */}
        <FadeIn delay={0.28} y={16}>
          <div className="flex flex-col gap-10 sm:gap-14">
            {/* Role with vertical hairline & dot */}
            <div className="flex items-center gap-3">
              <div className="relative flex flex-col items-center">
                <span className="w-[1px] h-12 sm:h-14 bg-black/25 block" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#111111] absolute top-1/2 -translate-y-1/2" />
              </div>
              <p className="text-[10px] sm:text-xs font-medium uppercase tracking-[0.2em] leading-relaxed text-[#111111]/85">
                BUSINESS ANALYST
                <br />
                &amp; VIBE CODER
              </p>
            </div>

            {/* Scroll Down circular button + line */}
            <a
              href="#about"
              aria-label="Scroll to About"
              className="group inline-flex items-center gap-3.5 text-[#111111]"
            >
              <span className="w-10 h-10 rounded-full border border-black/25 bg-white/50 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 group-hover:border-black transition-all">
                <ArrowDown className="w-4 h-4" />
              </span>
              <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-[#111111]/80">
                SCROLL DOWN
              </span>
              <span className="hidden sm:block w-20 md:w-28 h-[1px] bg-black/25" />
            </a>
          </div>
        </FadeIn>

        {/* Right Column */}
        <FadeIn delay={0.34} y={16}>
          <div className="flex flex-col items-end gap-8 sm:gap-12 text-right">
            <div className="text-[10px] sm:text-xs font-medium uppercase tracking-[0.18em] leading-relaxed text-[#111111]/80 max-w-[200px] sm:max-w-[270px]">
              <p>CRAFTING HIGH-IMPACT DIGITAL</p>
              <p>PRODUCTS THAT STAND OUT FROM</p>
              <div className="flex items-center justify-end gap-2.5 mt-0.5">
                <span className="hidden sm:inline-block w-10 h-[1px] bg-black/25" />
                <span>THE CROWD.</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-3 rounded-full bg-[#121212] text-white px-6 py-3 sm:px-8 sm:py-3.5 text-xs font-semibold uppercase tracking-[0.2em] border border-white/15 shadow-[0_10px_28px_rgba(0,0,0,0.22)] hover:scale-105 active:scale-95 transition-transform cursor-pointer"
            >
              <span>CONTACT ME</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
