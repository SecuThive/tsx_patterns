import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const metrics = [
  { label: 'Activation', change: '+18%', detail: 'Trials converting inside 5 days' },
  { label: 'Avg deal cycle', change: '-9d', detail: 'Pilot-ready kits bundled' },
];

const timeline = [
  { label: 'Finance sync', eta: 'Apr 18', owner: 'Evelyn • RevOps' },
  { label: 'Partner preview', eta: 'Apr 25', owner: 'Noah • BD' },
  { label: 'Global ship', eta: 'May 02', owner: 'HQ Broadcast' },
];

export function MetricBeamHeroPreview() {
  return (
    <section className="grid gap-6 rounded-[32px] border border-white/10 bg-gradient-to-r from-[#141927] via-[#121726] to-[#06070c] p-8 text-white lg:grid-cols-[minmax(0,1.1fr)_380px]">
      <div className="space-y-6">
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 px-3 py-1 text-[10px] uppercase tracking-[0.5em] text-white/60">
          Launch KPI
          <span className="text-white/40">—</span> Beam 02
        </span>
        <h1 className="text-4xl font-semibold leading-tight">Revenue storytelling with live metrics stitched directly into the hero.</h1>
        <p className="text-white/70">Teams see trajectory, next milestone, and escalation path before scrolling, which keeps alignment high even across time zones.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {metrics.map((metric) => (
            <div key={metric.label} className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-xs uppercase tracking-[0.4em] text-white/50">{metric.label}</p>
              <p className="mt-2 text-3xl font-semibold">{metric.change}</p>
              <p className="text-sm text-white/70">{metric.detail}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 text-sm font-semibold">
          <button type="button" className="rounded-full bg-white px-5 py-2 text-ink-900 transition hover:bg-white/90">Launch a test</button>
          <button type="button" className="rounded-full border border-white/25 px-5 py-2 text-white/80 transition hover:border-white hover:text-white">Download spec</button>
        </div>
      </div>
      <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
        <p className="text-xs uppercase tracking-[0.4em] text-white/50">Delivery timeline</p>
        <div className="mt-4 space-y-4">
          {timeline.map((item) => (
            <div key={item.label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              <div>
                <p className="text-sm font-semibold">{item.label}</p>
                <p className="text-xs text-white/60">{item.owner}</p>
              </div>
              <p className="text-sm text-white/80">{item.eta}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MetricBeamHeroPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
