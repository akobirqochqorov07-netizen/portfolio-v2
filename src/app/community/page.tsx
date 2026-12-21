import { CommunityClient } from '@/components/akobir/CommunityClient';

export default function CommunityPage() {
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
      <CommunityClient initialLang="en" />
    </div>
  );
}
