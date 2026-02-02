import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`const events = [
  {
    id: 'deploy',
    time: '08:20',
    lane: 'Infra',
    status: 'Shipped',
    statusClass: 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/25',
    title: 'Edge deploy 4.12.0',
    detail: 'Traffic drained across all POPs. Logging verified 96% adoption and zero packet loss.',
    signals: ['PagerDuty ack', 'Owner: Infra', 'Rollback disabled'],
  },
  {
    id: 'handoff',
    time: '09:05',
    lane: 'GTM',
    status: 'Pending',
    statusClass: 'bg-amber-500/15 text-amber-300 ring-amber-500/25',
    title: 'Revenue enablement sync',
    detail: 'Slides uploaded to the field kit, waiting on CS to confirm talking points.',
    signals: ['Deck v8', 'Ask: CS leadership'],
  },
  {
    id: 'incident',
    time: '10:12',
    lane: 'Security',
    status: 'Blocked',
    statusClass: 'bg-rose-500/20 text-rose-300 ring-rose-500/25',
    title: 'SOC 2 evidence packet',
    detail: 'Reviewer flagged missing screenshots for logs. Audit pod drafting replacements.',
    signals: ['ETA 45m', 'Analyst: Priya'],
  },
  {
    id: 'celebration',
    time: '11:40',
    lane: 'Product',
    status: 'Shipped',
    statusClass: 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/25',
    title: 'Customer story published',
    detail: 'Narrative thread live with clips, quotes, and KPI annotations.',
    signals: ['Asset hub', 'Signal boost'],
  },
] as const;

export default function SignalRelayPreview() {
  return (
    <section className="space-y-6 rounded-3xl border border-white/10 bg-slate-950/70 p-8 text-slate-200">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.45em] text-slate-500">Signal Relay</p>
          <h2 className="text-3xl font-semibold text-white">Timeline feed that keeps every lane in the loop</h2>
          <p className="mt-2 max-w-2xl text-slate-400">Each event pairs a lane badge, status, and context chips so leadership can scan handoffs without opening five docs.</p>
        </div>
        <div className="rounded-2xl border border-white/10 px-4 py-3 text-xs text-slate-400">
          Last refresh: 4 min ago • Owner: Ops Desk
        </div>
      </header>

      <ol className="space-y-6 border-l border-white/10 pl-6">
        {events.map((event) => (
          <li key={event.id} className="relative space-y-3">
            <span className="absolute -left-[13px] top-1 h-3 w-3 rounded-full border border-white/20 bg-slate-900" />
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
              <span className="font-semibold text-white">{event.time}</span>
              <span className="rounded-full border border-white/10 px-3 py-1 text-slate-300">{event.lane}</span>
              <span className={\`inline-flex items-center gap-1 rounded-full px-3 py-1 font-medium ring-1 ring-inset \${event.statusClass}\`}>
                {event.status}
              </span>
            </div>
            <div className="space-y-2 rounded-2xl border border-white/10 bg-white/5 p-4">
              <h3 className="text-lg font-semibold text-white">{event.title}</h3>
              <p className="text-sm text-slate-400">{event.detail}</p>
              <div className="flex flex-wrap gap-2 text-xs">
                {event.signals.map((signal) => (
                  <span key={signal} className="rounded-full border border-white/10 px-3 py-1 text-slate-300">
                    {signal}
                  </span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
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
