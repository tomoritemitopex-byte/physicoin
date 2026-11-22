import Link from 'next/link';
import BottomNavClient from '@/components/nav/BottomNavClient';
import HeaderClient from '@/components/nav/HeaderClient';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--physi-bg)] text-[var(--physi-text)]">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[var(--physi-bg)]" />
        <div className="absolute inset-0 brutal-grid-bg opacity-40" />
      </div>

      <HeaderClient />

      <main className="pb-24 md:pb-0">{children}</main>

      <BottomNavClient />

      <footer className="mx-auto max-w-[1280px] border-t-[3px] border-[var(--physi-text)] px-4 py-6 text-center font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--physi-muted)] sm:px-6 lg:px-8">
        PHYSI · built by students ·{' '}
        <Link href="/terms" className="underline">terms</Link>
      </footer>
    </div>
  );
}
