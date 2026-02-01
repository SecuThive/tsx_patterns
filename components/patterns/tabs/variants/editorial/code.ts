import { type CodeFile } from '@/lib/patterns';

export const files: readonly CodeFile[] = [
  {
    label: 'EditorialTabsPreview.tsx',
    language: 'tsx',
    code: String.raw`'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import { Button } from '@/components/ui/Button';

const tabDefinitions = [
  {
    id: 'overview',
    label: 'Overview',
    title: 'Reuse a single pattern across the entire org',
    summary: 'Preview/Code tabs let designers and engineers verify the interaction before copying any snippet.',
    action: 'Open design brief',
    meta: 'UX · DX'
  },
  {
    id: 'api',
    label: 'API',
    title: 'Keep server state in sync with your tabs',
    summary: 'Each pattern remains stable with React Query, RSC, or any data layer you already use.',
    action: 'Review data layer',
    meta: 'Data Sync'
  },
  {
    id: 'accessibility',
    label: 'A11y',
    title: 'Accessibility-first defaults',
    summary: 'Keyboard focus, aria attributes, and contrast-friendly motion come built in.',
    action: 'Open checklist',
    meta: 'a11y'
  }
] as const;

export function EditorialTabsPreview() {
  const [activeTab, setActiveTab] = useState<string>(tabDefinitions[0].id);
  const active = tabDefinitions.find((tab) => tab.id === activeTab)!;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {tabDefinitions.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className="relative overflow-hidden rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-white/70 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            aria-pressed={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="relative z-10">{tab.label}</span>
            {activeTab === tab.id && (
              <motion.span
                layoutId="tab-pill"
                className="absolute inset-0 bg-white/15"
                transition={{ type: 'spring', bounce: 0.25, duration: 0.4 }}
              />
            )}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2 }}
          className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-6 shadow-glow"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">{active.meta}</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">{active.title}</h3>
          <p className="mt-3 text-sm text-white/70">{active.summary}</p>
          <Button className="mt-5" variant="secondary">{active.action}</Button>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default EditorialTabsPreview;
`
  }
] as const;
