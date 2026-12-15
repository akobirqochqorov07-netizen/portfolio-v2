'use client';

import React, { useState } from 'react';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { FadeIn } from '@/components/jack/FadeIn';
import { SERVICES } from '@/data/akobirPortfolio';

export function UniversalServices({
  onInquire,
}: {
  onInquire: (serviceName: string) => void;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="services"
      className="bg-[#FFFFFF] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <p className="text-center text-[11px] uppercase tracking-[0.28em] text-[#0C0C0C]/50 mb-3">
          WHAT I DO · HYBRID VALUE
        </p>
        <h2
          className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-14 sm:mb-20"
          style={{ fontSize: 'clamp(3rem, 11vw, 150px)' }}
        >
          SERVICES
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto flex flex-col gap-4">
        {SERVICES.map((service, i) => {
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
                  <div className="px-6 sm:px-10 pb-8 pt-2 border-t border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="max-w-2xl">
                      <p className="text-sm sm:text-base text-[#D7E2EA]/80 font-light leading-relaxed">
                        {service.description}
                      </p>
                      <div className="mt-5">
                        <p className="text-[11px] uppercase tracking-[0.2em] text-white/45 mb-2.5">
                          DELIVERABLES:
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {service.deliverables.map((del) => (
                            <span
                              key={del}
                              className="text-xs uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 text-[#D7E2EA]"
                            >
                              {del}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onInquire(service.name)}
                      className="inline-flex items-center gap-2 rounded-full bg-white text-[#0C0C0C] px-6 py-3 text-xs font-bold uppercase tracking-widest hover:scale-105 transition-transform shrink-0 cursor-pointer"
                    >
                      <span>INQUIRE</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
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
