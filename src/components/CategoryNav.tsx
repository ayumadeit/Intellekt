import { motion } from 'framer-motion';
import { CATEGORIES } from '../data/categories';
import type { AssetType } from '../types/asset';
import { cn } from '../lib/utils';

interface CategoryNavProps {
  active: AssetType;
  onChange: (category: AssetType) => void;
  className?: string;
}

export function CategoryNav({ active, onChange, className }: CategoryNavProps) {
  return (
    <div id="categories" className={cn('w-full py-5', className)}>
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div
          className="no-scrollbar flex w-fit max-w-full items-center gap-1 overflow-x-auto rounded-full p-1.5 liquid-glass-subtle"
          role="tablist"
          aria-label="Asset categories"
        >
          {CATEGORIES.map((category) => {
            const Icon = category.icon;
            const isActive = active === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onChange(category.id)}
                className={cn(
                  'relative flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-medium transition-colors',
                  isActive
                    ? 'text-[#050505]'
                    : 'text-[#A1A1A6] hover:text-[#F5F5F0]'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeCategoryGlassPill"
                    transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                    className="absolute inset-0 -z-0 rounded-full bg-[#F5F5F0] shadow-[0_2px_12px_rgba(255,255,255,0.2)]"
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5" strokeWidth={1.9} />
                <span className="relative z-10 whitespace-nowrap">{category.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
