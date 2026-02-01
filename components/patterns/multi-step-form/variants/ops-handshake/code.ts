import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const steps = ['Intake', 'Systems', 'Review', 'Handoff'];

const checklist = [
  { label: 'Security addendum uploaded', done: true },
  { label: 'Sandbox account created', done: true },
  { label: 'Billing contact verified', done: false },
];

export function OpsHandshakeFormPreview() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-[#050709] p-8 text-white font-['IBM_Plex_Sans']">
      <div className="grid gap-6 lg:grid-cols-[1.2fr,0.8fr]">
        <form className="rounded-[28px] border border-white/10 bg-white/5 p-6 space-y-5">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.45em] text-white/50">
            {steps.map((step, index) => (
              <span key={step} className={\`rounded-full px-3 py-1 \${index === 1 ? 'bg-white text-[#050709]' : 'border border-white/20 text-white/60'}\`}>
                {step}
              </span>
            ))}
          </div>
          <label className="block text-xs uppercase tracking-[0.4em] text-white/50">
            System owner
            <input
              type="text"
              value="Aria Patel"
              readOnly
              className="mt-2 w-full rounded-2xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white"
            />
          </label>
          <label className="block text-xs uppercase tracking-[0.4em] text-white/50">
            Target go-live
            <input
              type="text"
              value="June 08 · 13:00 UTC"
              readOnly
              className="mt-2 w-full rounded-2xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white"
            />
          </label>
          <label className="block text-xs uppercase tracking-[0.4em] text-white/50">
            Dependencies
            <textarea
              className="mt-2 h-28 w-full rounded-2xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white"
              defaultValue="Device lab window · Finance review"
              readOnly
            />
          </label>
          <div className="flex flex-wrap gap-3">
            <button type="button" className="rounded-2xl border border-white/20 px-4 py-2 text-sm text-white/80">Pause handoff</button>
            <button type="button" className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-[#050709]">Send to review</button>
          </div>
        </form>
        <aside className="rounded-[28px] border border-white/10 bg-white/5 p-6">
          <p className="text-xs uppercase tracking-[0.4em] text-white/50">Checklist</p>
          <ul className="mt-4 space-y-3">
            {checklist.map((item) => (
              <li key={item.label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm">
                <span className="flex items-center gap-3">
                  <span className={\`flex h-6 w-6 items-center justify-center rounded-full \${item.done ? 'bg-emerald-500/20 text-emerald-200' : 'border border-white/20 text-white/60'}\`}>{item.done ? '✓' : '·'}</span>
                  {item.label}
                </span>
                <button type="button" className="text-xs text-white/60 underline">View</button>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}

export default OpsHandshakeFormPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
