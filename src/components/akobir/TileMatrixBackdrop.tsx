'use client';

import React, { useEffect, useRef } from 'react';

export function TileMatrixBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    let time = 0;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = (e.clientX - rect.left) * dpr;
      pointerY = (e.clientY - rect.top) * dpr;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      if (w > 0 && h > 0) {
        ctx.clearRect(0, 0, w, h);

        const size = 56 * dpr;
        const gap = 8 * dpr;
        const step = size + gap;
        const radius = 10 * dpr;

        // Moving volumetric diagonal beam center
        const beamX = ((Math.sin(time * 0.45) + 1) * 0.5) * w;
        const beamY = h * 0.45;

        for (let y = gap; y < h; y += step) {
          for (let x = gap; x < w; x += step) {
            const cx = x + size * 0.5;
            const cy = y + size * 0.5;

            // Distance to diagonal beam
            const diagDist = Math.abs((cx - beamX) * 0.7 + (cy - beamY) * 0.5);
            const beamGlow = Math.max(0, 1 - diagDist / (w * 0.32));

            // Distance to user pointer
            let ptrGlow = 0;
            if (pointerX > -5000) {
              const pDist = Math.hypot(cx - pointerX, cy - pointerY);
              ptrGlow = Math.max(0, 1 - pDist / (240 * dpr));
            }

            const totalGlow = Math.min(1, beamGlow * 0.45 + ptrGlow * 0.85);
            const borderAlpha = 0.035 + totalGlow * 0.16;
            const fillAlpha = 0.012 + totalGlow * 0.055;

            const isDark = document.body.classList.contains('dark');
            ctx.beginPath();
            ctx.roundRect(x, y, size, size, radius);
            ctx.fillStyle = isDark
              ? `rgba(200, 255, 0, ${fillAlpha * 0.45})`
              : `rgba(37, 65, 255, ${fillAlpha * 0.45})`;
            ctx.fill();

            ctx.strokeStyle = isDark
              ? `rgba(255, 255, 255, ${borderAlpha})`
              : `rgba(17, 18, 20, ${borderAlpha * 1.1})`;
            ctx.lineWidth = 1 * dpr;
            ctx.stroke();
          }
        }
      }

      if (!reduceMotion) {
        time += 0.016;
        raf = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 w-full h-full opacity-75"
      style={{
        WebkitMaskImage:
          'radial-gradient(ellipse 85% 80% at 50% 50%, #000 35%, transparent 100%)',
        maskImage:
          'radial-gradient(ellipse 85% 80% at 50% 50%, #000 35%, transparent 100%)',
      }}
    />
  );
}
