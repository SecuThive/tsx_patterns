import Link from 'next/link';

import { patternRegistry } from '@/lib/patterns';

const principles = [
  'Copy & paste friendly building blocks',
  'Strict typing with flexible generics',
  'Separation of concerns for testability'
];

export default function HomePage() {
  return (
    <main className="space-y-16">
      <section className="space-y-7">
        <p className="text-sm uppercase tracking-[0.3em] text-white/60">Proven React/Next.js Recipes</p>
        <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
          TSX patterns you can ship to production today
        </h1>
        <p className="max-w-3xl text-lg text-white/70">
          tsx-patterns.com curates the reusable UX flows teams rebuild every quarter. Each pattern ships with a Preview/Code experience so you can validate the interaction, copy the snippet, and move on without pulling extra dependencies.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link className="inline-flex items-center justify-center rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-white transition hover:border-white" href="/patterns">Browse patterns</Link>
          <Link className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2 text-sm font-semibold text-ink-900 transition hover:bg-slate-200" href="/docs">Read docs</Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {principles.map((principle) => (
          <article key={principle} className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm font-semibold text-white">{principle}</p>
            <p className="mt-2 text-xs text-white/70">Every pattern ships with usage notes so teams stay aligned.</p>
          </article>
        ))}
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Latest patterns</h2>
          <Link className="text-sm text-white/70 hover:text-white" href="/patterns">View all patterns</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {patternRegistry.map((pattern) => (
            <Link
              key={pattern.slug}
              href={`/patterns/${pattern.slug}`}
              className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-6 transition hover:border-white/30"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-white/50">{pattern.slug}</p>
              <h3 className="mt-2 text-xl font-semibold">{pattern.title}</h3>
              <p className="mt-1 text-sm text-white/70">{pattern.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
