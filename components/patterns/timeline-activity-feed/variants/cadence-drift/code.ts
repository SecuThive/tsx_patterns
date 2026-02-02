import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`const rails = [
  {
    name: 'Feedback rail',
    description: 'Collect qualitative signals as they happen.',
    cards: [
      {
        title: 'Enablement AMA',
        badge: 'Live now',
        badgeClass: 'bg-emerald-500/15 text-emerald-200',
        notes: '12 unanswered questions routed to product marketing.',
      },
      {
        title: 'Design partner sync',
        badge: 'Next • 14:00',
        badgeClass: 'bg-amber-500/15 text-amber-200',
        notes: 'Need updated comparison grid before call.',
      },
    ],
  },
  {
    name: 'Delivery rail',
    description: 'Track assets moving toward launch.',
    cards: [
      {
        title: 'Feature card animation',
        badge: 'Rendering',
        badgeClass: 'bg-indigo-500/20 text-indigo-200',
        notes: 'ETA 45m for motion preview.',
      },
      {
        title: 'Release comms draft',
        badge: 'Review',
        badgeClass: 'bg-sky-500/20 text-sky-200',
        notes: 'Legal pass scheduled, open comments: 3.',
      },
    ],
  },
] as const;

const attachments = [
  { label: 'Blueprint v3', owner: 'Product', status: 'Locked' },
  { label: 'Customer quotes', owner: 'Research', status: 'Editing' },
  { label: 'Partner digest', owner: 'Alliances', status: 'Queued' },
] as const;

export default function CadenceDriftPreview() {
  return (
    <section className="space-y-6 rounded-3xl border border-white/10 bg-slate-950/80 p-8 text-slate-200">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.45em] text-slate-500">Cadence Drift</p>
        <h2 className="text-3xl font-semibold text-white">Dual-rail timeline for feedback and delivery</h2>
        <p className="max-w-3xl text-slate-400">Split live commentary from asset flow so teams know where to lean in.</p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {rails.map((rail) => (
          <article key={rail.name} className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-5">
            <div>
              <p className="text-xs uppercase tracking-widest text-slate-400">{rail.name}</p>
              <p className="text-sm text-slate-400">{rail.description}</p>
            </div>
            <ul className="space-y-3 text-sm">
              {rail.cards.map((card) => (
                <li key={card.title} className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>{card.title}</span>
                    <span className={\`rounded-full px-3 py-1 font-medium \${card.badgeClass}\`}>{card.badge}</span>
                  </div>
                  <p className="mt-2 text-slate-300">{card.notes}</p>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="rounded-3xl border border-white/10 bg-black/40 p-5">
        <p className="text-xs uppercase tracking-[0.45em] text-slate-500">Attachments</p>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {attachments.map((attachment) => (
            <div key={attachment.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm">
              <p className="font-semibold text-white">{attachment.label}</p>
              <p className="text-slate-400">{attachment.owner}</p>
              <span className="mt-2 inline-flex rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">{attachment.status}</span>
            </div>
          ))}
        </div>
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
