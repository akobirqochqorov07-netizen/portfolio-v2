'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { assetPath } from '@/lib/assetPath';

interface CommunityIntroOverlayProps {
  src?: string;
  skipLabel?: string;
  onDone?: () => void;
}

export function CommunityIntroOverlay({
  src = '/videos/community-intro.mp4',
  skipLabel = 'O‘tkazib yuborish →',
  onDone,
}: CommunityIntroOverlayProps) {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const finishedRef = useRef(false);

  const finish = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setVisible(false);
    onDone?.();
  };

  useEffect(() => {
    if (reduce) {
      finish();
      return;
    }
    setVisible(true);
    const timer = window.setTimeout(finish, 5200);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !visible) return;
    const playPromise = v.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Autoplay blocked — let the user tap skip or auto-close via fallback timer
      });
    }
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="community-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#121110] portrait:bg-[#F4F1E8]"
          role="dialog"
          aria-label="WebCraftix kirish videosi"
        >
          <video
            ref={videoRef}
            src={assetPath(src)}
            autoPlay
            muted
            playsInline
            preload="auto"
            onEnded={finish}
            onError={finish}
            className="h-full w-full object-cover portrait:object-contain"
          />

          <button
            type="button"
            onClick={finish}
            className="fixed bottom-6 right-5 z-10 inline-flex min-h-[44px] items-center rounded-[2px] border-2 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.18em] shadow-[0_8px_18px_rgba(0,0,0,.45)] outline-none transition-transform active:scale-95 focus-visible:ring-2 focus-visible:ring-[#F2C230]"
            style={{
              fontFamily: 'var(--font-display), system-ui, sans-serif',
              background: '#EDE6D6',
              color: '#121110',
              borderColor: '#121110',
            }}
          >
            {skipLabel}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
