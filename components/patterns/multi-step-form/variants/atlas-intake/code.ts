import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const steps = [
  { title: 'Company', number: '01', status: 'done' },
  { title: 'Workflow', number: '02', status: 'current' },
  { title: 'Stakeholders', number: '03', status: 'next' },
];

export function AtlasIntakeFormPreview() {
  return (
    <section className="rounded-[32px] border border-[#d9f4ee] bg-[#f5fffc] p-8 text-[#072620] font-['Instrument_Sans']">
      <div className="grid gap-6 lg:grid-cols-[240px,1fr]">
        <aside className="rounded-[28px] border border-[#c8ede3] bg-white p-6">
          <p className="text-xs uppercase tracking-[0.45em] text-[#0f4c3f]">Atlas intake</p>
          <ol className="mt-4 space-y-3">
            {steps.map((step) => (
              <li key={step.title} className={\`rounded-2xl border px-4 py-3 text-sm \${step.status === 'current' ? 'border-[#33c5a2] bg-[#e4fff7] text-[#0f4c3f]' : 'border-[#e2f4ef] text-[#4d6b64]'}\`}>
                <span className="text-xs uppercase tracking-[0.4em] text-[#0f4c3f]">{step.number}</span>
                <p className="font-semibold">{step.title}</p>
              </li>
            ))}
          </ol>
        </aside>
        <form className="rounded-[28px] border border-[#c8ede3] bg-white p-6 space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="text-xs uppercase tracking-[0.4em] text-[#0f4c3f]">
              Primary workflow
              <input
                type="text"
                placeholder="Customer onboarding + billing"
                className="mt-2 w-full rounded-2xl border border-[#c8ede3] bg-[#f5fffc] px-4 py-3 text-sm"
                readOnly
              />
            </label>
            <label className="text-xs uppercase tracking-[0.4em] text-[#0f4c3f]">
              Volume per week
              <input
                type="text"
                value="~42 cohorts"
                readOnly
                className="mt-2 w-full rounded-2xl border border-[#c8ede3] bg-[#f5fffc] px-4 py-3 text-sm"
              />
            </label>
          </div>
          <label className="block text-xs uppercase tracking-[0.4em] text-[#0f4c3f]">
            Key blockers
            <textarea
              className="mt-2 h-28 w-full rounded-2xl border border-[#c8ede3] bg-[#f5fffc] px-4 py-3 text-sm"
              defaultValue="Manual billing reconciliation · Multi-timezone handoffs"
              readOnly
            />
          </label>
          <div className="flex flex-wrap gap-3 text-sm">
            <button type="button" className="rounded-2xl border border-[#c8ede3] px-4 py-2 text-[#0f4c3f]">Back</button>
            <button type="button" className="rounded-2xl bg-[#0f4c3f] px-4 py-2 text-white">Next step</button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default AtlasIntakeFormPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
