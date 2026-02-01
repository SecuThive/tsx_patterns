import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const steps = [
  { id: '01', title: 'Introduction', description: 'Company + role basics', state: 'complete' },
  { id: '02', title: 'Workflow audit', description: 'Note current rituals', state: 'current' },
  { id: '03', title: 'Access + rollout', description: 'Assign seats & training', state: 'next' },
];

export function CadenceLadderFormPreview() {
  return (
    <section className="rounded-[32px] border border-[#dfe6ff] bg-[#f7f8ff] p-8 text-[#0f1841] font-['Sora']">
      <div className="grid gap-6 lg:grid-cols-[280px,1fr]">
        <aside className="space-y-4">
          <header className="rounded-[28px] border border-[#d1d9ff] bg-white p-5 shadow-[0_20px_50px_rgba(15,24,65,0.1)]">
            <p className="text-xs uppercase tracking-[0.5em] text-[#6c74c9]">Cadence ladder</p>
            <p className="mt-2 text-sm text-[#6c74c9]">Multi-step form syncing onboarding rituals.</p>
          </header>
          <ol className="space-y-3">
            {steps.map((step) => (
              <li key={step.id} className="rounded-[24px] border border-[#d1d9ff] bg-white p-4">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.45em] text-[#6c74c9]">
                  <span>{step.id}</span>
                  <span>{step.state}</span>
                </div>
                <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
                <p className="text-sm text-[#4a4f87]">{step.description}</p>
              </li>
            ))}
          </ol>
        </aside>
        <form className="rounded-[28px] border border-[#d1d9ff] bg-white p-6 space-y-5">
          <div>
            <label className="text-xs uppercase tracking-[0.45em] text-[#6c74c9]">Current cadence</label>
            <select className="mt-2 w-full rounded-2xl border border-[#d1d9ff] bg-[#f3f5ff] px-4 py-3 text-sm text-[#0f1841]" disabled>
              <option>Weekly business review</option>
            </select>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="text-xs uppercase tracking-[0.45em] text-[#6c74c9]">
              Meeting length
              <input
                type="text"
                value="45 minutes"
                readOnly
                className="mt-2 w-full rounded-2xl border border-[#d1d9ff] bg-[#f3f5ff] px-4 py-3 text-sm"
              />
            </label>
            <label className="text-xs uppercase tracking-[0.45em] text-[#6c74c9]">
              Participants
              <input
                type="text"
                value="RevOps · Finance · PMM"
                readOnly
                className="mt-2 w-full rounded-2xl border border-[#d1d9ff] bg-[#f3f5ff] px-4 py-3 text-sm"
              />
            </label>
          </div>
          <label className="block text-xs uppercase tracking-[0.45em] text-[#6c74c9]">
            Notes for rollout
            <textarea
              className="mt-2 h-28 w-full rounded-2xl border border-[#d1d9ff] bg-[#f3f5ff] px-4 py-3 text-sm"
              placeholder="Document dependencies for next session"
              readOnly
            />
          </label>
          <div className="flex flex-wrap gap-3">
            <button type="button" className="rounded-2xl border border-[#d1d9ff] px-5 py-2 text-sm text-[#4a4f87]">Back</button>
            <button type="button" className="rounded-2xl bg-[#0f1841] px-5 py-2 text-sm font-semibold text-white">Save & continue</button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default CadenceLadderFormPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
