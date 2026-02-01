import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const pillars = ['Workflow hub', 'SOC2 ready', 'AI copilots', 'Global support'];
const proof = [
  { label: 'Active seats', value: '48k' },
  { label: 'Net revenue retention', value: '131%' },
];

export function SignalOrbitHeroPreview() {
  return (
    <section className="grid gap-6 rounded-[32px] border border-white/10 bg-gradient-to-tr from-[#090b12] via-[#111b2b] to-[#182040] p-8 text-white lg:grid-cols-[minmax(0,1.1fr)_300px]">
      <div className="space-y-6">
        <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.5em] text-white/60">Signal orbit · Release 07</span>
        <h1 className="text-4xl font-semibold leading-tight">Give your hero the orbit treatment so every pillar feels intentional.</h1>
        <p className="text-white/70">Magnetic badges keep messaging pillars tight, while the CTA pod sits center stage for high-intent teams.</p>
        <div className="flex flex-wrap gap-2">
          {pillars.map((pillar) => (
            <span key={pillar} className="rounded-full border border-white/20 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-white/70">{pillar}</span>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 text-sm font-semibold">
          <button type="button" className="rounded-full bg-white px-5 py-2 text-ink-900 transition hover:bg-white/90">Talk to launches team</button>
          <button type="button" className="rounded-full border border-white/25 px-5 py-2 text-white/80 transition hover:border-white hover:text-white">Download brand kit</button>
        </div>
      </div>
      <div className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-5">
        <p className="text-xs uppercase tracking-[0.4em] text-white/50">Proof stack</p>
        {proof.map((item) => (
          <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.4em] text-white/50">{item.label}</p>
            <p className="mt-2 text-3xl font-semibold">{item.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SignalOrbitHeroPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
