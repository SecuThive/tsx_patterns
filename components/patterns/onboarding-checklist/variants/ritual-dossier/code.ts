import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const dossier = [
  { title: 'Orientation', owner: 'Ops lead', due: 'Day 01', status: 'Complete' },
  { title: 'Tool tour', owner: 'Design mentor', due: 'Day 02', status: 'In review' },
  { title: 'First shipment', owner: 'Squad captain', due: 'Day 04', status: 'Upcoming' },
];

export function RitualDossierOnboardingPreview() {
  return (
    <section className="rounded-[32px] border border-[#ffe3d6] bg-[#fff6f0] p-8 text-[#3b1a0e] font-['Plus_Jakarta_Sans']">
      <div className="grid gap-6 lg:grid-cols-[0.9fr,1.1fr]">
        <aside className="rounded-[28px] border border-[#ffd7c4] bg-white p-6">
          <p className="text-xs uppercase tracking-[0.45em] text-[#c45b2c]">Ritual dossier</p>
          <p className="mt-2 text-sm text-[#a04628]">Keep every ceremony, owner, and artifact visible.</p>
          <div className="mt-4 space-y-3 text-sm">
            <button type="button" className="w-full rounded-2xl border border-[#ffd7c4] px-4 py-2 text-left">Download briefing</button>
            <button type="button" className="w-full rounded-2xl border border-[#ffd7c4] px-4 py-2 text-left">Request buddy</button>
          </div>
        </aside>
        <div className="space-y-4">
          {dossier.map((entry) => (
            <article key={entry.title} className="rounded-[28px] border border-[#ffd7c4] bg-white px-6 py-5 shadow-[0_25px_45px_rgba(59,26,14,0.08)]">
              <div className="flex flex-wrap items-center justify-between text-xs uppercase tracking-[0.4em] text-[#c45b2c]">
                <span>{entry.due}</span>
                <span>{entry.status}</span>
              </div>
              <h3 className="mt-2 text-2xl font-semibold text-[#3b1a0e]">{entry.title}</h3>
              <p className="text-sm text-[#7a3f27]">Owner · {entry.owner}</p>
              <div className="mt-4 flex gap-3 text-sm">
                <button type="button" className="rounded-2xl border border-[#ffd7c4] px-4 py-2 text-[#c45b2c]">View notes</button>
                <button type="button" className="rounded-2xl bg-[#c45b2c] px-4 py-2 text-white">Mark ready</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default RitualDossierOnboardingPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
