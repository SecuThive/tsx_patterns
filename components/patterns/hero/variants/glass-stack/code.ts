import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const highlights = [
  { title: 'Usage-based ready', detail: 'Meter, alert, and reconcile in one surface.' },
  { title: 'Security cleared', detail: 'SOC2 Type II + regional KYC attested.' },
];

const partners = ['Traverse', 'Lighthouse', 'Forma'];

export function GlassStackHeroPreview() {
  return (
    <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#050608] p-9 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.4),_transparent_55%)]" />
      <div className="relative z-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.5em] text-white/60">Glass stack</p>
          <h1 className="text-4xl font-semibold leading-tight">Glassmorphism hero that feels premium but ships fast.</h1>
          <p className="text-white/70">Blend gradients, blur, and cards to give your hero depth while keeping text razor sharp.</p>
          <div className="space-y-4">
            {highlights.map((item) => (
              <div key={item.title} className="rounded-3xl border border-white/15 bg-white/5 p-5 backdrop-blur">
                <p className="text-sm font-semibold">{item.title}</p>
                <p className="text-sm text-white/70">{item.detail}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 text-sm font-semibold">
            <button type="button" className="rounded-full bg-white px-5 py-2 text-ink-900 transition hover:bg-white/90">Launch pricing page</button>
            <button type="button" className="rounded-full border border-white/25 px-5 py-2 text-white/80 transition hover:border-white hover:text-white">See animation spec</button>
          </div>
        </div>
        <div className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          <p className="text-xs uppercase tracking-[0.4em] text-white/50">Trusted by</p>
          <div className="flex flex-wrap gap-3 text-sm text-white/70">
            {partners.map((partner) => (
              <span key={partner} className="rounded-full border border-white/20 px-4 py-1">{partner}</span>
            ))}
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
            <p className="text-xs uppercase tracking-[0.4em] text-white/50">NPS</p>
            <p className="mt-2 text-3xl font-semibold">72</p>
            <p className="text-sm text-white/70">Across recent enterprise cohorts</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GlassStackHeroPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
