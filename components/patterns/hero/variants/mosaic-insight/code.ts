import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const tiles = [
  { label: 'Industry', value: 'Creative Ops' },
  { label: 'ARR impact', value: '$18M' },
  { label: 'Regions live', value: '12' },
  { label: 'CSAT', value: '4.8/5' },
];

export function MosaicInsightHeroPreview() {
  return (
    <section className="grid gap-6 rounded-[32px] border border-white/10 bg-ink-900/80 p-8 text-white lg:grid-cols-[minmax(0,1.2fr)_320px]">
      <div className="space-y-6">
        <p className="text-xs uppercase tracking-[0.5em] text-white/50">Mosaic insight</p>
        <h1 className="text-4xl font-semibold leading-tight">Hero layout engineered for case study style launches.</h1>
        <p className="text-white/70">Pair customer proof with a crisp CTA cluster while the mosaic keeps context front and center.</p>
        <div className="flex flex-wrap gap-3 text-sm font-semibold">
          <button type="button" className="rounded-full bg-white px-5 py-2 text-ink-900 transition hover:bg-white/90">See full story</button>
          <button type="button" className="rounded-full border border-white/25 px-5 py-2 text-white/80 transition hover:border-white hover:text-white">Download deck</button>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {tiles.map((tile) => (
          <div key={tile.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.4em] text-white/50">{tile.label}</p>
            <p className="mt-2 text-2xl font-semibold">{tile.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default MosaicInsightHeroPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
