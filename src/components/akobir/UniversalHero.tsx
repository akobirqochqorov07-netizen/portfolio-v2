'use client';

import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { FadeIn } from '@/components/jack/FadeIn';
import { OWNER } from '@/data/akobirPortfolio';

export function UniversalHero({ onOpenContact }: { onOpenContact: () => void }) {
  return (
    <section
      id="home"
      className="h-screen min-h-[700px] flex flex-col justify-between relative text-[#111111] pt-20 sm:pt-24"
      style={{
        overflowX: 'clip',
        background: 'radial-gradient(circle at 50% 45%, #F8F8F8 0%, #E5E5E5 100%)',
      }}
    >
      {/* Large Subtle Thin Architectural Circle Ring behind Portrait */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden z-0">
        <div className="w-[92vw] sm:w-[74vw] md:w-[64vw] lg:w-[56vw] aspect-square rounded-full border border-black/[0.1] translate-y-10" />
      </div>

      {/* Massive Edge-to-Edge Stacked Heading */}
      <div className="overflow-hidden px-3 sm:px-5 md:px-7 relative z-0 mt-0">
        <FadeIn delay={0.08} y={24}>
          <h1 className="font-black uppercase tracking-[-0.04em] leading-[0.82] text-center select-none w-full">
            <span className="block text-[#111111] text-[13.8vw] sm:text-[13.5vw] md:text-[13.2vw] lg:text-[13vw] whitespace-nowrap scale-x-[1.04]">
              EXPLORE MY
            </span>
            <span
              className="block text-[15.4vw] sm:text-[15.2vw] md:text-[15vw] lg:text-[14.8vw] whitespace-nowrap scale-x-[1.04]"
              style={{
                background: 'linear-gradient(180deg, #4A4A4A 0%, #CFCFCF 100%)',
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

      {/* Centered Fixed High-Res B&W Portrait — tall enough so hood overlaps EXPLORE MY */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 bottom-0 pointer-events-none flex justify-center w-full">
        <FadeIn delay={0.22} y={20} className="flex justify-center">
          <img
            src={OWNER.portrait3DUrl}
            alt="Akobir Qo'chqorov Portrait"
            className="h-[62vh] sm:h-[70vh] md:h-[75vh] lg:h-[77vh] w-auto max-w-none object-contain select-none"
            draggable={false}
          />
        </FadeIn>
      </div>

      {/* Bottom & Mid-Flanking Editorial Elements */}
      <div className="relative z-20 mt-auto px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 flex justify-between items-end">
        {/* Left Column */}
        <FadeIn delay={0.28} y={16}>
          <div className="flex flex-col gap-10 sm:gap-14">
            <div className="flex items-center gap-3">
              <div className="relative flex flex-col items-center">
                <span className="w-[1px] h-12 sm:h-16 bg-black/25 block" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#111111] absolute top-1/2 -translate-y-1/2" />
              </div>
              <p className="text-[10px] sm:text-xs font-medium uppercase tracking-[0.2em] leading-relaxed text-[#111111]/85">
                BUSINESS ANALYST
                <br />
                &amp; VIBE CODER
              </p>
            </div>

            <a
              href="#about"
              aria-label="Scroll to About"
              className="group inline-flex items-center gap-3.5 text-[#111111]"
            >
              <span className="w-10 h-10 rounded-full border border-black/25 bg-white/60 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 group-hover:border-black transition-all">
                <ArrowDown className="w-4 h-4" />
              </span>
              <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-[#111111]/80">
                SCROLL DOWN
              </span>
              <span className="hidden sm:block w-24 md:w-32 h-[1px] bg-black/25" />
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
                <span className="hidden sm:inline-block w-12 h-[1px] bg-black/25" />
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
