import { Syne, Instrument_Serif, Plus_Jakarta_Sans } from 'next/font/google';
import { CertificatesClient } from '@/components/akobir/CertificatesClient';

const syne = Syne({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-syne',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-serif-display',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
});

export default function CertificatesPage() {
  return (
    <div
      suppressHydrationWarning
      className={`min-h-screen ${syne.variable} ${instrumentSerif.variable} ${plusJakarta.variable}`}
      style={{
        overflowX: 'clip',
        backgroundColor: '#000000',
        color: '#ffffff',
      }}
    >
      <CertificatesClient initialLang="en" />
    </div>
  );
}
