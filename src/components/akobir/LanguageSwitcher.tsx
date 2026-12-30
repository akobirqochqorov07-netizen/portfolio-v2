'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useAkobirLang, type AkobirLang } from '@/context/AkobirLangContext';
import { LiquidMetalFrame } from '@/components/ui/liquid-metal-button';

const LANGS: AkobirLang[] = ['uz', 'ru', 'en'];

export function LanguageSwitcher({ onLightSurface }: { onLightSurface: boolean }) {
  const { lang, switchLanguage } = useAkobirLang();

  return (
    <LiquidMetalFrame onLightSurface={onLightSurface} className="pointer-events-auto shrink-0">
      <div
        className="inline-flex items-center gap-0.5 rounded-full h-11 md:h-9 px-1 transition-all shrink-0"
        role="group"
        aria-label="Language switcher"
      >
      {LANGS.map((code) => {
        const isActive = lang === code;
        return (
          <button
            key={code}
            type="button"
            data-lang-btn={code}
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              switchLanguage(code, r.left + r.width / 2, r.top + r.height / 2);
            }}
            aria-pressed={isActive}
            className={`relative px-2.5 h-11 md:h-7 min-w-[36px] md:min-w-0 rounded-full text-[11px] md:text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
              isActive
                ? 'on text-white'
                : onLightSurface
                  ? 'text-[#111214]/65 hover:text-[#111214]'
                  : 'text-white/65 hover:text-white'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="akobir-lang-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-[#111214] border border-white/15 shadow-sm"
              />
            )}
            <span className="relative z-10">{code.toUpperCase()}</span>
          </button>
        );
      })}
      </div>
    </LiquidMetalFrame>
  );
}
