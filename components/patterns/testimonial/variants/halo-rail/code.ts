import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const quotes = [
  {
    name: 'Lina Cortez',
    role: 'VP Experience, VaultFive',
    quote: 'Conversions jumped 28% once we stitched this testimonial rail into launch pages. People finally saw the operators behind the numbers.',
  },
  {
    name: 'Noah Briggs',
    role: 'Head of Ops, Sierra Systems',
    quote: 'The carousel feels cinematic without needing a motion team. We shipped it as-is and it still felt crafted.',
  },
  {
    name: 'Maya Chen',
    role: 'GM Growth, Alto',
    quote: 'Love the halo avatars—it gives every quote a face, which matters when you are speaking to exec buyers.',
  },
];

export function HaloRailTestimonialPreview() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-gradient-to-br from-[#080810] via-[#12142b] to-[#05060a] p-8 text-white">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.5em] text-white/60">Halo rail</p>
          <h2 className="mt-2 text-3xl font-semibold">Testimonial halo with zero setup.</h2>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {quotes.map((quote) => (
            <span
              key={quote.name}
              className="h-12 w-12 rounded-full border border-white/20 bg-white/10"
              aria-hidden="true"
            />
          ))}
        </div>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {quotes.map((quote) => (
          <article key={quote.name} className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-white/70">{quote.quote}</p>
            <div className="mt-4 text-sm font-semibold">{quote.name}</div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">{quote.role}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default HaloRailTestimonialPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
