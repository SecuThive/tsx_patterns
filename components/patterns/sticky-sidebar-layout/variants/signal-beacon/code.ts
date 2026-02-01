import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const beacons = [
  {
    id: 'north-star',
    title: 'North-star blend',
    summary: 'Activation, seat expansion, and uptime stitched in one feed.',
    signal: '+12%',
    channel: 'Customer success',
    metrics: [
      { label: 'Activation', value: '78%', detail: 'Goal: 70%' },
      { label: 'Expansion', value: '31%', detail: 'Last sprint: 24%' },
      { label: 'Uptime', value: '99.98%', detail: 'SLO met' },
    ],
    notes: [
      'Signal blends telemetry with CRM usage tags for better attribution.',
      'Alerts route to Slack #launch-room with auto-triage context.',
    ],
  },
  {
    id: 'adoption',
    title: 'Adoption ribbon',
    summary: 'Tracks activation funnel across regions with sentiment markers.',
    signal: '+6 pts',
    channel: 'Product analytics',
    metrics: [
      { label: 'EU completion', value: '64%', detail: '+9 pts week/week' },
      { label: 'US completion', value: '71%', detail: '+3 pts week/week' },
      { label: 'CSAT', value: '4.7', detail: 'NPS proxy' },
    ],
    notes: [
      'Region split highlights where legal copy slowed onboarding.',
      'Sentiment markers pull from Intercom tags hourly.',
    ],
  },
  {
    id: 'resilience',
    title: 'Resilience beacon',
    summary: 'Flags error budgets and incident readouts.',
    signal: 'Stable',
    channel: 'SRE',
    metrics: [
      { label: 'Error budget', value: '78% remaining', detail: 'Green' },
      { label: 'Incidents', value: '0 critical', detail: 'T+12h' },
      { label: 'Latency', value: '142ms', detail: 'Target 160ms' },
    ],
    notes: [
      'PagerDuty rotation staffed with hybrid crew.',
      'Synthetic checks recording new LCP improvements.',
    ],
  },
];

const gradients = [
  'linear-gradient(135deg, rgba(74,222,128,0.25), rgba(14,116,144,0.05))',
  'linear-gradient(135deg, rgba(129,140,248,0.3), rgba(56,189,248,0.08))',
  'linear-gradient(135deg, rgba(248,250,252,0.1), rgba(34,197,94,0.05))',
];

const currentBeacon = 'north-star';

export function SignalBeaconStickySidebarPreview() {
  return (
    <section className="rounded-[32px] border border-emerald-500/20 bg-[#040b08] p-8 text-emerald-50 font-['IBM_Plex_Sans']">
      <div className="grid gap-10 md:grid-cols-[260px,1fr]">
        <aside className="space-y-6 md:sticky md:top-6">
          <div className="rounded-[28px] border border-emerald-500/30 bg-gradient-to-b from-emerald-500/20 to-transparent p-6">
            <p className="text-xs uppercase tracking-[0.5em] text-emerald-200/70">Signal beacon</p>
            <h2 className="mt-3 text-3xl font-semibold">Quantitative proof stays in lockstep with the narrative.</h2>
            <p className="mt-3 text-sm text-emerald-100/70">Use for ops reviews that marry KPIs, notes, and owners.</p>
          </div>
          <nav className="space-y-2" aria-label="Signal beacons">
            {beacons.map((beacon) => {
              const active = beacon.id === currentBeacon;
              return (
                <a
                  key={beacon.id}
                  href={\`#\${beacon.id}\`}
                  className={\`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm transition \${active ? 'border-emerald-300 bg-white/5' : 'border-white/10 hover:border-emerald-300/60'}\`}
                  aria-current={active ? 'page' : undefined}
                >
                  <div>
                    <p className="text-xs uppercase tracking-[0.4em] text-emerald-200/70">{beacon.title}</p>
                    <p className="text-emerald-100/70">{beacon.summary}</p>
                  </div>
                  <span className="text-lg font-semibold text-emerald-300">{beacon.signal}</span>
                </a>
              );
            })}
          </nav>
        </aside>
        <div className="space-y-8">
          {beacons.map((beacon, index) => (
            <article
              key={beacon.id}
              id={beacon.id}
              className="relative overflow-hidden rounded-[28px] border border-white/5 bg-white/5 p-6 text-sm shadow-[0_35px_60px_rgba(0,0,0,0.55)]"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-70"
                style={{ background: gradients[index % gradients.length] }}
                aria-hidden="true"
              />
              <div className="relative space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.45em] text-emerald-100/70">
                  <span className="rounded-full border border-white/20 px-3 py-1 text-[10px]">{beacon.channel}</span>
                  Live signal
                </div>
                <h3 className="text-2xl font-semibold text-white">{beacon.summary}</h3>
                <div className="grid gap-4 sm:grid-cols-3">
                  {beacon.metrics.map((metric) => (
                    <div key={metric.label} className="rounded-2xl border border-white/15 bg-black/20 p-4">
                      <p className="text-xs uppercase tracking-[0.4em] text-emerald-100/70">{metric.label}</p>
                      <p className="mt-2 text-2xl font-semibold text-white">{metric.value}</p>
                      <p className="text-emerald-100/70">{metric.detail}</p>
                    </div>
                  ))}
                </div>
                <ul className="space-y-2 text-emerald-100/80">
                  {beacon.notes.map((note) => (
                    <li key={note} className="flex items-start gap-3">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-300/80" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SignalBeaconStickySidebarPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
