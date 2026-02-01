import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const sections = [
  {
    id: 'brief',
    title: 'Mission brief',
    label: 'Orientation',
    status: 'Now',
    summary: 'Frame the mission and success criteria for the release crew.',
    bullets: [
      'Anchor the story on uptime wins and new residency controls.',
      'List accountable leads across Ops, PMM, and Revenue.',
      'Publish the call-to-action and the definition of done.',
    ],
  },
  {
    id: 'narrative',
    title: 'Narrative spine',
    label: 'Story',
    status: 'Next',
    summary: 'Lock copy tone, hero proof, and supporting stats.',
    bullets: [
      'Share hero metric, proof point, and partner quote.',
      'Expose approved vocabulary and words to avoid.',
      'Map copy modules to sections in the page shell.',
    ],
  },
  {
    id: 'scorecard',
    title: 'Impact scorecard',
    label: 'Signals',
    status: 'Review',
    summary: 'Give execs one view into the KPIs that matter this sprint.',
    bullets: [
      'Surface heat-map of ARR, active seats, and churn.',
      'Note measuring windows and owners for each KPI.',
      'Attach instrumentation links for data validation.',
    ],
  },
  {
    id: 'handoff',
    title: 'Handoff plan',
    label: 'Delivery',
    status: 'Next',
    summary: "Clarify who QA's, who signs, and how we restore if needed.",
    bullets: [
      'Outline dev freeze, staging checks, and dry-run schedule.',
      'List stakeholders covering legal, brand, and security.',
      'Provide restoration path if activation misses target.',
    ],
  },
];

const statusTokens: Record<string, string> = {
  Now: 'bg-white text-slate-900',
  Next: 'border border-white/40 text-white/80',
  Review: 'bg-white/10 text-white/70',
};

const currentSection = 'brief';

export function GuideAnchorStickySidebarPreview() {
  return (
    <section className="rounded-[32px] border border-white/15 bg-gradient-to-br from-[#050610] via-[#0b1020] to-[#03040a] p-8 text-white font-['Space_Grotesk']">
      <div className="grid gap-10 md:grid-cols-[270px,1fr]">
        <aside className="space-y-6 md:sticky md:top-6">
          <div>
            <p className="text-xs uppercase tracking-[0.45em] text-white/50">Guide anchor</p>
            <h2 className="mt-2 text-3xl font-semibold">Navigation stays pinned while content scrolls.</h2>
            <p className="mt-3 text-sm text-white/70">Ideal for documentation drops or enablement hubs where context should always be a glance away.</p>
          </div>
          <nav className="space-y-2" aria-label="Guide anchor sections">
            {sections.map((section) => {
              const active = section.id === currentSection;
              return (
                <a
                  key={section.id}
                  href={\`#\${section.id}\`}
                  className={\`flex items-center justify-between rounded-2xl border border-white/15 px-4 py-3 text-sm transition \${active ? 'border-white/40 bg-white/10' : 'hover:border-white/30'}\`}
                  aria-current={active ? 'page' : undefined}
                >
                  <div>
                    <p className="text-xs uppercase tracking-[0.4em] text-white/50">{section.label}</p>
                    <p className="font-semibold">{section.title}</p>
                  </div>
                  <span className={\`rounded-full px-2 py-0.5 text-[10px] uppercase tracking-[0.35em] \${statusTokens[section.status] ?? ''}\`}>{section.status}</span>
                </a>
              );
            })}
          </nav>
        </aside>
        <div className="space-y-8">
          {sections.map((section, index) => (
            <article
              key={section.id}
              id={section.id}
              className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_20px_45px_rgba(2,4,12,0.45)] backdrop-blur"
            >
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.5em] text-white/50">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30">{String(index + 1).padStart(2, '0')}</span>
                {section.label}
              </div>
              <h3 className="mt-4 text-2xl font-semibold">{section.title}</h3>
              <p className="mt-2 text-white/75">{section.summary}</p>
              <ul className="mt-4 space-y-2 text-sm text-white/80">
                {section.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-white/60" />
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

export default GuideAnchorStickySidebarPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
