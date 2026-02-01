'use client';

export default function ComingSoonPreview() {
  return (
    <div className="space-y-5 rounded-2xl border border-white/10 bg-white/5 p-6 text-white">
      <p className="text-xs uppercase tracking-[0.35em] text-white/50">Work in progress</p>
      <h3 className="text-2xl font-semibold">This pattern is being documented</h3>
      <p className="text-sm text-white/70">
        We prioritize real-world usage notes over filler content. The full Preview/Code experience for this pattern will land soon.
        Subscribe to the changelog or check back after the next release.
      </p>
      <ul className="space-y-1 text-xs text-white/60">
        <li>• Interaction demo coming soon</li>
        <li>• Production-ready snippet and props table</li>
        <li>• Accessibility checklist</li>
      </ul>
    </div>
  );
}
