'use client';

import React from 'react';
import { OWNER } from '@/data/akobirPortfolio';
import { useAkobirLang } from '@/context/AkobirLangContext';
import { TrilliantMap3D } from './TrilliantMap3D';
import GlyphMoundVoiceInput from '@/components/ui/glyph-mound-voice-input';
import { assetPath } from '@/lib/assetPath';
import { LiquidMetalButton } from '@/components/ui/liquid-metal-button';

const SOCIALS = [
  { label: 'GitHub', href: OWNER.github, icon: assetPath('/images/socials/github.png') },
  { label: 'LinkedIn', href: OWNER.linkedin, icon: assetPath('/images/socials/linkedin.png') },
  { label: 'Telegram', href: OWNER.telegram, icon: assetPath('/images/socials/telegram.png') },
  { label: 'Instagram', href: OWNER.instagram, icon: assetPath('/images/socials/instagram.png') },
];

export function UniversalFooter({ onOpenContact }: { onOpenContact: () => void }) {
  const { t, lang } = useAkobirLang();
  const voicePhrase =
    lang === 'uz'
      ? 'Menga tezkor fintech interfeys, aniq BPMN mantiq va 60fps animatsiyali veb-ilova kerak.'
      : lang === 'ru'
        ? 'Нужен быстрый финтех-интерфейс, чёткая BPMN-логика и плавный сайт на 60fps.'
        : 'Build me a fast fintech product with clean BPMN logic and 60fps motion.';
  const voicePlaceholder =
    lang === 'uz'
      ? 'Mikrofonni bosing va g‘oyangizni ayting'
      : lang === 'ru'
        ? 'Нажмите и опишите идею'
        : 'Tap the mic and pitch your idea';
  const voiceListening =
    lang === 'uz' ? 'Tinglanmoqda…' : lang === 'ru' ? 'Слушаю…' : 'Listening…';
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
          data-lw="word"
          className="text-[11px] uppercase tracking-[0.28em] mb-4"
          style={{ color: 'var(--text-muted)' }}
        >
          {t.footer.eyebrow}
        </p>

        <button
          type="button"
          data-lw="char"
          onClick={onOpenContact}
          className="hero-heading-adaptive font-black uppercase tracking-tight leading-none cursor-pointer hover:opacity-85 transition-opacity"
          style={{ fontSize: 'clamp(3.2rem, 13vw, 175px)' }}
        >
          {t.footer.letsTalk}
        </button>

        <div className="mt-8">
          <LiquidMetalButton onClick={onOpenContact} label={t.hero.contactMe} width={176} />
        </div>

        {/* AI Voice Brief Widget */}
        <div className="w-full max-w-[440px] mt-8">
          <GlyphMoundVoiceInput
            variant="glyph"
            phrase={voicePhrase}
            placeholder={voicePlaceholder}
            listeningLabel={voiceListening}
            height="auto"
            className="!bg-transparent !px-0"
          />
        </div>

        {/* Left: 3D Map · Right: Top-to-Bottom 3D Social Icons Dock */}
        <div className="w-full max-w-5xl mt-12 flex flex-col lg:flex-row items-center lg:items-stretch gap-5">
          <div className="w-full lg:flex-1 min-w-0">
            <TrilliantMap3D />
          </div>

          <aside
            aria-label="Social links"
            className="w-full lg:w-[96px] shrink-0 p-3 rounded-[30px] border flex flex-row lg:flex-col items-center justify-around lg:justify-between gap-3 shadow-2xl"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                title={s.label}
                className="group relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center transition-all duration-300 hover:-translate-y-1.5 hover:scale-110"
              >
                <span className="absolute inset-1 rounded-full bg-[#C8FF00]/0 blur-md transition-all duration-300 group-hover:bg-[#C8FF00]/35" />
                <img
                  src={s.icon}
                  alt={`${s.label} 3D icon`}
                  className="relative z-10 w-12 h-12 sm:w-14 sm:h-14 object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.55)] transition-transform duration-300 group-hover:rotate-[-4deg]"
                />
              </a>
            ))}
          </aside>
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
