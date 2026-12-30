import type { ReactNode } from 'react';
import { cn } from '../lib/utils';

interface KbdProps {
  children: ReactNode;
  className?: string;
}

/**
 * Minimal Nothing OS-inspired keyboard shortcut keycap.
 */
export function Kbd({ children, className }: KbdProps) {
  return (
    <kbd
      className={cn(
        'font-nothing inline-flex min-w-[22px] items-center justify-center rounded-md border border-white/[0.12] bg-white/[0.05] px-1.5 py-0.5 text-[10px] leading-none text-[#A1A1A6]',
        className
      )}
    >
      {children}
    </kbd>
  );
}
