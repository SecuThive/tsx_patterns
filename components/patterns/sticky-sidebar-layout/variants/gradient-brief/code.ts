import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const briefs = [
  {
    id: 'intent',
    title: 'Intent statement',
    summary: 'Spell out the why, the bet, and the backdrop.',
    tags: ['Tone: confident', 'Owner: PMM'],
    bullets: [
      'Sticky shell lets the strategy rail follow the story.',
      'We lead with resilience narrative, not feature list.',
      'CTA drives to guided tour with live product expert.',
    ],
    callout: { label: 'North star', value: 'Time-to-trust < 15s' },
  },
  {
    id: 'audience',
    title: 'Audience grid',
    summary: 'Write for RevOps buyers plus product partners.',
    tags: ['Segment: enterprise', 'Region: global'],
    bullets: [
      'Primary persona: VP Operations juggling compliance + speed.',
      'Secondary persona: Platform leads who own the UI shell.',
      'Include translation-ready phrasing for FR + DE.',
    ],
    callout: { label: 'Share of voice', value: '62% ops, 38% product' },
  },
  {
    id: 'proof',
    title: 'Proof points',
    summary: 'Quantitative receipts we can speak to publicly.',
    tags: ['Metric: CSAT', 'Metric: MTTR'],
    bullets: [
      'Latency dropped 42% after teams switched heroes.',
      'Adoption surged 19 pts when CTA pinned to sticky nav.',
      'Quote ready from Align Ventures on “calm surfaces”.',
    ],
    callout: { label: 'Evidence kit', value: '9 data cuts' },
  },
  {
    id: 'runway',
    title: 'Runway + next moves',
    summary: 'Sequence experiments once hero ships.',
    tags: ['Phase: T+30', 'Owner: Growth'],
    bullets: [
      'Launch variant B with scroll-bound nav on docs.',
      'Gather scroll-depth vs CTA taps across segments.',
      'Prep personalization test for returning admins.',
    ],
    callout: { label: 'Experiment queue', value: '5 lined up' },
  },
];

const currentBrief = 'intent';

export function GradientBriefStickySidebarPreview() {
  return (
    <section className="rounded-[32px] border border-white/15 bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] p-8 text-white font-['Chivo']">
      <div className="grid gap-10 md:grid-cols-[260px,1fr]">
        <aside className="space-y-6 md:sticky md:top-6">
          <div className="rounded-[28px] border border-white/15 bg-white/5 p-6 backdrop-blur">
            <p className="text-xs uppercase tracking-[0.5em] text-white/70">Gradient brief</p>
            <h2 className="mt-3 text-3xl font-semibold">Tone board, audience, and proof live beside the scroll.</h2>
            <p className="mt-3 text-sm text-white/70">Perfect when brand teams need cues every few paragraphs.</p>
          </div>
          <nav className="space-y-2" aria-label="Gradient brief sections">
            {briefs.map((brief) => {
              const active = brief.id === currentBrief;
              return (
                <a
                  key={brief.id}
                  href={\`#\${brief.id}\`}
                  className={\`block rounded-2xl border px-4 py-3 text-sm transition \${active ? 'border-white bg-white/10' : 'border-white/20 bg-white/0 hover:border-white/60'}\`}
                  aria-current={active ? 'page' : undefined}
                >
                  <p className="text-xs uppercase tracking-[0.4em] text-white/70">{brief.title}</p>
                  <p className="text-white/70">{brief.summary}</p>
                </a>
              );
            })}
          </nav>
        </aside>
        <div className="space-y-8">
          {briefs.map((brief) => (
            <article
              key={brief.id}
              id={brief.id}
              className="rounded-[28px] border border-white/20 bg-black/20 p-6 shadow-[0_35px_60px_rgba(5,5,20,0.55)]"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.45em] text-white/60">
                <span className="h-1 w-12 rounded-full bg-gradient-to-r from-[#f8d046] via-[#f16dbb] to-[#6dd6ff]" />
                {brief.title}
              </div>
              <h3 className="mt-3 text-2xl font-semibold text-white">{brief.summary}</h3>
              <div className="mt-4 flex flex-wrap gap-2 text-[13px] text-white/80">
                {brief.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-white/30 px-3 py-1">
                    {tag}
                  </span>
                ))}
              </div>
              <ul className="mt-4 space-y-2 text-sm text-white/80">
                {brief.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-white/70" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 rounded-2xl border border-white/20 bg-white/10 p-4 text-sm text-white">
                <p className="text-xs uppercase tracking-[0.4em] text-white/70">{brief.callout.label}</p>
                <p className="mt-2 text-2xl font-semibold">{brief.callout.value}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default GradientBriefStickySidebarPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
