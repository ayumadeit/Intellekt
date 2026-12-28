import type { Asset } from '../types/asset';
import { AssetCard } from './AssetCard';

interface AssetGridProps {
  assets: Asset[];
  isSaved: (assetId: string) => boolean;
  onToggleSave: (assetId: string) => void;
  onPreview: (asset: Asset) => void;
  showExtendedMeta?: boolean;
  emptyTitle?: string;
  emptySubtitle?: string;
}

export function AssetGrid({
  assets,
  isSaved,
  onToggleSave,
  onPreview,
  showExtendedMeta = false,
  emptyTitle = 'No matching assets found',
  emptySubtitle = 'Try broadening your keywords or clearing one of your active filters.',
}: AssetGridProps) {
  if (assets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/[0.15] bg-[#111111]/60 px-6 py-20 text-center">
        <span className="font-[var(--font-dot)] mb-3 rounded-full border border-white/[0.12] px-3 py-1 text-[11px] uppercase tracking-[0.1em] text-[#C6FF35]">
          0 RESULTS
        </span>
        <h3 className="font-[var(--font-display)] text-xl font-semibold text-[#F5F5F0]">
          {emptyTitle}
        </h3>
        <p className="mt-2 max-w-md text-sm text-[#929292]">{emptySubtitle}</p>
      </div>
    );
  }

  return (
    <div className="columns-2 gap-4 sm:gap-5 md:columns-3 xl:columns-4">
      {assets.map((asset, idx) => (
        <AssetCard
          key={asset.id}
          asset={asset}
          isSaved={isSaved(asset.id)}
          onToggleSave={onToggleSave}
          onPreview={onPreview}
          showExtendedMeta={showExtendedMeta}
          index={idx}
        />
      ))}
    </div>
  );
}
