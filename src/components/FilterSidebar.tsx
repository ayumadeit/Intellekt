import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, COLOR_PALETTE } from '../data/categories';
import { PROVIDER_CATALOG } from '../lib/providers';
import type {
  AssetType,
  LicenseType,
  Orientation,
  ProviderId,
  ResolutionTier,
  SearchFilters,
  SortOption,
} from '../types/asset';
import { cn } from '../lib/utils';

interface FilterSidebarProps {
  filters: SearchFilters;
  onChange: <K extends keyof SearchFilters>(key: K, value: SearchFilters[K]) => void;
  onReset: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

const ORIENTATIONS: { value: Orientation | 'all'; label: string }[] = [
  { value: 'all', label: 'Any' },
  { value: 'landscape', label: 'Landscape' },
  { value: 'portrait', label: 'Portrait' },
  { value: 'square', label: 'Square' },
];

const RESOLUTIONS: { value: ResolutionTier | 'all'; label: string }[] = [
  { value: 'all', label: 'Any' },
  { value: 'HD', label: 'HD' },
  { value: 'Full HD', label: 'Full HD' },
  { value: '2K', label: '2K' },
  { value: '4K', label: '4K' },
];

const LICENSES: { value: LicenseType | 'all'; label: string }[] = [
  { value: 'all', label: 'All licenses' },
  { value: 'free-commercial', label: 'Free commercial use' },
  { value: 'attribution', label: 'Attribution required' },
  { value: 'personal', label: 'Personal use' },
  { value: 'editorial', label: 'Editorial / Brand ref' },
];

const SORTS: { value: SortOption; label: string }[] = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'popular', label: 'Popularity' },
  { value: 'recent', label: 'Recently added' },
];

function FilterContent({
  filters,
  onChange,
  onReset,
}: Pick<FilterSidebarProps, 'filters' | 'onChange' | 'onReset'>) {
  const hasActiveFilters =
    filters.type !== 'all' ||
    filters.orientation !== 'all' ||
    filters.resolution !== 'all' ||
    filters.color !== null ||
    filters.license !== 'all' ||
    filters.provider !== 'all';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/[0.1] pb-3">
        <span className="inline-flex items-center gap-2 font-[var(--font-dot)] text-[11px] uppercase tracking-[0.12em] text-[#F5F5F0]">
          <SlidersHorizontal className="h-3.5 w-3.5 text-[#C6FF35]" />
          Filters
        </span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium text-[#929292] hover:text-[#C6FF35]"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        )}
      </div>

      {/* Sort */}
      <div>
        <h4 className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#929292]">
          Sort by
        </h4>
        <div className="grid grid-cols-3 gap-1.5">
          {SORTS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange('sort', opt.value)}
              className={cn(
                'cursor-pointer rounded-lg border px-2 py-1.5 text-[11px] font-medium transition-colors',
                filters.sort === opt.value
                  ? 'border-[#C6FF35] bg-[#C6FF35] text-[#080808]'
                  : 'border-white/[0.1] bg-[#111111] text-[#929292] hover:text-[#F5F5F0]'
              )}
            >
              {opt.label.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Asset Type */}
      <div>
        <h4 className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#929292]">
          Asset type
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = filters.type === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onChange('type', cat.id as AssetType)}
                className={cn(
                  'cursor-pointer rounded-full border px-3 py-1 text-[12px] font-medium transition-colors',
                  active
                    ? 'border-[#C6FF35] bg-[#C6FF35] text-[#080808]'
                    : 'border-white/[0.1] bg-[#111111] text-[#929292] hover:border-white/25 hover:text-[#F5F5F0]'
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Orientation */}
      <div>
        <h4 className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#929292]">
          Orientation
        </h4>
        <div className="grid grid-cols-2 gap-1.5">
          {ORIENTATIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange('orientation', opt.value)}
              className={cn(
                'cursor-pointer rounded-lg border px-2.5 py-1.5 text-left text-[12px] font-medium transition-colors',
                filters.orientation === opt.value
                  ? 'border-[#C6FF35] bg-[#C6FF35]/15 text-[#C6FF35]'
                  : 'border-white/[0.1] bg-[#111111] text-[#929292] hover:text-[#F5F5F0]'
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Resolution */}
      <div>
        <h4 className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#929292]">
          Resolution
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {RESOLUTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange('resolution', opt.value)}
              className={cn(
                'font-[var(--font-dot)] cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] transition-colors',
                filters.resolution === opt.value
                  ? 'border-[#C6FF35] bg-[#C6FF35] text-[#080808]'
                  : 'border-white/[0.1] bg-[#111111] text-[#929292] hover:text-[#F5F5F0]'
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Color Palette */}
      <div>
        <div className="mb-2.5 flex items-center justify-between">
          <h4 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#929292]">
            Color palette
          </h4>
          {filters.color && (
            <button
              type="button"
              onClick={() => onChange('color', null)}
              className="cursor-pointer text-[10px] text-[#C6FF35] hover:underline"
            >
              Clear
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {COLOR_PALETTE.map((swatch) => {
            const selected = filters.color?.toLowerCase() === swatch.hex.toLowerCase();
            return (
              <button
                key={swatch.hex}
                type="button"
                title={swatch.name}
                aria-label={`Filter by ${swatch.name}`}
                onClick={() => onChange('color', selected ? null : swatch.hex)}
                className={cn(
                  'h-7 w-7 cursor-pointer rounded-full border transition-transform hover:scale-110',
                  selected
                    ? 'ring-2 ring-[#C6FF35] ring-offset-2 ring-offset-[#080808] border-white/40'
                    : 'border-white/20'
                )}
                style={{ backgroundColor: swatch.hex }}
              />
            );
          })}
        </div>
      </div>

      {/* License */}
      <div>
        <h4 className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#929292]">
          License
        </h4>
        <div className="space-y-1.5">
          {LICENSES.map((lic) => (
            <button
              key={lic.value}
              type="button"
              onClick={() => onChange('license', lic.value)}
              className={cn(
                'flex w-full cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-left text-[12px] transition-colors',
                filters.license === lic.value
                  ? 'border-[#C6FF35] bg-[#C6FF35]/10 text-[#F5F5F0]'
                  : 'border-white/[0.08] bg-[#111111] text-[#929292] hover:border-white/20 hover:text-[#F5F5F0]'
              )}
            >
              <span>{lic.label}</span>
              <span
                className={cn(
                  'h-2 w-2 rounded-full',
                  filters.license === lic.value ? 'bg-[#C6FF35]' : 'bg-white/15'
                )}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Sources / Providers */}
      <div>
        <h4 className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#929292]">
          Source provider
        </h4>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => onChange('provider', 'all')}
            className={cn(
              'flex w-full cursor-pointer items-center justify-between rounded-lg border px-3 py-1.5 text-left text-[12px] transition-colors',
              filters.provider === 'all'
                ? 'border-[#C6FF35] bg-[#C6FF35]/10 text-[#F5F5F0]'
                : 'border-white/[0.08] bg-[#111111] text-[#929292] hover:text-[#F5F5F0]'
            )}
          >
            <span>All sources</span>
            <span className="font-[var(--font-dot)] text-[9px] text-[#929292]">ALL</span>
          </button>
          {PROVIDER_CATALOG.map((provider) => (
            <button
              key={provider.id}
              type="button"
              onClick={() => onChange('provider', provider.id as ProviderId)}
              className={cn(
                'flex w-full cursor-pointer items-center justify-between rounded-lg border px-3 py-1.5 text-left text-[12px] transition-colors',
                filters.provider === provider.id
                  ? 'border-[#C6FF35] bg-[#C6FF35]/10 text-[#F5F5F0]'
                  : 'border-white/[0.08] bg-[#111111] text-[#929292] hover:text-[#F5F5F0]'
              )}
            >
              <span className="truncate">{provider.name}</span>
              <span
                className={cn(
                  'font-[var(--font-dot)] rounded px-1.5 py-0.5 text-[9px] uppercase',
                  provider.status === 'demo'
                    ? 'bg-[#C6FF35]/20 text-[#C6FF35]'
                    : 'bg-white/[0.06] text-[#737373]'
                )}
              >
                {provider.status === 'demo' ? 'ACTIVE' : 'SOON'}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FilterSidebar({
  filters,
  onChange,
  onReset,
  mobileOpen,
  onMobileClose,
}: FilterSidebarProps) {
  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden w-[264px] shrink-0 lg:block">
        <div className="liquid-glass-dark sticky top-24 max-h-[calc(100vh-7.5rem)] overflow-y-auto rounded-[28px] p-5">
          <FilterContent filters={filters} onChange={onChange} onReset={onReset} />
        </div>
      </aside>

      {/* Mobile Bottom Sheet / Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onMobileClose}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 360 }}
              className="absolute inset-x-0 bottom-0 flex max-h-[85vh] flex-col rounded-t-3xl border-t border-white/[0.15] bg-[#0D0D0D]"
            >
              <div className="flex items-center justify-between border-b border-white/[0.1] px-5 py-4">
                <span className="font-[var(--font-display)] text-base font-semibold text-[#F5F5F0]">
                  Filter results
                </span>
                <button
                  type="button"
                  onClick={onMobileClose}
                  aria-label="Close filters"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/[0.12] bg-[#171717] text-[#F5F5F0]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-5">
                <FilterContent filters={filters} onChange={onChange} onReset={onReset} />
              </div>
              <div className="border-t border-white/[0.1] p-4">
                <button
                  type="button"
                  onClick={onMobileClose}
                  className="w-full cursor-pointer rounded-full bg-[#C6FF35] py-3 text-sm font-semibold text-[#080808]"
                >
                  Show results
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
