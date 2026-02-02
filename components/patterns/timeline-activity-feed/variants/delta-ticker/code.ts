import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`const ticks = [
  {
    label: 'Customer story published',
    metric: '+14% share rate',
    time: '08:50',
    lane: 'Marketing',
    tone: 'text-emerald-300',
  },
  {
    label: 'Risk flag resolved',
    metric: '-3 blockers',
    time: '09:35',
    lane: 'Security',
    tone: 'text-sky-300',
  },
  {
    label: 'Budget delta updated',
    metric: '+$12K contingency',
    time: '10:05',
    lane: 'Finance',
    tone: 'text-amber-300',
  },
  {
    label: 'Partner patch delivered',
    metric: '3 integrations online',
    time: '11:20',
    lane: 'Alliances',
    tone: 'text-indigo-300',
  },
] as const;

const scorecards = [
  { label: 'Approvals left', value: '2 of 9', meta: 'Exec + Legal', tone: 'text-amber-300' },
  { label: 'Playbooks shipped', value: '7', meta: 'Enablement', tone: 'text-emerald-300' },
  { label: 'Signals on watch', value: '4', meta: 'Ops', tone: 'text-rose-300' },
] as const;

export default function DeltaTickerPreview() {
  return (
    <section className="space-y-6 rounded-3xl border border-white/10 bg-slate-950/70 p-8 text-slate-200">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.45em] text-slate-500">Delta Ticker</p>
        <h2 className="text-3xl font-semibold text-white">Metric-driven ticker feed</h2>
        <p className="max-w-3xl text-slate-400">Pair narrative labels with deltas so stakeholders understand impact immediately.</p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        {scorecards.map((card) => (
          <article key={card.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-widest text-slate-400">{card.label}</p>
            <p className={\`text-3xl font-semibold text-white \${card.tone}\`}>{card.value}</p>
            <p className="text-sm text-slate-400">{card.meta}</p>
          </article>
        ))}
      </div>

      <ul className="space-y-3 text-sm">
        {ticks.map((tick) => (
          <li key={tick.label} className="flex flex-wrap items-center justify-between rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400">{tick.time}</p>
              <p className="text-base font-semibold text-white">{tick.label}</p>
              <p className="text-slate-400">{tick.lane}</p>
            </div>
            <p className={\`text-xl font-semibold \${tick.tone}\`}>{tick.metric}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
