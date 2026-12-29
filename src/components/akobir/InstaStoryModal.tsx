'use client';

import React, { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Heart, Send, BadgeCheck } from 'lucide-react';
import type { AkobirLang } from '@/context/AkobirLangContext';
import { OWNER } from '@/data/akobirPortfolio';

const WEBCRAFTIX_IG = 'https://www.instagram.com/webcraftix/';

export interface InstaStorySlide {
  image: string;
  tag: string;
  caption: Record<AkobirLang, string>;
  timeAgo: string;
}

export interface InstaHighlight {
  id: string;
  label: string;
  cover: string;
  slides: InstaStorySlide[];
}

export function InstaStoryModal({
  highlight,
  lang,
  onClose,
}: {
  highlight: InstaHighlight | null;
  lang: AkobirLang;
  onClose: () => void;
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    setSlideIdx(0);
    setProgress(0);
    setLiked(false);
  }, [highlight?.id]);

  useEffect(() => {
    if (!highlight) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';

    const start = performance.now();
    const dur = 4800;
    let raf = 0;

    const tick = (now: number) => {
      const pct = Math.min(100, ((now - start) / dur) * 100);
      setProgress(pct);
      if (pct >= 100) {
        if (slideIdx < highlight.slides.length - 1) {
          setSlideIdx((s) => s + 1);
          setProgress(0);
        } else {
          onClose();
        }
      } else {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      cancelAnimationFrame(raf);
    };
  }, [highlight, slideIdx]);

  if (!highlight) return null;
  const slide = highlight.slides[slideIdx] ?? highlight.slides[0];

  const nextSlide = () => {
    if (slideIdx < highlight.slides.length - 1) {
      setSlideIdx((s) => s + 1);
      setProgress(0);
    } else {
      onClose();
    }
  };

  const prevSlide = () => {
    if (slideIdx > 0) {
      setSlideIdx((s) => s - 1);
      setProgress(0);
    } else {
      setProgress(0);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={highlight.label}
      className="fixed inset-0 z-[150] bg-black/95 backdrop-blur-xl flex items-center justify-center p-0 sm:p-6 select-none"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close story"
        className="fixed top-4 right-4 sm:top-6 sm:right-6 z-40 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      {/* 9:16 Authentic Instagram Story Frame */}
      <div className="relative w-full h-full sm:h-[88vh] sm:max-w-[430px] sm:rounded-2xl overflow-hidden bg-[#121212] shadow-[0_30px_90px_rgba(0,0,0,0.85)]">
        <img
          src={slide.image}
          alt={highlight.label}
          className="w-full h-full object-cover"
        />

        {/* Top & bottom gradients */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.72) 0%, transparent 25%, transparent 65%, rgba(0,0,0,0.85) 100%)',
          }}
        />

        {/* Progress Bars */}
        <div className="absolute top-3 inset-x-3 z-20 flex items-center gap-1">
          {highlight.slides.map((_, idx) => (
            <div key={idx} className="h-[2.5px] flex-1 rounded-full bg-white/30 overflow-hidden">
              <div
                className="h-full bg-white transition-none"
                style={{
                  width:
                    idx < slideIdx ? '100%' : idx === slideIdx ? `${progress}%` : '0%',
                }}
              />
            </div>
          ))}
        </div>

        {/* Story Header */}
        <div className="absolute top-7 inset-x-3.5 z-20 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src={OWNER.avatarUrl}
              alt="webcraftix"
              className="w-8 h-8 rounded-full object-cover ring-1 ring-white/30"
            />
            <div className="flex items-center gap-1.5 text-xs text-white">
              <span className="font-semibold">webcraftix</span>
              <BadgeCheck className="w-3.5 h-3.5 text-[#0095F6] fill-[#0095F6] stroke-white" />
              <span className="text-white/60 text-[11px]">{slide.timeAgo}</span>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-white/15 backdrop-blur-md text-[10px] font-mono text-white">
            {slide.tag}
          </span>
        </div>

        {/* Tap Zones */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous story"
          className="absolute inset-y-16 left-0 w-1/3 z-10 cursor-pointer"
        />
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next story"
          className="absolute inset-y-16 right-0 w-2/3 z-10 cursor-pointer"
        />

        {/* Desktop Left/Right Arrows */}
        {slideIdx > 0 && (
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous"
            className="hidden sm:flex absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/50 text-white items-center justify-center hover:bg-black/80 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        )}
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next"
          className="hidden sm:flex absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/50 text-white items-center justify-center hover:bg-black/80 cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Bottom Caption + Actions */}
        <div className="absolute bottom-4 inset-x-4 z-20">
          <p className="text-sm text-white leading-snug mb-3 drop-shadow">
            {slide.caption[lang] ?? slide.caption.en}
          </p>
          <div className="flex items-center gap-2.5">
            <a
              href={WEBCRAFTIX_IG}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 h-10 rounded-full border border-white/30 bg-white/10 backdrop-blur-md px-4 flex items-center text-xs text-white/80 hover:text-white hover:border-white/60 transition-colors"
            >
              Reply to webcraftix on Instagram...
            </a>
            <button
              type="button"
              onClick={() => setLiked((v) => !v)}
              aria-label="Like story"
              className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
            >
              <Heart
                className={`w-6 h-6 transition-transform active:scale-125 ${
                  liked ? 'text-[#FF3040] fill-[#FF3040]' : 'text-white'
                }`}
              />
            </button>
            <a
              href={WEBCRAFTIX_IG}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Instagram"
              className="w-10 h-10 rounded-full flex items-center justify-center text-white"
            >
              <Send className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
