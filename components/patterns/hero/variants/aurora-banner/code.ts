import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const stats = [
  { label: 'Annual revenue influenced', value: '$68M' },
  { label: 'Enterprise win rate', value: '34%' },
  { label: 'Launch lead time', value: '-12d' },
];

export function AuroraBannerHeroPreview() {
  return (
    <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#3b1d60] via-[#1f1b3a] to-[#0b0f1a] p-10 text-white shadow-[0_45px_80px_rgba(12,0,36,0.45)]">
      <div
        className="pointer-events-none absolute inset-0 opacity-70 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 20% 20%, rgba(244,114,182,0.5), transparent 45%), radial-gradient(circle at 80% 0%, rgba(79,70,229,0.45), transparent 50%)',
        }}
      />
      <div className="relative z-10 space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.4em]">
          Aurora launch
          <span className="text-white/60">•</span>
          May cohort
        </div>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <p className="text-sm uppercase tracking-[0.6em] text-white/50">Signal hero</p>
            <h1 className="text-4xl font-semibold leading-tight lg:text-5xl">Build trust faster with a hero that ships metrics, story, and CTA in one frame.</h1>
            <p className="text-white/70">Pair narrative copy with real-time KPIs so revenue teams can anchor every launch on proof, not promises.</p>
          </div>
          <div className="flex gap-3 text-sm font-semibold">
            <button type="button" className="rounded-full bg-white px-6 py-2 text-ink-900 transition hover:bg-white/90">Book a live walkthrough</button>
            <button type="button" className="rounded-full border border-white/30 px-6 py-2 text-white/80 transition hover:border-white hover:text-white">See playbook</button>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.4em] text-white/40">{stat.label}</p>
              <p className="mt-2 text-2xl font-semibold">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AuroraBannerHeroPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
