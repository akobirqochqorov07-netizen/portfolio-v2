'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { JetBrains_Mono } from 'next/font/google';

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
});

const TAGLINE = 'Crafting high-impact digital products that stand out.';
const SCRAMBLE_POOL = 'AKOBIR';

interface BlueprintCoords {
  w: number;
  h: number;
  cx: number;
  cy: number;
  r: number;
}

export function IntroLoader() {
  const [visible, setVisible] = useState(true);
  const [coords, setCoords] = useState<BlueprintCoords>({
    w: 1152,
    h: 900,
    cx: 576,
    cy: 490,
    r: 380,
  });

  const overlayRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const guidesGroupRef = useRef<SVGGElement>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    // Force scroll top & lock body scroll on every full load / refresh
    window.scrollTo(0, 0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const dispatchReveal = () => {
      window.dispatchEvent(new CustomEvent('akobir:intro-reveal'));
    };

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      dispatchReveal();
      const tween = gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: 'power2.out',
        onComplete: () => {
          document.body.style.overflow = prevOverflow;
          setVisible(false);
        },
      });
      return () => {
        tween.kill();
        document.body.style.overflow = prevOverflow;
      };
    }

    // Measure hero circle for pixel-accurate alignment
    const stageEl = svgRef.current;
    const heroCircle = document.querySelector('[data-hero-circle]') as HTMLElement | null;
    if (stageEl && heroCircle) {
      const sRect = stageEl.getBoundingClientRect();
      const cRect = heroCircle.getBoundingClientRect();
      if (sRect.width > 0 && cRect.width > 0) {
        setCoords({
          w: sRect.width,
          h: sRect.height,
          cx: cRect.left + cRect.width / 2 - sRect.left,
          cy: cRect.top + cRect.height / 2 - sRect.top,
          r: cRect.width / 2,
        });
      }
    }

    // PHASE 1: Tagline scramble (30ms interval, reveal = 300ms + idx * 40ms)
    const startMs = performance.now();
    const chars = TAGLINE.split('');
    const intervalId = window.setInterval(() => {
      const elapsed = performance.now() - startMs;
      let allDone = true;

      for (let i = 0; i < chars.length; i++) {
        const ch = chars[i];
        const el = charRefs.current[i];
        if (!el || ch === ' ') continue;

        const revealAt = 300 + i * 40;
        if (elapsed >= revealAt) {
          el.textContent = ch;
          el.style.opacity = '1';
        } else {
          allDone = false;
          el.textContent = SCRAMBLE_POOL[Math.floor(Math.random() * SCRAMBLE_POOL.length)];
          el.style.opacity = '0.3';
        }
      }

      if (allDone) {
        window.clearInterval(intervalId);
      }
    }, 30);

    // PHASE 2 & 3: GSAP Blueprint Stroke-Dashoffset Timeline
    let tl: gsap.core.Timeline | null = null;
    let rafId = 0;
    let phase3Started = false;

    const setupRaf = requestAnimationFrame(() => {
      const svg = svgRef.current;
      if (!svg) return;

      const guides = Array.from(svg.querySelectorAll<SVGGeometryElement>('[data-bp="guide"]'));
      const circles = Array.from(svg.querySelectorAll<SVGGeometryElement>('[data-bp="circle"]'));
      const diagonals = Array.from(svg.querySelectorAll<SVGGeometryElement>('[data-bp="diag"]'));
      const monogram = Array.from(svg.querySelectorAll<SVGGeometryElement>('[data-bp="mono"]'));

      const prepStroke = (els: SVGGeometryElement[]) => {
        els.forEach((el) => {
          const len = el.getTotalLength ? el.getTotalLength() : 1000;
          el.style.strokeDasharray = el.dataset.dash || `${len}`;
          el.style.strokeDashoffset = `${len}`;
          if (el.dataset.dash) {
            el.dataset.origDash = el.dataset.dash;
            el.style.strokeDasharray = `${len}`;
          }
        });
      };

      prepStroke(guides);
      prepStroke(circles);
      prepStroke(diagonals);
      prepStroke(monogram);

      tl = gsap.timeline({ paused: true });

      // Guides first, circles second, diagonals last (0% -> ~65% of timeline)
      tl.to(
        guides,
        {
          strokeDashoffset: 0,
          duration: 0.9,
          stagger: 0.04,
          ease: 'power2.inOut',
        },
        0,
      )
        .to(
          circles,
          {
            strokeDashoffset: 0,
            duration: 1.0,
            stagger: 0.12,
            ease: 'power2.inOut',
            onComplete: () => {
              circles.forEach((el) => {
                if (el.dataset.origDash) el.style.strokeDasharray = el.dataset.origDash;
              });
            },
          },
          0.25,
        )
        .to(
          diagonals,
          {
            strokeDashoffset: 0,
            duration: 0.9,
            stagger: 0.05,
            ease: 'power2.inOut',
            onComplete: () => {
              diagonals.forEach((el) => {
                if (el.dataset.origDash) el.style.strokeDasharray = el.dataset.origDash;
              });
            },
          },
          0.55,
        )
        // Monogram draws on top while guides dim to ~40%
        .to(
          guidesGroupRef.current,
          {
            opacity: 0.4,
            duration: 0.6,
            ease: 'power2.out',
          },
          1.45,
        )
        .to(
          monogram,
          {
            strokeDashoffset: 0,
            duration: 0.85,
            stagger: 0.14,
            ease: 'power2.inOut',
          },
          1.5,
        );

      // Real loading progress (fonts + hero image, min 1s)
      let loadProgress = 0;
      let fontsDone = false;
      let imgDone = false;

      document.fonts?.ready.then(() => {
        fontsDone = true;
      });
      const heroImg = document.querySelector('#home img') as HTMLImageElement | null;
      if (!heroImg || heroImg.complete) {
        imgDone = true;
      } else {
        heroImg.addEventListener('load', () => {
          imgDone = true;
        });
        heroImg.addEventListener('error', () => {
          imgDone = true;
        });
      }

      const scrubStart = performance.now();
      const totalDur = tl.duration();
      const progressCap = totalDur * 0.45;
      let currentTime = 0;

      const tick = () => {
        if (!tl || phase3Started) return;
        const elapsed = (performance.now() - scrubStart) / 1000;
        const timeRatio = Math.min(1, elapsed / 1.0);
        const assetRatio = (fontsDone ? 0.5 : 0.25) + (imgDone ? 0.5 : 0.25);
        loadProgress = Math.min(timeRatio, assetRatio);

        const targetTime = loadProgress * progressCap;
        currentTime += (targetTime - currentTime) * 0.1;
        tl.time(currentTime);

        if (loadProgress >= 1 && Math.abs(targetTime - currentTime) < 0.02) {
          phase3Started = true;
          // PHASE 3: Play remaining 55% in ~1.4s, hold 400ms, then PHASE 4 reveal
          tl.tweenTo(totalDur, {
            duration: 1.4,
            ease: 'power1.inOut',
            onComplete: () => {
              window.setTimeout(() => {
                // PHASE 4: Reveal overlay over 0.8s; trigger Hero entrance 0.2s before fade ends (at 0.6s)
                window.setTimeout(dispatchReveal, 600);
                gsap.to(overlayRef.current, {
                  opacity: 0,
                  duration: 0.8,
                  ease: 'power2.out',
                  onComplete: () => {
                    if (overlayRef.current) {
                      overlayRef.current.setAttribute('data-hidden', 'true');
                      overlayRef.current.style.pointerEvents = 'none';
                    }
                    document.body.style.overflow = prevOverflow;
                    setVisible(false);
                  },
                });
              }, 400);
            },
          });
          return;
        }

        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);
    });

    return () => {
      window.clearInterval(intervalId);
      cancelAnimationFrame(setupRaf);
      cancelAnimationFrame(rafId);
      tl?.kill();
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (!visible) return null;

  const { w, h, cx, cy, r } = coords;
  const smallR = r * 0.56;
  // Geometric AQ monogram bounds aligned to inner circle & guides
  const aTopY = cy - smallR * 0.85;
  const aBaseY = cy + smallR * 0.72;
  const aLeftX = cx - smallR * 1.05;
  const aMidX = cx - smallR * 0.42;
  const aRightX = cx + smallR * 0.18;
  const aCrossY = cy + smallR * 0.12;
  const qCx = cx + smallR * 0.62;
  const qCy = cy + smallR * 0.02;
  const qR = smallR * 0.52;

  return (
    <div
      ref={overlayRef}
      data-intro-loader
      className="fixed inset-0 h-[100lvh] z-[9999] bg-black pointer-events-auto select-none overflow-hidden"
    >
      {/* Blueprint SVG Stage */}
      <div
        className="mx-auto h-full w-full md:w-[80vw]"
        style={{
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
          maskImage:
            'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
        }}
      >
        <svg
          ref={svgRef}
          viewBox={`0 0 ${w} ${h}`}
          className="w-full h-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <g ref={guidesGroupRef}>
            {/* Horizontal Guides (clustered near baseline) */}
            <line data-bp="guide" x1="0" y1={aTopY} x2={w} y2={aTopY} stroke="rgba(255,255,255,0.28)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <line data-bp="guide" x1="0" y1={cy - smallR * 0.45} x2={w} y2={cy - smallR * 0.45} stroke="rgba(255,255,255,0.22)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <line data-bp="guide" x1="0" y1={aCrossY} x2={w} y2={aCrossY} stroke="rgba(255,255,255,0.35)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <line data-bp="guide" x1="0" y1={aBaseY - 14} x2={w} y2={aBaseY - 14} stroke="rgba(255,255,255,0.25)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <line data-bp="guide" x1="0" y1={aBaseY - 6} x2={w} y2={aBaseY - 6} stroke="rgba(255,255,255,0.35)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <line data-bp="guide" x1="0" y1={aBaseY} x2={w} y2={aBaseY} stroke="rgba(255,255,255,0.55)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <line data-bp="guide" x1="0" y1={aBaseY + 10} x2={w} y2={aBaseY + 10} stroke="rgba(255,255,255,0.25)" strokeWidth="1" vectorEffect="non-scaling-stroke" />

            {/* 2 Solid Vertical Guides tangent to big circle */}
            <line data-bp="guide" x1={cx - r} y1="0" x2={cx - r} y2={h} stroke="rgba(255,255,255,0.38)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <line data-bp="guide" x1={cx + r} y1="0" x2={cx + r} y2={h} stroke="rgba(255,255,255,0.38)" strokeWidth="1" vectorEffect="non-scaling-stroke" />

            {/* Vertical dotted center axis */}
            <line data-bp="diag" data-dash="1 3" x1={cx} y1="0" x2={cx} y2={h} stroke="rgba(255,255,255,0.4)" strokeWidth="1" vectorEffect="non-scaling-stroke" />

            {/* 2 Dotted diagonals through center */}
            <line data-bp="diag" data-dash="1 3" x1={cx - h} y1={cy - h} x2={cx + h} y2={cy + h} stroke="rgba(255,255,255,0.3)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <line data-bp="diag" data-dash="1 3" x1={cx + h} y1={cy - h} x2={cx - h} y2={cy + h} stroke="rgba(255,255,255,0.3)" strokeWidth="1" vectorEffect="non-scaling-stroke" />

            {/* Large dotted circle aligned to Hero circle + inner concentric dotted circle */}
            <circle data-bp="circle" data-dash="1 3" cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <circle data-bp="circle" data-dash="1 3" cx={cx} cy={cy} r={smallR} fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1" vectorEffect="non-scaling-stroke" />

            {/* Bundles of 3 parallel diagonal guides (~6px apart) defining AQ strokes */}
            {[-6, 0, 6].map((offset) => {
              const slopeL = (aMidX - aLeftX) / (aBaseY - aTopY);
              const slopeR = (aRightX - aMidX) / (aBaseY - aTopY);
              return (
                <React.Fragment key={offset}>
                  <line
                    data-bp="diag"
                    x1={aMidX + offset - slopeL * aTopY}
                    y1="0"
                    x2={aMidX + offset + slopeL * (h - aTopY)}
                    y2={h}
                    stroke="rgba(255,255,255,0.35)"
                    strokeWidth="1"
                    vectorEffect="non-scaling-stroke"
                  />
                  <line
                    data-bp="diag"
                    x1={aMidX + offset + slopeR * aTopY}
                    y1="0"
                    x2={aMidX + offset - slopeR * (h - aTopY)}
                    y2={h}
                    stroke="rgba(255,255,255,0.35)"
                    strokeWidth="1"
                    vectorEffect="non-scaling-stroke"
                  />
                </React.Fragment>
              );
            })}
          </g>

          {/* Geometric "AQ" Monogram Outline */}
          <path
            data-bp="mono"
            d={`M ${aLeftX} ${aBaseY} L ${aMidX} ${aTopY} L ${aRightX} ${aBaseY}`}
            fill="none"
            stroke="#BBBBBB"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <line
            data-bp="mono"
            x1={(aLeftX + aMidX) / 2}
            y1={aCrossY}
            x2={(aRightX + aMidX) / 2}
            y2={aCrossY}
            fill="none"
            stroke="#BBBBBB"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <circle
            data-bp="mono"
            cx={qCx}
            cy={qCy}
            r={qR}
            fill="none"
            stroke="#BBBBBB"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <line
            data-bp="mono"
            x1={qCx + qR * 0.25}
            y1={qCy + qR * 0.25}
            x2={qCx + qR * 1.05}
            y2={qCy + qR * 1.05}
            fill="none"
            stroke="#BBBBBB"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      {/* PHASE 1: Scramble Tagline (~29% above bottom edge) */}
      <p
        className={`${mono.className} absolute left-1/2 -translate-x-1/2 bottom-[29%] w-[90%] text-center text-[11px] tracking-[0.02em] text-[#EDEDED] pointer-events-none`}
      >
        {TAGLINE.split('').map((ch, idx) => (
          <span
            key={idx}
            ref={(el) => {
              charRefs.current[idx] = el;
            }}
            style={{ opacity: ch === ' ' ? 1 : 0.3 }}
          >
            {ch}
          </span>
        ))}
      </p>
    </div>
  );
}
