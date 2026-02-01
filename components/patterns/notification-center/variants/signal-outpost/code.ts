import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const alerts = [
  {
    id: 'a1',
    title: 'Pager elevated',
    description: 'API node 3 retried 4 times. Traffic auto shifted to backup pool.',
    time: 'Just now',
    severity: 'Critical',
    channel: 'On-call',
  },
  {
    id: 'a2',
    title: 'Beta cohort reply',
    description: 'New revenue ops cohort finished the workflow and left feedback.',
    time: '6m ago',
    severity: 'High',
    channel: 'Customer',
  },
  {
    id: 'a3',
    title: 'Design handoff ready',
    description: 'Fresh hero mock is attached to Figma with motion notes.',
    time: '24m ago',
    severity: 'Normal',
    channel: 'Design',
  },
];

const severityStyles: Record<string, string> = {
  Critical: 'bg-rose-500/10 text-rose-100',
  High: 'bg-orange-500/10 text-orange-100',
  Normal: 'bg-slate-500/10 text-slate-200',
};

export function SignalOutpostNotificationPreview() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-[#05040a] p-8 text-white font-['Space_Grotesk']">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.5em] text-white/60">Signal outpost</p>
          <h2 className="text-3xl font-semibold">One pane for on-call, customer, and craft updates.</h2>
        </div>
        <button type="button" className="rounded-full border border-white/20 px-5 py-2 text-sm text-white/80 transition hover:border-white">
          Clear resolved
        </button>
      </header>
      <div className="mt-6 grid gap-4">
        {alerts.map((alert) => (
          <article key={alert.id} className="rounded-[24px] border border-white/10 bg-white/5 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-white/60">
                <span className={\`rounded-full px-3 py-1 text-[10px] \${severityStyles[alert.severity]}\`}>{alert.severity}</span>
                <span className="text-white/40">•</span>
                {alert.channel}
              </div>
              <span className="text-xs text-white/50">{alert.time}</span>
            </div>
            <h3 className="mt-3 text-xl font-semibold">{alert.title}</h3>
            <p className="mt-1 text-sm text-white/70">{alert.description}</p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              <button type="button" className="rounded-full border border-white/20 px-4 py-1.5 text-white/80 transition hover:border-white">
                View thread
              </button>
              <button type="button" className="rounded-full border border-white/20 px-4 py-1.5 text-white/80 transition hover:border-white">
                Snooze 30m
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default SignalOutpostNotificationPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
