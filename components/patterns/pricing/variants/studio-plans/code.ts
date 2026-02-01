import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const plans = [
  {
    name: 'Indie',
    price: '$38',
    cadence: 'creator / month',
    perks: ['Unlimited canvases', 'Basic render farm', 'Email support'],
  },
  {
    name: 'Studio',
    price: '$98',
    cadence: 'creator / month',
    perks: ['Realtime boards', 'Render priority', 'Live producer'],
  },
  {
    name: 'Agency',
    price: 'Custom',
    cadence: 'team plan',
    perks: ['Private cloud', 'Executive producer', 'Rights management'],
  },
];

export function StudioPlansPricingPreview() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-gradient-to-r from-[#1a0b2e] via-[#2d1b4c] to-[#0f0a1c] p-8 text-white">
      <div className="mb-6 space-y-2">
        <p className="text-xs uppercase tracking-[0.5em] text-white/60">Studio plans</p>
        <h1 className="text-4xl font-semibold">Pricing made for creative studios.</h1>
        <p className="text-white/70">A lyrical grid with vertical separators keeps the story tight and premium.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {plans.map((plan) => (
          <div key={plan.name} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm uppercase tracking-[0.4em] text-white/60">{plan.name}</p>
            <p className="mt-4 text-4xl font-semibold">{plan.price}</p>
            <p className="text-sm text-white/70">{plan.cadence}</p>
            <ul className="mt-5 space-y-2 text-sm text-white/80">
              {plan.perks.map((perk) => (
                <li key={perk} className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-white" />
                  {perk}
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="mt-6 w-full rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white transition hover:border-white"
            >
              Choose {plan.name}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default StudioPlansPricingPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
