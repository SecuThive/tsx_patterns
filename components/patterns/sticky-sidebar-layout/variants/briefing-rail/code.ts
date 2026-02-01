import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const sections = [
  {
    id: 'pulse',
    title: 'Pulse read',
    summary: 'Executive snapshot for the leadership stand-up.',
    tags: ['Ops', 'PMM'],
    highlights: [
      { label: 'Readiness', value: '92%' },
      { label: 'Blockers', value: '1 flagged' },
    ],
    bullets: [
      'Confidence spiked after the failover test finished cleanly.',
      'Mobile gating issue tracked under JIRA-873 stays on watch.',
      'QA slot confirmed for Thursday 10:00 PT.',
    ],
  },
  {
    id: 'requirements',
    title: 'Requirements',
    summary: 'What engineering and brand still need to lock.',
    tags: ['Eng', 'Brand'],
    highlights: [
      { label: 'Scope freeze', value: '4 screens' },
      { label: 'Reviewers', value: '3 assigned' },
    ],
    bullets: [
      'Storyboards approved; motion spec still pending typography.',
      'CMS migration path documented with fallback plain HTML.',
      'Brand requested vector logos by end of day.',
    ],
  },
  {
    id: 'risks',
    title: 'Risk log',
    summary: 'Call out dependencies and the rollback recipe.',
    tags: ['Risk', 'Legal'],
    highlights: [
      { label: 'Severity', value: 'Moderate' },
      { label: 'Fallback', value: 'Ready' },
    ],
    bullets: [
      'Data residency copy requires legal acknowledgment.',
      'Usage spike plan reuses March playbook + 20% buffer.',
      'Alert crew on-call through Sunday to watch telemetry.',
    ],
  },
  {
    id: 'enablement',
    title: 'Enablement',
    summary: 'Prep the sales desk and CS crews.',
    tags: ['Sales', 'Success'],
    highlights: [
      { label: 'Assets', value: '9 live' },
      { label: 'Training', value: '2 sessions' },
    ],
    bullets: [
      'Demo video in final edit — runtime trimmed to 2:10.',
      'Battlecards localized for EMEA and APAC reps.',
      'Gong snippets stitched for objection handling.',
    ],
  },
];

const timeline = [
  { time: '08:30', label: 'Crew sync', detail: 'Narrative warm-up' },
  { time: '11:00', label: 'Legal window', detail: 'Copy approval finishes' },
  { time: '14:30', label: 'Dry run', detail: 'Live rehearsal with exec host' },
  { time: '17:00', label: 'Status ping', detail: 'Async update for regional teams' },
];

const currentSection = 'pulse';

export function BriefingRailStickySidebarPreview() {
  return (
    <section className="rounded-[32px] border border-slate-200 bg-[#f9fafb] p-8 text-slate-900 font-['Sora']">
      <div className="grid gap-8 md:grid-cols-[260px,1fr]">
        <aside className="space-y-6 md:sticky md:top-4">
          <div className="rounded-[28px] bg-gradient-to-br from-[#0f172a] via-[#1d4ed8] to-[#020617] p-6 text-white">
            <p className="text-xs uppercase tracking-[0.45em] text-white/60">Briefing rail</p>
            <h2 className="mt-3 text-2xl font-semibold">Keep schedule, nav, and readiness visible on every scroll.</h2>
            <p className="mt-3 text-sm text-white/70">Great for exec briefs that bounce between laptop and phone.</p>
          </div>
          <nav className="space-y-2" aria-label="Briefing sections">
            {sections.map((section) => {
              const active = section.id === currentSection;
              return (
                <a
                  key={section.id}
                  href={\`#\${section.id}\`}
                  className={\`flex items-center justify-between rounded-2xl border px-4 py-3 text-sm transition \${active ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white hover:border-slate-400'}\`}
                  aria-current={active ? 'page' : undefined}
                >
                  <div>
                    <p className="text-xs uppercase tracking-[0.4em] text-slate-500">{section.title}</p>
                    <p className="text-slate-600">{section.summary}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-slate-900">{section.highlights[0]?.value}</p>
                    <p className="text-xs text-slate-500">{section.highlights[0]?.label}</p>
                  </div>
                </a>
              );
            })}
          </nav>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Timeline</p>
            <ul className="mt-3 space-y-3 text-sm text-slate-700">
              {timeline.map((item) => (
                <li key={item.label} className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold text-slate-900">{item.time}</p>
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-400">{item.label}</p>
                  </div>
                  <p className="text-right text-slate-600">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </aside>
        <div className="space-y-8">
          {sections.map((section) => (
            <article
              key={section.id}
              id={section.id}
              className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_25px_60px_rgba(15,23,42,0.08)]"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.4em] text-slate-400">
                <span className="h-1 w-10 rounded-full bg-slate-900/20" />
                {section.title}
              </div>
              <h3 className="mt-3 text-2xl font-semibold text-slate-900">{section.summary}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {section.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-slate-600">{section.bullets[0]}</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {section.bullets.slice(1).map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-slate-900" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {section.highlights.map((highlight) => (
                  <div key={highlight.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs uppercase tracking-[0.4em] text-slate-500">{highlight.label}</p>
                    <p className="mt-2 text-xl font-semibold text-slate-900">{highlight.value}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BriefingRailStickySidebarPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
