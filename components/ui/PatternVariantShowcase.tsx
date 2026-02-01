'use client';

import { type ReactNode, useEffect, useMemo, useState } from 'react';

import type { CodeFile } from '@/lib/patterns';
import { cn } from '@/lib/utils';

import { PreviewCodeTabs } from './PreviewCodeTabs';

function summarizeText(text: string, limit = 120) {
  const normalized = text?.replace(/\s+/g, ' ').trim() ?? '';
  if (!normalized) {
    return 'Description coming soon.';
  }
  return normalized.length > limit ? `${normalized.slice(0, limit - 1)}…` : normalized;
}

type VariantView = {
  id: string;
  title: string;
  description: string;
  preview: ReactNode;
  files: readonly CodeFile[];
};

type PatternVariantShowcaseProps = {
  variants: readonly VariantView[];
  patternLabel?: string;
};

export function PatternVariantShowcase({ variants, patternLabel }: PatternVariantShowcaseProps) {
  const [activeId, setActiveId] = useState(variants[0]?.id ?? '');

  useEffect(() => {
    setActiveId((current) => {
      if (variants.some((variant) => variant.id === current)) {
        return current;
      }
      return variants[0]?.id ?? '';
    });
  }, [variants]);

  const activeVariant = useMemo(() => variants.find((variant) => variant.id === activeId) ?? variants[0], [variants, activeId]);
  const variantCount = variants.length;

  if (!activeVariant) {
    return (
      <div className="rounded-3xl border border-white/10 bg-black/40 p-6 text-sm text-white/70">
        No variants available yet. Please add entries to patternRegistry.
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(240px,320px)] lg:items-start">
      <div className="min-w-0 space-y-4 lg:sticky lg:top-6">
        <PreviewCodeTabs preview={activeVariant.preview} files={activeVariant.files} variantLabel={activeVariant.title} />
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <p className="text-[10px] uppercase tracking-[0.35em] text-white/50">Design notes</p>
          <p className="mt-3 text-sm text-white/80">{activeVariant.description}</p>
        </div>
      </div>

      <aside className="rounded-3xl border border-white/10 bg-white/5 p-4 lg:max-h-[calc(100vh-160px)] lg:overflow-y-auto">
        <div className="space-y-4">
          {patternLabel ? (
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-white/50">Pattern</p>
              <p className="mt-1 text-sm font-semibold text-white">{patternLabel}</p>
              <p className="text-xs text-white/60">{variantCount} design {variantCount === 1 ? 'variation' : 'variations'}</p>
            </div>
          ) : null}

          <div className="flex snap-x gap-3 overflow-x-auto pb-2 lg:flex-col lg:gap-2 lg:overflow-visible lg:pb-0">
            {variants.map((variant) => (
              <button
                key={variant.id}
                type="button"
                className={cn(
                  'min-w-[220px] snap-center rounded-2xl border border-white/10 p-4 text-left transition hover:border-white/40 lg:min-w-0',
                  activeVariant.id === variant.id && 'border-white/40 bg-white/10'
                )}
                onClick={() => setActiveId(variant.id)}
                aria-pressed={activeVariant.id === variant.id}
              >
                <p className="text-[10px] uppercase tracking-[0.4em] text-white/50">Variant</p>
                <p className="mt-2 text-sm font-semibold text-white">{variant.title}</p>
                <p className="mt-1 text-xs text-white/70">{summarizeText(variant.description, 120)}</p>
              </button>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}

