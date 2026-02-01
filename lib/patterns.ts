import type { ComponentType } from 'react';

export type CodeFile = {
  label: string;
  code: string;
  language?: string;
};

type PreviewModule = {
  default?: ComponentType;
  [exportName: string]: ComponentType | undefined;
};

type CodeModule = {
  files?: readonly CodeFile[];
  tabsPatternFiles?: readonly CodeFile[];
};

export type PatternVariantDefinition = {
  id: string;
  title: string;
  description: string;
  preview: () => Promise<PreviewModule>;
  code: () => Promise<CodeModule>;
};

export type PatternDefinition = {
  slug: string;
  title: string;
  description: string;
  variants: readonly PatternVariantDefinition[];
};

const createComingSoonVariant = (): PatternVariantDefinition => ({
  id: 'coming-soon',
  title: 'Coming soon',
  description: 'Full Preview/Code docs for this pattern are on the roadmap.',
  preview: () => import('@/components/patterns/placeholders/ComingSoon'),
  code: () => import('@/components/patterns/placeholders/code'),
});

export const patternRegistry: PatternDefinition[] = [
  {
    slug: 'tabbed-content',
    title: 'Tabbed content switcher',
    description: 'Preview/Code tabs bundled with multiple design treatments.',
    variants: [
      {
        id: 'editorial',
        title: 'Editorial Pills',
        description: 'Editorial Pills leans on oversized gradients and soft motion so the module can drop straight into sales decks without losing hierarchy. Toggling tabs swaps headline, supporting copy, and metadata in one transition, preserving the story arc. Tailwind tokens drive color and spacing, and a built-in skeleton quietly hides loading seams.',
        preview: () => import('@/components/patterns/tabs/variants/editorial/Preview'),
        code: () => import('@/components/patterns/tabs/variants/editorial/code'),
      },
      {
        id: 'minimal',
        title: 'Minimal Underline',
        description: 'Minimal Underline strips away decoration and pairs a hairline border with checklist cards, making policy-heavy flows readable on any surface. On mobile the tab bar becomes a horizontal scroller while the card collapses into digestible steps. Automatic spacing rules and min-heights hold the vertical rhythm, and predefined contrast tokens ease accessibility reviews.',
        preview: () => import('@/components/patterns/tabs/variants/minimal/Preview'),
        code: () => import('@/components/patterns/tabs/variants/minimal/code'),
      },
      {
        id: 'glow-panel',
        title: 'Glow Panel',
        description: 'Glow Panel wraps the active story in ambient glows and cinematic shadows to broadcast executive updates. Capsule filters pick the view while the emphasis card layers badge, title, paragraph, and metric for a clear narrative stack. Gradient stop tokens stay exposed so brand teams can experiment, and subtle outline strokes keep white text sharp even over vivid backgrounds.',
        preview: () => import('@/components/patterns/tabs/variants/glow-panel/Preview'),
        code: () => import('@/components/patterns/tabs/variants/glow-panel/code'),
      },
      {
        id: 'card-pivot',
        title: 'Card Pivot',
        description: 'Card Pivot anchors team labels on a vertical rail and fans a hero card on the right, lowering context-switch cost in cross-functional reviews. Each tab surfaces a subtitle plus status chip before users even click, and gradient backdrops shift per tab for immediate feedback. Lower slots are reserved for project codes or owners, so metadata stays attached to the story.',
        preview: () => import('@/components/patterns/tabs/variants/card-pivot/Preview'),
        code: () => import('@/components/patterns/tabs/variants/card-pivot/code'),
      },
      {
        id: 'metric-rings',
        title: 'Metric Rings',
        description: 'Metric Rings combines a conic-progress dial with action-oriented copy for fast operating reviews. Tabs reveal percent values, recommended moves, and meta tags in one sweep, so teams can pair interpretation with next steps. useMemo keeps the ring styles stable, while lightweight transitions prevent flicker when metrics update rapidly or stream from live sources.',
        preview: () => import('@/components/patterns/tabs/variants/metric-rings/Preview'),
        code: () => import('@/components/patterns/tabs/variants/metric-rings/code'),
      },
      {
        id: 'pill-carousel',
        title: 'Pill Carousel',
        description: 'Pill Carousel presents a scrollable ribbon of capsule buttons that walk stakeholders through agendas or rituals at a glance. The detail card captures schedule, summary, and checklist items so decisions can be shared without lengthy notes. Generous touch targets reduce mobile mis-taps, and optional tooltip slots let product marketers attach extra context only when needed.',
        preview: () => import('@/components/patterns/tabs/variants/pill-carousel/Preview'),
        code: () => import('@/components/patterns/tabs/variants/pill-carousel/code'),
      },
      {
        id: 'focus-border',
        title: 'Focus Border',
        description: 'Focus Border relies on bold outlines and lift shadows to spotlight the active workflow, perfect for incident rooms or ship-room dashboards. Nested CTAs sit beside the copy so teams can log dependencies or trigger alerts without leaving the panel. Screen-reader labels and aria attributes are wired in from the start, and alert palettes make it obvious when severity changes.',
        preview: () => import('@/components/patterns/tabs/variants/focus-border/Preview'),
        code: () => import('@/components/patterns/tabs/variants/focus-border/code'),
      },
      {
        id: 'grid-spec',
        title: 'Grid Spec',
        description: 'Grid Spec lines up three concise cards for story, system impact, and success criteria, then couples them with a checklist panel. Switching tabs swaps both the grid and the panel simultaneously, giving approvers the evidence they need without scanning other docs. Dotted markers and generous gutters keep dense copy breathable, and hooks exist for status badges on each bullet.',
        preview: () => import('@/components/patterns/tabs/variants/grid-spec/Preview'),
        code: () => import('@/components/patterns/tabs/variants/grid-spec/code'),
      },
      {
        id: 'iconic',
        title: 'Iconic Teams',
        description: 'Iconic Teams uses emoji anchors and tone-on-tone cards so organizations can broadcast team health without heavy illustration work. Buttons have crisp contrast states, and the narrative card stacks highlight, summary, and detail text for immediate brief-read conversion. Emoji tokens can be swapped for SVG marks, and multi-line typography settings handle localized copy gracefully.',
        preview: () => import('@/components/patterns/tabs/variants/iconic/Preview'),
        code: () => import('@/components/patterns/tabs/variants/iconic/code'),
      },
      {
        id: 'timeline',
        title: 'Timeline Stages',
        description: 'Timeline Stages pairs week markers with dotted bullet lists to visualize onboarding or launch programs in a timeline voice. Switching a tab updates the marker label and the tasks beneath it, keeping sprint reviews tightly scoped. Additional weeks simply extend the list without breaking layout, and optional date formatters keep global calendars consistent across locales.',
        preview: () => import('@/components/patterns/tabs/variants/timeline/Preview'),
        code: () => import('@/components/patterns/tabs/variants/timeline/code'),
      },
      {
        id: 'split-panel',
        title: 'Split Panel',
        description: 'Split Panel structures a badge, headline, supportive body, and insight block inside a two-column decision card. The left rail of tabs auto-sizes by label length, while the right canvas flexes to whatever narrative depth is needed. Approved-use CTA zones include aria labels for device parity, and an optional progress gauge slot keeps leadership aligned on status.',
        preview: () => import('@/components/patterns/tabs/variants/split-panel/Preview'),
        code: () => import('@/components/patterns/tabs/variants/split-panel/code'),
      },
      {
        id: 'contrast-block',
        title: 'Contrast Block',
        description: 'Contrast Block juxtaposes a dark interaction rail with a bright editorial body, delivering instant focus for storytelling moments. Selecting a tab brings forward assertive borders and warm fills so the active context never feels ambiguous. Simplified CSS tokens make brand theming straightforward, while fine-grained type scales and subtle noise textures add polish without extra assets.',
        preview: () => import('@/components/patterns/tabs/variants/contrast-block/Preview'),
        code: () => import('@/components/patterns/tabs/variants/contrast-block/code'),
      },
    ],
  },
  {
    slug: 'hero-spotlight',
    title: 'Hero spotlight section',
    description: 'Ten hero spotlight treatments covering gradients, glass, KPI stacks, story-driven layouts, and investor-ready cards.',
    variants: [
      {
        id: 'aurora-banner',
        title: 'Aurora Banner',
        description: 'Aurora Banner blends cinematic gradients with proof-heavy copy so enterprise launches feel luxurious without hiding the numbers. Narrative, KPI stack, and dual CTAs sit in a single fold, meaning growth and brand teams share one hero while still tracking tangible revenue influence. Tailwind tokens expose every glow, making re-theming painless.',
        preview: () => import('@/components/patterns/hero/variants/aurora-banner/Preview'),
        code: () => import('@/components/patterns/hero/variants/aurora-banner/code'),
      },
      {
        id: 'metric-beam',
        title: 'Metric Beam',
        description: 'Metric Beam turns the hero into a command strip for revenue ops. A saturated gradient canvas holds KPI pucks, while the adjacent speedline timeline outlines the next approvals and dates. That mix of story and quantified guardrails helps GTM teams launch faster without leaving the fold to hunt for performance context.',
        preview: () => import('@/components/patterns/hero/variants/metric-beam/Preview'),
        code: () => import('@/components/patterns/hero/variants/metric-beam/code'),
      },
      {
        id: 'founder-reel',
        title: 'Founder Reel',
        description: 'Founder Reel stitches a hero quote, lightweight video still, and traction strip into one layout so storytelling feels personal without dropping performance cues. It works for fundraising updates, executive keynotes, or launches where narrative trust matters as much as feature lists.',
        preview: () => import('@/components/patterns/hero/variants/founder-reel/Preview'),
        code: () => import('@/components/patterns/hero/variants/founder-reel/code'),
      },
      {
        id: 'launch-slate',
        title: 'Launch Slate',
        description: 'Launch Slate is built for PMM roadmaps. Pill badges reveal which plays are hot, while a right-hand agenda clarifies owners and deadlines. It keeps the hero practical when multiple workstreams have to land together but you still want the opening fold to feel editorial.',
        preview: () => import('@/components/patterns/hero/variants/launch-slate/Preview'),
        code: () => import('@/components/patterns/hero/variants/launch-slate/code'),
      },
      {
        id: 'signal-orbit',
        title: 'Signal Orbit',
        description: 'Signal Orbit feels like a mission control wrap: row of badges for messaging pillars, a core CTA cluster, and a compact proof column. Use it when launches must highlight multiple value props without diluting the primary CTA.',
        preview: () => import('@/components/patterns/hero/variants/signal-orbit/Preview'),
        code: () => import('@/components/patterns/hero/variants/signal-orbit/code'),
      },
      {
        id: 'glass-stack',
        title: 'Glass Stack',
        description: 'Glass Stack layers translucent cards, primary CTA, and partner trust badges into a modern SaaS hero. Ideal for pricing rollouts or platform rebrands when you need motion-ready depth with minimal engineering effort.',
        preview: () => import('@/components/patterns/hero/variants/glass-stack/Preview'),
        code: () => import('@/components/patterns/hero/variants/glass-stack/code'),
      },
      {
        id: 'horizon-wave',
        title: 'Horizon Wave',
        description: 'Horizon Wave pulls typography wide and pairs it with a sweeping gradient wave. Ideal for large-scale announcements where emotion, motion, and credibility logos need to coexist without clutter.',
        preview: () => import('@/components/patterns/hero/variants/horizon-wave/Preview'),
        code: () => import('@/components/patterns/hero/variants/horizon-wave/code'),
      },
      {
        id: 'mosaic-insight',
        title: 'Mosaic Insight',
        description: 'Mosaic Insight splits the hero into a headline column and a mini mosaic of proof cards. Use it when you need quick-hit context (industry, ARR, CSAT) without burning the main narrative area.',
        preview: () => import('@/components/patterns/hero/variants/mosaic-insight/Preview'),
        code: () => import('@/components/patterns/hero/variants/mosaic-insight/code'),
      },
      {
        id: 'delta-pulse',
        title: 'Delta Pulse',
        description: 'Delta Pulse adds an interactive toggle so visitors can preview the story for product versus platform buyers without leaving the hero. Great when you want to show how the same launch addresses two very different personas.',
        preview: () => import('@/components/patterns/hero/variants/delta-pulse/Preview'),
        code: () => import('@/components/patterns/hero/variants/delta-pulse/code'),
      },
      {
        id: 'venture-card',
        title: 'Venture Card',
        description: 'Venture Card pairs a hero card with diligence-ready bullets so you can speak to investors, analysts, or exec sponsors from the very first fold. Crisp badges, funding status, and CTA pairings let you keep the layout elegant while still answering the key questions.',
        preview: () => import('@/components/patterns/hero/variants/venture-card/Preview'),
        code: () => import('@/components/patterns/hero/variants/venture-card/code'),
      },
    ],
  },
  {
    slug: 'pricing-grid',
    title: 'Pricing comparison grid',
    description: 'Ten pricing comparison treatments ranging from ROI-heavy panels to usage ladders, billing toggles, and add-on bundles.',
    variants: [
      {
        id: 'podium-stack',
        title: 'Podium Stack',
        description: 'Podium Stack gives the classic three-tier grid a modern editorial spin: offset cards, glass badges, and a featured column that literally lifts off the canvas. It\'s ideal for balanced SMB/enterprise mix because you can highlight adoption proof without hiding the starter plan.',
        preview: () => import('@/components/patterns/pricing/variants/podium-stack/Preview'),
        code: () => import('@/components/patterns/pricing/variants/podium-stack/code'),
      },
      {
        id: 'orbit-toggle',
        title: 'Orbit Toggle',
        description: 'Orbit Toggle ships a billing switch, KPI ribbon, and gradient-wrapped cards so growth teams can show monthly vs annual math without modal hops. Perfect for self-serve SaaS launches where the hero needs to both sell and educate.',
        preview: () => import('@/components/patterns/pricing/variants/orbit-toggle/Preview'),
        code: () => import('@/components/patterns/pricing/variants/orbit-toggle/code'),
      },
      {
        id: 'ledger-compare',
        title: 'Ledger Compare',
        description: 'Ledger Compare translates the deck-style pricing table into a responsive card with a ledger grid. Each feature row carries pill markers so enterprise reviewers can spot gaps in seconds.',
        preview: () => import('@/components/patterns/pricing/variants/ledger-compare/Preview'),
        code: () => import('@/components/patterns/pricing/variants/ledger-compare/code'),
      },
      {
        id: 'bundle-tiles',
        title: 'Bundle Tiles',
        description: 'Bundle Tiles showcases add-on packs beside the core tiers so revenue teams can upsell enablement, compliance, or data bundles without burying them below the fold.',
        preview: () => import('@/components/patterns/pricing/variants/bundle-tiles/Preview'),
        code: () => import('@/components/patterns/pricing/variants/bundle-tiles/code'),
      },
      {
        id: 'impact-panels',
        title: 'Impact Panels',
        description: 'Impact Panels pairs price with ROI math: payback windows, KPI lifts, and executive-ready bullets. Use it when finance partners demand outcome framing inside the pricing grid itself.',
        preview: () => import('@/components/patterns/pricing/variants/impact-panels/Preview'),
        code: () => import('@/components/patterns/pricing/variants/impact-panels/code'),
      },
      {
        id: 'focus-columns',
        title: 'Focus Columns',
        description: 'Focus Columns keeps the layout lightweight—perfect for docs sites or changelog pages that still need pricing context. Clean borders, subtle toggles, and straightforward copy reduce friction for pragmatic buyers.',
        preview: () => import('@/components/patterns/pricing/variants/focus-columns/Preview'),
        code: () => import('@/components/patterns/pricing/variants/focus-columns/code'),
      },
      {
        id: 'partner-bands',
        title: 'Partner Bands',
        description: 'Partner Bands attaches credibility logos and joint success stats directly to each tier. Use this when partner alignment or co-marketing proof tips the deal.',
        preview: () => import('@/components/patterns/pricing/variants/partner-bands/Preview'),
        code: () => import('@/components/patterns/pricing/variants/partner-bands/code'),
      },
      {
        id: 'vector-cards',
        title: 'Vector Cards',
        description: 'Vector Cards feels modular and slightly technical—great for API-first products. Each card surfaces burst metrics, rate limits, and CTA plus a structural grid that responds cleanly on mobile.',
        preview: () => import('@/components/patterns/pricing/variants/vector-cards/Preview'),
        code: () => import('@/components/patterns/pricing/variants/vector-cards/code'),
      },
      {
        id: 'unit-meter',
        title: 'Unit Meter',
        description: 'Unit Meter blends base platform fees with usage ladders so customers can model spend on the spot. Great for usage-based pricing where transparency drives trust.',
        preview: () => import('@/components/patterns/pricing/variants/unit-meter/Preview'),
        code: () => import('@/components/patterns/pricing/variants/unit-meter/code'),
      },
      {
        id: 'studio-plans',
        title: 'Studio Plans',
        description: 'Studio Plans leans into creative energy: gradient canvas, vertical dividers, and perk tags that feel editorial. It is perfect for agencies or creative platforms that want pricing to feel premium.',
        preview: () => import('@/components/patterns/pricing/variants/studio-plans/Preview'),
        code: () => import('@/components/patterns/pricing/variants/studio-plans/code'),
      },
    ],
  },
  {
    slug: 'testimonial-carousel',
    title: 'Testimonial carousel',
    description: 'Ten testimonial carousel layouts spanning halo rails, persona filters, glow loops, metric ribbons, and proof galleries.',
    variants: [
      {
        id: 'halo-rail',
        title: 'Halo Rail',
        description: 'Halo Rail arranges avatar halos over a gradient rail with quote cards sliding underneath. Use it when you want a hero-style carousel without extra JS—each quote still feels editorial and premium.',
        preview: () => import('@/components/patterns/testimonial/variants/halo-rail/Preview'),
        code: () => import('@/components/patterns/testimonial/variants/halo-rail/code'),
      },
      {
        id: 'glow-loop',
        title: 'Glow Loop',
        description: 'Glow Loop introduces a simple manual carousel: glowing frame, nav buttons, and quote pagination baked in. Ideal when you want proof moments to feel cinematic but still easy to maintain.',
        preview: () => import('@/components/patterns/testimonial/variants/glow-loop/Preview'),
        code: () => import('@/components/patterns/testimonial/variants/glow-loop/code'),
      },
      {
        id: 'metric-ribbon',
        title: 'Metric Ribbon',
        description: 'Metric Ribbon pairs each quote with impact metrics so revenue teams can tell a quantified story. The horizontal ribbon keeps navigation obvious on both desktop and mobile.',
        preview: () => import('@/components/patterns/testimonial/variants/metric-ribbon/Preview'),
        code: () => import('@/components/patterns/testimonial/variants/metric-ribbon/code'),
      },
      {
        id: 'founder-panel',
        title: 'Founder Panel',
        description: 'Founder Panel centers a marquee quote with a vertical carousel of supporting blurbs. Perfect for investor updates or landing pages anchored by an anchor customer story.',
        preview: () => import('@/components/patterns/testimonial/variants/founder-panel/Preview'),
        code: () => import('@/components/patterns/testimonial/variants/founder-panel/code'),
      },
      {
        id: 'atlas-cards',
        title: 'Atlas Cards',
        description: 'Atlas Cards mixes logos, trust badges, and quotes into a staggered layout. Use this when you need to spotlight category leaders and their wins without spinning up a full CMS.',
        preview: () => import('@/components/patterns/testimonial/variants/atlas-cards/Preview'),
        code: () => import('@/components/patterns/testimonial/variants/atlas-cards/code'),
      },
      {
        id: 'spotlight-lattice',
        title: 'Spotlight Lattice',
        description: 'Spotlight Lattice creates a two-column lattice with alternating gradients so each quote feels like a feature block. Designed for long-form sales pages where scannability matters.',
        preview: () => import('@/components/patterns/testimonial/variants/spotlight-lattice/Preview'),
        code: () => import('@/components/patterns/testimonial/variants/spotlight-lattice/code'),
      },
      {
        id: 'scroll-strip',
        title: 'Scroll Strip',
        description: 'Scroll Strip leans on a marquee-like strip of cards that can overflow horizontally. Perfect for product pages where you want to hint at volume without auto-playing motion.',
        preview: () => import('@/components/patterns/testimonial/variants/scroll-strip/Preview'),
        code: () => import('@/components/patterns/testimonial/variants/scroll-strip/code'),
      },
      {
        id: 'signal-dots',
        title: 'Signal Dots',
        description: 'Signal Dots read like a vertical timeline: dot indicators, quote cards, and KPI tags. Works well on documentation or changelog pages where you still want social proof.',
        preview: () => import('@/components/patterns/testimonial/variants/signal-dots/Preview'),
        code: () => import('@/components/patterns/testimonial/variants/signal-dots/code'),
      },
      {
        id: 'proof-gallery',
        title: 'Proof Gallery',
        description: 'Proof Gallery splits the carousel into a quote column plus a lightweight video still so you can showcase clips or analyst pull-quotes without extra tooling.',
        preview: () => import('@/components/patterns/testimonial/variants/proof-gallery/Preview'),
        code: () => import('@/components/patterns/testimonial/variants/proof-gallery/code'),
      },
      {
        id: 'capsule-quotes',
        title: 'Capsule Quotes',
        description: 'Capsule Quotes lets visitors filter testimonials by persona using capsule buttons. Ideal for platforms serving multiple verticals where relevance matters.',
        preview: () => import('@/components/patterns/testimonial/variants/capsule-quotes/Preview'),
        code: () => import('@/components/patterns/testimonial/variants/capsule-quotes/code'),
      },
    ],
  },
  {
    slug: 'sticky-sidebar-layout',
    title: 'Sticky sidebar layout',
    description: 'Docs-style shell with scroll-synced sidebar navigation and section anchors.',
variants: [
  {
    id: 'guide-anchor',
    title: 'Guide Anchor',
    description: 'Guide Anchor keeps a status-coded nav pinned beside the story so enablement readers never lose the mission, KPI context, or next steps. Use it for research docs or launch playbooks where orientation is critical.',
    preview: () => import('@/components/patterns/sticky-sidebar-layout/variants/guide-anchor/Preview'),
    code: () => import('@/components/patterns/sticky-sidebar-layout/variants/guide-anchor/code'),
  },
  {
    id: 'briefing-rail',
    title: 'Briefing Rail',
    description: 'Briefing Rail pairs a sticky timeline rail with editorial cards so exec briefs stay scannable on desktop and mobile.',
    preview: () => import('@/components/patterns/sticky-sidebar-layout/variants/briefing-rail/Preview'),
    code: () => import('@/components/patterns/sticky-sidebar-layout/variants/briefing-rail/code'),
  },
  {
    id: 'playbook-stack',
    title: 'Playbook Stack',
    description: 'Playbook Stack layers gradients, progress bars, and owner chips into the sidebar so stage owners can see momentum at a glance.',
    preview: () => import('@/components/patterns/sticky-sidebar-layout/variants/playbook-stack/Preview'),
    code: () => import('@/components/patterns/sticky-sidebar-layout/variants/playbook-stack/code'),
  },
  {
    id: 'signal-beacon',
    title: 'Signal Beacon',
    description: 'Signal Beacon combines KPI tiles, channel labels, and qualitative notes to keep telemetry synced with the narrative in one scroll.',
    preview: () => import('@/components/patterns/sticky-sidebar-layout/variants/signal-beacon/Preview'),
    code: () => import('@/components/patterns/sticky-sidebar-layout/variants/signal-beacon/code'),
  },
  {
    id: 'clarity-index',
    title: 'Clarity Index',
    description: 'Clarity Index reads like a magazine index, surfacing decisions, guardrails, and proof attachments while the story scrolls.',
    preview: () => import('@/components/patterns/sticky-sidebar-layout/variants/clarity-index/Preview'),
    code: () => import('@/components/patterns/sticky-sidebar-layout/variants/clarity-index/code'),
  },
  {
    id: 'ritual-map',
    title: 'Ritual Map',
    description: 'Ritual Map lays out multi-day rituals with sticky day markers, perfect for launch war rooms or onboarding sequences.',
    preview: () => import('@/components/patterns/sticky-sidebar-layout/variants/ritual-map/Preview'),
    code: () => import('@/components/patterns/sticky-sidebar-layout/variants/ritual-map/code'),
  },
  {
    id: 'ops-ledger',
    title: 'Ops Ledger',
    description: 'Ops Ledger makes the sidebar feel like a console, keeping budgets, vendors, and system readiness available while content scrolls.',
    preview: () => import('@/components/patterns/sticky-sidebar-layout/variants/ops-ledger/Preview'),
    code: () => import('@/components/patterns/sticky-sidebar-layout/variants/ops-ledger/code'),
  },
  {
    id: 'gradient-brief',
    title: 'Gradient Brief',
    description: 'Gradient Brief gives brand teams a vibrant tone board with tags, copy rules, and experiment callouts anchored beside the doc.',
    preview: () => import('@/components/patterns/sticky-sidebar-layout/variants/gradient-brief/Preview'),
    code: () => import('@/components/patterns/sticky-sidebar-layout/variants/gradient-brief/code'),
  },
  {
    id: 'deploy-slate',
    title: 'Deploy Slate',
    description: 'Deploy Slate treats the sticky rail as a release stage tracker so engineering, comms, and stabilization tasks stay balanced.',
    preview: () => import('@/components/patterns/sticky-sidebar-layout/variants/deploy-slate/Preview'),
    code: () => import('@/components/patterns/sticky-sidebar-layout/variants/deploy-slate/code'),
  },
  {
    id: 'scout-notes',
    title: 'Scout Notes',
    description: 'Scout Notes turns the sidebar into a research notebook, locking persona-tagged quotes and follow-ups beside the long-form writeup.',
    preview: () => import('@/components/patterns/sticky-sidebar-layout/variants/scout-notes/Preview'),
    code: () => import('@/components/patterns/sticky-sidebar-layout/variants/scout-notes/code'),
  },
],
  },
  {
    slug: 'command-palette',
    title: 'Command palette',
    description: 'Spotlight-style command launcher with fuzzy search and keyboard hints.',
variants: [
  {
    id: 'quick-trace',
    title: 'Quick Trace',
    description: 'Quick Trace marries workspace, system, and recent commands inside a cinematic gradient shell with context chips and speed keys exposed.',
    preview: () => import('@/components/patterns/command-palette/variants/quick-trace/Preview'),
    code: () => import('@/components/patterns/command-palette/variants/quick-trace/code'),
  },
  {
    id: 'orbit-lens',
    title: 'Orbit Lens',
    description: 'Orbit Lens frames navigation and action buckets with orbital pulses so teams can see live context before triggering a jump.',
    preview: () => import('@/components/patterns/command-palette/variants/orbit-lens/Preview'),
    code: () => import('@/components/patterns/command-palette/variants/orbit-lens/code'),
  },
  {
    id: 'studio-bridge',
    title: 'Studio Bridge',
    description: 'Studio Bridge leans into warm studio textures, featuring quick favorites plus template and people rails for creative teams.',
    preview: () => import('@/components/patterns/command-palette/variants/studio-bridge/Preview'),
    code: () => import('@/components/patterns/command-palette/variants/studio-bridge/code'),
  },
  {
    id: 'echo-scout',
    title: 'Echo Scout',
    description: 'Echo Scout organizes support and community rituals with queue badges and macro previews so CX agents can route work instantly.',
    preview: () => import('@/components/patterns/command-palette/variants/echo-scout/Preview'),
    code: () => import('@/components/patterns/command-palette/variants/echo-scout/code'),
  },
  {
    id: 'atlas-catalog',
    title: 'Atlas Catalog',
    description: 'Atlas Catalog mirrors an enterprise knowledge index with tag chips, doc metadata, and people routing baked into each line.',
    preview: () => import('@/components/patterns/command-palette/variants/atlas-catalog/Preview'),
    code: () => import('@/components/patterns/command-palette/variants/atlas-catalog/code'),
  },
  {
    id: 'jumpstack',
    title: 'Jumpstack',
    description: 'Jumpstack is a minimal monospaced stack of workspace hops plus live telemetry cells for operators living inside command surfaces.',
    preview: () => import('@/components/patterns/command-palette/variants/jumpstack/Preview'),
    code: () => import('@/components/patterns/command-palette/variants/jumpstack/code'),
  },
  {
    id: 'beam-console',
    title: 'Beam Console',
    description: 'Beam Console splits automation and insight panes, pairing neon chips with dense action lists for power workflows.',
    preview: () => import('@/components/patterns/command-palette/variants/beam-console/Preview'),
    code: () => import('@/components/patterns/command-palette/variants/beam-console/code'),
  },
  {
    id: 'ribbon-cues',
    title: 'Ribbon Cues',
    description: 'Ribbon Cues is a pastel-forward palette with filter ribbons and CTA chips that feel right at home in marketing and research stacks.',
    preview: () => import('@/components/patterns/command-palette/variants/ribbon-cues/Preview'),
    code: () => import('@/components/patterns/command-palette/variants/ribbon-cues/code'),
  },
  {
    id: 'ghost-menu',
    title: 'Ghost Menu',
    description: 'Ghost Menu plays into cinematic noir styling, surfacing hidden actions for advanced operators and platform owners.',
    preview: () => import('@/components/patterns/command-palette/variants/ghost-menu/Preview'),
    code: () => import('@/components/patterns/command-palette/variants/ghost-menu/code'),
  },
  {
    id: 'focus-halo',
    title: 'Focus Halo',
    description: 'Focus Halo highlights priority work with halo chips, white glass, and context-aware hints ideal for leadership rituals.',
    preview: () => import('@/components/patterns/command-palette/variants/focus-halo/Preview'),
    code: () => import('@/components/patterns/command-palette/variants/focus-halo/code'),
  },
],
  },
{
  slug: 'notification-center',
  title: 'Notification center',
  description: 'Inbox-like notification panel with grouping, filters, and unread badges.',
  variants: [
    {
      id: 'signal-outpost',
      title: 'Signal Outpost',
      description: 'Signal Outpost centralizes on-call, customer, and craft alerts with severity chips so ops leads can triage from one rail.',
      preview: () => import('@/components/patterns/notification-center/variants/signal-outpost/Preview'),
      code: () => import('@/components/patterns/notification-center/variants/signal-outpost/code'),
    },
    {
      id: 'pulse-drawer',
      title: 'Pulse Drawer',
      description: 'Pulse Drawer groups product and team signals into gradient capsules with counts and quick filters for calm monitoring.',
      preview: () => import('@/components/patterns/notification-center/variants/pulse-drawer/Preview'),
      code: () => import('@/components/patterns/notification-center/variants/pulse-drawer/code'),
    },
    {
      id: 'queue-tracker',
      title: 'Queue Tracker',
      description: 'Queue Tracker mirrors a command console with filter rails and routed task lists so escalations move fast.',
      preview: () => import('@/components/patterns/notification-center/variants/queue-tracker/Preview'),
      code: () => import('@/components/patterns/notification-center/variants/queue-tracker/code'),
    },
    {
      id: 'focus-lantern',
      title: 'Focus Lantern',
      description: 'Focus Lantern renders leadership-ready timelines where each alert carries owner context and pacing notes.',
      preview: () => import('@/components/patterns/notification-center/variants/focus-lantern/Preview'),
      code: () => import('@/components/patterns/notification-center/variants/focus-lantern/code'),
    },
    {
      id: 'horizon-feed',
      title: 'Horizon Feed',
      description: 'Horizon Feed pairs a moody gradient canvas with tag chips so social, leadership, and system updates stay distinct.',
      preview: () => import('@/components/patterns/notification-center/variants/horizon-feed/Preview'),
      code: () => import('@/components/patterns/notification-center/variants/horizon-feed/code'),
    },
    {
      id: 'ribbon-stack',
      title: 'Ribbon Stack',
      description: 'Ribbon Stack stacks numbered ribbons with owner chips, perfect for editorial recaps or customer updates.',
      preview: () => import('@/components/patterns/notification-center/variants/ribbon-stack/Preview'),
      code: () => import('@/components/patterns/notification-center/variants/ribbon-stack/code'),
    },
    {
      id: 'ops-inbox',
      title: 'Ops Inbox',
      description: 'Ops Inbox splits filters and actionable cards so incident, exec, and customer updates can be acknowledged in-line.',
      preview: () => import('@/components/patterns/notification-center/variants/ops-inbox/Preview'),
      code: () => import('@/components/patterns/notification-center/variants/ops-inbox/code'),
    },
    {
      id: 'drift-watcher',
      title: 'Drift Watcher',
      description: 'Drift Watcher is a three-card grid with emoji anchors and CTA links for high-signal wins or risks.',
      preview: () => import('@/components/patterns/notification-center/variants/drift-watcher/Preview'),
      code: () => import('@/components/patterns/notification-center/variants/drift-watcher/code'),
    },
    {
      id: 'anchor-recap',
      title: 'Anchor Recap',
      description: 'Anchor Recap leans into soft neutrals, pairing meta chips with action pills for briefing-ready summaries.',
      preview: () => import('@/components/patterns/notification-center/variants/anchor-recap/Preview'),
      code: () => import('@/components/patterns/notification-center/variants/anchor-recap/code'),
    },
    {
      id: 'beacon-brief',
      title: 'Beacon Brief',
      description: 'Beacon Brief surfaces multiple beacons with ETA badges so teams can claim or delegate work instantly.',
      preview: () => import('@/components/patterns/notification-center/variants/beacon-brief/Preview'),
      code: () => import('@/components/patterns/notification-center/variants/beacon-brief/code'),
    },
  ],
},
{
  slug: 'multi-step-form',
  title: 'Multi-step form wizard',
  description: 'Progressive disclosure form with validation, progress bar, and review screen.',
  variants: [
    {
      id: 'runway-briefing',
      title: 'Runway Briefing',
      description: 'Runway Briefing combines a dark mission-control shell with severity chips and progress tracking so launch ops can log every decision.',
      preview: () => import('@/components/patterns/multi-step-form/variants/runway-briefing/Preview'),
      code: () => import('@/components/patterns/multi-step-form/variants/runway-briefing/code'),
    },
    {
      id: 'cadence-ladder',
      title: 'Cadence Ladder',
      description: 'Cadence Ladder organizes onboarding cadence questions beside a pill stepper, ideal for training teams capturing meeting rituals.',
      preview: () => import('@/components/patterns/multi-step-form/variants/cadence-ladder/Preview'),
      code: () => import('@/components/patterns/multi-step-form/variants/cadence-ladder/code'),
    },
    {
      id: 'ritual-passport',
      title: 'Ritual Passport',
      description: 'Ritual Passport uses warm editorial cards plus participant chips to document cross-team ceremonies and artefacts.',
      preview: () => import('@/components/patterns/multi-step-form/variants/ritual-passport/Preview'),
      code: () => import('@/components/patterns/multi-step-form/variants/ritual-passport/code'),
    },
    {
      id: 'ops-handshake',
      title: 'Ops Handshake',
      description: 'Ops Handshake mirrors an incident console with checklist cards and system owner inputs for secure handoffs.',
      preview: () => import('@/components/patterns/multi-step-form/variants/ops-handshake/Preview'),
      code: () => import('@/components/patterns/multi-step-form/variants/ops-handshake/code'),
    },
    {
      id: 'atlas-intake',
      title: 'Atlas Intake',
      description: 'Atlas Intake keeps a compact rail of numbered steps next to workflow fields so CS teams can capture volume and blockers quickly.',
      preview: () => import('@/components/patterns/multi-step-form/variants/atlas-intake/Preview'),
      code: () => import('@/components/patterns/multi-step-form/variants/atlas-intake/code'),
    },
    {
      id: 'halo-transfer',
      title: 'Halo Transfer',
      description: 'Halo Transfer is a gradient-forward asset handoff wizard with attachment cards and approvals for brand studios.',
      preview: () => import('@/components/patterns/multi-step-form/variants/halo-transfer/Preview'),
      code: () => import('@/components/patterns/multi-step-form/variants/halo-transfer/code'),
    },
    {
      id: 'drift-survey',
      title: 'Drift Survey',
      description: 'Drift Survey captures post-step sentiment with inline scoring chips and notes to keep rituals calibrated.',
      preview: () => import('@/components/patterns/multi-step-form/variants/drift-survey/Preview'),
      code: () => import('@/components/patterns/multi-step-form/variants/drift-survey/code'),
    },
    {
      id: 'summit-planner',
      title: 'Summit Planner',
      description: 'Summit Planner pairs step chips with agenda drafts so event teams can map sessions, owners, and outputs in one pass.',
      preview: () => import('@/components/patterns/multi-step-form/variants/summit-planner/Preview'),
      code: () => import('@/components/patterns/multi-step-form/variants/summit-planner/code'),
    },
    {
      id: 'scout-enroll',
      title: 'Scout Enroll',
      description: 'Scout Enroll is a calm intake card for pilot programs, featuring milestone pills and success metrics.',
      preview: () => import('@/components/patterns/multi-step-form/variants/scout-enroll/Preview'),
      code: () => import('@/components/patterns/multi-step-form/variants/scout-enroll/code'),
    },
    {
      id: 'orbit-checkpoint',
      title: 'Orbit Checkpoint',
      description: 'Orbit Checkpoint is a cinematic multi-orbit tracker with phase map sidebar for exec-ready updates.',
      preview: () => import('@/components/patterns/multi-step-form/variants/orbit-checkpoint/Preview'),
      code: () => import('@/components/patterns/multi-step-form/variants/orbit-checkpoint/code'),
    },
  ],
},
  {
    slug: 'onboarding-checklist',
    title: 'Onboarding checklist',
    description: 'Gamified checklist with progress tracking and contextual help drawers.',
    variants: [
      {
        id: 'trailhead-compass',
        title: 'Trailhead Compass',
        description: 'Trailhead Compass walks new hires through narrative checkpoints, spotlighting progress, mentors, and success metrics on one command card.',
        preview: () => import('@/components/patterns/onboarding-checklist/variants/trailhead-compass/Preview'),
        code: () => import('@/components/patterns/onboarding-checklist/variants/trailhead-compass/code'),
      },
      {
        id: 'ritual-dossier',
        title: 'Ritual Dossier',
        description: 'Ritual Dossier pairs checklist ladders with resource drawers and celebratory states so onboarding feels like a curated dossier instead of a dry task list.',
        preview: () => import('@/components/patterns/onboarding-checklist/variants/ritual-dossier/Preview'),
        code: () => import('@/components/patterns/onboarding-checklist/variants/ritual-dossier/code'),
      },
      {
        id: 'signal-handoff',
        title: 'Signal Handoff',
        description: 'Signal Handoff stages each task with source signals, buddy owners, and dependency badges, ideal for cross-functional onboarding where timing matters.',
        preview: () => import('@/components/patterns/onboarding-checklist/variants/signal-handoff/Preview'),
        code: () => import('@/components/patterns/onboarding-checklist/variants/signal-handoff/code'),
      },
      {
        id: 'cadence-map',
        title: 'Cadence Map',
        description: 'Cadence Map visualizes orientation, enablement, and activation tranches with progress chips, keeping cohorts aware of what unlocks next.',
        preview: () => import('@/components/patterns/onboarding-checklist/variants/cadence-map/Preview'),
        code: () => import('@/components/patterns/onboarding-checklist/variants/cadence-map/code'),
      },
      {
        id: 'anchor-track',
        title: 'Anchor Track',
        description: 'Anchor Track blends focused tasks with skill anchors, buddy notes, and recap cards so managers can review momentum quickly.',
        preview: () => import('@/components/patterns/onboarding-checklist/variants/anchor-track/Preview'),
        code: () => import('@/components/patterns/onboarding-checklist/variants/anchor-track/code'),
      },
      {
        id: 'scout-playbook',
        title: 'Scout Playbook',
        description: 'Scout Playbook frames onboarding like a field mission: mission brief, asset list, scorecard, and checklist stay visible in one responsive canvas.',
        preview: () => import('@/components/patterns/onboarding-checklist/variants/scout-playbook/Preview'),
        code: () => import('@/components/patterns/onboarding-checklist/variants/scout-playbook/code'),
      },
      {
        id: 'pulse-ladder',
        title: 'Pulse Ladder',
        description: 'Pulse Ladder mixes heartbeat metrics, blockers, and dependency cues so program leads can unblock onboarding tasks before they stall.',
        preview: () => import('@/components/patterns/onboarding-checklist/variants/pulse-ladder/Preview'),
        code: () => import('@/components/patterns/onboarding-checklist/variants/pulse-ladder/code'),
      },
      {
        id: 'orbit-binder',
        title: 'Orbit Binder',
        description: 'Orbit Binder uses concentric progress rings, training tracks, and resource drawers to keep distributed onboarding organized.',
        preview: () => import('@/components/patterns/onboarding-checklist/variants/orbit-binder/Preview'),
        code: () => import('@/components/patterns/onboarding-checklist/variants/orbit-binder/code'),
      },
      {
        id: 'ops-baton',
        title: 'Ops Baton',
        description: 'Ops Baton highlights owner baton-passes, due dates, and checklist deltas so operations teams can audit onboarding at a glance.',
        preview: () => import('@/components/patterns/onboarding-checklist/variants/ops-baton/Preview'),
        code: () => import('@/components/patterns/onboarding-checklist/variants/ops-baton/code'),
      },
      {
        id: 'summit-pass',
        title: 'Summit Pass',
        description: 'Summit Pass feels like a summit logbook—stage badges, field kits, and recap moments turn progress into an experiential storyline.',
        preview: () => import('@/components/patterns/onboarding-checklist/variants/summit-pass/Preview'),
        code: () => import('@/components/patterns/onboarding-checklist/variants/summit-pass/code'),
      },
    ],
  },
  {
    slug: 'feature-comparison-table',
    title: 'Feature comparison table',
    description: 'Responsive comparison matrix with highlights and tooltip callouts.',
    variants: [createComingSoonVariant()],
  },
  {
    slug: 'timeline-activity-feed',
    title: 'Timeline activity feed',
    description: 'Chronological feed of events with avatars, tags, and lazy loading.',
    variants: [createComingSoonVariant()],
  },
  {
    slug: 'search-autocomplete',
    title: 'Search autocomplete',
    description: 'Typeahead command bar with grouped results and keyboard navigation.',
    variants: [createComingSoonVariant()],
  },
  {
    slug: 'team-directory',
    title: 'Team directory grid',
    description: 'Filterable directory with role badges, social links, and modal bios.',
    variants: [createComingSoonVariant()],
  },
  {
    slug: 'billing-portal',
    title: 'Billing portal summary',
    description: 'Subscription overview with plan selector, invoices, and payment methods.',
    variants: [createComingSoonVariant()],
  },
  {
    slug: 'dashboard-filter-bar',
    title: 'Dashboard filter bar',
    description: 'Responsive filter controls with saved views, chips, and reset states.',
    variants: [createComingSoonVariant()],
  },
  {
    slug: 'content-split-cta',
    title: 'Content split CTA',
    description: 'Two-column content block with narrative copy and emphasized CTA card.',
    variants: [createComingSoonVariant()],
  },
];

export function getPatternBySlug(slug: string) {
  return patternRegistry.find((pattern) => pattern.slug === slug);
}
