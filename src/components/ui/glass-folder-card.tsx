'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MoreHorizontal, Plus } from 'lucide-react';
import type { AllProjectItem } from '@/data/akobirPortfolio';

export type FolderVariant = 'frosted-plus' | 'pearl-dots' | 'smoked-dark';

export interface ProjectFolderGroup {
  id: string;
  title: string;
  subtitle: string;
  variant: FolderVariant;
  items: AllProjectItem[];
}

function FolderBackShape({
  tabSide,
  fill,
  stroke,
  imageSrc,
}: {
  tabSide: 'left' | 'right';
  fill: string;
  stroke: string;
  imageSrc?: string;
}) {
  const uid = React.useId().replace(/:/g, '');
  const d =
    tabSide === 'left'
      ? 'M 24 0 L 128 0 C 142 0 148 8 156 18 L 164 28 C 170 35 178 38 190 38 L 336 38 C 349 38 360 49 360 62 L 360 226 C 360 239 349 250 336 250 L 24 250 C 11 250 0 239 0 226 L 0 24 C 0 11 11 0 24 0 Z'
      : 'M 24 38 L 170 38 C 182 38 190 35 196 28 L 204 18 C 212 8 218 0 232 0 L 336 0 C 349 0 360 11 360 24 L 360 226 C 360 239 349 250 336 250 L 24 250 C 11 250 0 239 0 226 L 0 62 C 0 49 11 38 24 38 Z';

  return (
    <svg viewBox="0 0 360 250" className="w-full h-full overflow-visible" aria-hidden>
      <defs>
        <clipPath id={`fb-${uid}`}>
          <path d={d} />
        </clipPath>
      </defs>
      <path d={d} fill={fill} stroke={stroke} strokeWidth="1" />
      {imageSrc && (
        <image
          href={imageSrc}
          x="0"
          y="0"
          width="360"
          height="250"
          preserveAspectRatio="xMidYMid slice"
          clipPath={`url(#fb-${uid})`}
          opacity="0.9"
        />
      )}
    </svg>
  );
}

const FRONT_FLAP_CLIP =
  'polygon(0% 10%, 0% 0%, 34% 0%, 44% 14%, 100% 14%, 100% 100%, 0% 100%)';

export function GlassFolderCluster({
  folders,
}: {
  folders: ProjectFolderGroup[];
  openLabel?: string;
  getDesc?: (item: AllProjectItem) => string;
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const reduce = useReducedMotion();

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-7 items-end pt-36 sm:pt-44 pb-8 relative z-10">
      {folders.map((folder) => {
        const isHovered = hoveredId === folder.id;
        const isFrosted = folder.variant === 'frosted-plus';
        const isPearl = folder.variant === 'pearl-dots';
        const isSmoked = folder.variant === 'smoked-dark';
        const tabSide = isFrosted ? 'left' : 'right';
        const count = folder.items.length;

        return (
          <div
            key={folder.id}
            onMouseEnter={() => setHoveredId(folder.id)}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => setHoveredId((prev) => (prev === folder.id ? null : folder.id))}
            className={`group relative mx-auto w-full max-w-[370px] select-none transition-transform duration-300 ${
              isHovered ? 'z-30' : 'z-10'
            }`}
            style={{ perspective: '1200px' }}
          >
            {/* Folder Container */}
            <div className="relative w-full aspect-[360/250]">
              {/* Back Plate */}
              <div className="absolute inset-0 drop-shadow-[0_24px_45px_rgba(0,0,0,0.45)]">
                <FolderBackShape
                  tabSide={tabSide}
                  fill={
                    isSmoked
                      ? '#151216'
                      : isPearl
                        ? 'rgba(244, 245, 248, 0.92)'
                        : 'rgba(220, 226, 236, 0.88)'
                  }
                  stroke={
                    isSmoked
                      ? 'rgba(255,255,255,0.22)'
                      : 'rgba(255,255,255,0.75)'
                  }
                  imageSrc={isSmoked ? folder.items[0]?.previewImage : undefined}
                />
              </div>

              {/* Project Cards Inside Folder — Expand & Fan Upward on Hover; Click Opens Live Project */}
              <div className="absolute inset-x-3 top-2 bottom-12">
                {folder.items.map((item, idx) => {
                  const reverseIdx = count - 1 - idx; // 0 = frontmost, count-1 = backmost
                  const restY = -6 - reverseIdx * 8;
                  const restRot = (idx - (count - 1) / 2) * 1.3;

                  // On hover, fan cards cleanly upward in a readable cascade so every card is clickable
                  const hoverY = -44 - reverseIdx * 48;
                  const hoverRot = (idx - (count - 1) / 2) * 2.8;
                  const hoverX = (idx - (count - 1) / 2) * 7;

                  return (
                    <motion.a
                      key={item.name}
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      animate={{
                        y: isHovered && !reduce ? hoverY : restY,
                        x: isHovered && !reduce ? hoverX : 0,
                        rotate: isHovered && !reduce ? hoverRot : restRot,
                        scale: isHovered ? 1 : 0.95 - reverseIdx * 0.015,
                      }}
                      whileHover={
                        isHovered
                          ? { y: hoverY - 8, scale: 1.03, transition: { duration: 0.16 } }
                          : undefined
                      }
                      transition={{
                        type: 'spring',
                        stiffness: 250,
                        damping: 22,
                        delay: isHovered ? idx * 0.025 : 0,
                      }}
                      style={{ zIndex: 10 + idx }}
                      className={`group/card absolute inset-x-1 top-0 h-28 rounded-2xl border shadow-[0_12px_28px_rgba(0,0,0,0.28)] px-3 py-2.5 flex items-center gap-3 transition-colors ${
                        isSmoked
                          ? 'bg-[#171920]/95 text-white border-white/20 hover:border-[#C8FF00]/70'
                          : 'bg-white/95 text-[#121216] border-black/10 hover:border-black/30'
                      }`}
                    >
                      {/* Mini Screenshot Thumbnail */}
                      <div className="w-16 h-14 rounded-xl overflow-hidden bg-neutral-900 shrink-0 border border-black/10">
                        {item.previewImage && (
                          <img
                            src={item.previewImage}
                            alt={item.name}
                            className="w-full h-full object-cover object-top"
                            loading="lazy"
                          />
                        )}
                      </div>

                      {/* Project Name + Tag */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-xs font-extrabold uppercase tracking-tight truncate">
                            {item.name}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-50 group-hover/card:opacity-100 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 transition-all" />
                        </div>
                        <p className="text-[9px] font-mono uppercase tracking-wider opacity-55 truncate mt-0.5">
                          {item.tag}
                        </p>
                      </div>
                    </motion.a>
                  );
                })}
              </div>

              {/* Front Liquid Glass Flap (tilts open in 3D on hover) */}
              <motion.div
                animate={{
                  rotateX: isHovered && !reduce ? -22 : 0,
                }}
                transition={{ type: 'spring', stiffness: 250, damping: 24 }}
                style={{
                  transformOrigin: 'bottom center',
                  clipPath: FRONT_FLAP_CLIP,
                  zIndex: 25,
                  background: isSmoked
                    ? 'linear-gradient(150deg, rgba(255,255,255,0.14) 0%, rgba(16,17,22,0.72) 48%, rgba(46,24,18,0.68) 100%)'
                    : isPearl
                      ? 'linear-gradient(155deg, rgba(255,255,255,0.78) 0%, rgba(236,240,248,0.62) 55%, rgba(255,255,255,0.74) 100%)'
                      : 'linear-gradient(150deg, rgba(205,220,242,0.68) 0%, rgba(255,255,255,0.72) 50%, rgba(232,224,218,0.66) 100%)',
                  backdropFilter: 'blur(26px) saturate(165%)',
                  WebkitBackdropFilter: 'blur(26px) saturate(165%)',
                }}
                className={`pointer-events-none absolute inset-x-0 bottom-0 h-[78%] rounded-[24px] p-6 flex flex-col justify-end border shadow-[0_22px_55px_rgba(0,0,0,0.36),inset_0_1px_1px_rgba(255,255,255,0.55)] ${
                  isSmoked
                    ? 'border-white/20 text-white'
                    : 'border-white/75 text-[#121216]'
                }`}
              >
                {/* Liquid Glass Specular Highlights */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-6 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/85 to-transparent"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute -left-8 -top-8 w-40 h-24 rounded-full bg-white/25 blur-xl rotate-[-18deg]"
                />

                {isFrosted && (
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight leading-tight">
                        {folder.title}
                      </h3>
                      <p className="text-xs opacity-60 mt-0.5 font-mono">
                        {folder.items.length} items
                      </p>
                    </div>
                    <span className="w-11 h-11 rounded-2xl bg-[#111216] text-white flex items-center justify-center shadow-[0_8px_20px_rgba(0,0,0,0.35)]">
                      <Plus className="w-5 h-5" />
                    </span>
                  </div>
                )}

                {isPearl && (
                  <div className="flex flex-col justify-between h-full pt-4">
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight leading-tight">
                        {folder.title}
                      </h3>
                      <p className="text-xs opacity-55 mt-0.5 font-mono">
                        {folder.items.length} items
                      </p>
                    </div>
                    <div className="flex justify-end">
                      <span className="w-11 h-11 rounded-2xl bg-white/90 text-[#121216] border border-black/10 flex items-center justify-center shadow-[0_8px_20px_rgba(0,0,0,0.12)]">
                        <MoreHorizontal className="w-5 h-5" />
                      </span>
                    </div>
                  </div>
                )}

                {isSmoked && (
                  <div className="flex flex-col items-end justify-center h-full pr-2">
                    <h3 className="text-lg font-semibold tracking-tight text-white">
                      {folder.title}
                    </h3>
                    <p className="text-xs text-white/60 mt-0.5 font-mono">
                      {folder.items.length} items
                    </p>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
