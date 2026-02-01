import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const steps = [
  { title: 'Kickoff brief', detail: 'Confirm launch owner + guardrails', status: 'done' },
  { title: 'Audience + assets', detail: 'Collect persona notes and decks', status: 'active' },
  { title: 'QA + legal', detail: 'Route for reviews and signoff', status: 'up next' },
];

const fields = [
  { label: 'Launch title', placeholder: 'Q2 Pilot expansion' },
  { label: 'Primary persona', placeholder: 'Revenue ops leads' },
  { label: 'Live date', placeholder: 'May 14 · 09:00 PT' },
];

export function RunwayBriefingFormPreview() {
  const progress = 56;

  return (
    <section className="rounded-[32px] border border-white/10 bg-gradient-to-br from-[#050505] via-[#0d0f1c] to-[#111d31] p-8 text-white font-['Space_Grotesk']">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.55em] text-white/50">Runway briefing</p>
          <h2 className="text-3xl font-semibold">Walk leadership through the launch ritual.</h2>
        </div>
        <span className="rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-[0.4em] text-white/60">Step 2 of 4</span>
      </header>
      <div className="mt-6">
        <div className="flex items-center justify-between text-xs text-white/60">
          <p>Status tracking</p>
          <p>{progress}%</p>
        </div>
        <div className="mt-2 h-2 rounded-full bg-white/10">
          <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" style={{ width: \`\${progress}%\` }} />
        </div>
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-[280px,1fr]">
        <aside className="space-y-3">
          {steps.map((step) => (
            <article key={step.title} className="rounded-[24px] border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.4em] text-white/60">
                <span>{step.status}</span>
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/15 text-[11px] text-white/70">
                  {step.status === 'done' ? '✓' : step.status === 'active' ? '→' : '…'}
                </span>
              </div>
              <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
              <p className="text-sm text-white/70">{step.detail}</p>
            </article>
          ))}
        </aside>
        <form className="rounded-[28px] border border-white/10 bg-white/5 p-6 space-y-5">
          {fields.map((field) => (
            <label key={field.label} className="block text-sm">
              <span className="text-xs uppercase tracking-[0.4em] text-white/50">{field.label}</span>
              <input
                type="text"
                placeholder={field.placeholder}
                className="mt-2 w-full rounded-2xl border border-white/15 bg-black/30 px-4 py-3 text-white placeholder:text-white/40"
                readOnly
              />
            </label>
          ))}
          <div className="grid gap-3 md:grid-cols-2">
            <button type="button" className="rounded-2xl border border-white/20 px-4 py-3 text-sm text-white/80">
              Save progress
            </button>
            <button type="button" className="rounded-2xl bg-white/90 px-4 py-3 text-sm font-semibold text-[#0d0f1c]">
              Continue to QA
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default RunwayBriefingFormPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
