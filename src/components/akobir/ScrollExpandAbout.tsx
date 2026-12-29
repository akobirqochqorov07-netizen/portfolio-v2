'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useAkobirLang } from '@/context/AkobirLangContext';
import { assetPath } from '@/lib/assetPath';

export function ScrollExpandAbout({ onOpenContact }: { onOpenContact: () => void }) {
  const { t } = useAkobirLang();
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Expand card from compact centered frame (matching kshitijdinni.me) to near-full viewport
  const cardWidth = useTransform(scrollYProgress, [0, 0.7], ['24vw', '94vw']);
  const cardHeight = useTransform(scrollYProgress, [0, 0.7], ['50vh', '82vh']);
  const cardRadius = useTransform(scrollYProgress, [0, 0.7], ['24px', '24px']);

  // Background starry castle fades out as card expands
  const bgOpacity = useTransform(scrollYProgress, [0, 0.55], [0.85, 0.15]);

  // Split ABOUT / ME stacked in the center, sliding apart to left & right on scroll
  const leftTextX = useTransform(scrollYProgress, [0, 0.45], ['0vw', '-24vw']);
  const rightTextX = useTransform(scrollYProgress, [0, 0.45], ['0vw', '24vw']);
  const splitOpacity = useTransform(scrollYProgress, [0, 0.38], [1, 0]);

  // Reveal inner overlay content
  const innerOpacity = useTransform(scrollYProgress, [0.42, 0.75], [0, 1]);
  const innerY = useTransform(scrollYProgress, [0.42, 0.75], [24, 0]);

  return (
    <section
      ref={containerRef}
      id="about"
      className="relative h-[190vh] bg-[#0D0D0D] text-white"
    >
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden px-4">
        {/* Monochrome Starry-Night Castle Backdrop (kshitijdinni.me style) */}
        <motion.div
          style={{ opacity: bgOpacity }}
          className="absolute inset-0 pointer-events-none"
        >
          <img
            src="https://kshitijdinni.me/assets/about_starry_castle_hq.jpg"
            alt="Starry night illustration"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at center, rgba(13,13,13,0.15) 0%, rgba(13,13,13,0.75) 100%)',
            }}
          />
        </motion.div>

        {/* Centered ABOUT / ME Display Text over the Card (splits outward on scroll) */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-20 px-4">
          <motion.span
            style={{ x: leftTextX, opacity: splitOpacity }}
            className="text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-tight leading-[0.9] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]"
          >
            ABOUT
          </motion.span>
          <motion.span
            style={{ x: rightTextX, opacity: splitOpacity }}
            className="text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-tight leading-[0.9] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]"
          >
            ME
          </motion.span>
        </div>

        {/* Expanding Media Card */}
        <motion.div
          style={{
            width: cardWidth,
            height: cardHeight,
            borderRadius: cardRadius,
          }}
          className="relative z-10 min-w-[280px] max-w-[1400px] bg-[#050608] border border-white/20 overflow-hidden shadow-2xl flex flex-col justify-between"
        >
          {/* High-Res Glowing Silhouette in Light Beam (Image 4) */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <img
              src={assetPath('/images/about-light-beam.jpg')}
              alt="Floating silhouette in light beam"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(5,6,8,0.55) 0%, rgba(5,6,8,0.1) 50%, rgba(5,6,8,0.88) 100%)',
              }}
            />
          </div>

          {/* Initial Scroll Prompt */}
          <motion.div
            style={{ opacity: splitOpacity }}
            className="absolute inset-x-0 bottom-5 text-center z-20 pointer-events-none"
          >
            <span
              data-lw="word"
              className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-white/75"
            >
              {t.expandAbout.scrollPrompt}
            </span>
          </motion.div>

          {/* Expanded Overlay Content */}
          <motion.div
            style={{ opacity: innerOpacity, y: innerY }}
            className="relative z-20 h-full flex flex-col justify-between p-6 sm:p-10 md:p-12"
          >
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4">
              <h3
                data-lw="word"
                className="text-sm sm:text-lg md:text-xl font-bold uppercase tracking-wide text-white max-w-2xl"
              >
                {t.expandAbout.topLeft}
              </h3>
              <span
                data-lw="word"
                className="text-[11px] uppercase tracking-[0.22em] text-white/65"
              >
                {t.expandAbout.topRight}
              </span>
            </div>

            {/* Bottom Bar */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-t border-white/15 pt-5">
              <div className="max-w-2xl">
                <p
                  data-lw="word"
                  className="text-[11px] uppercase tracking-[0.22em] text-white/60 mb-2"
                >
                  {t.expandAbout.discipline}
                </p>
                <p
                  data-lw="word"
                  className="text-xs sm:text-sm md:text-base uppercase tracking-wide text-white/90 leading-relaxed font-light"
                >
                  {t.expandAbout.bio}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex items-center gap-2 rounded-full bg-white text-[#0C0C0C] px-6 py-3 text-xs font-bold uppercase tracking-widest hover:scale-105 transition-transform cursor-pointer"
                >
                  <span data-lw="char">{t.expandAbout.getInTouch}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#services"
                  data-lw="char"
                  className="liquid-glass inline-flex items-center justify-center rounded-full text-white px-6 py-3 text-xs font-semibold uppercase tracking-widest hover:scale-105 transition-transform"
                >
                  {t.expandAbout.services}
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
