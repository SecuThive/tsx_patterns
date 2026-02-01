import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const tiers = [
  {
    name: 'Alliance',
    price: '$4k',
    logos: ['Northwind', 'Atlas'],
    details: ['Shared pipeline board', 'On-demand MDF', 'Partner concierge'],
  },
  {
    name: 'Premier',
    price: '$9k',
    logos: ['Lighthouse', 'Quarry', 'Wave'],
    details: ['Co-build credits', 'Regional events', 'Joint PR office'],
  },
  {
    name: 'Strategic',
    price: 'Custom',
    logos: ['Forma', 'Velocity', 'Horizon'],
    details: ['Embedded pod', 'Executive sponsor', '24/7 launch desk'],
  },
];

export function PartnerBandsPricingPreview() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-ink-900/80 p-8 text-white">
      <div className="mb-6 space-y-2">
        <p className="text-xs uppercase tracking-[0.5em] text-white/60">Partner bands</p>
        <h1 className="text-4xl font-semibold">Showcase who is already co-building with you.</h1>
        <p className="text-white/70">Logos live with pricing so alliances feel tangible, not hypothetical.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {tiers.map((tier) => (
          <div key={tier.name} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm uppercase tracking-[0.4em] text-white/60">{tier.name}</p>
            <p className="mt-4 text-4xl font-semibold">{tier.price}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
              {tier.logos.map((logo) => (
                <span key={logo} className="rounded-full border border-white/20 px-3 py-1">{logo}</span>
              ))}
            </div>
            <ul className="mt-5 space-y-2 text-sm text-white/80">
              {tier.details.map((detail) => (
                <li key={detail} className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-white" />
                  {detail}
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="mt-6 w-full rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white transition hover:border-white"
            >
              Join {tier.name}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PartnerBandsPricingPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
