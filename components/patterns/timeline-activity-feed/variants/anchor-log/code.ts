import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`const streams = [
  {
    name: 'Incident response',
    hue: 'from-rose-500/10 via-rose-500/5 to-transparent',
    checkpoints: [
      {
        title: 'Signal detected',
        time: '07:22',
        owner: 'NOC',
        note: 'Latency spike isolated to EU West. Auto-mitigations fired.',
      },
      {
        title: 'Root cause draft',
        time: '08:05',
        owner: 'Platform',
        note: 'Cache flush misconfiguration. Hotfix queued.',
      },
    ],
  },
  {
    name: 'Research thread',
    hue: 'from-sky-500/10 via-sky-500/5 to-transparent',
    checkpoints: [
      {
        title: 'Interview clip',
        time: '09:15',
        owner: 'Research',
        note: 'Pilot admin requested simplified approval summary.',
      },
      {
        title: 'Insight publish',
        time: '10:02',
        owner: 'PMM',
        note: 'Insight card attached to enablement board.',
      },
    ],
  },
] as const;

export default function AnchorLogPreview() {
  return (
    <section className="space-y-6 rounded-3xl border border-white/10 bg-[#04060a] p-8 text-slate-200">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.45em] text-slate-500">Anchor Log</p>
        <h2 className="text-3xl font-semibold text-white">Anchor feeds keep incidents and research side by side</h2>
        <p className="max-w-3xl text-slate-400">Shared layout lets ops focus on remediation while PMM studies sentiment.</p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {streams.map((stream) => (
          <article key={stream.name} className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <h3 className="text-lg font-semibold text-white">{stream.name}</h3>
            <ol className="mt-4 space-y-4 border-l border-white/10 pl-4">
              {stream.checkpoints.map((checkpoint) => (
                <li
                  key={checkpoint.title}
                  className={\`relative rounded-2xl border border-white/5 bg-gradient-to-r \${stream.hue} p-4\`}
                >
                  <span className="absolute -left-[9px] top-5 h-2 w-2 rounded-full bg-white" />
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>{checkpoint.time}</span>
                    <span>{checkpoint.owner}</span>
                  </div>
                  <h4 className="text-base font-semibold text-white">{checkpoint.title}</h4>
                  <p className="text-sm text-slate-300">{checkpoint.note}</p>
                </li>
              ))}
            </ol>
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
