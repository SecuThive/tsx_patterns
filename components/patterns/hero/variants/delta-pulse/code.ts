import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

import { useState } from 'react';

const views = {
  product: {
    title: 'Product teams activate fast funnels',
    metric: '+42% velocity',
    detail: 'Ship experiment sandboxes with QA, design, and analytics baked in.',
  },
  platform: {
    title: 'Platform teams unlock governance',
    metric: '99.98% uptime',
    detail: 'Multi-region compliance, data residency, and automated reviews.',
  },
};

export function DeltaPulseHeroPreview() {
  const [mode, setMode] = useState<'product' | 'platform'>('product');
  const active = views[mode];

  return (
    <section className="rounded-[32px] border border-white/10 bg-gradient-to-br from-[#090c12] via-[#111c30] to-[#05060a] p-8 text-white">
      <div className="flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.4em]">
        {(['product', 'platform'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setMode(tab)}
            className={
              'rounded-full border px-5 py-2 transition ' +
              (mode === tab ? 'border-white bg-white text-ink-900' : 'border-white/25 text-white/60 hover:text-white')
            }
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="mt-6 space-y-6">
        <p className="text-xs uppercase tracking-[0.5em] text-white/50">Delta pulse</p>
        <h1 className="text-4xl font-semibold leading-tight">{active.title}</h1>
        <p className="text-3xl font-semibold text-white">{active.metric}</p>
        <p className="text-white/70">{active.detail}</p>
        <div className="flex flex-wrap gap-3 text-sm font-semibold">
          <button type="button" className="rounded-full bg-white px-5 py-2 text-ink-900 transition hover:bg-white/90">Schedule preview</button>
          <button type="button" className="rounded-full border border-white/25 px-5 py-2 text-white/80 transition hover:border-white hover:text-white">Download kit</button>
        </div>
      </div>
    </section>
  );
}

export default DeltaPulseHeroPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
