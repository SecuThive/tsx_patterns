import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`const chapters = [
  {
    name: 'Assemble',
    progress: '78%',
    summary: 'Gathering proof, quotes, and partner inputs.',
    events: [
      'Insight cards uploaded',
      'Partner approvals scheduled',
    ],
  },
  {
    name: 'Validate',
    progress: '52%',
    summary: 'Running ops + legal sign-off loops.',
    events: [
      'Risk memo drafted',
      'Billing change flagged',
    ],
  },
  {
    name: 'Broadcast',
    progress: '21%',
    summary: 'Readiness for field and partner channels.',
    events: [
      'Regional decks translation',
      'Launch stream rehearsal',
    ],
  },
] as const;

export default function SummitStreamPreview() {
  return (
    <section className="space-y-6 rounded-3xl border border-white/10 bg-gradient-to-b from-[#060608] to-[#03040a] p-8 text-slate-200">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.45em] text-slate-500">Summit Stream</p>
        <h2 className="text-3xl font-semibold text-white">Chapter-based stream with live progress</h2>
        <p className="max-w-3xl text-slate-400">Map the feed to your rollout chapters so everyone knows what chapter they are reading.</p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        {chapters.map((chapter) => (
          <article key={chapter.name} className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>{chapter.name}</span>
              <span>{chapter.progress}</span>
            </div>
            <p className="text-sm text-slate-300">{chapter.summary}</p>
            <ul className="space-y-2 text-sm text-white">
              {chapter.events.map((event) => (
                <li key={event} className="rounded-2xl border border-white/10 bg-black/30 px-3 py-2">{event}</li>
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
