import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`const briefings = [
  {
    title: 'Exec standup',
    time: '07:45',
    owner: 'Chief of Staff',
    note: 'Asked for risk delta before noon.',
    badge: 'Action needed',
    badgeClass: 'bg-rose-500/20 text-rose-200',
  },
  {
    title: 'Customer council',
    time: '09:30',
    owner: 'PMM',
    note: 'Clips uploaded. Waiting on legal scrub.',
    badge: 'Review',
    badgeClass: 'bg-amber-500/15 text-amber-200',
  },
  {
    title: 'Field update',
    time: '11:15',
    owner: 'Enablement',
    note: 'Regional decks localized. LATAM still pending analytics screenshot.',
    badge: 'In progress',
    badgeClass: 'bg-sky-500/15 text-sky-200',
  },
] as const;

const checklist = [
  { label: 'Upload compliance addendum', done: true },
  { label: 'Schedule partner webinar', done: false },
  { label: 'Record 2-min exec trailer', done: false },
] as const;

export default function HaloBriefPreview() {
  return (
    <section className="space-y-6 rounded-3xl border border-white/10 bg-[#050612] p-8 text-slate-200">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.45em] text-slate-500">Halo Brief</p>
          <h2 className="text-3xl font-semibold text-white">Briefings feed paired with action checklist</h2>
          <p className="mt-2 max-w-2xl text-slate-400">Executives skim the feed while ops checks boxes right beside it.</p>
        </div>
        <div className="rounded-2xl border border-white/10 px-4 py-3 text-xs text-slate-400">Distribution: Exec, Ops, GTM</div>
      </header>

      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <ul className="space-y-3">
          {briefings.map((brief) => (
            <li key={brief.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex flex-wrap items-center justify-between text-xs text-slate-400">
                <span>{brief.time}</span>
                <span>{brief.owner}</span>
                <span className={\`rounded-full px-3 py-1 font-medium \${brief.badgeClass}\`}>{brief.badge}</span>
              </div>
              <h3 className="mt-2 text-lg font-semibold text-white">{brief.title}</h3>
              <p className="text-sm text-slate-300">{brief.note}</p>
            </li>
          ))}
        </ul>
        <aside className="rounded-2xl border border-white/10 bg-black/30 p-5">
          <p className="text-xs uppercase tracking-[0.4em] text-slate-500">Action checklist</p>
          <ul className="mt-4 space-y-3 text-sm">
            {checklist.map((item) => (
              <li key={item.label} className="flex items-center gap-3 rounded-2xl border border-white/10 px-3 py-2">
                <span className={\`h-4 w-4 rounded-full border \${item.done ? 'border-emerald-400 bg-emerald-500/20' : 'border-white/20'}\`}></span>
                <span className={item.done ? 'text-slate-400 line-through' : 'text-white'}>{item.label}</span>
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
