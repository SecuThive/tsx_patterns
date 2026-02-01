import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const signals = [
  { name: 'Owen Park', role: 'VP Support', quote: '“Signal Dots turned a boring sidebar into a proof rail.”', metric: '+24 CSAT' },
  { name: 'Isla Ren', role: 'Head of RevOps', quote: '“Loved the built-in KPI badge for quick scanning.”', metric: '+17 pipeline' },
  { name: 'Theo Briggs', role: 'GM Banking', quote: '“Reads like a release note but with human voices.”', metric: '41% faster enablement' },
];

export function SignalDotsTestimonialPreview() {
  return (
    <section className="grid gap-6 rounded-[32px] border border-white/10 bg-[#04050a] p-8 text-white md:grid-cols-[200px_minmax(0,1fr)]">
      <div>
        <p className="text-xs uppercase tracking-[0.5em] text-white/60">Signal dots</p>
        <h2 className="mt-2 text-3xl font-semibold">Timeline-style proof rail.</h2>
      </div>
      <div className="space-y-6">
        {signals.map((signal, idx) => (
          <article key={signal.name} className="relative rounded-3xl border border-white/10 bg-white/5 p-5">
            <span
              className="absolute -left-10 top-6 h-3 w-3 rounded-full"
              style={{ background: idx === 0 ? '#fbbf24' : '#38bdf8' }}
              aria-hidden="true"
            />
            <p className="text-sm text-white/80">{signal.quote}</p>
            <div className="mt-4 text-sm font-semibold">{signal.name}</div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">{signal.role}</p>
            <span className="mt-3 inline-flex rounded-full border border-white/20 px-3 py-1 text-xs font-semibold">{signal.metric}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export default SignalDotsTestimonialPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
