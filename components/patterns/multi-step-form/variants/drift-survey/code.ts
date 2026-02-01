import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const prompts = [
  { label: 'Signal clarity', value: 4 },
  { label: 'Effort to complete', value: 2 },
  { label: 'Confidence to launch', value: 5 },
];

export function DriftSurveyFormPreview() {
  return (
    <section className="rounded-[32px] border border-[#dff2ff] bg-[#f4fbff] p-8 text-[#042238] font-['Satoshi']">
      <div className="grid gap-6 lg:grid-cols-[1fr,0.8fr]">
        <form className="rounded-[28px] border border-[#cfe6fa] bg-white p-6 space-y-5">
          <p className="text-xs uppercase tracking-[0.5em] text-[#3a6c92]">Drift survey</p>
          <h2 className="text-2xl font-semibold text-[#042238]">Pulse the crew after each step.</h2>
          <label className="text-xs uppercase tracking-[0.4em] text-[#3a6c92]">
            Current stage
            <select className="mt-2 w-full rounded-2xl border border-[#cfe6fa] bg-[#f4fbff] px-4 py-3 text-sm" disabled>
              <option>Step 3 · Readout review</option>
            </select>
          </label>
          <label className="block text-xs uppercase tracking-[0.4em] text-[#3a6c92]">
            Quick note
            <textarea
              className="mt-2 h-28 w-full rounded-2xl border border-[#cfe6fa] bg-[#f4fbff] px-4 py-3 text-sm"
              placeholder="What feels blocked?"
              readOnly
            />
          </label>
          <div className="flex gap-3 text-sm">
            <button type="button" className="flex-1 rounded-2xl border border-[#cfe6fa] px-4 py-2 text-[#3a6c92]">Back</button>
            <button type="button" className="flex-1 rounded-2xl bg-[#042238] px-4 py-2 text-white">Submit check-in</button>
          </div>
        </form>
        <aside className="rounded-[28px] border border-[#cfe6fa] bg-white p-6">
          <p className="text-xs uppercase tracking-[0.4em] text-[#3a6c92]">Scores</p>
          <ul className="mt-4 space-y-3">
            {prompts.map((prompt) => (
              <li key={prompt.label} className="flex items-center justify-between rounded-2xl border border-[#cfe6fa] bg-[#f4fbff] px-4 py-3 text-sm">
                <span>{prompt.label}</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((score) => (
                    <span
                      key={score}
                      className={\`inline-flex h-6 w-6 items-center justify-center rounded-full text-[11px] \${score <= prompt.value ? 'bg-[#042238] text-white' : 'border border-[#cfe6fa] text-[#3a6c92]'}\`}
                    >
                      {score}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}

export default DriftSurveyFormPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
