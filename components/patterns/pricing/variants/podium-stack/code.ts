import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const tiers = [
  {
    name: 'Starter',
    price: '$48',
    cadence: 'seat / month',
    blurb: 'Launch workflows with core automation and shared dashboards.',
    perks: ['Unlimited automations', 'Shared dashboards', 'Email support'],
  },
  {
    name: 'Scale',
    price: '$96',
    cadence: 'seat / month',
    blurb: 'Adds approval routing, data warehouse syncs, and success architect hours.',
    perks: ['Advanced approvals', 'Warehouse sync', 'Dedicated architect'],
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    cadence: 'annual agreement',
    blurb: 'Global governance, private networking, and compliance automation.',
    perks: ['Private networking', '24/7 response', 'Custom SSO flows'],
  },
];

export function PodiumStackPricingPreview() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-ink-900/80 p-8 text-white">
      <div className="mb-6 flex flex-col gap-3 text-center">
        <p className="text-xs uppercase tracking-[0.5em] text-white/60">Podium stack</p>
        <h1 className="text-4xl font-semibold">Pricing grid engineered for confident plan picking.</h1>
        <p className="text-white/70">Center card carries proof, while side tiers stay simple for quick comparison.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className={
              'rounded-3xl border border-white/10 bg-white/5 p-6 transition ' +
              (tier.featured ? 'shadow-[0_25px_60px_rgba(15,10,40,0.6)] ring-2 ring-white/30' : '')
            }
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.4em] text-white/50">{tier.name}</p>
                <p className="mt-4 text-4xl font-semibold">{tier.price}</p>
                <p className="text-sm text-white/60">{tier.cadence}</p>
              </div>
              {tier.featured && (
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em]">Most picked</span>
              )}
            </div>
            <p className="mt-4 text-white/70">{tier.blurb}</p>
            <ul className="mt-6 space-y-2 text-sm text-white/80">
              {tier.perks.map((perk) => (
                <li key={perk} className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-white" />
                  {perk}
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="mt-6 w-full rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink-900 transition hover:bg-white/90"
            >
              Choose {tier.name}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PodiumStackPricingPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
