'use client';

import * as React from 'react';

import { cn } from '@/lib/utils';

const variantStyles = {
  primary: 'bg-white text-ink-900 hover:bg-slate-200',
  secondary: 'bg-transparent border border-white/30 text-white hover:border-white/60',
  ghost: 'text-white/70 hover:text-white'
} as const;

type ButtonVariant = keyof typeof variantStyles;

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  isLoading?: boolean;
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = 'primary', isLoading = false, children, disabled, ...props },
  ref
) {
  return (
    <button
      ref={ref}
      className={cn(
        'relative inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 disabled:cursor-not-allowed disabled:opacity-60',
        variantStyles[variant],
        className
      )}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      {...props}
    >
      <span className={cn('transition-opacity', isLoading && 'opacity-0')}>{children}</span>
      {isLoading && (
        <span className="absolute inset-0 flex items-center justify-center text-xs uppercase tracking-[0.4em]">
          ...
        </span>
      )}
    </button>
  );
});
