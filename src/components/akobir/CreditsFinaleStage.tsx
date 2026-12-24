'use client';

import React, { useEffect, useRef, useState } from 'react';
import { assetPath } from '@/lib/assetPath';

export function CreditsFinaleStage() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const transitioningRef = useRef(false);
  const [curtainPhase, setCurtainPhase] = useState<'idle' | 'closing' | 'opening'>('idle');

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting && !transitioningRef.current) {
          video.currentTime = 0;
          video.play().catch(() => {
            // Autoplay blocked fallback
          });
        } else if (!entry.isIntersecting) {
          video.pause();
        }
      },
      { threshold: 0.45 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const handleEnded = () => {
    if (transitioningRef.current) return;
    transitioningRef.current = true;

    // Hold "The End" briefly (450ms), fade to black curtain, jump to Page 1 (top), and dissolve curtain open
    window.setTimeout(() => {
      setCurtainPhase('closing');

      window.setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'auto' });
        if (videoRef.current) {
          videoRef.current.pause();
          videoRef.current.currentTime = 0;
        }
        setCurtainPhase('opening');

        window.setTimeout(() => {
          setCurtainPhase('idle');
          transitioningRef.current = false;
        }, 850);
      }, 650);
    }, 450);
  };

  return (
    <>
      <section
        ref={sectionRef}
        id="credits-finale-stage"
        className="relative h-[100svh] w-full overflow-hidden flex items-center justify-center bg-black select-none"
        aria-label="Credits Finale"
      >
        {/* Pure black top feather so the transition from Coursera's black fade is 100% invisible */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-20 z-10"
          style={{
            background: 'linear-gradient(180deg, #000000 0%, transparent 100%)',
          }}
        />

        {/* object-contain on pure black preserves 100% of wide credit columns on mobile AND fills 16:9 desktop seamlessly */}
        <video
          ref={videoRef}
          src={assetPath('/videos/akobir-credits.mp4')}
          muted
          playsInline
          preload="auto"
          onEnded={handleEnded}
          className="w-full h-full object-contain bg-black pointer-events-none"
        />
      </section>

      {/* Seamless Cinema Black Curtain for Auto-Return to First Page */}
      <div
        aria-hidden
        className={`fixed inset-0 z-[190] bg-black pointer-events-none transition-opacity duration-700 ${
          curtainPhase === 'closing' ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </>
  );
}
