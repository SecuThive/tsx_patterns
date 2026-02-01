import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const proof = [
  'Backlog burn-down normalized',
  'Roadmap synced with CX signals',
  'Ops asked to fast-track roll-out',
];

export function FounderReelHeroPreview() {
  return (
    <section className="grid gap-6 rounded-[32px] border border-white/10 bg-ink-900/80 p-8 text-white lg:grid-cols-[minmax(0,1fr)_360px]">
      <div className="space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1 text-[10px] uppercase tracking-[0.4em] text-white/60">Founder note</div>
        <blockquote className="space-y-4">
          <p className="text-4xl font-semibold leading-tight">“We stopped shipping vague promises. The hero now shows the people, proof, and runway in a single glance.”</p>
          <footer className="text-sm text-white/70">Avery Holt — CEO, Northwind Studio</footer>
        </blockquote>
        <div className="grid gap-3 sm:grid-cols-3">
          {proof.map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-3 text-xs font-semibold text-white/70">{item}</div>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 text-sm font-semibold">
          <button type="button" className="rounded-full bg-white px-5 py-2 text-ink-900 transition hover:bg-white/90">Watch the story</button>
          <button type="button" className="rounded-full border border-white/25 px-5 py-2 text-white/80 transition hover:border-white hover:text-white">Read transcript</button>
        </div>
      </div>
      <div className="space-y-4 rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-transparent p-5">
        <div className="rounded-2xl bg-black/70 p-4 text-sm text-white/70">
          <p className="text-xs uppercase tracking-[0.4em] text-white/50">Film still</p>
          <div className="mt-3 h-40 rounded-xl bg-[radial-gradient(circle_at_top,_rgba(147,197,253,0.4),_transparent)]" />
          <p className="mt-4 text-sm">Clips stitched from user councils + field ride-alongs.</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.4em] text-white/50">Traction</p>
          <p className="mt-2 text-2xl font-semibold">Series C ready</p>
          <p className="text-sm text-white/70">9 enterprise commits • 3 lighthouse renewals</p>
        </div>
      </div>
    </section>
  );
}

export default FounderReelHeroPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
