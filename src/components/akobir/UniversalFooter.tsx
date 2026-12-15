'use client';

import React from 'react';
import { ContactButton } from '@/components/jack/Buttons';
import { OWNER } from '@/data/akobirPortfolio';

const SOCIALS = [
  { label: 'GITHUB', href: OWNER.github },
  { label: 'LINKEDIN', href: OWNER.linkedin },
  { label: 'TELEGRAM', href: OWNER.telegram },
  { label: 'INSTAGRAM', href: OWNER.instagram },
];

export function UniversalFooter({ onOpenContact }: { onOpenContact: () => void }) {
  return (
    <footer
      id="contact"
      className="bg-[#0D0D0D] border-t border-white/10 px-5 sm:px-8 md:px-10 pt-20 pb-12"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
        <p className="text-[11px] uppercase tracking-[0.28em] text-white/45 mb-4">
          AVAILABLE FOR SELECTIVE COLLABORATIONS
        </p>

        <button
          type="button"
          onClick={onOpenContact}
          className="hero-heading font-black uppercase tracking-tight leading-none cursor-pointer hover:opacity-85 transition-opacity"
          style={{ fontSize: 'clamp(3.2rem, 13vw, 175px)' }}
        >
          LET&apos;S TALK
        </button>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 px-5 py-2 text-xs uppercase tracking-widest text-[#D7E2EA] hover:bg-white hover:text-[#0C0C0C] transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>

        <div className="mt-8">
          <ContactButton onClick={onOpenContact} />
        </div>

        <div className="w-full mt-16 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] uppercase tracking-[0.18em] text-white/45">
          <span>
            {OWNER.name} · {OWNER.landmark}
          </span>
          <span>
            {OWNER.email} · {OWNER.telegramHandle}
          </span>
        </div>
      </div>
    </footer>
  );
}
