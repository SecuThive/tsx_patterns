'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { type ReactNode, createContext, useCallback, useContext, useId, useMemo, useState } from 'react';

import { cn } from '@/lib/utils';

type AccordionType = 'single' | 'multiple';

type AccordionProps = {
  type?: AccordionType;
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[] | undefined) => void;
  collapsible?: boolean;
  className?: string;
  children: ReactNode;
};

type AccordionContextValue = {
  type: AccordionType;
  openItems: string[];
  toggleItem: (value: string) => void;
};

type AccordionItemContextValue = {
  value: string;
  isOpen: boolean;
  disabled: boolean;
  triggerId: string;
  contentId: string;
  toggle: () => void;
};

const AccordionContext = createContext<AccordionContextValue | null>(null);
const AccordionItemContext = createContext<AccordionItemContextValue | null>(null);

function useAccordionContext(component: string) {
  const ctx = useContext(AccordionContext);
  if (!ctx) {
    throw new Error(`${component} must be used within <Accordion>`);
  }
  return ctx;
}

function useAccordionItemContext(component: string) {
  const ctx = useContext(AccordionItemContext);
  if (!ctx) {
    throw new Error(`${component} must be used within <Accordion.Item>`);
  }
  return ctx;
}

const toArray = (value?: string | string[]) => {
  if (value === undefined || value === null) {
    return [];
  }
  return Array.isArray(value) ? value : value ? [value] : [];
};

export function Accordion({
  type = 'single',
  defaultValue,
  onValueChange,
  collapsible = true,
  className,
  children,
}: AccordionProps) {
  const [openItems, setOpenItems] = useState<string[]>(() => toArray(defaultValue));

  const toggleItem = useCallback(
    (itemValue: string) => {
      setOpenItems((prev) => {
        const isOpen = prev.includes(itemValue);
        let next = prev;

        if (type === 'single') {
          if (isOpen) {
            next = collapsible ? [] : prev;
          } else {
            next = [itemValue];
          }
        } else {
          next = isOpen ? prev.filter((value) => value !== itemValue) : [...prev, itemValue];
        }

        if (next !== prev) {
          if (type === 'single') {
            onValueChange?.(next[0]);
          } else {
            onValueChange?.(next);
          }
        }

        return next;
      });
    },
    [collapsible, onValueChange, type]
  );

  const contextValue = useMemo<AccordionContextValue>(
    () => ({ type, openItems, toggleItem }),
    [openItems, toggleItem, type]
  );

  return (
    <AccordionContext.Provider value={contextValue}>
      <div className={cn('divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/5', className)}>{children}</div>
    </AccordionContext.Provider>
  );
}

type AccordionItemProps = {
  value: string;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
};

export function AccordionItem({ value, disabled = false, className, children }: AccordionItemProps) {
  const { openItems, toggleItem } = useAccordionContext('Accordion.Item');
  const isOpen = openItems.includes(value);
  const reactId = useId();
  const triggerId = `accordion-trigger-${reactId}`;
  const contentId = `accordion-content-${reactId}`;

  const itemValue = useMemo<AccordionItemContextValue>(
    () => ({
      value,
      isOpen,
      disabled,
      triggerId,
      contentId,
      toggle: () => {
        if (!disabled) {
          toggleItem(value);
        }
      },
    }),
    [contentId, disabled, isOpen, toggleItem, triggerId, value]
  );

  return (
    <AccordionItemContext.Provider value={itemValue}>
      <section
        className={cn('border-white/10 bg-transparent px-4 py-2 first:rounded-t-2xl last:rounded-b-2xl', className)}
        data-state={isOpen ? 'open' : 'collapsed'}
      >
        {children}
      </section>
    </AccordionItemContext.Provider>
  );
}

type AccordionTriggerProps = {
  className?: string;
  children: ReactNode;
};

export function AccordionTrigger({ className, children }: AccordionTriggerProps) {
  const { isOpen, disabled, triggerId, contentId, toggle } = useAccordionItemContext('Accordion.Trigger');

  return (
    <button
      id={triggerId}
      type="button"
      className={cn(
        'flex w-full items-center justify-between gap-4 rounded-xl px-3 py-2 text-left text-sm font-semibold text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 disabled:opacity-60',
        className
      )}
      aria-expanded={isOpen}
      aria-controls={contentId}
      onClick={toggle}
      disabled={disabled}
    >
      <span>{children}</span>
      <svg
        className={cn('h-4 w-4 text-white/70 transition-transform duration-200', isOpen && 'rotate-180')}
        viewBox="0 0 24 24"
        role="presentation"
        aria-hidden="true"
      >
        <path
          d="M6 9l6 6 6-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

type AccordionContentProps = {
  className?: string;
  children: ReactNode;
};

export function AccordionContent({ className, children }: AccordionContentProps) {
  const { isOpen, contentId, triggerId } = useAccordionItemContext('Accordion.Content');

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          key="content"
          id={contentId}
          role="region"
          aria-labelledby={triggerId}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="overflow-hidden"
        >
          <div className={cn('px-3 pb-4 text-sm text-white/80', className)}>{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
