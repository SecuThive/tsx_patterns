import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

import { useState } from 'react';

const stories = [
  {
    quote: 'We recycled five old testimonial blocks and replaced them with Glow Loop — conversions lifted 19% month one.',
    name: 'Priya Natarajan',
    role: 'COO, ForgeLabs',
  },
  {
    quote: 'The glow ring frames the voice without distracting from the message. Legal approved it instantly.',
    name: 'Malik Grant',
    role: 'Chief of Staff, Align',
  },
  {
    quote: 'Mobile view is crisp, which is rare for anything carousel adjacent.',
    name: 'Harper Lin',
    role: 'Product Marketing Lead, Northwind',
  },
];

export function GlowLoopTestimonialPreview() {
  const [index, setIndex] = useState(0);
  const active = stories[index];

  return (
    <section className="space-y-6 rounded-[32px] border border-white/10 bg-[#05060b] p-8 text-white">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.5em] text-white/60">Glow loop</p>
          <h2 className="mt-2 text-3xl font-semibold">Manual carousel with glow states.</h2>
        </div>
        <div className="flex gap-2">
          {stories.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setIndex(idx)}
              className={
                'h-2.5 w-6 rounded-full transition ' +
                (idx === index ? 'bg-white' : 'bg-white/30 hover:bg-white/60')
              }
              aria-label={\`Show testimonial \${idx + 1}\`}
            />
          ))}
        </div>
      </div>
      <article className="relative overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-br from-white/10 via-transparent to-transparent p-8">
        <div className="absolute inset-0 rounded-[24px] border border-white/10 blur" aria-hidden="true" />
        <p className="relative text-lg text-white/80">{active.quote}</p>
        <div className="relative mt-6 text-sm font-semibold">{active.name}</div>
        <p className="relative text-xs uppercase tracking-[0.3em] text-white/60">{active.role}</p>
      </article>
    </section>
  );
}

export default GlowLoopTestimonialPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
