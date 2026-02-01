import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const rituals = [
  {
    id: 'day-one',
    day: 'Day 1',
    title: 'Kickoff + orientation',
    energy: 'Alignment',
    windows: [
      { time: '09:00', label: 'Crew sync', detail: 'Intent + CTA review' },
      { time: '13:00', label: 'System checks', detail: 'Failover rehearsal' },
      { time: '16:30', label: 'Story QA', detail: 'Copy + design polish' },
    ],
    checkpoints: [
      'Confirm hero copy freeze and CTA order.',
      'Document unresolved dependencies for exec channel.',
      'Attach updated checklist for legal review.',
    ],
  },
  {
    id: 'day-two',
    day: 'Day 2',
    title: 'Proof + rehearsal',
    energy: 'Momentum',
    windows: [
      { time: '08:30', label: 'Stand-up', detail: 'Ops + Product join' },
      { time: '12:00', label: 'Enablement lab', detail: 'Desk script dry run' },
      { time: '15:00', label: 'Signals pass', detail: 'Metrics + dashboards' },
    ],
    checkpoints: [
      'Ensure ROI calculator aligns with finance numbers.',
      'Record screen capture for release notes.',
      'Prep canned responses for social team.',
    ],
  },
  {
    id: 'day-three',
    day: 'Day 3',
    title: 'Launch cadence',
    energy: 'Execution',
    windows: [
      { time: '07:30', label: 'All-call', detail: 'Green room audio test' },
      { time: '10:00', label: 'Go live', detail: 'Publish hero + pricing' },
      { time: '14:00', label: 'Telemetry watch', detail: '90-min focus block' },
    ],
    checkpoints: [
      'Spin up incident doc template just in case.',
      'Confirm social handles pinned the announcement.',
      'Push same-day recap to customer community.',
    ],
  },
];

const currentRitual = 'day-one';

export function RitualMapStickySidebarPreview() {
  return (
    <section className="rounded-[32px] border border-slate-200 bg-white p-8 text-slate-900 font-['Instrument_Sans']">
      <div className="grid gap-10 md:grid-cols-[250px,1fr]">
        <aside className="space-y-6 md:sticky md:top-6">
          <div className="rounded-[28px] border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 text-white">
            <p className="text-xs uppercase tracking-[0.45em] text-white/60">Ritual map</p>
            <h2 className="mt-3 text-3xl font-semibold">Daily rituals sit in a sticky rail so crews stay oriented.</h2>
            <p className="mt-3 text-sm text-white/70">Great for launch war rooms or onboarding weeks.</p>
          </div>
          <nav className="space-y-2" aria-label="Ritual navigation">
            {rituals.map((ritual) => {
              const active = ritual.id === currentRitual;
              return (
                <a
                  key={ritual.id}
                  href={\`#\${ritual.id}\`}
                  className={\`flex items-center justify-between rounded-2xl border px-4 py-3 text-sm transition \${active ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-slate-50 hover:border-slate-400'}\`}
                  aria-current={active ? 'page' : undefined}
                >
                  <div>
                    <p className="text-xs uppercase tracking-[0.4em] text-slate-500">{ritual.day}</p>
                    <p>{ritual.title}</p>
                  </div>
                  <span className="rounded-full border border-slate-300 px-3 py-1 text-xs uppercase tracking-[0.3em] text-slate-600">{ritual.energy}</span>
                </a>
              );
            })}
          </nav>
        </aside>
        <div className="space-y-8">
          {rituals.map((ritual) => (
            <article
              key={ritual.id}
              id={ritual.id}
              className="rounded-[28px] border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-6 shadow-[0_25px_60px_rgba(15,23,42,0.08)]"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.4em] text-slate-500">
                <span className="h-1 w-10 rounded-full bg-slate-900/30" />
                {ritual.day}
              </div>
              <h3 className="mt-3 text-2xl font-semibold text-slate-900">{ritual.title}</h3>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {ritual.windows.map((window) => (
                  <div key={window.label} className="rounded-2xl border border-slate-200 bg-white p-4">
                    <p className="text-xs uppercase tracking-[0.4em] text-slate-400">{window.time}</p>
                    <p className="mt-2 text-lg font-semibold text-slate-900">{window.label}</p>
                    <p className="text-sm text-slate-500">{window.detail}</p>
                  </div>
                ))}
              </div>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {ritual.checkpoints.map((checkpoint) => (
                  <li key={checkpoint} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full border border-slate-300 text-[10px]">●</span>
                    <span>{checkpoint}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default RitualMapStickySidebarPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
