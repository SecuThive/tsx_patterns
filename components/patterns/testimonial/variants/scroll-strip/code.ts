import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const strip = [
  { name: 'Kira Rhodes', role: 'CX Lead', quote: '“Scrolling strip made the page feel alive.”' },
  { name: 'Andre Silva', role: 'Revenue Ops', quote: '“Every card keeps the same rhythm, which helps QA.”' },
  { name: 'Lena Ortiz', role: 'Field Marketing', quote: '“Great way to surface regional wins without building tabs.”' },
  { name: 'Callum Hayes', role: 'Customer Strategy', quote: '“The strip works inside our app announcement center too.”' },
];

export function ScrollStripTestimonialPreview() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-gradient-to-r from-[#050608] via-[#0c1122] to-[#050608] p-8 text-white">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.5em] text-white/60">Scroll strip</p>
        <h2 className="text-3xl font-semibold">Overflow-friendly testimonial strip.</h2>
      </div>
      <div className="mt-6 flex gap-4 overflow-x-auto pb-4">
        {strip.map((item) => (
          <article key={item.name} className="min-w-[220px] rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-white/80">{item.quote}</p>
            <div className="mt-4 text-sm font-semibold">{item.name}</div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">{item.role}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ScrollStripTestimonialPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
