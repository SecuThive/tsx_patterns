import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`const beacons = [
  {
    title: 'Beacon • Launch room',
    meta: 'Live feed',
    updates: [
      {
        time: '08:05',
        text: 'Standup clipped. Notes auto-published to ops board.',
      },
      {
        time: '08:50',
        text: 'QA flagged modal regression. Owner assigned, ETA 30m.',
      },
    ],
  },
  {
    title: 'Beacon • Customer pulse',
    meta: 'Async',
    updates: [
      {
        time: '09:15',
        text: 'Pilot admin gave green light for rollout notification.',
      },
      {
        time: '10:22',
        text: 'Survey snippet shows 92% confidence in migration helper.',
      },
    ],
  },
  {
    title: 'Beacon • Finance desk',
    meta: 'Digest',
    updates: [
      {
        time: '09:40',
        text: 'Contingency budget trimmed to $7.3K after vendor credit.',
      },
      {
        time: '11:10',
        text: 'Renewal modeling ready for exec readout.',
      },
    ],
  },
] as const;

export default function AtlasBeaconPreview() {
  return (
    <section className="space-y-6 rounded-3xl border border-white/10 bg-gradient-to-br from-[#05050c] via-slate-950 to-black p-8 text-slate-200">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.45em] text-slate-500">Atlas Beacon</p>
        <h2 className="text-3xl font-semibold text-white">Beacon stacks show three feeds at once</h2>
        <p className="max-w-3xl text-slate-400">Drop beacons anywhere and keep context pinned with timestamps.</p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        {beacons.map((beacon) => (
          <article key={beacon.title} className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>{beacon.meta}</span>
              <span>Auto-sync</span>
            </div>
            <h3 className="text-xl font-semibold text-white">{beacon.title}</h3>
            <ul className="space-y-3 text-sm">
              {beacon.updates.map((update) => (
                <li key={update.text} className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <p className="text-xs uppercase tracking-wide text-slate-500">{update.time}</p>
                  <p className="text-slate-200">{update.text}</p>
                </li>
              ))}
            </ul>
          </article>
        ))}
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
