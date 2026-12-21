import { CertificatesClient } from '@/components/akobir/CertificatesClient';

export default function CertificatesPage() {
  return (
    <div
      suppressHydrationWarning
      className="min-h-screen"
      style={{
        overflowX: 'clip',
        backgroundColor: 'var(--bg-page)',
        color: 'var(--text-primary)',
      }}
    >
      <CertificatesClient initialLang="en" />
    </div>
  );
}
