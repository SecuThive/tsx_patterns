import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

import { useState } from 'react';

const personas = ['Product', 'Revenue', 'Operations'] as const;
type Persona = (typeof personas)[number];
const quotes: Record<Persona, { name: string; role: string; quote: string }> = {
  Product: {
    name: 'Ivy Sandoval',
    role: 'Director of Product',
    quote: '“Persona filter helps prospects find their voice instantly.”',
  },
  Revenue: {
    name: 'Marcus Lee',
    role: 'VP Revenue',
    quote: '“We surface revenue proof without building multiple landing pages.”',
  },
  Operations: {
    name: 'Hana Ortiz',
    role: 'Head of Ops',
    quote: '“Ops teams see how automation leaders are already thriving.”',
  },
};

export function CapsuleQuotesTestimonialPreview() {
  const [persona, setPersona] = useState<Persona>('Product');
  const active = quotes[persona];

  return (
    <section className="space-y-6 rounded-[32px] border border-white/10 bg-[#05060b] p-8 text-white">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.5em] text-white/60">Capsule quotes</p>
        <h2 className="text-3xl font-semibold">Filterable testimonial capsule.</h2>
      </header>
      <div className="flex flex-wrap gap-3">
        {personas.map((label) => (
          <button
            key={label}
            type="button"
            onClick={() => setPersona(label as typeof persona)}
            className={
              'rounded-full border px-4 py-1.5 text-sm font-semibold transition ' +
              (persona === label ? 'border-white bg-white text-ink-900' : 'border-white/30 text-white/70 hover:text-white')
            }
          >
            {label}
          </button>
        ))}
      </div>
      <article className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <p className="text-lg text-white/80">{active.quote}</p>
        <div className="mt-4 text-sm font-semibold">{active.name}</div>
        <p className="text-xs uppercase tracking-[0.3em] text-white/50">{active.role}</p>
      </article>
    </section>
  );
}

export default CapsuleQuotesTestimonialPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
