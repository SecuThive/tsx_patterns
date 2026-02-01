import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const ledgers = [
  {
    id: 'allocations',
    title: 'Budget allocations',
    summary: 'Plan vs actual with a quick read on status.',
    status: 'Clear',
    rows: [
      { label: 'Video production', plan: '$48K', actual: '$44K', status: 'Under' },
      { label: 'Paid media', plan: '$60K', actual: '$61K', status: 'Slightly over' },
      { label: 'Research stipends', plan: '$12K', actual: '$9K', status: 'Under' },
    ],
    notes: [
      'Media overage approved — pushes extra retargeting impressions.',
      'Rollover any unused research dollars into success training.',
    ],
  },
  {
    id: 'vendors',
    title: 'Vendor tracker',
    summary: 'Status of contracts, compliance, and deliverables.',
    status: 'Watch',
    rows: [
      { label: 'Motion studio', plan: 'Milestone 3', actual: 'On track', status: 'Due Friday' },
      { label: 'Transcription', plan: 'Net 15', actual: 'Paid', status: 'Closed' },
      { label: 'Localization', plan: 'Stage 2', actual: 'Awaiting legal', status: 'Hold' },
    ],
    notes: [
      'Localization partner waiting on final glossary approvals.',
      'Motion studio flagged bandwidth if revisions exceed 2 rounds.',
    ],
  },
  {
    id: 'systems',
    title: 'System readiness',
    summary: 'Error budgets, load tests, and alert routing.',
    status: 'Healthy',
    rows: [
      { label: 'Load test', plan: '150% peak', actual: '162%', status: 'Pass' },
      { label: 'Alert routing', plan: 'PagerDuty', actual: 'Live', status: 'Pass' },
      { label: 'Failover', plan: 'T+30', actual: 'T+18', status: 'Pass' },
    ],
    notes: [
      'Added synthetic monitor for EU edge to catch regressions.',
      'PagerDuty notes include Slack clips for quick context.',
    ],
  },
];

const currentLedger = 'allocations';

export function OpsLedgerStickySidebarPreview() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-[#050505] p-8 text-[#f4f4f5] font-['IBM_Plex_Mono']">
      <div className="grid gap-10 md:grid-cols-[260px,1fr]">
        <aside className="space-y-6 md:sticky md:top-6">
          <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-[#111] to-[#0c0c0c] p-6">
            <p className="text-xs uppercase tracking-[0.5em] text-white/50">Ops ledger</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Financial + systems readouts stay sticky.</h2>
            <p className="mt-3 text-sm text-white/60">Use it when you want the sidebar to feel like a console.</p>
          </div>
          <nav className="space-y-2" aria-label="Operational ledgers">
            {ledgers.map((ledger) => {
              const active = ledger.id === currentLedger;
              return (
                <a
                  key={ledger.id}
                  href={\`#\${ledger.id}\`}
                  className={\`flex items-center justify-between rounded-2xl border px-4 py-3 text-sm transition \${active ? 'border-white bg-white/10 text-black' : 'border-white/10 bg-black/40 hover:border-white/40'}\`}
                  aria-current={active ? 'page' : undefined}
                >
                  <div>
                    <p className="text-xs uppercase tracking-[0.4em] text-white/50">{ledger.title}</p>
                    <p className="text-white/70">{ledger.summary}</p>
                  </div>
                  <span className="rounded-full border border-white/30 px-3 py-1 text-xs uppercase tracking-[0.3em]">{ledger.status}</span>
                </a>
              );
            })}
          </nav>
        </aside>
        <div className="space-y-8">
          {ledgers.map((ledger) => (
            <article
              key={ledger.id}
              id={ledger.id}
              className="rounded-[28px] border border-white/10 bg-black/30 p-6 shadow-[0_35px_60px_rgba(0,0,0,0.6)]"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.4em] text-white/50">
                <span className="h-1 w-10 rounded-full bg-white/30" />
                {ledger.title}
              </div>
              <h3 className="mt-3 text-2xl font-semibold text-white">{ledger.summary}</h3>
              <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
                <div className="grid grid-cols-[2fr,1fr,1fr,1fr] bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white/60">
                  <span>Line item</span>
                  <span>Plan</span>
                  <span>Actual</span>
                  <span>Status</span>
                </div>
                {ledger.rows.map((row) => (
                  <div key={row.label} className="grid grid-cols-[2fr,1fr,1fr,1fr] border-t border-white/5 px-4 py-3 text-sm">
                    <span>{row.label}</span>
                    <span>{row.plan}</span>
                    <span>{row.actual}</span>
                    <span className="text-white/70">{row.status}</span>
                  </div>
                ))}
              </div>
              <ul className="mt-4 space-y-2 text-sm text-white/70">
                {ledger.notes.map((note) => (
                  <li key={note} className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-white/70" />
                    <span>{note}</span>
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

export default OpsLedgerStickySidebarPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
