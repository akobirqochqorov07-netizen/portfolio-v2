import { CommunityClient } from '@/components/akobir/CommunityClient';

export default function CommunityPage() {
  return (
    <div
      suppressHydrationWarning
      className="min-h-screen bg-black text-[#F5F5F5]"
      style={{ overflowX: 'clip' }}
    >
      <CommunityClient initialLang="en" />
    </div>
  );
}
