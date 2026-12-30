'use client';

import React, { useEffect, useState } from 'react';
import { X, Send, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import { OWNER } from '@/data/akobirPortfolio';
import { useAkobirLang } from '@/context/AkobirLangContext';
import { LiquidMetalButton } from '@/components/ui/liquid-metal-button';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
  defaultService?: string;
}

export function ContactModal({ open, onClose, defaultService = 'Frontend Engineering' }: ContactModalProps) {
  const { t } = useAkobirLang();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(defaultService);
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setService(defaultService);
  }, [defaultService]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setName('');
      setEmail('');
      setMessage('');
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/75 backdrop-blur-md" onClick={onClose} />

      <div className="relative w-full max-w-lg rounded-[32px] bg-[#111111] border border-white/20 p-6 sm:p-8 text-[#D7E2EA] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-11 h-11 md:w-8 md:h-8 flex items-center justify-center rounded-full border border-white/15 hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <p className="text-xs md:text-[11px] uppercase tracking-[0.22em] text-white/50">
          {t.modal.eyebrow}
        </p>
        <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mt-1">
          {t.modal.heading}
        </h3>

        {sent ? (
          <div className="py-12 flex flex-col items-center text-center gap-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400" />
            <p className="text-lg font-semibold text-white">{t.modal.sentTitle}</p>
            <p className="text-sm text-white/60 max-w-xs">{t.modal.sentDesc}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder={t.modal.namePlaceholder}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-2xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/50"
              />
              <input
                type="email"
                required
                placeholder={t.modal.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-2xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/50"
              />
            </div>

            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full rounded-2xl bg-[#181818] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-white/50"
            >
              {t.servicesList.map((srv) => (
                <option key={srv.num} value={srv.name}>
                  {srv.name}
                </option>
              ))}
            </select>

            <textarea
              required
              rows={3}
              placeholder={t.modal.msgPlaceholder}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-2xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/50 resize-none"
            />

            <div className="flex justify-center pt-1">
              <LiquidMetalButton
                type="submit"
                label={t.modal.send}
                icon={<Send className="w-3.5 h-3.5" />}
                width={220}
              />
            </div>
          </form>
        )}

        <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-white/60">
          <a
            href={OWNER.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] md:min-h-0 items-center gap-1.5 hover:text-white transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
            {OWNER.telegramHandle}
          </a>
          <a
            href={`mailto:${OWNER.email}`}
            className="inline-flex min-h-[44px] md:min-h-0 items-center gap-1.5 hover:text-white transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            {OWNER.email}
          </a>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" />
            Tashkent
          </span>
        </div>
      </div>
    </div>
  );
}
