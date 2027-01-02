import { cn } from '../lib/utils';

interface ProviderBadgeProps {
  label: string;
  isDemo?: boolean;
  className?: string;
}

/**
 * Compact badge indicating an asset's origin provider or demo status.
 */
export function ProviderBadge({ label, isDemo = false, className }: ProviderBadgeProps) {
  return (
    <span
      className={cn(
        'font-nothing inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[9.5px] uppercase',
        isDemo
          ? 'border-[#C6FF35]/40 bg-[#C6FF35]/10 text-[#C6FF35]'
          : 'border-white/[0.12] bg-white/[0.05] text-[#F5F5F0]/85',
        className
      )}
    >
      {label}
    </span>
  );
}
