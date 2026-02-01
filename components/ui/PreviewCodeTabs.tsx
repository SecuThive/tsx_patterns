'use client';

import { useEffect, useMemo, useState } from 'react';

import type { CodeFile } from '@/lib/patterns';
import { cn } from '@/lib/utils';

export type PreviewCodeTabsProps = {
  preview: React.ReactNode;
  files: readonly CodeFile[];
  variantLabel?: string;
};

type ActiveTab = 'preview' | 'code';

type CopyState = 'idle' | 'copied' | 'error';

export function PreviewCodeTabs({ preview, files, variantLabel }: PreviewCodeTabsProps) {
  const [activeTab, setActiveTab] = useState<ActiveTab>('preview');
  const [activeFile, setActiveFile] = useState(files[0]?.label ?? '');
  const [copyState, setCopyState] = useState<CopyState>('idle');

  useEffect(() => {
    setActiveFile(files[0]?.label ?? '');
  }, [files]);

  useEffect(() => {
    if (copyState !== 'copied') {
      return;
    }
    const timeout = setTimeout(() => setCopyState('idle'), 1600);
    return () => clearTimeout(timeout);
  }, [copyState]);

  const activeSnippet = useMemo(() => files.find((file) => file.label === activeFile), [files, activeFile]);

  async function handleCopy() {
    if (!activeSnippet) {
      return;
    }

    if (typeof navigator === 'undefined' || !navigator.clipboard) {
      setCopyState('error');
      return;
    }

    try {
      await navigator.clipboard.writeText(activeSnippet.code);
      setCopyState('copied');
    } catch {
      setCopyState('error');
    }
  }

  return (
    <section className="rounded-3xl border border-white/10 bg-black/40 p-6">
      <div className="flex flex-col gap-3">
        {variantLabel ? (
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">{variantLabel}</p>
        ) : null}
        <div className="flex gap-2">
          {(['preview', 'code'] as ActiveTab[]).map((tab) => (
            <button
              key={tab}
              type="button"
              className={cn(
                'rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-400 dark:focus-visible:outline-white/70',
                activeTab === tab
                  ? 'border-ink-900 bg-ink-900 text-white shadow-[0_18px_45px_rgba(15,23,42,0.35)] dark:border-transparent dark:bg-white dark:text-ink-900'
                  : 'border-ink-200 bg-white text-ink-500 hover:border-ink-400 hover:text-ink-900 dark:border-white/20 dark:bg-transparent dark:text-white/70 dark:hover:text-white'
              )}
              onClick={() => setActiveTab(tab)}
              aria-pressed={activeTab === tab}
            >
              {tab === 'preview' ? 'Preview' : 'Code'}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'preview' ? (
        <div className="mt-6 rounded-2xl border border-white/5 bg-gradient-to-br from-white/5 to-transparent p-6">{preview}</div>
      ) : (
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {files.map((file) => (
                <button
                  key={file.label}
                  type="button"
                  className={cn(
                    'rounded-lg border border-white/10 px-3 py-1 text-xs font-medium text-white/70',
                    activeFile === file.label && 'border-white/40 bg-white/10 text-white'
                  )}
                  onClick={() => setActiveFile(file.label)}
                  aria-pressed={activeFile === file.label}
                >
                  {file.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="rounded-full border border-white/20 px-3 py-1 text-xs font-semibold text-white/70 transition hover:border-white/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              onClick={handleCopy}
              disabled={!activeSnippet}
            >
              {copyState === 'copied' ? 'Copied' : copyState === 'error' ? 'Copy failed' : 'Copy code'}
            </button>
          </div>
          <pre className="overflow-auto rounded-2xl border border-white/10 bg-ink-900/70 p-4 text-xs text-white" aria-live="polite">
            <code>{activeSnippet?.code ?? '// No code snippet selected.'}</code>
          </pre>
        </div>
      )}
    </section>
  );
}
