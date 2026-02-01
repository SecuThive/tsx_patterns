import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const gallery = [
  { name: 'Sloane Lee', role: 'Chief Revenue Officer', quote: '“We use the gallery for board recap pages—feels like a premium press kit.”' },
  { name: 'Eamon Holt', role: 'VP Finance', quote: '“Being able to drop in video thumbnails beside quotes keeps attention.”' },
];

export function ProofGalleryTestimonialPreview() {
  return (
    <section className="grid gap-6 rounded-[32px] border border-white/10 bg-ink-900/80 p-8 text-white lg:grid-cols-[minmax(0,1.1fr)_320px]">
      <div className="space-y-4">
        <p className="text-xs uppercase tracking-[0.5em] text-white/60">Proof gallery</p>
        {gallery.map((item) => (
          <article key={item.name} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-white/80">{item.quote}</p>
            <div className="mt-4 text-sm font-semibold">{item.name}</div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">{item.role}</p>
          </article>
        ))}
      </div>
      <div className="rounded-3xl border border-white/10 bg-[#0b0f1c] p-6">
        <p className="text-xs uppercase tracking-[0.4em] text-white/60">Clip preview</p>
        <div className="mt-4 h-48 rounded-2xl bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.4),_transparent)]" />
        <p className="mt-4 text-sm text-white/70">Drop in analyst quotes, event clips, or customer reels alongside written proof.</p>
      </div>
    </section>
  );
}

export default ProofGalleryTestimonialPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
