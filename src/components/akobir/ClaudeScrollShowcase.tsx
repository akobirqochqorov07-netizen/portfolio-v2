'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Eye, ExternalLink } from 'lucide-react';
import type { AkobirLang } from '@/context/AkobirLangContext';
import { assetPath } from '@/lib/assetPath';
import { preloadFramesProgressively } from '@/lib/framePreloader';

const TOTAL_FRAMES = 150;

export interface ClaudeShowcaseCert {
  id: string;
  title: Record<AkobirLang, string>;
  issuer: string;
  year: string;
  badge: string;
  verifyUrl?: string;
  previewImage?: string;
  description: Record<AkobirLang, string>;
}

const CERT_THEMES = [
  {
    accent: '#D97757',
    glow: 'rgba(217, 119, 87, 0.35)',
    skills: ['Prompt Engineering', 'Reasoning', 'AI Safety'],
    targetP: 0.14,
  },
  {
    accent: '#D97757',
    glow: 'rgba(217, 119, 87, 0.35)',
    skills: ['Claude Code CLI', 'Agentic Coding', 'Automation'],
    targetP: 0.36,
  },
  {
    accent: '#6BA292',
    glow: 'rgba(107, 162, 146, 0.35)',
    skills: ['Claude Cowork', 'Doc Pipelines', 'Team Workflows'],
    targetP: 0.58,
  },
  {
    accent: '#8A82C8',
    glow: 'rgba(138, 130, 200, 0.35)',
    skills: ['Claude Tag', 'Context Structuring', 'Workspace'],
    targetP: 0.84,
  },
];

function claudeFrameSrc(index: number, mobile = false) {
  const num = String(Math.min(TOTAL_FRAMES, Math.max(1, index + 1))).padStart(3, '0');
  return assetPath(`/videos/${mobile ? 'claude-frames-mobile' : 'claude-frames'}/frame-${num}.jpg`);
}

const SECTION_LABELS: Record<
  AkobirLang,
  { kicker: string; inspect: string; verify: string }
> = {
  en: {
    kicker: 'Claude Academy',
    inspect: 'Inspect Document',
    verify: 'Verify Credential',
  },
  uz: {
    kicker: 'Claude Academy',
    inspect: 'Hujjatni ko‘rish',
    verify: 'Sertifikatni tekshirish',
  },
  ru: {
    kicker: 'Claude Academy',
    inspect: 'Открыть документ',
    verify: 'Проверить сертификат',
  },
};

/** Authentic Anthropic / Claude 12-ray starburst emblem */
function ClaudeSparkIcon({ className, color }: { className?: string; color: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      style={{ color }}
      aria-hidden
    >
      {Array.from({ length: 12 }).map((_, i) => (
        <rect
          key={i}
          x="46"
          y="8"
          width="8"
          height="32"
          rx="4"
          fill="currentColor"
          transform={`rotate(${i * 30} 50 50)`}
        />
      ))}
    </svg>
  );
}

export function ClaudeScrollShowcase({
  certs,
  lang,
  onSelectCert,
}: {
  certs: ClaudeShowcaseCert[];
  lang: AkobirLang;
  onSelectCert: (certId: string) => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const blackFadeRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const l = SECTION_LABELS[lang] ?? SECTION_LABELS.en;
  const theme = CERT_THEMES[activeIndex] ?? CERT_THEMES[0];

  const jumpToCert = (idx: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const targetP = CERT_THEMES[idx]?.targetP ?? 0.14;
    const sectionTop = window.scrollY + section.getBoundingClientRect().top;
    const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: sectionTop + targetP * scrollable,
      behavior: 'smooth',
    });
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
    let rafId = 0;
    let alive = true;
    let lastActiveIdx = 0;
    let lastRevealed = false;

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
      ctx2d.imageSmoothingEnabled = true;
      ctx2d.imageSmoothingQuality = 'high';
      if (cw < ch && iw > ih) {
        // Mobile portrait: fit full retro computer cleanly in upper half with zero edge cropping
        ctx2d.fillStyle = '#070606';
        ctx2d.fillRect(0, 0, cw, ch);
        const bgScale = Math.max(cw / iw, ch / ih);
        ctx2d.globalAlpha = 0.22;
        ctx2d.drawImage(img, (cw - iw * bgScale) * 0.68, (ch - ih * bgScale) / 2, iw * bgScale, ih * bgScale);
        ctx2d.globalAlpha = 1;
        const fit = (cw * 0.96) / iw;
        const fw = iw * fit;
        const fh = ih * fit;
        ctx2d.drawImage(img, (cw - fw) / 2, ch * 0.14, fw, fh);
      } else {
        const scale = Math.max(cw / iw, ch / ih);
        const dw = iw * scale;
        const dh = ih * scale;
        ctx2d.drawImage(img, (cw - dw) * 0.5, (ch - dh) / 2, dw, dh);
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

    let restStarted = false;
    let cancelPreload: (() => void) | null = null;
    let readyFallbackTimer = 0;
    const markClaudeReady = () => {
      const win = window as unknown as { __akobirClaudeReady?: boolean };
      if (!win.__akobirClaudeReady) {
        win.__akobirClaudeReady = true;
        window.dispatchEvent(new CustomEvent('akobir:claude-ready'));
      }
    };

    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const getFrameSrc = (i: number) => claudeFrameSrc(i, isMobile);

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
      readyFallbackTimer = window.setTimeout(markClaudeReady, 12000);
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
        onComplete: markClaudeReady,
      });
    };

    // Always load frame 0 immediately; preload rest once CloudScrollHero finishes or section nears viewport
    loadFrame0();
    const win = window as unknown as { __akobirCloudsReady?: boolean };
    if (win.__akobirCloudsReady) startRest();
    window.addEventListener('akobir:clouds-ready', startRest, { once: true });
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) startRest();
      },
      { rootMargin: '900px 0px' },
    );
    io.observe(section);

    const tick = () => {
      if (!alive) return;

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const scrollable = Math.max(1, section.offsetHeight - vh);
      const p = Math.min(1, Math.max(0, -rect.top / scrollable));

      let mappedFrame = 0;
      if (rect.top > 0) {
        const enterP = Math.min(1, Math.max(0, (vh * 0.65 - rect.top) / (vh * 0.65)));
        mappedFrame = enterP * 22;
      } else {
        mappedFrame = 22 + p * (TOTAL_FRAMES - 1 - 22);
      }

      smoothFrame += (mappedFrame - smoothFrame) * 0.36;
      const rounded = Math.round(smoothFrame);
      if (rounded !== currentDrawn) {
        drawFrame(rounded);
      }

      // Reveal Claude icon & certificate UI after black intro, and fade out before Coursera
      const shouldShow = p >= 0.02 && p <= 0.90;
      if (shouldShow !== lastRevealed) {
        lastRevealed = shouldShow;
        setRevealed(shouldShow);
      }

      // Smoothly fade entire Claude stage to pure #000000 black at end (0.85 -> 0.98)
      if (blackFadeRef.current) {
        const endFade = Math.min(1, Math.max(0, (p - 0.85) / 0.13));
        blackFadeRef.current.style.opacity = String(endFade);
      }

      // Sync 4 Claude certificates to the 4 retro computer screens
      let nextIdx = 0;
      if (p >= 0.74) nextIdx = 3;
      else if (p >= 0.52) nextIdx = 2;
      else if (p >= 0.30) nextIdx = 1;
      else nextIdx = 0;

      if (nextIdx !== lastActiveIdx && nextIdx < certs.length) {
        lastActiveIdx = nextIdx;
        setActiveIndex(nextIdx);
      }

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      alive = false;
      io.disconnect();
      window.clearTimeout(readyFallbackTimer);
      window.removeEventListener('akobir:clouds-ready', startRest);
      cancelPreload?.();
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [certs.length]);

  const activeCert = certs[activeIndex] ?? certs[0];

  return (
    <section
      ref={sectionRef}
      id="claude-retro-showcase"
      className="relative h-[380vh] bg-black text-white"
      aria-label="Claude Academy Retro Computer Showcase"
    >
      <style>{`
        @keyframes claudeCertSwap {
          from {
            opacity: 0;
            transform: translateY(14px) scale(0.985);
            filter: blur(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0px);
          }
        }
      `}</style>

      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-end pb-8 sm:items-center sm:pb-0 bg-black">
        {/* 60fps Retro Computer Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
        />

        {/* Responsive scrim + feathered bottom black edge */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(8,7,6,0.9) 0%, rgba(8,7,6,0.48) 40%, transparent 68%), linear-gradient(0deg, #000000 0%, rgba(8,7,6,0.85) 14%, transparent 45%)',
          }}
        />

        {/* End-of-section fade to pure black for seamless merge into Coursera */}
        <div
          ref={blackFadeRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 z-25 bg-black opacity-0"
        />

        {/* Top-Center Larger Claude Icon + Wordmark (No overlap with Home/Lang on mobile) */}
        <div
          className={`absolute top-14 sm:top-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5 sm:gap-3 transition-all duration-700 pointer-events-none ${
            revealed
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 -translate-y-3'
          }`}
        >
          <ClaudeSparkIcon
            className="w-7 h-7 sm:w-11 sm:h-11 transition-colors duration-500"
            color={theme.accent}
          />
          <span
            className="text-xl sm:text-3xl tracking-tight text-[#FAF7F2] font-normal whitespace-nowrap"
            style={{ fontFamily: 'var(--font-serif-display), Georgia, serif' }}
          >
            {l.kicker}
          </span>
        </div>

        {/* Borderless Floating Claude Editorial Showcase — Responsive on Mobile & Desktop */}
        {activeCert && (
          <div
            className={`relative z-20 max-w-7xl mx-auto w-full px-5 sm:px-10 lg:px-16 flex items-center transition-all duration-500 ${
              revealed
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-6 pointer-events-none'
            }`}
          >
            <div className="w-full max-w-[340px] sm:max-w-[460px] lg:max-w-[500px]">
              {/* Interactive 01 — 04 Step Rail */}
              <div className="flex items-center gap-1 md:gap-2.5 mb-4 text-xs md:text-[11px] font-mono tracking-[0.2em]">
                {certs.map((c, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => jumpToCert(idx)}
                      className="cursor-pointer transition-all duration-300 min-h-[44px] min-w-[44px] md:min-h-0 md:min-w-0 inline-flex items-center justify-center px-2 py-0.5 rounded-full"
                      style={{
                        color: isActive ? '#FAF7F2' : 'rgba(255,255,255,0.35)',
                        backgroundColor: isActive ? theme.glow : 'transparent',
                        fontWeight: isActive ? 700 : 400,
                      }}
                    >
                      0{idx + 1}
                    </button>
                  );
                })}
              </div>

              {/* Animated Swap Container */}
              <div
                key={activeCert.id}
                style={{ animation: 'claudeCertSwap 0.45s cubic-bezier(0.22, 1, 0.36, 1) both' }}
              >
                {/* Pure Floating Certificate Artwork */}
                {activeCert.previewImage && (
                  <div
                    onClick={() => onSelectCert(activeCert.id)}
                    className="group relative w-full aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer ring-1 ring-white/15 transition-transform duration-500 hover:scale-[1.02]"
                    style={{
                      boxShadow: `0 32px 90px rgba(0,0,0,0.88), 0 0 40px ${theme.glow}`,
                    }}
                  >
                    <img
                      src={activeCert.previewImage}
                      alt={activeCert.title[lang] ?? activeCert.title.en}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                )}

                {/* Clean Floating Editorial Typography + Skill Pills */}
                <div className="mt-4">
                  <h2
                    className="text-3xl sm:text-4xl font-normal text-[#FAF7F2] leading-[1.04]"
                    style={{ fontFamily: 'var(--font-serif-display), Georgia, serif' }}
                  >
                    {activeCert.title[lang] ?? activeCert.title.en}
                  </h2>

                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    {theme.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-0.5 rounded-full text-xs md:text-[10px] font-mono tracking-wide border border-white/12 bg-white/5 text-[#FAF7F2]/75"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="mt-3.5 flex items-center gap-5 text-xs md:text-[11px] font-mono uppercase tracking-[0.16em]">
                    <button
                      type="button"
                      onClick={() => onSelectCert(activeCert.id)}
                      className="inline-flex min-h-[44px] md:min-h-0 items-center gap-1.5 text-white/85 hover:text-white transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" style={{ color: theme.accent }} />
                      <span>{l.inspect}</span>
                    </button>

                    {activeCert.verifyUrl && (
                      <a
                        href={activeCert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] md:min-h-0 items-center gap-1.5 transition-opacity hover:opacity-80"
                        style={{ color: theme.accent }}
                      >
                        <span>{l.verify}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
