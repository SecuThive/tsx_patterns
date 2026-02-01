import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const panels = [
  {
    id: 'decisions',
    title: 'Decision log',
    summary: 'Document choices, rationale, and owners.',
    attachments: [
      { label: 'Owner', value: 'Priya Shah' },
      { label: 'Stamped', value: 'May 24 • 09:12' },
    ],
    bullets: [
      'Launch hero will prioritize latency message over feature list.',
      'Legal approved phrasing for data residency plus fallback copy.',
      'Green-light to mention Lighthouse score improvements.',
    ],
  },
  {
    id: 'constraints',
    title: 'Constraints',
    summary: 'Budget, latency, and compliance guardrails.',
    attachments: [
      { label: 'Budget', value: '$120K media' },
      { label: 'Latency target', value: '≤ 180ms' },
    ],
    bullets: [
      'Do not exceed 24 engineer hours for motion polish.',
      'Translations limited to EN, ES, DE for launch week.',
      'Security review signed off for SOC 2 wording only.',
    ],
  },
  {
    id: 'proof-kit',
    title: 'Proof kit',
    summary: 'Testimonials, analyst quotes, and metric tables.',
    attachments: [
      { label: 'Case studies', value: '4 ready' },
      { label: 'Analyst pull quote', value: 'Locked' },
    ],
    bullets: [
      'Video testimonial trimmed to 46 seconds for hero embed.',
      'G2 badge license cleared for Q3 usage.',
      'Attach ROI calculator as optional CTA in hero rail.',
    ],
  },
  {
    id: 'handoff-plan',
    title: 'Handoff plan',
    summary: 'Where teams grab latest files and notes.',
    attachments: [
      { label: 'Folders', value: '12 watchers' },
      { label: 'Checklist', value: '6 items' },
    ],
    bullets: [
      'Final hero sections live in the /Release/Sticky folder.',
      'QA scenarios documented in Linear project OPS-19.',
      'Retro template pre-filled for T+3 debrief.',
    ],
  },
];

const currentPanel = 'decisions';

export function ClarityIndexStickySidebarPreview() {
  return (
    <section className="rounded-[32px] border border-[#d1c5ff] bg-[#f6f3ff] p-8 text-[#1b1037] font-['Plus_Jakarta_Sans']">
      <div className="grid gap-10 md:grid-cols-[260px,1fr]">
        <aside className="space-y-6 md:sticky md:top-6">
          <div className="rounded-[28px] border border-[#c5b8ff] bg-white/70 p-6 shadow-[0_30px_70px_rgba(116,81,255,0.15)]">
            <p className="text-xs uppercase tracking-[0.5em] text-[#6d5ac8]">Clarity index</p>
            <h2 className="mt-3 text-3xl font-semibold">Editorial shell with a sticky rule book.</h2>
            <p className="mt-3 text-sm text-[#4c437a]">Pair it with long-form docs so reviewers never lose the decision log.</p>
          </div>
          <nav className="space-y-2" aria-label="Clarity index sections">
            {panels.map((panel) => {
              const active = panel.id === currentPanel;
              return (
                <a
                  key={panel.id}
                  href={\`#\${panel.id}\`}
                  className={\`flex flex-col rounded-2xl border px-4 py-3 text-sm transition \${active ? 'border-[#4f46e5] bg-[#ede9fe]' : 'border-[#ded7ff] bg-white hover:border-[#c4b7ff]'}\`}
                  aria-current={active ? 'page' : undefined}
                >
                  <p className="text-xs uppercase tracking-[0.4em] text-[#7a6bda]">{panel.title}</p>
                  <p className="text-[#4c437a]">{panel.summary}</p>
                </a>
              );
            })}
          </nav>
        </aside>
        <div className="space-y-8">
          {panels.map((panel) => (
            <article
              key={panel.id}
              id={panel.id}
              className="rounded-[28px] border border-[#e4dcff] bg-white p-6 shadow-[0_25px_60px_rgba(126,105,255,0.12)]"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.4em] text-[#7a6bda]">
                <span className="h-1 w-10 rounded-full bg-gradient-to-r from-[#6d5ac8] to-[#a855f7]" />
                {panel.title}
              </div>
              <h3 className="mt-3 text-2xl font-semibold text-[#1b1037]">{panel.summary}</h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {panel.attachments.map((attachment) => (
                  <div key={attachment.label} className="rounded-2xl border border-[#e6deff] bg-[#f7f4ff] p-4">
                    <p className="text-xs uppercase tracking-[0.4em] text-[#8b7ce8]">{attachment.label}</p>
                    <p className="mt-2 text-lg font-semibold text-[#1b1037]">{attachment.value}</p>
                  </div>
                ))}
              </div>
              <ul className="mt-4 space-y-2 text-sm text-[#4c437a]">
                {panel.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-[#7a6bda]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ClarityIndexStickySidebarPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
