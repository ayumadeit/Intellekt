import type { ReactNode } from 'react';
import { cn } from '../lib/utils';

interface EmptyStateProps {
  eyebrow?: string;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

/**
 * Reusable empty-state surface styled in the Liquid Glass × Nothing OS system.
 */
export function EmptyState({
  eyebrow = '0 ITEMS',
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'liquid-glass-subtle flex flex-col items-center justify-center rounded-[28px] px-6 py-16 text-center sm:py-20',
        className
      )}
    >
      <span className="font-nothing mb-3 rounded-full border border-white/[0.12] px-3 py-1 text-[10px] uppercase text-[#C6FF35]">
        {eyebrow}
      </span>
      <h3 className="font-[var(--font-display)] text-xl font-semibold tracking-[-0.02em] text-[#F5F5F0]">
        {title}
      </h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-[#929292]">
        {description}
      </p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
