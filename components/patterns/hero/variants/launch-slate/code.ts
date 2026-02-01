import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const plays = [
  { label: 'Bundle GTM + success', status: 'Green' },
  { label: 'Rally reference stories', status: 'In review' },
  { label: 'Prep localized assets', status: 'Drafting' },
];

const agenda = [
  { title: 'Press window', time: 'May 8', owner: 'Comms' },
  { title: 'Customer summit', time: 'May 16', owner: 'Field' },
  { title: 'Wave 2 enablement', time: 'May 22', owner: 'Revenue' },
];

export function LaunchSlateHeroPreview() {
  return (
    <section className="grid gap-6 rounded-[32px] border border-white/10 bg-gradient-to-br from-[#020617] via-[#111826] to-[#05070d] p-8 text-white lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="space-y-6">
        <p className="text-xs uppercase tracking-[0.5em] text-white/50">Launch slate</p>
        <h1 className="text-4xl font-semibold leading-tight">One hero fold to track plays, own the timeline, and keep momentum visible.</h1>
        <p className="text-white/70">Ideal when multiple regional launches converge and teams need to see both ambition and accountability.</p>
        <div className="flex flex-wrap gap-3">
          {plays.map((play) => (
            <span key={play.label} className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm">
              <span className="text-xs uppercase tracking-[0.3em] text-white/50">{play.status}</span>
              {play.label}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 text-sm font-semibold">
          <button type="button" className="rounded-full bg-white px-5 py-2 text-ink-900 transition hover:bg-white/90">Share roadmap</button>
          <button type="button" className="rounded-full border border-white/25 px-5 py-2 text-white/80 transition hover:border-white hover:text-white">View changelog</button>
        </div>
      </div>
      <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
        <p className="text-xs uppercase tracking-[0.4em] text-white/50">Agenda</p>
        <div className="mt-4 space-y-4">
          {agenda.map((item) => (
            <div key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm font-semibold">{item.title}</p>
              <p className="text-xs text-white/60">{item.time} · {item.owner}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LaunchSlateHeroPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
