import { motion } from 'framer-motion';
import { Bookmark, ArrowUpRight } from 'lucide-react';
import type { Asset } from '../types/asset';
import { cn } from '../lib/utils';

interface AssetCardProps {
  asset: Asset;
  isSaved: boolean;
  onToggleSave: (assetId: string) => void;
  onPreview: (asset: Asset) => void;
  showExtendedMeta?: boolean;
  index?: number;
}

const ASPECT_MAP: Record<Asset['aspectRatio'], string> = {
  tall: 'aspect-[3/4]',
  portrait: 'aspect-[4/5]',
  square: 'aspect-square',
  landscape: 'aspect-[4/3]',
  wide: 'aspect-[16/10]',
};

export function AssetCard({
  asset,
  isSaved,
  onToggleSave,
  onPreview,
  showExtendedMeta = false,
  index = 0,
}: AssetCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.035, 0.25), ease: [0.22, 1, 0.36, 1] }}
      className="group relative mb-5 break-inside-avoid"
    >
      {/* Clean Frameless Liquid-Glass Image Tile */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onPreview(asset)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onPreview(asset);
          }
        }}
        className={cn(
          'relative w-full cursor-pointer overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#111113] transition-all duration-300 group-hover:border-white/[0.22] group-hover:shadow-[0_24px_50px_-20px_rgba(0,0,0,0.9)]',
          ASPECT_MAP[asset.aspectRatio]
        )}
      >
        <img
          src={asset.thumbnail}
          alt={asset.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
        />

        {/* Minimal Floating Glass Bookmark */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(asset.id);
          }}
          aria-label={isSaved ? 'Remove from saved' : 'Save asset'}
          className={cn(
            'absolute right-3 top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full backdrop-blur-xl transition-all duration-200',
            isSaved
              ? 'border border-[#C6FF35] bg-[#C6FF35] text-[#050505] opacity-100'
              : 'border border-white/20 bg-black/45 text-[#F5F5F0] opacity-0 group-hover:opacity-100 hover:bg-white/20'
          )}
        >
          <Bookmark
            className="h-3.5 w-3.5"
            fill={isSaved ? 'currentColor' : 'none'}
            strokeWidth={1.9}
          />
        </button>

        {/* Minimal Bottom Liquid Glass Hover Pill */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          <span className="liquid-glass-dark font-nothing rounded-full px-3 py-1.5 text-[10px] uppercase text-[#F5F5F0]">
            {asset.categoryLabel} · {asset.resolution}
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F5F0] text-[#050505] shadow-md">
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
          </span>
        </div>
      </div>

      {/* Whisper-quiet Caption */}
      <div className="mt-2.5 flex items-baseline justify-between gap-2 px-1">
        <button
          type="button"
          onClick={() => onPreview(asset)}
          className="cursor-pointer truncate text-left text-[13px] font-medium tracking-[-0.01em] text-[#F5F5F0]/90 transition-colors group-hover:text-[#F5F5F0]"
        >
          {asset.title}
        </button>
        <span className="font-nothing shrink-0 text-[10px] text-[#8E8E93]">
          {showExtendedMeta ? asset.format : asset.resolution}
        </span>
      </div>
    </motion.article>
  );
}
