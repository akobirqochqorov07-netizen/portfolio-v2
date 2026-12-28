'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import type { AkobirLang } from '@/context/AkobirLangContext';
import { assetPath } from '@/lib/assetPath';

const SKIP_LABELS: Record<AkobirLang, string> = {
  en: 'Skip',
  uz: 'O‘tkazib yuborish',
  ru: 'Пропустить',
};

export function CertificatesIntro({
  lang,
  onComplete,
}: {
  lang: AkobirLang;
  onComplete?: () => void;
}) {
  const [visible, setVisible] = useState(true);
  const overlayRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const closingRef = useRef(false);

  const markIntroVideoReady = () => {
    const win = window as unknown as { __akobirIntroVideoReady?: boolean };
    if (!win.__akobirIntroVideoReady) {
      win.__akobirIntroVideoReady = true;
      window.dispatchEvent(new CustomEvent('akobir:intro-video-ready'));
    }
  };

  const closeIntro = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    markIntroVideoReady();
    const overlay = overlayRef.current;
    if (!overlay) {
      document.body.style.overflow = '';
      setVisible(false);
      onComplete?.();
      return;
    }
    gsap.to(overlay, {
      clipPath: 'circle(0% at 50% 50%)',
      opacity: 0,
      duration: 0.85,
      ease: 'power4.inOut',
      onComplete: () => {
        document.body.style.overflow = '';
        setVisible(false);
        onComplete?.();
      },
    });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      markIntroVideoReady();
      const t = window.setTimeout(() => {
        document.body.style.overflow = prevOverflow;
        setVisible(false);
        onComplete?.();
      }, 250);
      return () => {
        window.clearTimeout(t);
        document.body.style.overflow = prevOverflow;
      };
    }

    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay fallback handled by poster + timer
      });
    }

    const fallbackTimer = window.setTimeout(() => {
      closeIntro();
    }, 4200);

    const readyFallbackTimer = window.setTimeout(() => {
      markIntroVideoReady();
    }, 1200);

    return () => {
      window.clearTimeout(fallbackTimer);
      window.clearTimeout(readyFallbackTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      aria-label="Certificates World Intro"
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden select-none bg-black"
      style={{
        clipPath: 'circle(150% at 50% 50%)',
      }}
    >
      {/* Pure Full-Bleed Intro Video — No Text Overlay */}
      <video
        ref={videoRef}
        src={assetPath('/videos/cert-intro.mp4')}
        poster={assetPath('/images/certificates/cert-intro-poster.jpg')}
        preload="auto"
        autoPlay
        muted
        playsInline
        onCanPlayThrough={markIntroVideoReady}
        onEnded={() => closeIntro()}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Minimal Skip Button */}
      <button
        type="button"
        onClick={closeIntro}
        className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 z-20 px-4 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-wider text-white/75 hover:text-white border border-white/20 hover:border-white/50 bg-black/45 backdrop-blur-md transition-colors cursor-pointer"
      >
        {SKIP_LABELS[lang] ?? SKIP_LABELS.en} →
      </button>
    </div>
  );
}
