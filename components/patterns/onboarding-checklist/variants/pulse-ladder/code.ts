import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const ladder = [
  { step: 'Pulse 01', metric: 'Access readiness', score: 4 },
  { step: 'Pulse 02', metric: 'Tool fluency', score: 3 },
  { step: 'Pulse 03', metric: 'Team sync', score: 5 },
];

export function PulseLadderOnboardingPreview() {
  return (
    <section className="rounded-[32px] border border-[#fde6ff] bg-[#fff6ff] p-8 text-[#401044] font-['Plus_Jakarta_Sans']">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.45em] text-[#a24ab3]">Pulse ladder</p>
          <h2 className="text-3xl font-semibold">Score each ritual and spot dips instantly.</h2>
        </div>
        <button type="button" className="rounded-2xl border border-[#f2c0ff] px-5 py-2 text-sm text-[#a24ab3]">Download log</button>
      </header>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {ladder.map((rung) => (
          <article key={rung.step} className="rounded-[28px] border border-[#f2c0ff] bg-white p-5">
            <p className="text-xs uppercase tracking-[0.4em] text-[#a24ab3]">{rung.step}</p>
            <h3 className="mt-2 text-xl font-semibold">{rung.metric}</h3>
            <div className="mt-4 flex gap-1">
              {[1, 2, 3, 4, 5].map((score) => (
                <span
                  key={score}
                  className={\`inline-flex h-7 w-7 items-center justify-center rounded-full text-[11px] \${score <= rung.score ? 'bg-[#401044] text-white' : 'border border-[#f2c0ff] text-[#a24ab3]'}\`}
                >
                  {score}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default PulseLadderOnboardingPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
