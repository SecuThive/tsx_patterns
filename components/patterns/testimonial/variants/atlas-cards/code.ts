import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const cards = [
  { logo: 'Northwind', quote: '“The carousel finally feels editorial, not widgety.”', role: 'Chief Experience Officer' },
  { logo: 'Beacon', quote: '“We rotate quotes weekly in under 60 seconds.”', role: 'Lifecycle Director' },
  { logo: 'Helios', quote: '“Fits both landing and product surfaces out of the box.”', role: 'Revenue Design Lead' },
];

export function AtlasCardsTestimonialPreview() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-ink-900/80 p-8 text-white">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.5em] text-white/60">Atlas cards</p>
        <h2 className="text-3xl font-semibold">Logo-forward testimonial cards.</h2>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {cards.map((card) => (
          <article key={card.logo} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.4em] text-white/60">{card.logo}</p>
            <p className="mt-4 text-sm text-white/80">{card.quote}</p>
            <p className="mt-4 text-xs uppercase tracking-[0.3em] text-white/40">{card.role}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default AtlasCardsTestimonialPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
