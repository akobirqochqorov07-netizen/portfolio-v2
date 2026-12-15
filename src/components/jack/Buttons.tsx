'use client';

import React from 'react';

interface ContactButtonProps {
  onClick?: () => void;
  href?: string;
  className?: string;
}

export function ContactButton({ onClick, href = '#contact', className = '' }: ContactButtonProps) {
  const styles: React.CSSProperties = {
    background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
    boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
    outline: '2px solid #FFFFFF',
    outlineOffset: '-3px',
  };

  const classes = `inline-flex items-center justify-center rounded-full text-white font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer ${className}`;

  if (onClick) {
    return (
      <button type="button" onClick={onClick} style={styles} className={classes}>
        Contact Me
      </button>
    );
  }

  return (
    <a href={href} style={styles} className={classes}>
      Contact Me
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
