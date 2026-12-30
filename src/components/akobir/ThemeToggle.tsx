'use client';

import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { runInkThemeTransition, scheduleFieldPrecompute } from '@/lib/inkThemeTransition';
import { LiquidMetalFrame } from '@/components/ui/liquid-metal-button';

export function ThemeToggle({ onLightSurface }: { onLightSurface: boolean }) {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem('akobir-theme');
    } catch {
      saved = null;
    }
    const shouldBeDark = saved ? saved === 'dark' : true;
    document.body.classList.toggle('dark', shouldBeDark);
    setIsDark(shouldBeDark);

    const cleanup = scheduleFieldPrecompute();
    return cleanup;
  }, []);

  const handleToggle = (nextDark: boolean, e: React.MouseEvent<HTMLButtonElement>) => {
    if (nextDark === isDark) return;
    setIsDark(nextDark);
    runInkThemeTransition(nextDark, { clientX: e.clientX, clientY: e.clientY });
  };

  return (
    <LiquidMetalFrame onLightSurface={onLightSurface} className="pointer-events-auto shrink-0">
      {/* Mobile: single compact toggle button so header never overflows */}
      <button
        type="button"
        onClick={(e) => handleToggle(!isDark, e)}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        className="md:hidden w-11 h-11 rounded-full flex items-center justify-center cursor-pointer transition-colors"
        style={{ color: isDark ? '#C8FF00' : '#FFFFFF' }}
      >
        {isDark ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
      </button>

      {/* Desktop: 2-button pill */}
      <div
        className="hidden md:inline-flex items-center gap-1 rounded-full h-9 px-1.5 transition-all shrink-0"
        role="group"
        aria-label="Theme switcher"
      >
      <button
        type="button"
        data-theme-btn="light"
        onClick={(e) => handleToggle(false, e)}
        aria-label="Light mode"
        title="Light Mode"
        className={`w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer ${
          !isDark
            ? 'on bg-[#111214] text-[#C8FF00] shadow-sm'
            : onLightSurface
              ? 'text-[#111214]/60 hover:text-[#111214]'
              : 'text-white/60 hover:text-white'
        }`}
      >
        <Sun className="w-3.5 h-3.5" />
      </button>

      <button
        type="button"
        data-theme-btn="dark"
        onClick={(e) => handleToggle(true, e)}
        aria-label="Dark mode"
        title="Dark Mode"
        className={`w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer ${
          isDark
            ? 'on bg-[#C8FF00] text-[#07080A] shadow-[0_0_12px_rgba(200,255,0,0.45)]'
            : onLightSurface
              ? 'text-[#111214]/60 hover:text-[#111214]'
              : 'text-white/60 hover:text-white'
        }`}
      >
        <Moon className="w-3.5 h-3.5" />
      </button>
      </div>
    </LiquidMetalFrame>
  );
}
