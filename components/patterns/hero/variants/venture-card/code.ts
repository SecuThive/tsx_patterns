import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const bullets = [
  'North America + APAC go-live in 60 days',
  'Compounded NRR above 130% past 4 quarters',
  'ML roadmap co-designed with 6 lighthouse customers',
];

export function VentureCardHeroPreview() {
  return (
    <section className="grid gap-6 rounded-[32px] border border-white/10 bg-ink-900/80 p-8 text-white lg:grid-cols-[minmax(0,1.1fr)_320px]">
      <div className="space-y-6">
        <p className="text-xs uppercase tracking-[0.5em] text-white/50">Venture card
        </p>
        <h1 className="text-4xl font-semibold leading-tight">One hero that reads like a deal memo.</h1>
        <p className="text-white/70">Great for board updates, press launches, or investor microsites that still need polish.</p>
        <ul className="space-y-3 text-sm text-white/80">
          {bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-white" />
              {bullet}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3 text-sm font-semibold">
          <button type="button" className="rounded-full bg-white px-5 py-2 text-ink-900 transition hover:bg-white/90">Request data room</button>
          <button type="button" className="rounded-full border border-white/25 px-5 py-2 text-white/80 transition hover:border-white hover:text-white">Download one-pager</button>
        </div>
      </div>
      <div className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-5">
        <p className="text-xs uppercase tracking-[0.4em] text-white/50">Funding status</p>
        <p className="text-3xl font-semibold">Series C</p>
        <p className="text-sm text-white/70">$210M raised • 28 months runway</p>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.4em] text-white/50">Lead partners</p>
          <p className="mt-2 text-sm">Latitude Ventures · Signal Crest · Alley Post</p>
        </div>
      </div>
    </section>
  );
}

export default VentureCardHeroPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
