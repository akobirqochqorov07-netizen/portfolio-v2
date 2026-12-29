'use client';

import React from 'react';

const PAPER = '#EDE6D6';
const INK = '#121110';
const STICKY = '#F2C230';
const RED = '#C23B22';

function HalftoneDefs({ id }: { id: string }) {
  return (
    <defs>
      <pattern id={`${id}-ht`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
        <circle cx="2" cy="2" r="1.45" fill={INK} />
      </pattern>
      <pattern id={`${id}-ht-light`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
        <circle cx="2.5" cy="2.5" r="0.95" fill={INK} opacity="0.55" />
      </pattern>
      <filter id={`${id}-cutout`} x="-15%" y="-15%" width="130%" height="130%">
        <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#000000" floodOpacity="0.48" />
      </filter>
    </defs>
  );
}

/** Megaphone sticker with thick die-cut white border + yellow hand-drawn rays */
export function MegaphoneSticker({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 150" className={className} aria-hidden>
      <HalftoneDefs id="mega" />
      <g filter="url(#mega-cutout)">
        {/* jagged white die-cut paper silhouette */}
        <path
          d="M22 68 L36 42 L84 22 L126 8 L142 32 L152 72 L134 98 L96 92 L84 128 L56 138 L46 108 L18 96 Z"
          fill={PAPER}
          stroke={PAPER}
          strokeWidth="12"
          strokeLinejoin="round"
        />
        {/* cone body */}
        <path d="M52 72 L118 28 L136 86 L62 94 Z" fill={`url(#mega-ht)`} stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M52 72 L118 28 L126 56 L58 84 Z" fill={PAPER} fillOpacity="0.55" />
        {/* bell opening */}
        <ellipse cx="127" cy="57" rx="13" ry="30" transform="rotate(-16 127 57)" fill={INK} stroke={PAPER} strokeWidth="2.5" />
        <ellipse cx="125" cy="57" rx="7" ry="18" transform="rotate(-16 125 57)" fill={`url(#mega-ht-light)`} />
        {/* handle & rear */}
        <rect x="34" y="70" width="22" height="24" rx="5" transform="rotate(-16 45 82)" fill={INK} />
        <path d="M62 94 L72 126 L54 130 L45 96 Z" fill={INK} />
        {/* yellow sound rays */}
        <g stroke={STICKY} strokeWidth="4" strokeLinecap="round">
          <path d="M148 34 L168 22" />
          <path d="M153 52 L175 50" />
          <path d="M149 70 L169 78" />
        </g>
      </g>
    </svg>
  );
}

/** Halftone laptop sticker */
export function LaptopSticker({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 190 140" className={className} aria-hidden>
      <HalftoneDefs id="lap" />
      <g filter="url(#lap-cutout)">
        <path
          d="M28 24 L158 14 L166 86 L180 116 L152 128 L18 122 L10 102 L26 80 Z"
          fill={PAPER}
          stroke={PAPER}
          strokeWidth="12"
          strokeLinejoin="round"
        />
        {/* lid */}
        <path d="M36 28 L152 20 L158 86 L34 88 Z" fill={INK} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <path d="M43 35 L145 28 L150 79 L42 81 Z" fill={`url(#lap-ht-light)`} />
        {/* code bars */}
        <g fill={PAPER}>
          <rect x="50" y="42" width="44" height="4" rx="2" transform="rotate(-3 50 42)" />
          <rect x="51" y="52" width="66" height="4" rx="2" transform="rotate(-3 51 52)" />
          <rect x="52" y="62" width="38" height="4" rx="2" transform="rotate(-3 52 62)" />
        </g>
        <rect x="96" y="60" width="22" height="5" rx="2" transform="rotate(-3 96 60)" fill={STICKY} />
        {/* base keyboard */}
        <path d="M34 88 L158 86 L172 114 L18 112 Z" fill={`url(#lap-ht)`} stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M68 102 L120 102 L124 109 L64 109 Z" fill={INK} />
      </g>
    </svg>
  );
}

/** Halftone human brain sticker (AI / Quiz) */
export function BrainSticker({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 170 150" className={className} aria-hidden>
      <HalftoneDefs id="brn" />
      <g filter="url(#brn-cutout)">
        <path
          d="M28 72 C 18 46, 42 20, 74 20 C 102 12, 138 24, 148 54 C 158 82, 136 108, 108 112 L94 134 L72 128 L66 108 C 40 106, 22 92, 28 72 Z"
          fill={PAPER}
          stroke={PAPER}
          strokeWidth="12"
          strokeLinejoin="round"
        />
        <path
          d="M36 70 C 26 48, 48 28, 76 28 C 102 20, 132 32, 140 58 C 148 80, 130 102, 104 104 C 98 116, 92 124, 86 126 L74 122 L70 102 C 48 100, 32 88, 36 70 Z"
          fill={`url(#brn-ht)`}
          stroke={INK}
          strokeWidth="3.5"
        />
        {/* organic folds */}
        <g fill="none" stroke={PAPER} strokeWidth="3.2" strokeLinecap="round">
          <path d="M52 54 C 66 44, 78 58, 92 48 C 104 38, 120 48, 126 62" />
          <path d="M46 72 C 62 66, 74 82, 90 74 C 104 66, 118 76, 128 84" />
          <path d="M62 90 C 76 86, 86 96, 104 92" />
          <path d="M84 30 C 82 48, 86 64, 82 88" />
        </g>
        <circle cx="116" cy="48" r="5" fill={STICKY} stroke={INK} strokeWidth="2" />
      </g>
    </svg>
  );
}

/** Halftone studio headphones sticker */
export function HeadphonesSticker({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 160" className={className} aria-hidden>
      <HalftoneDefs id="hp" />
      <g filter="url(#hp-cutout)">
        <path
          d="M22 96 C 18 42, 46 14, 80 14 C 114 14, 142 42, 138 96 L142 122 L114 140 L98 118 L104 82 C 104 54, 56 54, 56 82 L62 118 L46 140 L18 122 Z"
          fill={PAPER}
          stroke={PAPER}
          strokeWidth="12"
          strokeLinejoin="round"
        />
        <path d="M32 92 C 30 46, 52 24, 80 24 C 108 24, 130 46, 128 92" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" />
        <path d="M36 90 C 34 50, 54 30, 80 30 C 106 30, 126 50, 124 90" fill="none" stroke={`url(#hp-ht-light)`} strokeWidth="6" strokeLinecap="round" />
        <rect x="20" y="84" width="28" height="48" rx="12" transform="rotate(-8 34 108)" fill={INK} />
        <rect x="25" y="92" width="16" height="32" rx="7" transform="rotate(-8 33 108)" fill={`url(#hp-ht-light)`} />
        <rect x="112" y="84" width="28" height="48" rx="12" transform="rotate(8 126 108)" fill={INK} />
        <rect x="119" y="92" width="16" height="32" rx="7" transform="rotate(8 127 108)" fill={`url(#hp-ht-light)`} />
        <circle cx="33" cy="108" r="3.5" fill={STICKY} />
        <circle cx="127" cy="108" r="3.5" fill={STICKY} />
      </g>
    </svg>
  );
}

/** Halftone smartphone sticker (Videos / Reels) */
export function PhoneSticker({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 130 175" className={className} aria-hidden>
      <HalftoneDefs id="ph" />
      <g filter="url(#ph-cutout)">
        <path
          d="M28 16 L108 10 L118 156 L24 166 L14 28 Z"
          fill={PAPER}
          stroke={PAPER}
          strokeWidth="12"
          strokeLinejoin="round"
        />
        <rect x="26" y="18" width="76" height="138" rx="13" transform="rotate(-4 64 87)" fill={INK} />
        <rect x="34" y="30" width="60" height="108" rx="6" transform="rotate(-4 64 84)" fill={`url(#ph-ht-light)`} />
        {/* play triangle */}
        <path d="M56 72 L80 84 L57 98 Z" fill={RED} stroke={PAPER} strokeWidth="2.5" strokeLinejoin="round" />
        {/* speaker bar */}
        <rect x="52" y="23" width="22" height="3.5" rx="2" transform="rotate(-4 63 25)" fill={PAPER} opacity="0.65" />
      </g>
    </svg>
  );
}

/** Halftone magnifying glass sticker (UI/UX roast) */
export function MagnifierSticker({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 160" className={className} aria-hidden>
      <HalftoneDefs id="mag" />
      <g filter="url(#mag-cutout)">
        <path
          d="M36 28 C 72 8, 120 26, 126 68 C 132 98, 114 118, 96 126 L138 148 L120 154 L76 130 C 32 134, 8 92, 22 52 Z"
          fill={PAPER}
          stroke={PAPER}
          strokeWidth="12"
          strokeLinejoin="round"
        />
        <path d="M98 102 L134 138 L122 148 L86 112 Z" fill={INK} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <circle cx="68" cy="68" r="42" fill={INK} />
        <circle cx="68" cy="68" r="32" fill={`url(#mag-ht-light)`} stroke={PAPER} strokeWidth="3" />
        {/* lens glare */}
        <path d="M48 56 C 52 44, 62 40, 74 42" fill="none" stroke={PAPER} strokeWidth="4.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** Halftone watchful eye sticker */
export function EyeSticker({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 120" className={className} aria-hidden>
      <HalftoneDefs id="eye" />
      <g filter="url(#eye-cutout)">
        <path
          d="M16 62 C 42 18, 138 18, 164 62 C 138 104, 42 104, 16 62 Z"
          fill={PAPER}
          stroke={PAPER}
          strokeWidth="16"
          strokeLinejoin="round"
        />
        <path d="M22 60 C 48 24, 132 24, 158 60 C 132 96, 48 96, 22 60 Z" fill={PAPER} stroke={INK} strokeWidth="4.5" />
        <circle cx="90" cy="60" r="24" fill={`url(#eye-ht)`} stroke={INK} strokeWidth="3.5" />
        <circle cx="90" cy="60" r="10" fill={INK} />
        <circle cx="97" cy="53" r="4.5" fill={PAPER} />
      </g>
    </svg>
  );
}
