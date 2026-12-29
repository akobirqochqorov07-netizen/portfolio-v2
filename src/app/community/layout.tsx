import React from 'react';
import type { Metadata } from 'next';
import { Bricolage_Grotesque, Caveat, Instrument_Sans } from 'next/font/google';
import { DESK } from '@/data/communityConfig';

const display = Bricolage_Grotesque({ subsets: ['latin'], weight: ['700', '800'], variable: '--font-display', display: 'swap' });
const hand = Caveat({ subsets: ['latin', 'cyrillic'], weight: ['500', '700'], variable: '--font-hand', display: 'swap' });
const bodyFont = Instrument_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-body', display: 'swap' });

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const metadata: Metadata = {
  metadataBase: new URL('https://akobirqochqorov07-netizen.github.io'),
  title: DESK.meta.title,
  description: DESK.meta.description,
  openGraph: {
    title: DESK.meta.title,
    description: DESK.meta.description,
    type: 'website',
    locale: 'uz_UZ',
    images: [{ url: `${BASE}${DESK.meta.ogImage}`, width: 1200, height: 630, alt: DESK.meta.title }],
  },
  twitter: {
    card: 'summary_large_image',
    title: DESK.meta.title,
    description: DESK.meta.description,
    images: [`${BASE}${DESK.meta.ogImage}`],
  },
};

export default function CommunityLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${display.variable} ${hand.variable} ${bodyFont.variable}`}>{children}</div>;
}
