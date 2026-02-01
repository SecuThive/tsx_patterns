import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const entries = [
  { name: 'Zara Malik', role: 'Head of Insights, Meridian', text: '“The alternating backgrounds keep the rhythm even on tall pages.”' },
  { name: 'Elliot Cruz', role: 'CPO, Anchor', text: '“Copy stays legible thanks to thoughtful contrast tokens.”' },
  { name: 'Jonas Rivera', role: 'VP Customer, Lumen', text: '“Feels like a bespoke case-study section without chasing design.”' },
  { name: 'Mina Abdi', role: 'GM Revenue, Skyforge', text: '“The CTA handoff at the bottom keeps momentum high.”' },
];

export function SpotlightLatticeTestimonialPreview() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-[#05060b] p-8 text-white">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.5em] text-white/60">Spotlight lattice</p>
        <h2 className="text-3xl font-semibold">Alternating proof lattice.</h2>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {entries.map((entry, idx) => (
          <article
            key={entry.name}
            className={
              'rounded-3xl border border-white/10 p-5 ' +
              (idx % 2 === 0 ? 'bg-gradient-to-br from-white/10 to-transparent' : 'bg-white/5')
            }
          >
            <p className="text-sm text-white/80">{entry.text}</p>
            <div className="mt-4 text-sm font-semibold">{entry.name}</div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">{entry.role}</p>
          </article>
        ))}
      </div>
      <button
        type="button"
        className="mt-6 w-full rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white transition hover:border-white"
      >
        Explore more stories
      </button>
    </section>
  );
}

export default SpotlightLatticeTestimonialPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
