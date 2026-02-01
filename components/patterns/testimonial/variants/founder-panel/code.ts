import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const highlights = [
  {
    quote: '“The first week we rolled this out, enterprise prospects referenced these quotes on every call.”',
    name: 'Rowan Blake',
    role: 'Founder, Stackwell',
  },
];

const sideQuotes = [
  { company: 'Everline', text: 'Shortened proof share time by 70%.' },
  { company: 'Driftport', text: 'Best mobile testimonial experience we have used.' },
  { company: 'Harbor AI', text: 'Looks custom even without Lottie or After Effects.' },
];

export function FounderPanelTestimonialPreview() {
  return (
    <section className="grid gap-6 rounded-[32px] border border-white/10 bg-[#06070c] p-8 text-white lg:grid-cols-[minmax(0,1.1fr)_320px]">
      <article className="rounded-[28px] border border-white/10 bg-gradient-to-br from-white/10 to-transparent p-8">
        {highlights.map((item) => (
          <div key={item.name}>
            <p className="text-3xl font-semibold leading-snug text-white">{item.quote}</p>
            <div className="mt-6 text-sm font-semibold">{item.name}</div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">{item.role}</p>
          </div>
        ))}
      </article>
      <div className="space-y-4">
        {sideQuotes.map((quote) => (
          <div key={quote.company} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.4em] text-white/50">{quote.company}</p>
            <p className="mt-2 text-sm text-white/70">{quote.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FounderPanelTestimonialPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
