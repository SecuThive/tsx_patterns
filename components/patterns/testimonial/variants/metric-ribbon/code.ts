import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const testimonials = [
  {
    name: 'Daria Holt',
    role: 'SVP Enablement, Coastline',
    quote: 'Buyers finally saw the why behind the win, not just a logo parade.',
    metric: '+31% win rate',
  },
  {
    name: 'Leo Tran',
    role: 'Growth Lead, Parallel',
    quote: 'We stitched the ribbon right under the hero and it felt like part of the brand system instantly.',
    metric: '4.9/5 CSAT',
  },
  {
    name: 'Amelia Reyes',
    role: 'GM Platform, Relay',
    quote: 'Easy to swap logos and quotes weekly without touching code.',
    metric: '+11 NPS points',
  },
];

export function MetricRibbonTestimonialPreview() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-ink-900/80 p-8 text-white">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.5em] text-white/60">Metric ribbon</p>
        <h2 className="text-3xl font-semibold">Quotes backed by measurable impact.</h2>
        <p className="text-white/70">Great for pricing or case study pages that need proof fast.</p>
      </header>
      <div className="mt-6 flex snap-x gap-4 overflow-x-auto pb-4">
        {testimonials.map((item) => (
          <article
            key={item.name}
            className="min-w-[260px] snap-center rounded-3xl border border-white/10 bg-white/5 p-6"
          >
            <p className="text-sm text-white/80">{item.quote}</p>
            <div className="mt-4 text-sm font-semibold">{item.name}</div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">{item.role}</p>
            <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-3 text-sm font-semibold">{item.metric}</div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default MetricRibbonTestimonialPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
