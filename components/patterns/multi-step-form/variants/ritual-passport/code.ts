import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const steps = [
  { label: 'Profile', status: 'complete' },
  { label: 'Team ritual', status: 'current' },
  { label: 'Systems', status: 'next' },
  { label: 'Review', status: 'locked' },
];

export function RitualPassportFormPreview() {
  return (
    <section className="rounded-[32px] border border-[#ffe6d8] bg-[#fff7f1] p-8 text-[#3a170c] font-['Plus_Jakarta_Sans']">
      <div className="space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.5em] text-[#c25b34]">Ritual passport</p>
            <h2 className="text-3xl font-semibold">Document how the team moves work.</h2>
          </div>
          <div className="flex gap-2">
            {steps.map((step, index) => (
              <span
                key={step.label}
                className={\`rounded-full px-4 py-2 text-xs uppercase tracking-[0.35em] \${
                  step.status === 'current'
                    ? 'bg-[#c25b34] text-white'
                    : step.status === 'complete'
                      ? 'border border-[#f4b094] text-[#c25b34]'
                      : 'border border-[#f6cbb3] text-[#b87156]'
                }\`}
              >
                {String(index + 1).padStart(2, '0')}
              </span>
            ))}
          </div>
        </header>
        <div className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
          <form className="rounded-[28px] border border-[#ffd9c2] bg-white p-6 space-y-4">
            <label className="block text-xs uppercase tracking-[0.4em] text-[#c25b34]">
              Ritual name
              <input
                type="text"
                value="Launch rehearsal"
                readOnly
                className="mt-2 w-full rounded-2xl border border-[#ffd9c2] bg-[#fff4ed] px-4 py-3 text-sm"
              />
            </label>
            <label className="block text-xs uppercase tracking-[0.4em] text-[#c25b34]">
              Cadence
              <input
                type="text"
                value="Bi-weekly · Tuesdays"
                readOnly
                className="mt-2 w-full rounded-2xl border border-[#ffd9c2] bg-[#fff4ed] px-4 py-3 text-sm"
              />
            </label>
            <label className="block text-xs uppercase tracking-[0.4em] text-[#c25b34]">
              Required artefacts
              <textarea
                className="mt-2 h-28 w-full rounded-2xl border border-[#ffd9c2] bg-[#fff4ed] px-4 py-3 text-sm"
                defaultValue="Scorecard · Figma motion · Approval log"
                readOnly
              />
            </label>
          </form>
          <aside className="rounded-[28px] border border-[#ffd9c2] bg-white p-6">
            <p className="text-xs uppercase tracking-[0.4em] text-[#c25b34]">Participants</p>
            <ul className="mt-3 space-y-3 text-sm text-[#5f2c1b]">
              {['Ops lead', 'Design director', 'Finance partner'].map((role) => (
                <li key={role} className="flex items-center justify-between rounded-2xl border border-[#ffe6d8] bg-[#fff4ed] px-4 py-3">
                  <span>{role}</span>
                  <span className="text-xs text-[#c25b34]">Required</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex gap-3 text-sm">
              <button type="button" className="flex-1 rounded-2xl border border-[#ffd9c2] px-4 py-2 text-[#c25b34]">Back</button>
              <button type="button" className="flex-1 rounded-2xl bg-[#c25b34] px-4 py-2 text-white">Continue</button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default RitualPassportFormPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
