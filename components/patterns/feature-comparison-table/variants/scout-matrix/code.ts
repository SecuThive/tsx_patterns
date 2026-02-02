import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`const competencies = [
  {
    label: 'Insight narrative',
    proof: 'Deck-ready cards, interview embeds, insight tags',
    tiers: { align: 'full', compare: 'full', vanguard: 'full' },
  },
  {
    label: 'Evidence governance',
    proof: 'Audit-ready exports, encrypted locker, reviewer watermark',
    tiers: { align: 'partial', compare: 'full', vanguard: 'full' },
  },
  {
    label: 'Automation + API',
    proof: 'Launch webhooks, delta API, schedule transformer',
    tiers: { align: 'roadmap', compare: 'partial', vanguard: 'full' },
  },
  {
    label: 'Persona targeting',
    proof: 'Persona toggles, CTA splits, story stitching',
    tiers: { align: 'full', compare: 'full', vanguard: 'full' },
  },
  {
    label: 'Partner acceleration',
    proof: 'Partner briefs, sandbox routing, certification trails',
    tiers: { align: 'gap', compare: 'partial', vanguard: 'full' },
  },
];

const tone = {
  full: 'bg-emerald-500/10 text-emerald-300',
  partial: 'bg-amber-500/10 text-amber-300',
  roadmap: 'bg-sky-500/10 text-sky-300',
  gap: 'bg-white/5 text-slate-500',
} as const;

export default function ScoutMatrixPreview() {
  return (
    <section className="space-y-6 rounded-3xl border border-white/10 bg-[#050609] p-8 text-slate-200">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-slate-500">Scout Matrix</p>
          <h2 className="text-3xl font-semibold text-white">Competency-forward matrix for evaluation teams</h2>
          <p className="mt-2 max-w-2xl text-slate-400">Each row clarifies the competency, proof, and coverage per tier so diligence sessions stay on track.</p>
        </div>
        <div className="rounded-2xl border border-white/10 px-4 py-2 text-xs text-slate-400">Updated daily by Platform PM</div>
      </header>

      <div className="overflow-x-auto rounded-3xl border border-white/10">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-white/5 text-xs uppercase tracking-wide text-slate-400">
            <tr>
              <th className="px-4 py-3 text-white">Competency</th>
              <th className="px-4 py-3">Proof artifact</th>
              <th className="px-4 py-3">Align</th>
              <th className="px-4 py-3">Compare</th>
              <th className="px-4 py-3">Vanguard</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {competencies.map((row) => (
              <tr key={row.label}>
                <td className="px-4 py-4 font-semibold text-white">{row.label}</td>
                <td className="px-4 py-4 text-slate-400">{row.proof}</td>
                {(['align', 'compare', 'vanguard'] as const).map((col) => (
                  <td key={col} className="px-4 py-4">
                    <span className={\`rounded-full px-3 py-1 text-xs font-medium \${tone[row.tiers[col]]}\`}>
                      {row.tiers[col] === 'full' && 'Included'}
                      {row.tiers[col] === 'partial' && 'Add-on'}
                      {row.tiers[col] === 'roadmap' && 'Roadmap'}
                      {row.tiers[col] === 'gap' && 'Gap'}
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
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
