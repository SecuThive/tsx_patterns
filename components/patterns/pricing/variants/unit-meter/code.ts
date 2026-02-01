import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const ladders = [
  {
    label: '0 - 1M events',
    platform: '$2k',
    variable: '$0.40 / 1k events',
  },
  {
    label: '1M - 10M events',
    platform: '$5k',
    variable: '$0.25 / 1k events',
  },
  {
    label: '10M+',
    platform: 'Custom',
    variable: 'Custom model',
  },
];

export function UnitMeterPricingPreview() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-white p-8 text-ink-900">
      <div className="mb-6 space-y-2">
        <p className="text-xs uppercase tracking-[0.5em] text-ink-400">Unit meter</p>
        <h1 className="text-4xl font-semibold">Usage ladder with transparent math.</h1>
        <p className="text-ink-500">Each row pairs platform fee with variable rate so finance teams can model quickly.</p>
      </div>
      <div className="rounded-3xl border border-ink-100">
        <div className="grid grid-cols-3 border-b border-ink-100 bg-ink-50 px-6 py-4 text-sm font-semibold">
          <p>Volume</p>
          <p>Platform fee</p>
          <p>Usage rate</p>
        </div>
        <div className="divide-y divide-ink-100 text-sm">
          {ladders.map((ladder) => (
            <div key={ladder.label} className="grid grid-cols-3 px-6 py-4">
              <p className="font-semibold">{ladder.label}</p>
              <p className="text-ink-500">{ladder.platform}</p>
              <p className="text-ink-500">{ladder.variable}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default UnitMeterPricingPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
