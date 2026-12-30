import React from 'react';
import type { Metadata } from 'next';
import { Kanit } from 'next/font/google';
import './globals.css';
import { assetPath } from '@/lib/assetPath';

const kanit = Kanit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
  title: "Akobir Qo'chqorov — Business Analyst & Vibe Coder",
  description:
    'Universal portfolio of Akobir Qochqorov — Business Analyst & Vibe Coder in Tashkent, Uzbekistan.',
  icons: {
    icon: assetPath('/favicon.ico'),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${kanit.className} bg-[#0C0C0C] text-[#D7E2EA] antialiased`}>
        {children}
      </body>
    </html>
  );
}
