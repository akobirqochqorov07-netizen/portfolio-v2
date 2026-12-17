'use client';

import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, Navigation } from 'lucide-react';
import 'maplibre-gl/dist/maplibre-gl.css';
import { OWNER } from '@/data/akobirPortfolio';
import { useAkobirLang } from '@/context/AkobirLangContext';
import { assetPath } from '@/lib/assetPath';

const TRILLIANT_COORDS: [number, number] = [69.2822022, 41.3154525];

const MAP_COPY = {
  en: {
    badge: 'TASHKENT · HUB',
    title: 'Trilliant Business Centre',
    street: 'Amir Temur Ave · Yunus Rajabiy',
    cta: 'Open in Maps',
    hint: 'Drag to orbit 3D',
  },
  uz: {
    badge: 'TOSHKENT · MARKAZ',
    title: 'Trilliant Biznes Markazi',
    street: 'Amir Temur shoh ko‘chasi · Yunus Rajabiy',
    cta: 'Xaritada ochish',
    hint: '3D aylantirish uchun suring',
  },
  ru: {
    badge: 'ТАШКЕНТ · ЦЕНТР',
    title: 'Бизнес-центр Trilliant',
    street: 'Проспект Амира Темура · Юнус Раджаби',
    cta: 'Открыть карту',
    hint: 'Тяните для 3D-обзора',
  },
} as const;

function createObsidianPinElement(): HTMLDivElement {
  const wrapper = document.createElement('div');
  wrapper.className = 'relative flex flex-col items-center cursor-pointer group';
  wrapper.style.transform = 'translateY(-14px)';

  wrapper.innerHTML = `
    <div style="filter: drop-shadow(0 14px 18px rgba(0,0,0,0.48)); transition: transform 0.25s ease;" class="hover:-translate-y-1.5">
      <svg width="52" height="64" viewBox="0 0 64 80" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="mlPinBody" x1="10" y1="4" x2="54" y2="74" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#3B414D" />
            <stop offset="38%" stop-color="#14171D" />
            <stop offset="100%" stop-color="#050608" />
          </linearGradient>
          <linearGradient id="mlPinRim" x1="12" y1="6" x2="52" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.6" />
            <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.08" />
            <stop offset="100%" stop-color="#C8FF00" stop-opacity="0.45" />
          </linearGradient>
        </defs>
        <path d="M34 6C19.6 6 8 17.6 8 32c0 18.4 23.6 41.2 25.1 42.6a1.3 1.3 0 0 0 1.8 0C36.4 73.2 60 50.4 60 32 60 17.6 48.4 6 34 6Z" fill="#020304" />
        <path d="M31 4C16.6 4 5 15.6 5 30c0 18.4 23.6 41.2 25.1 42.6a1.3 1.3 0 0 0 1.8 0C33.4 71.2 57 48.4 57 30 57 15.6 45.4 4 31 4Z" fill="url(#mlPinBody)" stroke="url(#mlPinRim)" stroke-width="1.5" />
        <circle cx="31" cy="29" r="10.5" fill="#0A0C10" stroke="#C8FF00" stroke-width="2.2" />
        <circle cx="31" cy="29" r="5" fill="#C8FF00" />
        <ellipse cx="22" cy="15" rx="6" ry="3" transform="rotate(-28 22 15)" fill="#FFFFFF" fill-opacity="0.32" />
      </svg>
    </div>
    <div style="position: relative; display: flex; align-items: center; justify-content: center; margin-top: -6px;">
      <span style="width: 34px; height: 10px; border-radius: 9999px; background: rgba(0,0,0,0.45); filter: blur(4px);"></span>
      <span class="animate-ping" style="position: absolute; width: 44px; height: 14px; border-radius: 9999px; border: 2px solid rgba(200,255,0,0.75);"></span>
    </div>
  `;

  return wrapper;
}

export function TrilliantMap3D() {
  const { lang } = useAkobirLang();
  const copy = MAP_COPY[lang] ?? MAP_COPY.en;
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: import('maplibre-gl').Map | null = null;
    let marker: import('maplibre-gl').Marker | null = null;
    let cancelled = false;

    async function initMap() {
      const mod = await import('maplibre-gl');
      if (cancelled || !mapContainerRef.current) return;
      if (typeof mod.setWorkerUrl === 'function') {
        mod.setWorkerUrl(assetPath('/maplibre-gl-worker.mjs'));
      }

      const instance = new mod.Map({
        container: mapContainerRef.current,
        style: 'https://tiles.openfreemap.org/styles/liberty',
        center: TRILLIANT_COORDS,
        zoom: 16.1,
        pitch: 55,
        bearing: -22,
        scrollZoom: false,
        attributionControl: false,
      });
      map = instance;

      instance.addControl(
        new mod.NavigationControl({ showCompass: true, showZoom: true, visualizePitch: true }),
        'top-right'
      );

      const pinEl = createObsidianPinElement();
      pinEl.addEventListener('click', () => {
        window.open(OWNER.mapsUrl, '_blank', 'noopener,noreferrer');
      });

      marker = new mod.Marker({ element: pinEl, anchor: 'bottom' })
        .setLngLat(TRILLIANT_COORDS)
        .addTo(instance);
    }

    initMap();

    return () => {
      cancelled = true;
      marker?.remove();
      map?.remove();
    };
  }, []);

  return (
    <div
      className="w-full p-2.5 rounded-[30px] border shadow-2xl text-left"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-stretch">
        {/* Left: Real Trilliant Business Centre Photo Card */}
        <a
          href={OWNER.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group md:col-span-4 relative rounded-[22px] overflow-hidden min-h-[250px] sm:min-h-[300px] flex flex-col justify-between p-5 border transition-all duration-300 hover:border-[#C8FF00]/60"
          style={{
            backgroundColor: '#0B0D12',
            borderColor: 'rgba(255,255,255,0.1)',
          }}
        >
          <img
            src={assetPath('/images/trilliant-building.jpg')}
            alt={copy.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(0,0,0,0.14) 0%, rgba(0,0,0,0.25) 55%, rgba(0,0,0,0.9) 100%)',
            }}
          />

          <div className="relative z-10 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[9px] uppercase tracking-[0.22em] px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-white font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF00] animate-pulse" />
              {copy.badge}
            </span>
            <span className="w-8 h-8 rounded-full bg-black/45 backdrop-blur-md border border-white/15 flex items-center justify-center text-white transition-all duration-300 group-hover:bg-[#C8FF00] group-hover:text-black group-hover:border-[#C8FF00]">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>

          <div className="relative z-10">
            <p className="text-[10px] font-mono text-white/65 mb-1">41.3155° N, 69.2822° E</p>
            <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white leading-snug">
              {copy.title}
            </h3>
            <p className="text-[11px] text-white/70 mt-0.5">{copy.street}</p>
            <span className="mt-3 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] font-semibold text-[#C8FF00]">
              <Navigation className="w-3 h-3" />
              {copy.cta}
            </span>
          </div>
        </a>

        {/* Right: Interactive 3D WebGL MapLibre + OpenFreeMap (3D Buildings) */}
        <div
          className="md:col-span-8 relative rounded-[22px] overflow-hidden min-h-[260px] sm:min-h-[300px] border"
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: '#e8ece9',
          }}
        >
          <div ref={mapContainerRef} className="w-full h-full min-h-[260px] sm:min-h-[300px]" />

          {/* Soft peripheral edge blur vignette */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              boxShadow: 'inset 0 0 28px rgba(0, 0, 0, 0.14)',
            }}
          />

          {/* Bottom-left subtle 3D orbit hint */}
          <div className="absolute left-3 bottom-3 pointer-events-none px-2.5 py-1 rounded-full bg-[#090B0E]/80 border border-white/15 text-[9px] uppercase tracking-[0.18em] text-white/90">
            {copy.hint}
          </div>
        </div>
      </div>
    </div>
  );
}
