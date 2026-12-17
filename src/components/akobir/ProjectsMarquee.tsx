'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ALL_PROJECTS, type AllProjectItem } from '@/data/akobirPortfolio';

const ROW_1_BASE = ALL_PROJECTS.slice(0, 8);
const ROW_2_BASE = ALL_PROJECTS.slice(7);

const ROW_1 = [...ROW_1_BASE, ...ROW_1_BASE, ...ROW_1_BASE];
const ROW_2 = [...ROW_2_BASE, ...ROW_2_BASE, ...ROW_2_BASE];

interface MarqueeCardProps {
  proj: AllProjectItem;
  index: number;
  variant: 'a' | 'b';
  isVisible: boolean;
}

function MarqueeCard({ proj, index, variant, isVisible }: MarqueeCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 12,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  const kenBurnsClass = variant === 'a' ? 'marquee-kenburns-a' : 'marquee-kenburns-b';
  const delaySec = -((index * 2.3) % 14);
  const sheenDelaySec = -((index * 1.1) % 7);
  const playState = isVisible ? 'running' : 'paused';

  return (
    <a
      ref={cardRef}
      href={proj.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="group relative w-[340px] sm:w-[420px] h-[220px] sm:h-[270px] shrink-0 rounded-2xl overflow-hidden border border-white/15 bg-[#090B0E] transition-[border-color,box-shadow] duration-300 hover:border-[#C8FF00]/60 hover:shadow-[0_20px_50px_rgba(0,0,0,0.65),0_0_24px_rgba(200,255,0,0.12)]"
      style={{
        transform: tilt.active
          ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(8px)`
          : 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
        transition: tilt.active
          ? 'transform 120ms ease-out'
          : 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
      }}
    >
      <img
        src={proj.previewImage}
        alt={`${proj.name} preview`}
        loading="lazy"
        decoding="async"
        className={`w-full h-full object-cover ${kenBurnsClass} transition-[filter] duration-500 group-hover:brightness-110`}
        style={{
          animationDelay: `${delaySec}s`,
          animationPlayState: playState,
          willChange: 'transform',
        }}
      />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(7,8,10,0.16) 0%, rgba(7,8,10,0.28) 50%, rgba(7,8,10,0.92) 100%)',
        }}
      />

      <div
        className="marquee-sheen-sweep absolute inset-y-0 w-1/3 pointer-events-none opacity-30 group-hover:opacity-55"
        style={{
          animationDelay: `${sheenDelaySec}s`,
          animationPlayState: playState,
          background:
            'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.14) 50%, transparent 100%)',
        }}
      />

      {tilt.active && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(240px circle at ${tilt.gx}% ${tilt.gy}%, rgba(200, 255, 0, 0.18), transparent 70%)`,
          }}
        />
      )}

      <div className="absolute inset-x-4 top-4 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full text-white bg-[#0B0D12]/80 border border-white/20 shadow-md">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF00] animate-pulse" />
          {proj.tag}
        </span>
        <span className="w-8 h-8 rounded-full flex items-center justify-center text-white bg-[#0B0D12]/80 border border-white/20 shadow-md transition-all duration-300 group-hover:bg-[#C8FF00] group-hover:text-black group-hover:border-[#C8FF00] group-hover:scale-110">
          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>

      <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-2">
        <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white transition-transform duration-300 group-hover:translate-x-1">
          {proj.name}
        </h3>
        <span className="text-[10px] uppercase tracking-[0.22em] text-[#C8FF00] opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 font-semibold">
          LIVE ↗
        </span>
      </div>
    </a>
  );
}

export function ProjectsMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { rootMargin: '250px 0px' }
    );
    io.observe(section);

    let rafId = 0;
    const updateTransforms = () => {
      rafId = 0;
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const offset = (window.innerHeight - rect.top) * 0.28;
      if (row1Ref.current) {
        row1Ref.current.style.transform = `translate3d(${offset - 220}px, 0, 0)`;
      }
      if (row2Ref.current) {
        row2Ref.current.style.transform = `translate3d(${-(offset - 220)}px, 0, 0)`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateTransforms);
      }
    };

    updateTransforms();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-24 overflow-hidden relative z-20"
      style={{ backgroundColor: 'var(--bg-page)' }}
    >
      <div className="flex flex-col gap-3">
        <div ref={row1Ref} className="flex gap-3 w-max" style={{ willChange: 'transform' }}>
          {ROW_1.map((proj, idx) => (
            <MarqueeCard key={`r1-${idx}`} proj={proj} index={idx} variant="a" isVisible={isVisible} />
          ))}
        </div>

        <div ref={row2Ref} className="flex gap-3 w-max" style={{ willChange: 'transform' }}>
          {ROW_2.map((proj, idx) => (
            <MarqueeCard key={`r2-${idx}`} proj={proj} index={idx} variant="b" isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}
