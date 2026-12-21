'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Menu, X, Disc3 } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useAkobirLang } from '@/context/AkobirLangContext';

const SECTION_ITEMS = [
  { key: 'home' as const, hash: '#home' },
  { key: 'about' as const, hash: '#about' },
  { key: 'experience' as const, hash: '#experience' },
  { key: 'services' as const, hash: '#services' },
  { key: 'projects' as const, hash: '#projects' },
];

const EXTRA_PAGES = [
  {
    key: 'community' as const,
    slug: 'community',
    labels: { en: 'Community', uz: 'Jamiyat', ru: 'Комьюнити' },
  },
  {
    key: 'certificates' as const,
    slug: 'certificates',
    labels: { en: 'Certificates', uz: 'Sertifikatlar', ru: 'Сертификаты' },
  },
] as const;

export function UniversalHeader({ onOpenContact }: { onOpenContact: () => void }) {
  const { t, lang } = useAkobirLang();
  const pathname = usePathname() || '/';
  const isCommunity = pathname.endsWith('/community') || pathname.endsWith('/community/');
  const isCertificates = pathname.endsWith('/certificates') || pathname.endsWith('/certificates/');
  const isSubpage = isCommunity || isCertificates;

  const cleanPath = pathname.replace(/\/+$/, '');
  const basePath = isSubpage
    ? cleanPath.replace(/\/(community|certificates)$/, '') || '/'
    : cleanPath || '/';

  const homeHref = basePath === '/' ? '/' : basePath;
  const subHref = (slug: string) => (basePath === '/' ? `/${slug}` : `${basePath}/${slug}`);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [onLightHero, setOnLightHero] = useState(true);
  const [activeNav, setActiveNav] = useState('#home');
  const [revealed, setRevealed] = useState(isSubpage);
  const [vibePlaying, setVibePlaying] = useState(false);

  useEffect(() => {
    const onVibeState = (e: Event) => {
      const custom = e as CustomEvent<{ playing?: boolean }>;
      setVibePlaying(Boolean(custom.detail?.playing));
    };
    window.addEventListener('akobir:vibe-state', onVibeState);
    return () => window.removeEventListener('akobir:vibe-state', onVibeState);
  }, []);

  useEffect(() => {
    const win = window as unknown as { __akobirIntroRevealed?: boolean };
    if (isSubpage || win.__akobirIntroRevealed) setRevealed(true);
    const onReveal = () => setRevealed(true);
    window.addEventListener('akobir:intro-reveal', onReveal);
    const fallback = window.setTimeout(() => setRevealed(true), 9000);

    let rafId = 0;
    let lastDark = !onLightHero;
    let lastNav = isCommunity ? 'community' : isCertificates ? 'certificates' : '#home';
    setActiveNav(lastNav);

    const checkSurface = () => {
      rafId = 0;
      const bodyIsDark = document.body.classList.contains('dark');
      if (bodyIsDark !== lastDark) {
        lastDark = bodyIsDark;
        setOnLightHero(!bodyIsDark);
      }

      if (isSubpage) return;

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
  }, [isSubpage, isCommunity, isCertificates]);

  const glassClass = onLightHero ? 'liquid-glass-light' : 'liquid-glass-dark';
  const textClass = onLightHero ? 'text-[#111111]' : 'text-white';
  const mutedTextClass = onLightHero ? 'hover:bg-black/5' : 'hover:bg-white/10';
  const activePillClass = onLightHero
    ? 'bg-[#111111] text-white font-semibold'
    : 'bg-white text-[#0A0A0A] font-semibold';

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 md:px-10 pt-4 sm:pt-6 pointer-events-none">
        <motion.div
          initial={{ y: -18, opacity: 0 }}
          animate={revealed ? { y: 0, opacity: 1 } : { y: -18, opacity: 0 }}
          transition={{ duration: 1.0, ease: [0.53, 0.25, 0.3, 0.99], delay: isSubpage ? 0 : 0.12 }}
          className="max-w-7xl mx-auto flex items-center justify-between gap-2"
        >
          {/* Left Wordmark */}
          <Link
            href={isSubpage ? homeHref : '#home'}
            style={{ color: onLightHero ? '#111111' : '#FFFFFF' }}
            className={`${glassClass} pointer-events-auto inline-flex items-center gap-2 rounded-full px-3 sm:px-4 h-10 text-[10px] sm:text-xs font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 transition-all`}
          >
            <span className="lg:hidden">AKOBIR</span>
            <span className="hidden lg:inline">AKOBIR QO&apos;CHQOROV</span>
            <span
              className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{ backgroundColor: 'var(--accent)' }}
            />
          </Link>

          {/* Center Floating Pill Nav (Desktop) */}
          <nav
            data-lw-flip
            className={`${glassClass} pointer-events-auto hidden md:flex items-center gap-0.5 rounded-full h-10 px-1.5 transition-all shrink-0`}
          >
            {SECTION_ITEMS.map((item) => {
              const isActive = !isSubpage && activeNav === item.hash;
              const href = isSubpage ? `${homeHref}${item.hash}` : item.hash;
              const classes = `px-2 lg:px-3 py-1.5 rounded-full text-[10px] lg:text-[11px] tracking-wider uppercase whitespace-nowrap transition-colors ${
                isActive ? activePillClass : mutedTextClass
              }`;
              const styleObj = isActive
                ? { color: onLightHero ? '#FFFFFF' : '#0A0A0A' }
                : { color: onLightHero ? 'rgba(17,17,17,0.78)' : 'rgba(255,255,255,0.88)' };

              return isSubpage ? (
                <Link key={item.key} href={href} data-lw="char" style={styleObj} className={classes}>
                  {t.nav[item.key]}
                </Link>
              ) : (
                <a key={item.key} href={href} data-lw="char" style={styleObj} className={classes}>
                  {t.nav[item.key]}
                </a>
              );
            })}

            <span className="w-px h-4 mx-0.5 opacity-20 bg-current" aria-hidden />

            {EXTRA_PAGES.map((page) => {
              const isActive = activeNav === page.slug;
              return (
                <Link
                  key={page.key}
                  href={subHref(page.slug)}
                  style={
                    isActive
                      ? { color: onLightHero ? '#FFFFFF' : '#0A0A0A' }
                      : { color: onLightHero ? 'rgba(17,17,17,0.78)' : 'rgba(255,255,255,0.88)' }
                  }
                  className={`px-2 lg:px-3 py-1.5 rounded-full text-[10px] lg:text-[11px] tracking-wider uppercase whitespace-nowrap transition-colors ${
                    isActive ? activePillClass : mutedTextClass
                  }`}
                >
                  {page.labels[lang] ?? page.labels.en}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Language Switcher + Theme Toggle + Spinning Vinyl Music + Mobile Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <LanguageSwitcher onLightSurface={onLightHero} />
            <ThemeToggle onLightSurface={onLightHero} />

            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('akobir:open-vibe-deck'))}
              aria-label="Open Vibe Playlist"
              title="Vibe Playlist"
              style={{ color: onLightHero ? '#111111' : '#FFFFFF' }}
              className={`${glassClass} pointer-events-auto w-10 h-10 rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-transform hover:scale-105`}
            >
              <Disc3
                className={`w-4 h-4 ${vibePlaying ? 'animate-spin' : ''}`}
                style={{ animationDuration: '4s' }}
              />
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              style={{ color: onLightHero ? '#111111' : '#FFFFFF' }}
              className={`${glassClass} pointer-events-auto md:hidden w-10 h-10 rounded-full flex items-center justify-center shrink-0 cursor-pointer ${textClass}`}
            >
              <Menu className="w-4 h-4" />
            </button>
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
              <div className="flex flex-col gap-2">
                {SECTION_ITEMS.map((item) => (
                  <a
                    key={item.key}
                    href={isSubpage ? `${homeHref}${item.hash}` : item.hash}
                    onClick={() => setDrawerOpen(false)}
                    className="py-2.5 px-4 rounded-xl text-sm uppercase tracking-widest text-[#D7E2EA] hover:bg-white/10 transition-colors"
                  >
                    {t.nav[item.key]}
                  </a>
                ))}
                <div className="h-px bg-white/10 my-2" />
                {EXTRA_PAGES.map((page) => (
                  <Link
                    key={page.key}
                    href={subHref(page.slug)}
                    onClick={() => setDrawerOpen(false)}
                    className="py-2.5 px-4 rounded-xl text-sm uppercase tracking-widest text-[#C8FF00] hover:bg-white/10 transition-colors font-semibold"
                  >
                    {page.labels[lang] ?? page.labels.en}
                  </Link>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                onOpenContact();
              }}
              className="w-full py-3 rounded-full bg-white text-black text-xs font-bold uppercase tracking-widest"
            >
              {t.hero.contactMe}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
