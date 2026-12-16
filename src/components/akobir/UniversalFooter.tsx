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
      className="border-t px-5 sm:px-8 md:px-10 pt-20 pb-12"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
        color: 'var(--text-primary)',
      }}
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
        <p
          className="text-[11px] uppercase tracking-[0.28em] mb-4"
          style={{ color: 'var(--text-muted)' }}
        >
          AVAILABLE FOR SELECTIVE COLLABORATIONS
        </p>

        <button
          type="button"
          onClick={onOpenContact}
          className="hero-heading-adaptive font-black uppercase tracking-tight leading-none cursor-pointer hover:opacity-85 transition-opacity"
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
              className="rounded-full border px-5 py-2 text-xs uppercase tracking-widest transition-colors font-medium hover:opacity-80"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
                backgroundColor: 'var(--bg-card)',
              }}
            >
              {s.label}
            </a>
          ))}
        </div>

        <div className="mt-8">
          <ContactButton onClick={onOpenContact} />
        </div>

        <div
          className="w-full mt-16 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] uppercase tracking-[0.18em]"
          style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
        >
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
