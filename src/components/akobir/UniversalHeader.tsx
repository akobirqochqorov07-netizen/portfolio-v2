'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Menu, X } from 'lucide-react';
import { OWNER } from '@/data/akobirPortfolio';
import { ThemeToggle } from './ThemeToggle';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useAkobirLang } from '@/context/AkobirLangContext';

function GithubIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function InstagramIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const NAV_ITEMS = [
  { key: 'home' as const, href: '#home' },
  { key: 'about' as const, href: '#about' },
  { key: 'experience' as const, href: '#experience' },
  { key: 'services' as const, href: '#services' },
  { key: 'projects' as const, href: '#projects' },
];

export function UniversalHeader({ onOpenContact }: { onOpenContact: () => void }) {
  const { t } = useAkobirLang();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [onLightHero, setOnLightHero] = useState(true);
  const [activeNav, setActiveNav] = useState('#home');
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const onReveal = () => setRevealed(true);
    window.addEventListener('akobir:intro-reveal', onReveal);
    const fallback = window.setTimeout(() => setRevealed(true), 4200);

    let rafId = 0;
    let lastDark = !onLightHero;
    let lastNav = '#home';

    const checkSurface = () => {
      rafId = 0;
      const bodyIsDark = document.body.classList.contains('dark');
      if (bodyIsDark !== lastDark) {
        lastDark = bodyIsDark;
        setOnLightHero(!bodyIsDark);
      }

      const ids = ['#projects', '#services', '#experience', '#about', '#home'];
      const probe = window.scrollY + window.innerHeight * 0.35;
      for (const id of ids) {
        const el = document.getElementById(id.slice(1));
        if (el && probe >= el.offsetTop) {
          if (id !== lastNav) {
            lastNav = id;
            setActiveNav(id);
          }
          break;
        }
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(checkSurface);
      }
    };

    checkSurface();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('akobir:intro-reveal', onReveal);
      window.clearTimeout(fallback);
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const glassClass = onLightHero ? 'liquid-glass-light' : 'liquid-glass-dark';
  const textClass = onLightHero ? 'text-[#111111]' : 'text-white';
  const mutedTextClass = onLightHero
    ? 'hover:bg-black/5'
    : 'hover:bg-white/10';
  const activePillClass = onLightHero
    ? 'bg-[#111111] text-white font-semibold'
    : 'bg-white text-[#0A0A0A] font-semibold';

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 md:px-10 pt-4 sm:pt-6 pointer-events-none">
        <motion.div
          initial={{ y: -18, opacity: 0 }}
          animate={revealed ? { y: 0, opacity: 1 } : { y: -18, opacity: 0 }}
          transition={{ duration: 1.0, ease: [0.53, 0.25, 0.3, 0.99], delay: 0.12 }}
          className="max-w-7xl mx-auto flex items-center justify-between gap-3"
        >
          {/* Left Wordmark — compact "AKOBIR •" on narrow mobile, full name on sm+ */}
          <a
            href="#home"
            style={{ color: onLightHero ? '#111111' : '#FFFFFF' }}
            className={`${glassClass} pointer-events-auto inline-flex items-center gap-2 rounded-full px-3 sm:px-4 h-10 text-[10px] sm:text-xs font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 transition-all`}
          >
            <span className="sm:hidden">AKOBIR</span>
            <span className="hidden sm:inline">AKOBIR QO&apos;CHQOROV</span>
            <span
              className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{ backgroundColor: 'var(--accent)' }}
            />
          </a>

          {/* Center Floating Pill Nav (Desktop) */}
          <nav
            data-lw-flip
            className={`${glassClass} pointer-events-auto hidden md:flex items-center gap-0.5 lg:gap-1 rounded-full h-10 px-1.5 transition-all shrink-0`}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.href;
              return (
                <a
                  key={item.key}
                  href={item.href}
                  data-lw="char"
                  style={
                    isActive
                      ? { color: onLightHero ? '#FFFFFF' : '#0A0A0A' }
                      : { color: onLightHero ? 'rgba(17,17,17,0.78)' : 'rgba(255,255,255,0.88)' }
                  }
                  className={`px-2.5 lg:px-3.5 py-1.5 rounded-full text-[10px] lg:text-xs tracking-widest uppercase whitespace-nowrap transition-colors ${
                    isActive ? activePillClass : mutedTextClass
                  }`}
                >
                  {t.nav[item.key]}
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Language Switcher + Theme Toggle + Social Pill */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <LanguageSwitcher onLightSurface={onLightHero} />
            <ThemeToggle onLightSurface={onLightHero} />

            <div
              style={{ color: onLightHero ? '#111111' : '#FFFFFF' }}
              className={`${glassClass} pointer-events-auto flex items-center justify-center gap-1 sm:gap-1.5 rounded-full h-10 px-2 md:px-3 transition-all`}
            >
            <a
              href={OWNER.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className={`p-1.5 rounded-full transition-colors hidden md:inline-flex ${mutedTextClass}`}
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={OWNER.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className={`p-1.5 rounded-full transition-colors hidden md:inline-flex ${mutedTextClass}`}
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={OWNER.telegram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className={`p-1.5 rounded-full transition-colors hidden md:inline-flex ${mutedTextClass}`}
            >
              <Send className="w-4 h-4" />
            </a>
            <a
              href={OWNER.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className={`p-1.5 rounded-full transition-colors hidden md:inline-flex ${mutedTextClass}`}
            >
              <InstagramIcon className="w-4 h-4" />
            </a>

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open menu"
                className={`md:hidden p-1.5 ${textClass}`}
              >
                <Menu className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-72 bg-[#0D0D0D] border-l border-white/15 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-8">
                <span className="text-sm font-bold tracking-widest uppercase text-white">
                  AKOBIR •
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close menu"
                  className="p-2 rounded-full border border-white/15 text-[#D7E2EA]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex flex-col gap-3">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.key}
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className="py-2.5 px-4 rounded-xl text-sm uppercase tracking-widest text-[#D7E2EA] hover:bg-white/10 transition-colors"
                  >
                    {t.nav[item.key]}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenContact();
                  }}
                  className="mt-2 py-2.5 px-4 rounded-xl text-sm uppercase tracking-widest bg-white text-[#0C0C0C] font-semibold text-left"
                >
                  {t.hero.contactMe} →
                </button>
              </div>
            </div>

            <div className="border-t border-white/10 pt-4 text-xs text-[#D7E2EA]/60">
              <p className="font-semibold text-[#D7E2EA] uppercase tracking-wider">
                {OWNER.name}
              </p>
              <p className="mt-1">{OWNER.role}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
