'use client';

import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { AkobirLang } from '@/context/AkobirLangContext';
import { assetPath } from '@/lib/assetPath';
import { preloadFramesProgressively } from '@/lib/framePreloader';

const TOTAL_FRAMES = 240;
const HANDOFF_FRAME = 52; // ~2.15s: black-to-Coursera bloom completes, auto search-typing begins

const REPLAY_LABELS: Record<AkobirLang, string> = {
  en: 'Replay',
  uz: 'Qayta ko‘rish',
  ru: 'Повтор',
};

function courseraFrameSrc(index: number, mobile = false) {
  const num = String(Math.min(TOTAL_FRAMES, Math.max(1, index + 1))).padStart(3, '0');
  return assetPath(`/videos/${mobile ? 'coursera-frames-mobile' : 'coursera-frames'}/frame-${num}.jpg`);
}

export function CourseraScrollShowcase({ lang }: { lang: AkobirLang }) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const topFeatherRef = useRef<HTMLDivElement>(null);
  const replayTriggerRef = useRef(0);
  const [ended, setEnded] = useState(false);

  const handleReplay = () => {
    setEnded(false);
    replayTriggerRef.current += 1;
  };

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const ctx2d = canvas.getContext('2d', { alpha: false });
    if (!ctx2d) return;

    const images: HTMLImageElement[] = [];
    let currentDrawn = -1;
    let smoothFrame = 0;
    let autoPlaying = false;
    let completed = false;
    let lastReplayCount = replayTriggerRef.current;
    let lastTime = performance.now();
    let rafId = 0;
    let alive = true;

    const drawFrame = (idx: number) => {
      const clamped = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(idx)));
      let img: HTMLImageElement | undefined = images[clamped];
      if (!img || !img.complete || img.naturalWidth === 0) {
        for (let offset = 1; offset < 24; offset++) {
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
      if (cw < ch && iw > ih) {
        ctx2d.clearRect(0, 0, cw, ch);
        // Telefon: orqada xira fon, ustida to‘liq kadr
        ctx2d.globalAlpha = 0.25;
        ctx2d.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
        ctx2d.globalAlpha = 1;
        const fit = cw / iw;
        ctx2d.drawImage(img, 0, (ch - ih * fit) / 2, cw, ih * fit);
      } else {
        ctx2d.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
      }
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

    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const getFrameSrc = (i: number) => courseraFrameSrc(i, isMobile);

    let restStarted = false;
    let cancelPreload: (() => void) | null = null;
    const loadFrame0 = () => {
      if (images[0]) return;
      const img = new Image();
      img.decoding = 'async';
      img.src = getFrameSrc(0);
      img.onload = img.onerror = () => {
        currentDrawn = -1;
        drawFrame(smoothFrame);
      };
      images[0] = img;
    };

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
      });
    };

    // Always load frame 0 immediately; preload rest once Claude frames finish or section nears viewport
    loadFrame0();
    const win = window as unknown as { __akobirClaudeReady?: boolean };
    if (win.__akobirClaudeReady) startRest();
    window.addEventListener('akobir:claude-ready', startRest, { once: true });
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) startRest();
      },
      { rootMargin: '900px 0px' },
    );
    io.observe(section);

    const tick = (now: number) => {
      if (!alive) return;
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      // Manual replay button trigger
      if (replayTriggerRef.current !== lastReplayCount) {
        lastReplayCount = replayTriggerRef.current;
        smoothFrame = HANDOFF_FRAME;
        autoPlaying = true;
        completed = false;
      }

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;

      if (rect.top > vh * 0.06) {
        // Phase 1: Silky 60fps scroll-lerped emergence from Claude's pure black end (zero MP4 seek lag!)
        autoPlaying = false;
        if (completed) {
          completed = false;
          setEnded(false);
        }
        const enterP = Math.min(1, Math.max(0, (vh * 0.82 - rect.top) / (vh * 0.76)));
        const target = enterP * HANDOFF_FRAME;
        smoothFrame += (target - smoothFrame) * 0.28;
      } else {
        // Phase 2: Once in view, automatically glide through search-typing at 30fps (1.25x of 24fps)
        if (!completed) {
          autoPlaying = true;
        }
        if (autoPlaying) {
          smoothFrame = Math.min(TOTAL_FRAMES - 1, smoothFrame + dt * 30);
          if (smoothFrame >= TOTAL_FRAMES - 1) {
            smoothFrame = TOTAL_FRAMES - 1;
            autoPlaying = false;
            completed = true;
            setEnded(true);
          }
        }
      }

      const rounded = Math.round(smoothFrame);
      if (rounded !== currentDrawn) {
        drawFrame(rounded);
      }

      // Feather top black seam while emerging from black (frames 0..48), then dissolve cleanly
      if (topFeatherRef.current) {
        const seamOpacity = Math.min(1, Math.max(0, 1 - (smoothFrame - 24) / 26));
        topFeatherRef.current.style.opacity = String(seamOpacity);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      alive = false;
      io.disconnect();
      window.removeEventListener('akobir:claude-ready', startRest);
      cancelPreload?.();
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="coursera-scroll-showcase"
      className="relative h-[145vh] bg-black"
      aria-label="Coursera Search Transition"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-center bg-black">
        {/* Zero-Stutter 60fps Canvas Renderer (Scroll-Entry + Auto Search-Typing) */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
        />

        {/* Top black seam feather during black-to-light emergence (eliminates hard horizontal line) */}
        <div
          ref={topFeatherRef}
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[22vh]"
          style={{
            background: 'linear-gradient(180deg, #000000 0%, transparent 100%)',
          }}
        />

        {/* Soft bottom ice-blue feather so it melts seamlessly into CourseraLaptopStage */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[18vh]"
          style={{
            background: 'linear-gradient(180deg, transparent 0%, #eaf2ff 100%)',
          }}
        />

        {ended && (
          <button
            type="button"
            onClick={handleReplay}
            className="absolute bottom-6 right-6 z-30 inline-flex min-h-[44px] md:min-h-0 items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs md:text-[11px] font-mono uppercase tracking-wider bg-white/80 hover:bg-white text-[#0056D2] border border-[#0056D2]/20 shadow-sm backdrop-blur-md transition-all cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>{REPLAY_LABELS[lang] ?? REPLAY_LABELS.en}</span>
          </button>
        )}
      </div>
    </section>
  );
}
