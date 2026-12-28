import { cn } from '../lib/utils';

interface SuperstashLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: 'w-7 h-7',
  md: 'w-8 h-8',
  lg: 'w-11 h-11',
};

/**
 * Official Superstash logo component.
 * Renders the unmodified supplied brand emblem preserving its original proportions and colors.
 */
export function SuperstashLogo({
  size = 'md',
  showWordmark = true,
  className,
}: SuperstashLogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <span
        className={cn(
          'relative shrink-0 overflow-hidden rounded-full bg-black ring-1 ring-white/15',
          SIZE_MAP[size]
        )}
      >
        <img
          src="/assets/superstash-logo.jpg"
          alt="Superstash logo"
          className="h-full w-full object-contain"
          draggable={false}
        />
      </span>
      {showWordmark && (
        <span
          className={cn(
            'font-[var(--font-display)] font-bold tracking-[-0.04em] text-[#F5F5F0]',
            size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-base' : 'text-[19px]'
          )}
        >
          superstash<span className="text-[#C6FF35]">.</span>
        </span>
      )}
    </span>
  );
}
