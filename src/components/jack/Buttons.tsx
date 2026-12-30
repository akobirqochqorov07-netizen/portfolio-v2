'use client';

import React from 'react';

interface ContactButtonProps {
  onClick?: () => void;
  href?: string;
  label?: string;
  className?: string;
}

export function ContactButton({
  onClick,
  href = '#contact',
  label = 'Contact Me',
  className = '',
}: ContactButtonProps) {
  const styles: React.CSSProperties = {
    backgroundColor: 'var(--accent, #C8FF00)',
    color: 'var(--accent-ink, #07080A)',
    boxShadow: '0 10px 28px var(--accent-glow, rgba(200, 255, 0, 0.25))',
  };

  const classes = `inline-flex min-h-[44px] items-center justify-center rounded-full font-bold uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer ${className}`;

  if (onClick) {
    return (
      <button type="button" onClick={onClick} style={styles} className={classes}>
        <span data-lw="char">{label}</span>
      </button>
    );
  }

  return (
    <a href={href} style={styles} className={classes}>
      <span data-lw="char">{label}</span>
    </a>
  );
}

interface LiveProjectButtonProps {
  href?: string;
  onClick?: () => void;
  className?: string;
}

export function LiveProjectButton({ href = '#projects', onClick, className = '' }: LiveProjectButtonProps) {
  const classes = `inline-flex items-center justify-center rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base transition-colors duration-200 hover:bg-[#D7E2EA]/10 cursor-pointer ${className}`;

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={classes}>
        Live Project
      </button>
    );
  }

  return (
    <a href={href} className={classes}>
      Live Project
    </a>
  );
}
