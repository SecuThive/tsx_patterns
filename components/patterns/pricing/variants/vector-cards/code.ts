import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const plans = [
  {
    name: 'Sandbox',
    price: '$0',
    limits: ['5k requests / day', 'Community support', 'Shared cluster'],
    burst: '1x burst',
  },
  {
    name: 'Production',
    price: '$480',
    limits: ['50k requests / day', 'Email + chat support', 'Dedicated cluster'],
    burst: '4x burst',
  },
  {
    name: 'Planet',
    price: 'Custom',
    limits: ['Unlimited scale', '24/7 hotline', 'On-prem option'],
    burst: 'Adaptive burst',
  },
];

export function VectorCardsPricingPreview() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-gradient-to-tr from-[#050608] via-[#101522] to-[#0c1120] p-8 text-white">
      <div className="mb-6 space-y-2">
        <p className="text-xs uppercase tracking-[0.5em] text-white/60">Vector cards</p>
        <h1 className="text-4xl font-semibold">API pricing with clear limit callouts.</h1>
        <p className="text-white/70">Perfect when rate limits, burst multipliers, and support tiers sell the product.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {plans.map((plan) => (
          <div key={plan.name} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm uppercase tracking-[0.4em] text-white/60">{plan.name}</p>
            <p className="mt-4 text-4xl font-semibold">{plan.price}</p>
            <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm">
              <p className="text-white/60">Burst capacity</p>
              <p className="text-2xl font-semibold">{plan.burst}</p>
            </div>
            <ul className="mt-5 space-y-2 text-sm text-white/80">
              {plan.limits.map((limit) => (
                <li key={limit} className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-white" />
                  {limit}
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="mt-6 w-full rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink-900 transition hover:bg-white/90"
            >
              {plan.name === 'Sandbox' ? 'Sign up free' : 'Contact team'}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default VectorCardsPricingPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
