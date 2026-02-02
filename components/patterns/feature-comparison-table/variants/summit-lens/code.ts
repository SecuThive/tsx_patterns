import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`const chapters = [
  {
    title: 'Plan scope',
    rows: [
      { label: 'Audience reach', essential: 'Single region', plus: 'Multi-region', apex: 'Global with data pools' },
      { label: 'Launch seats', essential: '15 reviewers', plus: '45 reviewers', apex: 'Unlimited' },
      { label: 'Retro archive', essential: '3 launches', plus: '12 launches', apex: 'Indefinite' },
    ],
  },
  {
    title: 'Security posture',
    rows: [
      { label: 'Access model', essential: 'Workspace roles', plus: 'Field-level controls', apex: 'Attribute-based' },
      { label: 'Data residency', essential: 'US only', plus: 'US + EU', apex: 'Per workspace' },
      { label: 'Incident channel', essential: 'Email', plus: 'Pager + Slack', apex: 'Dedicated analyst desk' },
    ],
  },
  {
    title: 'Workflow intelligence',
    rows: [
      { label: 'Automation recipes', essential: '3 included', plus: '10 included', apex: 'Unlimited + custom functions' },
      { label: 'Comparison templates', essential: 'Core set', plus: 'Playbook library', apex: 'Custom + AI assist' },
      { label: 'Insights board', essential: 'Manual tags', plus: 'Auto clustering', apex: 'Executive lens + broadcast' },
    ],
  },
];

export default function SummitLensPreview() {
  return (
    <section className="space-y-6 rounded-3xl border border-white/10 bg-gradient-to-b from-[#06060f] to-black p-8 text-slate-200">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.45em] text-slate-400">Summit Lens</p>
          <h2 className="text-3xl font-semibold text-white">Spec book format for procurement-ready comparisons</h2>
          <p className="mt-2 max-w-3xl text-slate-400">Chapters mimic the diligence questionnaire so reviewers can glide through scope, security, and intelligence sections without switching docs.</p>
        </div>
        <div className="rounded-2xl border border-white/10 px-4 py-3 text-xs text-slate-300">Exported as PDF + Figma</div>
      </header>

      <div className="space-y-4">
        {chapters.map((chapter) => (
          <article key={chapter.title} className="rounded-3xl border border-white/10 bg-white/5">
            <div className="border-b border-white/10 px-5 py-4 text-xs uppercase tracking-[0.3em] text-slate-400">{chapter.title}</div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-black/30 text-xs uppercase tracking-wide text-slate-400">
                  <tr>
                    <th className="px-5 py-3 text-white">Question</th>
                    <th className="px-5 py-3">Essential</th>
                    <th className="px-5 py-3">Plus</th>
                    <th className="px-5 py-3">Apex</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {chapter.rows.map((row) => (
                    <tr key={row.label}>
                      <td className="px-5 py-4 font-semibold text-white">{row.label}</td>
                      <td className="px-5 py-4 text-slate-300">{row.essential}</td>
                      <td className="px-5 py-4 text-slate-300">{row.plus}</td>
                      <td className="px-5 py-4 text-slate-300">{row.apex}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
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
