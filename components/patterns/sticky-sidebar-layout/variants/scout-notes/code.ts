import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

const notebooks = [
  {
    id: 'field-research',
    title: 'Field research',
    summary: 'Ride-alongs, site visits, and qualitative pulls.',
    persona: 'Field ops',
    entries: [
      { label: 'Signal', detail: 'Need offline-ready nav for mining sites.', score: 'High' },
      { label: 'Quote', detail: '“Sticky rails keep me oriented mid-inspection.”', score: 'Verbatim' },
      { label: 'Follow-up', detail: 'Ship template to pilot customers by Friday.', score: 'Next step' },
    ],
  },
  {
    id: 'advisors',
    title: 'Advisor council',
    summary: 'Enterprise advisors and customer champions.',
    persona: 'Enterprise',
    entries: [
      { label: 'Signal', detail: 'Legal loves sidebar anchors for policy docs.', score: 'Medium' },
      { label: 'Quote', detail: '“We can pin SLA reminders without nagging.”', score: 'Verbatim' },
      { label: 'Follow-up', detail: 'Share updated screenshots before analyst tour.', score: 'Action' },
    ],
  },
  {
    id: 'beta',
    title: 'Beta telemetry',
    summary: 'Usage notes from the sticky-sidebar beta cohort.',
    persona: 'Admins',
    entries: [
      { label: 'Signal', detail: 'Scroll depth up 27% with pinned nav.', score: '+27%' },
      { label: 'Quote', detail: '“Feels like reading a crafted briefing packet.”', score: 'Verbatim' },
      { label: 'Follow-up', detail: 'Layer in keyboard shortcuts for sidebar jump.', score: 'Planned' },
    ],
  },
];

const currentNotebook = 'field-research';

export function ScoutNotesStickySidebarPreview() {
  return (
    <section className="rounded-[32px] border border-[#f3d6a4] bg-[#fff7ec] p-8 text-[#3d2a16] font-['Fraunces']">
      <div className="grid gap-10 md:grid-cols-[250px,1fr]">
        <aside className="space-y-6 md:sticky md:top-6">
          <div className="rounded-[28px] border border-[#f5dcb5] bg-[#fff0d8] p-6 shadow-[0_25px_60px_rgba(191,146,85,0.25)]">
            <p className="text-xs uppercase tracking-[0.45em] text-[#9d7032]">Scout notes</p>
            <h2 className="mt-3 text-3xl font-semibold">Sticky rail doubles as a research notebook.</h2>
            <p className="mt-3 text-sm text-[#7a5531]">Use it to keep qualitative insight within reach while reading the doc.</p>
          </div>
          <nav className="space-y-2" aria-label="Scout notebooks">
            {notebooks.map((notebook) => {
              const active = notebook.id === currentNotebook;
              return (
                <a
                  key={notebook.id}
                  href={\`#\${notebook.id}\`}
                  className={\`flex items-center justify-between rounded-2xl border px-4 py-3 text-sm transition \${active ? 'border-[#d49a54] bg-[#fcefdc]' : 'border-[#f1d8b7] bg-[#fffaf1] hover:border-[#e7c99a]'}\`}
                  aria-current={active ? 'page' : undefined}
                >
                  <div>
                    <p className="text-xs uppercase tracking-[0.4em] text-[#b17a3c]">{notebook.persona}</p>
                    <p>{notebook.title}</p>
                  </div>
                  <span className="rounded-full border border-[#d49a54] px-3 py-1 text-xs uppercase tracking-[0.3em] text-[#b17a3c]">{notebook.entries.length} notes</span>
                </a>
              );
            })}
          </nav>
        </aside>
        <div className="space-y-8">
          {notebooks.map((notebook) => (
            <article
              key={notebook.id}
              id={notebook.id}
              className="rounded-[28px] border border-[#f1d8b7] bg-white p-6 shadow-[0_25px_60px_rgba(191,146,85,0.25)]"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.4em] text-[#b17a3c]">
                <span className="h-1 w-10 rounded-full bg-gradient-to-r from-[#f7b267] via-[#f79d65] to-[#f4845f]" />
                {notebook.persona}
              </div>
              <h3 className="mt-3 text-2xl font-semibold text-[#3d2a16]">{notebook.summary}</h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {notebook.entries.map((entry) => (
                  <div key={entry.label} className="rounded-2xl border border-[#f1d8b7] bg-[#fffaf1] p-4">
                    <p className="text-xs uppercase tracking-[0.35em] text-[#b17a3c]">{entry.label}</p>
                    <p className="mt-2 text-base text-[#4f3620]">{entry.detail}</p>
                    <p className="mt-3 text-xs uppercase tracking-[0.35em] text-[#d0844f]">{entry.score}</p>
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

export default ScoutNotesStickySidebarPreview;
`;

export const files: readonly CodeFile[] = [
  {
    label: 'Preview.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
