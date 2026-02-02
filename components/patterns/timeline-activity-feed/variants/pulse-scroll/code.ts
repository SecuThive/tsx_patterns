import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`const days = [
  {
    label: 'Day 12 • Launch rehearsal',
    summary: 'Drills across product, support, and marketing lanes.',
    runway: 'High focus',
    events: [
      {
        time: '09:10',
        title: 'Design <> engineering sign-off',
        note: 'Component states locked. Snapshot bundle shared.',
        badge: 'Artifact drop',
        badgeClass: 'bg-indigo-500/20 text-indigo-200',
      },
      {
        time: '10:40',
        title: 'CSM dry run',
        note: 'Questions routed into enablement board. 3 open follow-ups.',
        badge: 'Call recap',
        badgeClass: 'bg-emerald-500/15 text-emerald-200',
      },
      {
        time: '12:05',
        title: 'Partner portal refresh',
        note: 'Localization pass scheduled for APAC instance.',
        badge: 'Scheduled',
        badgeClass: 'bg-amber-500/15 text-amber-200',
      },
    ],
  },
  {
    label: 'Day 13 • Decision windows',
    summary: 'Final blockers and risk notes before executive GO.',
    runway: 'Moderate',
    events: [
      {
        time: '08:00',
        title: 'Risk review huddle',
        note: 'Security validated the compensating controls for webhook backlog.',
        badge: 'Cleared',
        badgeClass: 'bg-emerald-500/15 text-emerald-200',
      },
      {
        time: '11:30',
        title: 'Marketing halo assets',
        note: 'New proof reel rendering. Motion team delivering overlays.',
        badge: 'Rendering',
        badgeClass: 'bg-sky-500/15 text-sky-200',
      },
      {
        time: '13:45',
        title: 'Executive desk readout',
        note: 'Finance asked for ARR sensitivity scenario before sign-off.',
        badge: 'Action req.',
        badgeClass: 'bg-rose-500/20 text-rose-200',
      },
    ],
  },
] as const;

export default function PulseScrollPreview() {
  return (
    <section className="space-y-6 rounded-3xl border border-white/10 bg-gradient-to-b from-slate-950 via-slate-900 to-black p-8 text-slate-200">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-slate-500">Pulse Scroll</p>
          <h2 className="text-3xl font-semibold text-white">Timeline blocks broken into daily playcards</h2>
          <p className="mt-2 max-w-2xl text-slate-400">Show how the launch breathes day to day. Runway labels and badges keep crews aligned on urgency.</p>
        </div>
        <div className="rounded-2xl border border-white/10 px-4 py-3 text-xs text-slate-300">Timezone: PT • Auto-sync every 15m</div>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {days.map((day) => (
          <article key={day.label} className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-widest text-slate-400">{day.runway}</p>
                <h3 className="text-xl font-semibold text-white">{day.label}</h3>
                <p className="text-sm text-slate-400">{day.summary}</p>
              </div>
              <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">3 updates</span>
            </div>
            <ul className="space-y-3 text-sm">
              {day.events.map((event) => (
                <li key={event.title} className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <div className="flex flex-wrap items-center justify-between text-xs text-slate-400">
                    <span>{event.time}</span>
                    <span className={\`rounded-full px-3 py-1 font-medium \${event.badgeClass}\`}>{event.badge}</span>
                  </div>
                  <h4 className="mt-2 text-base font-semibold text-white">{event.title}</h4>
                  <p className="text-slate-400">{event.note}</p>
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
