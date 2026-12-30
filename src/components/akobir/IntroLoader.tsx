'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface BlueprintCoords {
  w: number;
  h: number;
  cx: number;
  cy: number;
  r: number;
}

export function IntroLoader() {
  const [visible, setVisible] = useState(true);
  const [coords, setCoords] = useState<BlueprintCoords | null>(null);

  const overlayRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const guidesGroupRef = useRef<SVGGElement>(null);

  // Step 1: Lock scroll, measure [data-hero-circle], and set exact coords before building GSAP timeline
  useEffect(() => {
    const win = window as unknown as { __akobirIntroRevealed?: boolean };
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const navEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    const isReload = navEntry?.type === 'reload';

    let skipIntro = Boolean(win.__akobirIntroRevealed) || reduceMotion;
    try {
      if (isReload) {
        window.sessionStorage.removeItem('akobir:skip-home-intro');
        skipIntro = reduceMotion;
      } else if (window.sessionStorage.getItem('akobir:skip-home-intro') === '1') {
        skipIntro = true;
        window.sessionStorage.removeItem('akobir:skip-home-intro');
      } else if (
        navEntry?.type === 'back_forward' &&
        /\/(community|certificates)(\/|$)/.test(document.referrer)
      ) {
        skipIntro = true;
      }
    } catch {
      // ignore storage errors
    }

    if (skipIntro) {
      win.__akobirIntroRevealed = true;
      document.body.style.overflow = '';
      window.dispatchEvent(new CustomEvent('akobir:intro-reveal'));
      setVisible(false);
      return;
    }

    window.scrollTo(0, 0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const measure = () => {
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
          return;
        }
      }
      setCoords({
        w: window.innerWidth * 0.8,
        h: window.innerHeight,
        cx: window.innerWidth * 0.4,
        cy: window.innerHeight * 0.54,
        r: Math.min(window.innerWidth, window.innerHeight) * 0.38,
      });
    };

    const raf = requestAnimationFrame(measure);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Step 2: Once exact coords are committed to SVG DOM, measure exact getTotalLength() and run GSAP
  useEffect(() => {
    if (!coords) return;
    const svg = svgRef.current;
    if (!svg) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const guides = Array.from(svg.querySelectorAll<SVGGeometryElement>('[data-bp="guide"]'));
    const circles = Array.from(svg.querySelectorAll<SVGGeometryElement>('[data-bp="circle"]'));
    const diagonals = Array.from(svg.querySelectorAll<SVGGeometryElement>('[data-bp="diag"]'));
    const monogram = Array.from(svg.querySelectorAll<SVGGeometryElement>('[data-bp="mono"]'));

    const prepStroke = (els: SVGGeometryElement[]) => {
      els.forEach((el) => {
        const len = el.getTotalLength ? el.getTotalLength() : 1000;
        el.style.strokeDasharray = `${len}`;
        el.style.strokeDashoffset = `${len}`;
      });
    };

    prepStroke(guides);
    prepStroke(circles);
    prepStroke(diagonals);
    prepStroke(monogram);

    const tl = gsap.timeline({ paused: true });

    tl.to(
      guides,
      {
        strokeDashoffset: 0,
        duration: 0.85,
        stagger: 0.035,
        ease: 'power2.inOut',
      },
      0,
    )
      .to(
        circles,
        {
          strokeDashoffset: 0,
          duration: 0.95,
          stagger: 0.12,
          ease: 'power2.inOut',
          onComplete: () => {
            circles.forEach((el) => {
              if (el.dataset.dash) el.style.strokeDasharray = el.dataset.dash;
            });
          },
        },
        0.2,
      )
      .to(
        diagonals,
        {
          strokeDashoffset: 0,
          duration: 0.85,
          stagger: 0.045,
          ease: 'power2.inOut',
          onComplete: () => {
            diagonals.forEach((el) => {
              if (el.dataset.dash) el.style.strokeDasharray = el.dataset.dash;
            });
          },
        },
        0.5,
      )
      .to(
        guidesGroupRef.current,
        {
          opacity: 0.38,
          duration: 0.55,
          ease: 'power2.out',
        },
        1.35,
      )
      .to(
        monogram,
        {
          strokeDashoffset: 0,
          duration: 0.9,
          stagger: 0.16,
          ease: 'power2.inOut',
        },
        1.4,
      );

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
    let phase3Started = false;
    let rafId = 0;
    let holdTimer = 0;
    let revealTimer = 0;

    const tick = () => {
      if (phase3Started) return;
      const elapsed = (performance.now() - scrubStart) / 1000;
      const timeRatio = Math.min(1, elapsed / 0.95);
      const assetRatio = (fontsDone ? 0.5 : 0.25) + (imgDone ? 0.5 : 0.25);
      const loadProgress = Math.min(timeRatio, assetRatio);

      const targetTime = loadProgress * progressCap;
      currentTime += (targetTime - currentTime) * 0.12;
      tl.time(currentTime);

      if (loadProgress >= 1 && Math.abs(targetTime - currentTime) < 0.025) {
        phase3Started = true;
        tl.tweenTo(totalDur, {
          duration: 1.35,
          ease: 'power1.inOut',
          onComplete: () => {
            holdTimer = window.setTimeout(() => {
              revealTimer = window.setTimeout(() => {
                window.dispatchEvent(new CustomEvent('akobir:intro-reveal'));
              }, 600);
              gsap.to(overlayRef.current, {
                opacity: 0,
                duration: 0.8,
                ease: 'power2.out',
                onComplete: () => {
                  if (overlayRef.current) {
                    overlayRef.current.setAttribute('data-hidden', 'true');
                    overlayRef.current.style.pointerEvents = 'none';
                  }
                  document.body.style.overflow = prevOverflow === 'hidden' ? '' : prevOverflow;
                  setVisible(false);
                },
              });
            }, 350);
          },
        });
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(holdTimer);
      window.clearTimeout(revealTimer);
      tl.kill();
      document.body.style.overflow = prevOverflow === 'hidden' ? '' : prevOverflow;
    };
  }, [coords]);

  if (!visible) return null;

  const c = coords ?? { w: 1152, h: 900, cx: 576, cy: 490, r: 380 };
  const { w, h, cx, cy, r } = c;
  const smallR = r * 0.54;

  // Geometric AQ monogram centered cleanly inside inner circle
  const aTopY = cy - smallR * 0.65;
  const aBaseY = cy + smallR * 0.58;
  const aLeftX = cx - smallR * 0.86;
  const aMidX = cx - smallR * 0.36;
  const aRightX = cx + smallR * 0.14;
  const aCrossY = cy + smallR * 0.1;
  const qCx = cx + smallR * 0.54;
  const qCy = cy - smallR * 0.02;
  const qR = smallR * 0.48;

  return (
    <div
      ref={overlayRef}
      data-intro-loader
      className="fixed inset-0 h-[100lvh] z-[9999] bg-black pointer-events-auto select-none overflow-hidden"
    >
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
          style={{ opacity: coords ? 1 : 0 }}
          preserveAspectRatio="xMidYMid slice"
        >
          <g ref={guidesGroupRef}>
            {/* Horizontal Guides */}
            <line data-bp="guide" x1="0" y1={aTopY} x2={w} y2={aTopY} stroke="rgba(255,255,255,0.28)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <line data-bp="guide" x1="0" y1={cy - smallR * 0.38} x2={w} y2={cy - smallR * 0.38} stroke="rgba(255,255,255,0.22)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <line data-bp="guide" x1="0" y1={aCrossY} x2={w} y2={aCrossY} stroke="rgba(255,255,255,0.35)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <line data-bp="guide" x1="0" y1={aBaseY - 14} x2={w} y2={aBaseY - 14} stroke="rgba(255,255,255,0.25)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <line data-bp="guide" x1="0" y1={aBaseY - 6} x2={w} y2={aBaseY - 6} stroke="rgba(255,255,255,0.35)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <line data-bp="guide" x1="0" y1={aBaseY} x2={w} y2={aBaseY} stroke="rgba(255,255,255,0.55)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <line data-bp="guide" x1="0" y1={aBaseY + 10} x2={w} y2={aBaseY + 10} stroke="rgba(255,255,255,0.25)" strokeWidth="1" vectorEffect="non-scaling-stroke" />

            {/* 2 Solid Vertical Guides tangent to big circle */}
            <line data-bp="guide" x1={cx - r} y1="0" x2={cx - r} y2={h} stroke="rgba(255,255,255,0.38)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <line data-bp="guide" x1={cx + r} y1="0" x2={cx + r} y2={h} stroke="rgba(255,255,255,0.38)" strokeWidth="1" vectorEffect="non-scaling-stroke" />

            {/* Vertical dotted center axis & 2 dotted diagonals */}
            <line data-bp="diag" data-dash="1 3" x1={cx} y1="0" x2={cx} y2={h} stroke="rgba(255,255,255,0.4)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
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
                    stroke="rgba(255,255,255,0.32)"
                    strokeWidth="1"
                    vectorEffect="non-scaling-stroke"
                  />
                  <line
                    data-bp="diag"
                    x1={aMidX + offset + slopeR * aTopY}
                    y1="0"
                    x2={aMidX + offset - slopeR * (h - aTopY)}
                    y2={h}
                    stroke="rgba(255,255,255,0.32)"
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
            stroke="#CCCCCC"
            strokeWidth="1.75"
            vectorEffect="non-scaling-stroke"
          />
          <line
            data-bp="mono"
            x1={(aLeftX + aMidX) / 2}
            y1={aCrossY}
            x2={(aRightX + aMidX) / 2}
            y2={aCrossY}
            fill="none"
            stroke="#CCCCCC"
            strokeWidth="1.75"
            vectorEffect="non-scaling-stroke"
          />
          <circle
            data-bp="mono"
            cx={qCx}
            cy={qCy}
            r={qR}
            fill="none"
            stroke="#CCCCCC"
            strokeWidth="1.75"
            vectorEffect="non-scaling-stroke"
          />
          <line
            data-bp="mono"
            x1={qCx + qR * 0.25}
            y1={qCy + qR * 0.25}
            x2={qCx + qR * 1.05}
            y2={qCy + qR * 1.05}
            fill="none"
            stroke="#CCCCCC"
            strokeWidth="1.75"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    </div>
  );
}
