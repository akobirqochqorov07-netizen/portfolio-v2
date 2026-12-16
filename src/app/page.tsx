import { UniversalPortfolioClient } from '@/components/akobir/UniversalPortfolioClient';

export default function HomePage() {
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
      <UniversalPortfolioClient />
    </div>
  );
}
