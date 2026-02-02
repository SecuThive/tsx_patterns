import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`const orbits = [
  {
    label: 'Mission control',
    stream: 'Launch room thread',
    updates: [
      {
        title: 'Stage gate cleared',
        meta: 'Ops • 08:45',
        detail: 'Stage 4 assets signed off by legal with minor copy notes.',
      },
      {
        title: 'Budget variance shared',
        meta: 'Finance • 09:12',
        detail: 'Variance narrowed to 1.2%. Slide dropped into exec brief.',
      },
    ],
  },
  {
    label: 'Signal orbit',
    stream: 'Customer telemetry',
    updates: [
      {
        title: 'Design partner feedback',
        meta: 'CX • 07:55',
        detail: 'Beta cohort asked for additional rollout toggles. Product investigating.',
      },
      {
        title: 'NPS pulse',
        meta: 'Research • 10:10',
        detail: 'Early narrative testing scoring 4.6 average with ops teams.',
      },
    ],
  },
] as const;

const watchers = [
  { name: 'Exec desk', status: 'Following', cue: 'Digest at 16:00' },
  { name: 'Field ops', status: 'Alerts on', cue: 'Escalate blockers' },
  { name: 'Partners', status: 'Digest only', cue: 'Weekly summary' },
] as const;

export default function OrbitChroniclePreview() {
  return (
    <section className="space-y-6 rounded-3xl border border-white/10 bg-[#05060c] p-8 text-slate-200">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.45em] text-slate-500">Orbit Chronicle</p>
          <h2 className="text-3xl font-semibold text-white">Chronicle feeds grouped by orbit</h2>
          <p className="mt-2 max-w-2xl text-slate-400">Keep strategic threads and telemetry in separate rails but within one glance.</p>
        </div>
        <div className="rounded-2xl border border-white/10 px-4 py-2 text-xs text-slate-400">Live sync • 32 watchers</div>
      </header>

      <div className="grid gap-4 lg:grid-cols-3">
        {orbits.map((orbit) => (
          <article key={orbit.label} className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-5">
            <div>
              <p className="text-xs uppercase tracking-widest text-slate-400">{orbit.label}</p>
              <h3 className="text-xl font-semibold text-white">{orbit.stream}</h3>
            </div>
            <ul className="space-y-3 text-sm">
              {orbit.updates.map((update) => (
                <li key={update.title} className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <div className="text-xs text-slate-400">{update.meta}</div>
                  <h4 className="text-base font-semibold text-white">{update.title}</h4>
                  <p className="text-slate-400">{update.detail}</p>
                </li>
              ))}
            </ul>
          </article>
        ))}
        <aside className="rounded-2xl border border-white/10 bg-black/30 p-5">
          <p className="text-xs uppercase tracking-[0.4em] text-slate-500">Watchers</p>
          <ul className="mt-4 space-y-3 text-sm">
            {watchers.map((watcher) => (
              <li key={watcher.name} className="rounded-2xl border border-white/10 px-4 py-3">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>{watcher.name}</span>
                  <span>{watcher.status}</span>
                </div>
                <p className="text-slate-300">{watcher.cue}</p>
              </li>
            ))}
          </ul>
        </aside>
      </div>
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
