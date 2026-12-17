'use client';

import React, { useState } from 'react';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { FadeIn } from '@/components/jack/FadeIn';
import { useAkobirLang } from '@/context/AkobirLangContext';

export function UniversalServices({
  onInquire,
}: {
  onInquire: (serviceName: string) => void;
}) {
  const { t } = useAkobirLang();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="services"
      className="bg-[#FFFFFF] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <p
          data-lw="word"
          className="text-center text-[11px] uppercase tracking-[0.28em] text-[#0C0C0C]/50 mb-3"
        >
          {t.services.eyebrow}
        </p>
        <h2
          data-lw="char"
          className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-14 sm:mb-20"
          style={{ fontSize: 'clamp(3rem, 11vw, 150px)' }}
        >
          {t.services.heading}
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto flex flex-col gap-4">
        {t.servicesList.map((service, i) => {
          const isOpen = openIdx === i;
          return (
            <FadeIn key={service.num} delay={i * 0.08} y={24}>
              <div
                className={`rounded-[32px] sm:rounded-[44px] border transition-colors duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-[#0C0C0C] text-white border-[#0C0C0C]'
                    : 'bg-[#FAFAFA] text-[#0C0C0C] border-black/15 hover:border-black/40'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 sm:px-10 py-6 sm:py-8 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-5 sm:gap-10">
                    <span
                      className={`font-black leading-none shrink-0 ${
                        isOpen ? 'text-white' : 'text-[#0C0C0C]'
                      }`}
                      style={{ fontSize: 'clamp(2.2rem, 6vw, 72px)' }}
                    >
                      {service.num}
                    </span>
                    <div>
                      <h3
                        className="font-bold uppercase tracking-wide"
                        style={{ fontSize: 'clamp(1rem, 2.1vw, 1.85rem)' }}
                      >
                        {service.name}
                      </h3>
                      {!isOpen && (
                        <p className="text-xs sm:text-sm text-[#0C0C0C]/60 line-clamp-1 mt-1 font-light">
                          {service.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <span
                    className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? 'border-white/25 rotate-180 text-white'
                        : 'border-black/20 text-[#0C0C0C]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 sm:px-10 pb-8 pt-4 border-t border-white/10">
                    <p className="text-sm sm:text-base text-[#D7E2EA]/85 font-light leading-relaxed max-w-3xl">
                      {service.description}
                    </p>

                    {/* Clean 2-column editorial list (no pill clutter) */}
                    <div className="mt-6 pt-5 border-t border-white/10">
                      <p className="text-[10px] uppercase tracking-[0.24em] text-white/45 font-semibold mb-4">
                        {t.services.deliverables}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
                        {service.deliverables.map((item, idx) => (
                          <div
                            key={item}
                            className="flex items-center gap-3 py-1.5 border-b border-white/[0.08]"
                          >
                            <span className="text-[10px] font-mono text-[#C8FF00] font-bold">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="text-xs sm:text-sm text-white/90 font-normal">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.22em] text-white/40 block">
                          {t.services.examplesLabel}
                        </span>
                        <span className="text-xs sm:text-sm text-white/75 font-light mt-0.5 block">
                          {service.examples}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onInquire(service.name)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#C8FF00] text-[#07080A] px-6 py-3 text-xs font-bold uppercase tracking-widest hover:scale-105 transition-transform shrink-0 cursor-pointer self-start sm:self-auto"
                      >
                        <span data-lw="char">{t.services.inquire}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}
