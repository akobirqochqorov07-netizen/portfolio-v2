'use client';

import React, { useEffect, useState } from 'react';
import { X, Send, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import { OWNER } from '@/data/akobirPortfolio';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
  defaultService?: string;
}

export function ContactModal({ open, onClose, defaultService = 'Frontend Engineering' }: ContactModalProps) {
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
          className="absolute top-5 right-5 p-2 rounded-full border border-white/15 hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <p className="text-[11px] uppercase tracking-[0.22em] text-white/50">
          START A CONVERSATION
        </p>
        <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mt-1">
          LET&apos;S BUILD SOMETHING
        </h3>

        {sent ? (
          <div className="py-12 flex flex-col items-center text-center gap-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400" />
            <p className="text-lg font-semibold text-white">Message Ready!</p>
            <p className="text-sm text-white/60 max-w-xs">
              For instant reply, reach Akobir directly on Telegram ({OWNER.telegramHandle}) or{' '}
              {OWNER.email}.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-2xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/50"
              />
              <input
                type="email"
                required
                placeholder="Email Address"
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
              <option value="Frontend Engineering">Frontend Engineering (Next.js / React)</option>
              <option value="Business Analysis & PRD">Business Analysis & PRD</option>
              <option value="UI/UX & Creative Motion">UI/UX & Creative Motion</option>
              <option value="Full-Cycle Hybrid Delivery">Full-Cycle Hybrid Delivery</option>
            </select>

            <textarea
              required
              rows={3}
              placeholder="Tell me about your project..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-2xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/50 resize-none"
            />

            <button
              type="submit"
              className="w-full rounded-full py-3.5 font-semibold uppercase tracking-widest text-xs sm:text-sm text-white cursor-pointer transition-transform hover:scale-[1.02] active:scale-[0.98]"
              style={{
                background:
                  'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                outline: '2px solid #FFFFFF',
                outlineOffset: '-3px',
              }}
            >
              SEND MESSAGE
            </button>
          </form>
        )}

        <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-white/60">
          <a
            href={OWNER.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
            {OWNER.telegramHandle}
          </a>
          <a
            href={`mailto:${OWNER.email}`}
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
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
