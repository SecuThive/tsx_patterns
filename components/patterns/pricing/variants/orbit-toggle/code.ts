import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

import { useState } from 'react';

const tiers = [
  {
    name: 'Build',
    monthly: 58,
    annual: 42,
    bullet: 'Async automation, audit history, and API keys.',
    cta: 'Start free',
  },
  {
    name: 'Collaborate',
    monthly: 124,
    annual: 96,
    bullet: 'Adds shared canvases, workflow branching, and premium support.',
    cta: 'Upgrade',
  },
  {
    name: 'Govern',
    monthly: 210,
    annual: 168,
    bullet: 'Data residency, custom throttles, and white-glove rollout.',
    cta: 'Talk to sales',
  },
];

export function OrbitTogglePricingPreview() {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');
  const discount = billing === 'annual' ? 'Save up to 20% annually' : 'Switch to annual to unlock savings';

  return (
    <section className="rounded-[32px] border border-white/10 bg-gradient-to-br from-[#0e152b] via-[#111433] to-[#090b18] p-8 text-white">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.5em] text-white/60">Orbit toggle</p>
          <h1 className="mt-2 text-4xl font-semibold">Billing switch built into the pricing hero.</h1>
        </div>
        <div className="flex flex-wrap items-center gap-3 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.4em]">
          <button
            type="button"
            onClick={() => setBilling('monthly')}
            className={
              'rounded-full px-4 py-1.5 transition ' +
              (billing === 'monthly' ? 'bg-white text-ink-900' : 'text-white/70')
            }
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBilling('annual')}
            className={
              'rounded-full px-4 py-1.5 transition ' +
              (billing === 'annual' ? 'bg-white text-ink-900' : 'text-white/70')
            }
          >
            Annual
          </button>
        </div>
      </div>
      <p className="mt-4 text-sm text-white/70">{discount}</p>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {tiers.map((tier) => (
          <div key={tier.name} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm uppercase tracking-[0.4em] text-white/60">{tier.name}</p>
              {tier.name === 'Collaborate' && (
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em]">Popular</span>
              )}
            </div>
            <p className="mt-4 text-4xl font-semibold">
              <span className="mr-1 align-baseline">$</span>
              {billing === 'monthly' ? tier.monthly : tier.annual}
              <span className="text-base font-normal text-white/60"> / seat</span>
            </p>
            <p className="text-sm text-white/70">{tier.bullet}</p>
            <button
              type="button"
              className="mt-6 w-full rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink-900 transition hover:bg-white/90"
            >
              {tier.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default OrbitTogglePricingPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
