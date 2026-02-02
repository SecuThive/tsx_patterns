type Package = {
  name: string;
  persona: string;
  summary: string;
  price: string;
  highlights: string[];
  winRate: string;
};

const packages: Package[] = [
  {
    name: 'Growth Prism',
    persona: 'RevOps, GTM',
    summary: 'Balanced stack for launches that need attributable proof and automation.',
    price: '$6,800 / launch',
    highlights: ['Playbook sync', 'Resource watermarking', 'Advisor desk'],
    winRate: '72% vs spreadsheets',
  },
  {
    name: 'Control Ledger',
    persona: 'Security, IT',
    summary: 'Full change log, per-field diffing, breach packs, and audit attachments.',
    price: '$12,500 / launch',
    highlights: ['Regimented review gates', 'Case API', 'On-call briefs'],
    winRate: '5 week procurement',
  },
  {
    name: 'Studio Beam',
    persona: 'Marketing, Enablement',
    summary: 'Narrative-forward view with proof reels, CTA matrices, and spotlight embeds.',
    price: '$9,200 / launch',
    highlights: ['Brand cues', 'Lightweight CMS sync', 'Persona branching'],
    winRate: '41% faster approvals',
  },
];

type VariantKey = 'prism' | 'ledger' | 'studio';
type StatusState = 'included' | 'roadmap' | 'gap';

const focusRows: Array<{ feature: string; status: Record<VariantKey, StatusState> }> = [
  { feature: 'Deal health overlays', status: { prism: 'included', ledger: 'roadmap', studio: 'included' } },
  { feature: 'API-based alerts', status: { prism: 'included', ledger: 'included', studio: 'gap' } },
  { feature: 'Quarterly attestation kit', status: { prism: 'roadmap', ledger: 'included', studio: 'gap' } },
  { feature: 'Persona branching', status: { prism: 'included', ledger: 'gap', studio: 'included' } },
  { feature: 'Narrative versioning', status: { prism: 'roadmap', ledger: 'included', studio: 'included' } },
];

const statusTone = {
  included: 'bg-emerald-500/10 text-emerald-400 ring-emerald-500/20',
  roadmap: 'bg-amber-500/10 text-amber-400 ring-amber-500/20',
  gap: 'bg-white/5 text-slate-500 ring-white/10',
} as const;

export default function PrismLedgerPreview() {
  return (
    <section className="space-y-6 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-8 text-slate-200 shadow-2xl shadow-black/40">
      <header className="flex flex-wrap items-start justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-fuchsia-300/70">Prism Ledger</p>
          <h2 className="text-3xl font-semibold text-white">Line up feature truth for every stakeholder lane</h2>
          <p className="mt-3 max-w-2xl text-slate-400">
            Each block carries persona, price, and winning proof so revenue, IT, and brand can sign off without another spreadsheet sprint.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 px-4 py-3 text-xs text-slate-300">
          <p className="font-semibold text-white">Field guide attached</p>
          <p className="text-slate-400">Last updated 14h ago • Owner: Ops Studio</p>
        </div>
      </header>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {packages.map((pkg) => (
          <article key={pkg.name} className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
            <div>
              <div className="flex items-center justify-between text-xs text-fuchsia-200/80">
                <span>{pkg.persona}</span>
                <span>{pkg.winRate}</span>
              </div>
              <h3 className="mt-2 text-xl font-semibold text-white">{pkg.name}</h3>
              <p className="text-sm text-slate-400">{pkg.summary}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 px-3 py-2 text-sm font-medium text-white">
              {pkg.price}
            </div>
            <ul className="space-y-2 text-sm">
              {pkg.highlights.map((item) => (
                <li key={item} className="flex items-center gap-2 text-slate-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-300" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-black/30">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="text-xs uppercase tracking-wide text-slate-400">
            <tr>
              <th className="px-5 py-3 font-semibold text-white">Capability Lens</th>
              <th className="px-5 py-3">Growth Prism</th>
              <th className="px-5 py-3">Control Ledger</th>
              <th className="px-5 py-3">Studio Beam</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {focusRows.map((row) => (
              <tr key={row.feature}>
                <td className="px-5 py-4 text-sm font-medium text-white">{row.feature}</td>
                {(['prism', 'ledger', 'studio'] as const).map((key) => (
                  <td key={key} className="px-5 py-4">
                    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${statusTone[row.status[key]]}`}>
                      {row.status[key] === 'included' ? 'Included' : row.status[key] === 'roadmap' ? 'Roadmap' : 'Gap'}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
