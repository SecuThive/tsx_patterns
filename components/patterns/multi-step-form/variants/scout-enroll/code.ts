import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const milestones = [
  { title: 'Request access', time: '1 min', status: 'done' },
  { title: 'Select pilot', time: '3 min', status: 'current' },
  { title: 'Confirm metrics', time: '2 min', status: 'next' },
];

export function ScoutEnrollFormPreview() {
  return (
    <section className="rounded-[32px] border border-[#d4efff] bg-[#f2fbff] p-8 text-[#032032] font-['Space_Grotesk']">
      <div className="mx-auto max-w-3xl space-y-6">
        <header className="rounded-[28px] border border-[#c2e4fb] bg-white p-5 shadow-[0_25px_50px_rgba(3,32,50,0.08)]">
          <p className="text-xs uppercase tracking-[0.5em] text-[#3b6f8c]">Scout enroll</p>
          <div className="mt-3 flex gap-2">
            {milestones.map((milestone) => (
              <div key={milestone.title} className={\`flex-1 rounded-2xl border px-3 py-2 text-center text-xs \${milestone.status === 'current' ? 'border-[#3b6f8c] text-[#3b6f8c]' : 'border-[#d4efff] text-[#77a6bb]'}\`}>
                {milestone.title}
              </div>
            ))}
          </div>
        </header>
        <form className="rounded-[28px] border border-[#c2e4fb] bg-white p-6 space-y-4">
          <label className="block text-xs uppercase tracking-[0.45em] text-[#3b6f8c]">
            Pilot program
            <select className="mt-2 w-full rounded-2xl border border-[#c2e4fb] bg-[#f2fbff] px-4 py-3 text-sm" disabled>
              <option>Revenue intelligence · Wave 3</option>
            </select>
          </label>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="text-xs uppercase tracking-[0.45em] text-[#3b6f8c]">
              Seats needed
              <input
                type="text"
                value="25"
                readOnly
                className="mt-2 w-full rounded-2xl border border-[#c2e4fb] bg-[#f2fbff] px-4 py-3 text-sm"
              />
            </label>
            <label className="text-xs uppercase tracking-[0.45em] text-[#3b6f8c]">
              Success metric
              <input
                type="text"
                value="CSAT uplift"
                readOnly
                className="mt-2 w-full rounded-2xl border border-[#c2e4fb] bg-[#f2fbff] px-4 py-3 text-sm"
              />
            </label>
          </div>
          <label className="block text-xs uppercase tracking-[0.45em] text-[#3b6f8c]">
            Notes
            <textarea
              className="mt-2 h-28 w-full rounded-2xl border border-[#c2e4fb] bg-[#f2fbff] px-4 py-3 text-sm"
              placeholder="Where will you pilot this?"
              readOnly
            />
          </label>
          <div className="flex gap-3 text-sm">
            <button type="button" className="flex-1 rounded-2xl border border-[#c2e4fb] px-4 py-2 text-[#3b6f8c]">Save draft</button>
            <button type="button" className="flex-1 rounded-2xl bg-[#032032] px-4 py-2 text-white">Submit</button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default ScoutEnrollFormPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
