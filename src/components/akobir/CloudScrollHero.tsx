'use client';

import React, { useEffect, useRef } from 'react';
import type { AkobirLang } from '@/context/AkobirLangContext';
import { assetPath } from '@/lib/assetPath';
import { preloadFramesProgressively } from '@/lib/framePreloader';

const TOTAL_FRAMES = 105;

const HERO_TITLES: Record<AkobirLang, { title1: string; title2: string }> = {
  en: { title1: 'CERTIFICATE', title2: 'World' },
  uz: { title1: 'SERTIFIKATLAR', title2: 'Olami' },
  ru: { title1: 'МИР', title2: 'Сертификатов' },
};

function frameSrc(index: number, mobile = false) {
  const num = String(Math.min(TOTAL_FRAMES, Math.max(1, index + 1))).padStart(3, '0');
  return assetPath(`/videos/${mobile ? 'cloud-frames-mobile' : 'cloud-frames'}/frame-${num}.jpg`);
}

export function CloudScrollHero({ lang }: { lang: AkobirLang }) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const beat1Ref = useRef<HTMLDivElement>(null);
  const blackFadeRef = useRef<HTMLDivElement>(null);

  const b = HERO_TITLES[lang] ?? HERO_TITLES.en;

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const ctx2d = canvas.getContext('2d', { alpha: false });
    if (!ctx2d) return;

    const images: HTMLImageElement[] = [];
    let currentDrawn = -1;
    let smoothFrame = 0;
    let rafId = 0;
    let alive = true;

    const drawFrame = (idx: number) => {
      const clamped = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(idx)));
      let img: HTMLImageElement | undefined = images[clamped];
      if (!img || !img.complete || img.naturalWidth === 0) {
        for (let offset = 1; offset < 20; offset++) {
          const prev = images[clamped - offset];
          if (prev && prev.complete && prev.naturalWidth > 0) {
            img = prev;
            break;
          }
          const next = images[clamped + offset];
          if (next && next.complete && next.naturalWidth > 0) {
            img = next;
            break;
          }
        }
      }
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      ctx2d.imageSmoothingEnabled = true;
      ctx2d.imageSmoothingQuality = 'high';
      ctx2d.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
      currentDrawn = clamped;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.floor((canvas.clientWidth || window.innerWidth) * dpr);
      const h = Math.floor((canvas.clientHeight || window.innerHeight) * dpr);
      if (canvas.width === w && canvas.height === h) return;
      canvas.width = w;
      canvas.height = h;
      currentDrawn = -1;
      drawFrame(smoothFrame);
    };
    resize();
    window.addEventListener('resize', resize);

    const markReady = () => {
      const win = window as unknown as { __akobirCloudsReady?: boolean };
      if (!win.__akobirCloudsReady) {
        win.__akobirCloudsReady = true;
        window.dispatchEvent(new CustomEvent('akobir:clouds-ready'));
      }
    };
    const fallbackReadyTimer = window.setTimeout(markReady, 12000);

    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const getFrameSrc = (i: number) => frameSrc(i, isMobile);

    // Load frame 0 immediately so the first screen is always ready
    const frame0 = new Image();
    frame0.decoding = 'async';
    frame0.src = getFrameSrc(0);
    frame0.onload = frame0.onerror = () => {
      currentDrawn = -1;
      drawFrame(smoothFrame);
    };
    images[0] = frame0;

    let cancelPreload: (() => void) | null = null;
    let restStarted = false;
    const startRest = () => {
      if (restStarted || !alive) return;
      restStarted = true;
      cancelPreload = preloadFramesProgressively({
        totalFrames: TOTAL_FRAMES,
        getSrc: getFrameSrc,
        images,
        concurrency: 6,
        startIndex: 1,
        onFrameLoaded: (i) => {
          if (Math.abs(i - Math.round(smoothFrame)) <= 2) {
            currentDrawn = -1;
            drawFrame(smoothFrame);
          }
        },
        onComplete: markReady,
      });
    };

    // Wait for intro video to buffer/play so we don't starve it on slow connections
    const win = window as unknown as { __akobirIntroVideoReady?: boolean };
    if (win.__akobirIntroVideoReady) {
      startRest();
    } else {
      window.addEventListener('akobir:intro-video-ready', startRest, { once: true });
    }
    const introFallbackTimer = window.setTimeout(startRest, 1500);

    const tick = () => {
      if (!alive) return;

      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));

      const targetFrame = progress * (TOTAL_FRAMES - 1);
      smoothFrame += (targetFrame - smoothFrame) * 0.24;
      const rounded = Math.round(smoothFrame);
      if (rounded !== currentDrawn) {
        drawFrame(rounded);
      }

      // Smoothly dissolve initial CERTIFICATE World (0.04 -> 0.30)
      if (beat1Ref.current) {
        const t = Math.min(1, Math.max(0, (progress - 0.04) / 0.26));
        const opacity = 1 - t;
        const scale = 1 + t * 0.18;
        const ty = -t * 50;
        const blur = t * 12;
        beat1Ref.current.style.opacity = String(opacity);
        beat1Ref.current.style.transform = `translate3d(0, ${ty}px, 0) scale(${scale})`;
        beat1Ref.current.style.filter = blur > 0.1 ? `blur(${blur}px)` : 'none';
      }

      // Smoothly fade to pure black at the very end (0.86 -> 1.0)
      if (blackFadeRef.current) {
        const fade = Math.min(1, Math.max(0, (progress - 0.86) / 0.14));
        blackFadeRef.current.style.opacity = String(fade);
      }

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      alive = false;
      window.clearTimeout(fallbackReadyTimer);
      window.clearTimeout(introFallbackTimer);
      window.removeEventListener('akobir:intro-video-ready', startRest);
      cancelPreload?.();
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[210vh] bg-black text-white"
      aria-label="Certificate World Scroll Experience"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-center bg-black">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
        />

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 48%, rgba(0, 0, 0, 0.42) 0%, rgba(0, 0, 0, 0.2) 56%, rgba(0, 0, 0, 0.72) 100%)',
          }}
        />

        <div
          ref={blackFadeRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-black opacity-0"
        />

        {/* Initial Star + CERTIFICATE World (Compact & responsive on all screens) */}
        <div
          ref={beat1Ref}
          className="relative z-20 max-w-5xl mx-auto w-full flex flex-col items-center text-center px-5 will-change-transform"
        >
          <svg
            viewBox="0 0 100 100"
            className="w-9 h-9 sm:w-13 sm:h-13 mb-4 text-[#0055FF] drop-shadow-[0_0_24px_rgba(0,85,255,0.9)]"
            aria-hidden
          >
            <path
              d="M50 0 L54 42 L85 15 L58 46 L100 50 L58 54 L85 85 L54 58 L50 100 L46 58 L15 85 L42 54 L0 50 L42 46 L15 15 L46 42 Z"
              fill="currentColor"
            />
          </svg>

          <h1 className="select-none flex flex-col items-center">
            <span
              className="block font-extrabold uppercase tracking-[-0.04em] leading-[0.88] text-white"
              style={{
                fontFamily: 'var(--font-syne), sans-serif',
                fontSize: 'clamp(1.85rem, 6.8vw, 6.4rem)',
                textShadow: '0 10px 42px rgba(0, 0, 0, 0.85)',
              }}
            >
              {b.title1}
            </span>
            <span
              className="block italic leading-[0.86] text-[#0055FF] -mt-1 sm:-mt-2.5"
              style={{
                fontFamily: 'var(--font-serif-display), Georgia, serif',
                fontSize: 'clamp(2.8rem, 9.6vw, 8.8rem)',
                textShadow:
                  '0 0 46px rgba(0, 85, 255, 0.8), 0 8px 30px rgba(0, 0, 0, 0.9)',
              }}
            >
              {b.title2}
            </span>
          </h1>
        </div>
      </div>
    </section>
  );
}
