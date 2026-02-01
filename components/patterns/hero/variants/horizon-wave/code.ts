import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const logos = ['Northwind', 'Arches', 'Seven', 'Velocity'];

export function HorizonWaveHeroPreview() {
  return (
    <section className="overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-b from-[#05070d] via-[#070c16] to-[#030409] p-10 text-white">
      <div className="relative z-10 space-y-6">
        <p className="text-xs uppercase tracking-[0.5em] text-white/50">Horizon wave</p>
        <h1 className="text-5xl font-semibold leading-tight">Set the horizon for a global roll-out with type you can feel.</h1>
        <p className="max-w-2xl text-lg text-white/70">Wave forms hug the content block while a crisp CTA duo keeps the focus on conversion.</p>
        <div className="flex flex-wrap gap-3 text-sm font-semibold">
          <button type="button" className="rounded-full bg-white px-6 py-2 text-ink-900 transition hover:bg-white/90">Join the premiere</button>
          <button type="button" className="rounded-full border border-white/25 px-6 py-2 text-white/80 transition hover:border-white hover:text-white">Download launch brief</button>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.4em] text-white/40">
          {logos.map((logo) => (
            <span key={logo} className="text-white/60">{logo}</span>
          ))}
        </div>
      </div>
      <div className="mt-10 h-40 rounded-3xl bg-[radial-gradient(circle,_rgba(59,130,246,0.5),_transparent)] blur-3xl" />
    </section>
  );
}

export default HorizonWaveHeroPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
