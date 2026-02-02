import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`const clips = [
  {
    title: 'Launch room replay',
    duration: '3m clip',
    note: 'Highlights the alignment moment with exec sponsor.',
  },
  {
    title: 'Research snippet',
    duration: '1m 20s',
    note: 'Beta admin walking through approval journaling.',
  },
  {
    title: 'Partner sync recap',
    duration: '2m 05s',
    note: 'Alliances covering co-marketing slots.',
  },
] as const;

const timeline = [
  {
    label: 'Kickoff loop',
    owner: 'Ops',
    detail: 'Checklist signed. Risks logged.',
    state: 'Done',
    stateClass: 'bg-emerald-500/15 text-emerald-200',
  },
  {
    label: 'Narrative loop',
    owner: 'PMM',
    detail: 'Waiting on proof badge updates.',
    state: 'Waiting',
    stateClass: 'bg-amber-500/15 text-amber-200',
  },
  {
    label: 'Field loop',
    owner: 'Enablement',
    detail: 'Need clip timestamps for LMS upload.',
    state: 'In progress',
    stateClass: 'bg-sky-500/15 text-sky-200',
  },
] as const;

export default function StudioReplayPreview() {
  return (
    <section className="space-y-6 rounded-3xl border border-white/10 bg-[#05050a] p-8 text-slate-200">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.45em] text-slate-500">Studio Replay</p>
          <h2 className="text-3xl font-semibold text-white">Clips on the left, operational loops on the right</h2>
          <p className="mt-2 max-w-2xl text-slate-400">Great for async crews who prefer to watch the highlights before reading the timeline.</p>
        </div>
        <div className="rounded-2xl border border-white/10 px-4 py-2 text-xs text-slate-400">Auto transcribe on</div>
      </header>

      <div className="grid gap-4 lg:grid-cols-2">
        <ul className="space-y-3 text-sm">
          {clips.map((clip) => (
            <li key={clip.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>{clip.duration}</span>
                <span>HD</span>
              </div>
              <h3 className="text-lg font-semibold text-white">{clip.title}</h3>
              <p className="text-slate-300">{clip.note}</p>
            </li>
          ))}
        </ul>
        <ul className="space-y-3 text-sm">
          {timeline.map((item) => (
            <li key={item.label} className="rounded-2xl border border-white/10 bg-black/30 p-4">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>{item.owner}</span>
                <span className={\`rounded-full px-3 py-1 font-medium \${item.stateClass}\`}>{item.state}</span>
              </div>
              <h3 className="text-lg font-semibold text-white">{item.label}</h3>
              <p className="text-slate-300">{item.detail}</p>
            </li>
          ))}
        </ul>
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
