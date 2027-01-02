import { cn } from '../lib/utils';

interface LoadingSpinnerProps {
  label?: string;
  className?: string;
}

/**
 * Minimal Nothing OS-inspired three-dot loading pulse indicator.
 */
export function LoadingSpinner({ label = 'LOADING', className }: LoadingSpinnerProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn('inline-flex items-center gap-2.5', className)}
    >
      <span className="flex items-center gap-1">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#C6FF35]" />
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#C6FF35] [animation-delay:150ms]" />
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#C6FF35] [animation-delay:300ms]" />
      </span>
      <span className="font-nothing text-[10px] uppercase text-[#8E8E93]">{label}</span>
    </div>
  );
}
