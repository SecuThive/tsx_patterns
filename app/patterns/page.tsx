import Link from 'next/link';

import { patternRegistry } from '@/lib/patterns';

export default function PatternsIndexPage() {
  return (
    <main className="space-y-8">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.3em] text-white/50">Patterns</p>
        <h1 className="text-3xl font-semibold">Pattern Library</h1>
        <p className="text-sm text-white/70">Browse Preview/Code pairings that you can copy into any React or Next.js codebase.</p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {patternRegistry.map((pattern) => (
          <Link
            key={pattern.slug}
            href={`/patterns/${pattern.slug}`}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-white/30"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">{pattern.slug}</p>
            <h2 className="mt-2 text-xl font-semibold">{pattern.title}</h2>
            <p className="mt-1 text-sm text-white/70">{pattern.description}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
