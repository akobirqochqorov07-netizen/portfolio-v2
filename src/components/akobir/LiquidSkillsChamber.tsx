'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Smartphone } from 'lucide-react';
import { SKILLS } from '@/data/akobirPortfolio';
import { useAkobirLang } from '@/context/AkobirLangContext';

const SKILL_DETAILS: Record<string, string> = {
  'HTML & CSS': 'Semantic HTML5, CSS Grid/Flexbox, hardware-accelerated animations',
  'Tailwind CSS': 'Design tokens, responsive layouts, custom glass & dark-mode systems',
  'JS & TypeScript': 'Type-safe architectures, async state flows, clean functional patterns',
  'React & Next.js': 'App Router, Server Actions, SSR/static export, performance tuning',
  'Agile & Scrum': 'Sprint planning, backlog prioritization, iterative product delivery',
  'BPMN & UML': 'Business process mapping, sequence diagrams, system logic flows',
  'PRD Design': 'Product requirements, user stories, acceptance criteria & scope metrics',
  'Figma (UI/UX)': 'Wireframing, interactive prototypes, component systems & handoff',
  'Data Analysis & SQL': 'Relational queries, KPI tracking, dashboard metrics & insights',
};

interface LiquidCellProps {
  name: string;
  level: number;
  category: string;
  isSelected: boolean;
  onSelect: () => void;
  tiltRef: React.MutableRefObject<{ angle: number; waveAmp: number; phase: number }>;
}

function LiquidSkillCell({
  name,
  level,
  category,
  isSelected,
  onSelect,
  tiltRef,
}: LiquidCellProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      if (w > 0 && h > 0) {
        ctx.clearRect(0, 0, w, h);

        const { angle, waveAmp, phase } = tiltRef.current;
        const fillY = h * (1 - level / 100);
        const slope = Math.tan(angle) * (w * 0.45);

        // Back wave layer (deeper violet)
        ctx.beginPath();
        ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += Math.max(4, Math.floor(w / 28))) {
          const norm = x / w - 0.5;
          const wave =
            Math.sin(x * 0.035 + phase * 1.15) * (3.5 * dpr + waveAmp * 8 * dpr) +
            Math.cos(x * 0.02 - phase * 0.8) * (2 * dpr);
          const y = fillY + norm * slope + wave;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.closePath();

        const isDark = document.body.classList.contains('dark');

        const gradBack = ctx.createLinearGradient(0, fillY - 10, 0, h);
        gradBack.addColorStop(0, isDark ? 'rgba(200, 255, 0, 0.28)' : 'rgba(163, 230, 53, 0.45)');
        gradBack.addColorStop(1, isDark ? 'rgba(132, 204, 22, 0.45)' : 'rgba(101, 163, 13, 0.55)');
        ctx.fillStyle = gradBack;
        ctx.fill();

        // Front wave layer (brighter translucent liquid)
        ctx.beginPath();
        ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += Math.max(4, Math.floor(w / 28))) {
          const norm = x / w - 0.5;
          const wave =
            Math.sin(x * 0.045 - phase * 1.45 + 1.2) * (2.5 * dpr + waveAmp * 6 * dpr);
          const y = fillY + norm * slope * 0.92 + wave + 2 * dpr;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.closePath();

        const gradFront = ctx.createLinearGradient(0, fillY, 0, h);
        gradFront.addColorStop(0, isDark ? 'rgba(220, 255, 80, 0.45)' : 'rgba(200, 255, 0, 0.65)');
        gradFront.addColorStop(0.5, isDark ? 'rgba(200, 255, 0, 0.28)' : 'rgba(163, 230, 53, 0.5)');
        gradFront.addColorStop(1, isDark ? 'rgba(63, 98, 18, 0.65)' : 'rgba(77, 124, 15, 0.55)');
        ctx.fillStyle = gradFront;
        ctx.fill();

        // Specular liquid meniscus line on top surface
        ctx.beginPath();
        for (let x = 0; x <= w; x += Math.max(4, Math.floor(w / 28))) {
          const norm = x / w - 0.5;
          const wave =
            Math.sin(x * 0.045 - phase * 1.45 + 1.2) * (2.5 * dpr + waveAmp * 6 * dpr);
          const y = fillY + norm * slope * 0.92 + wave + 2 * dpr;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.lineWidth = 1.4 * dpr;
        ctx.stroke();
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [level, tiltRef]);

  return (
    <button
      type="button"
      onClick={onSelect}
      className="group relative h-[96px] sm:h-[104px] rounded-2xl overflow-hidden border text-left transition-all cursor-pointer"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: isSelected ? 'var(--accent)' : 'var(--border-subtle)',
        boxShadow: isSelected ? '0 0 22px var(--accent-glow)' : undefined,
      }}
    >
      {/* Real-time simulated liquid canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Specular glass rim */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none rounded-2xl"
        style={{
          boxShadow:
            'inset 0 1px 0 rgba(255,255,255,0.25), inset 0 -1px 0 rgba(255,255,255,0.08)',
        }}
      />

      {/* Crisp foreground label */}
      <div className="relative z-10 h-full p-3.5 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2">
          <span
            className="text-[9px] uppercase tracking-[0.18em] font-semibold"
            style={{ color: 'var(--text-muted)' }}
          >
            {category}
          </span>
          <span
            className="text-xs font-mono font-bold"
            style={{ color: 'var(--text-primary)' }}
          >
            {level}%
          </span>
        </div>
        <span
          className="text-xs sm:text-[13px] font-extrabold uppercase tracking-tight leading-tight"
          style={{ color: 'var(--text-primary)' }}
        >
          {name}
        </span>
      </div>
    </button>
  );
}

export function LiquidSkillsChamber() {
  const { t } = useAkobirLang();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [gyroEnabled, setGyroEnabled] = useState(false);
  const [needsIOSPermission, setNeedsIOSPermission] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Shared spring physics state for liquid angle, velocity, and wave amplitude
  const tiltRef = useRef({ angle: 0, waveAmp: 0.15, phase: 0 });
  const targetTiltRef = useRef(0);
  const lastPointerX = useRef<number | null>(null);

  useEffect(() => {
    // Check if iOS requires explicit permission for DeviceOrientationEvent
    const DOE = window.DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<'granted' | 'denied'>;
    };
    if (DOE && typeof DOE.requestPermission === 'function') {
      setNeedsIOSPermission(true);
    }

    const onOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma === null) return;
      setGyroEnabled(true);
      // gamma is left/right tilt (-90 to 90 deg). Clamp to +-35 deg for natural liquid slosh
      const clamped = Math.max(-35, Math.min(35, e.gamma));
      const nextAngle = (clamped * Math.PI) / 180;
      const delta = Math.abs(nextAngle - targetTiltRef.current);
      targetTiltRef.current = nextAngle;
      tiltRef.current.waveAmp = Math.min(1.2, tiltRef.current.waveAmp + delta * 2.2);
    };

    window.addEventListener('deviceorientation', onOrientation);

    let raf = 0;
    let vel = 0;
    const stepPhysics = () => {
      const state = tiltRef.current;
      // Spring-damper for natural liquid inertia
      const force = (targetTiltRef.current - state.angle) * 0.12;
      vel = (vel + force) * 0.84;
      state.angle += vel;
      state.waveAmp = Math.max(0.12, state.waveAmp * 0.96 + Math.abs(vel) * 1.8);
      state.phase += 0.045 + Math.abs(vel) * 0.35;
      raf = requestAnimationFrame(stepPhysics);
    };
    raf = requestAnimationFrame(stepPhysics);

    return () => {
      window.removeEventListener('deviceorientation', onOrientation);
      cancelAnimationFrame(raf);
    };
  }, []);

  const requestGyro = async () => {
    const DOE = window.DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<'granted' | 'denied'>;
    };
    if (DOE && typeof DOE.requestPermission === 'function') {
      try {
        const res = await DOE.requestPermission();
        if (res === 'granted') {
          setGyroEnabled(true);
          setNeedsIOSPermission(false);
        }
      } catch {
        // Ignore if user declines
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1 to 1
    targetTiltRef.current = normX * 0.28;

    if (lastPointerX.current !== null) {
      const speed = Math.abs(e.clientX - lastPointerX.current);
      tiltRef.current.waveAmp = Math.min(1.25, tiltRef.current.waveAmp + speed * 0.012);
    }
    lastPointerX.current = e.clientX;
  };

  const handlePointerLeave = () => {
    lastPointerX.current = null;
    if (!gyroEnabled) targetTiltRef.current = 0;
  };

  const activeSkill = SKILLS[selectedIdx];

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="flex flex-col gap-5"
    >
      {/* Top Status & Motion Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ backgroundColor: 'var(--accent)' }}
          />
          <p
            data-lw="word"
            className="text-[11px] uppercase tracking-[0.22em] font-semibold"
            style={{ color: 'var(--text-muted)' }}
          >
            {gyroEnabled ? t.experience.liquidGyro : t.experience.liquidLabel}
          </p>
        </div>

        {needsIOSPermission && !gyroEnabled && (
          <button
            type="button"
            onClick={requestGyro}
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] uppercase tracking-widest transition-colors cursor-pointer"
            style={{
              borderColor: 'var(--accent)',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
            }}
          >
            <Smartphone className="w-3 h-3" />
            <span>{t.experience.enableTilt}</span>
          </button>
        )}
      </div>

      {/* 3x3 Real Liquid Skill Vessels */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {SKILLS.map((skill, idx) => (
          <LiquidSkillCell
            key={skill.name}
            name={skill.name}
            level={skill.level}
            category={skill.category}
            isSelected={idx === selectedIdx}
            onSelect={() => {
              setSelectedIdx(idx);
              tiltRef.current.waveAmp = 1.0;
            }}
            tiltRef={tiltRef}
          />
        ))}
      </div>

      {/* Selected Skill Inspector */}
      <div
        className="rounded-2xl border px-4 py-3 flex flex-wrap items-center justify-between gap-2"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-card)',
        }}
      >
        <div>
          <span
            className="text-[10px] uppercase tracking-[0.2em] font-semibold"
            style={{ color: 'var(--accent-text)' }}
          >
            {activeSkill.name} · {activeSkill.level}%
          </span>
          <p className="text-xs sm:text-sm mt-0.5" style={{ color: 'var(--text-primary)' }}>
            {(t.skillDetails as Record<string, string>)[
              activeSkill.name === 'React & Next.js' ? 'React_NextJS' : activeSkill.name
            ] ?? SKILL_DETAILS[activeSkill.name]}
          </p>
        </div>
      </div>
    </div>
  );
}
