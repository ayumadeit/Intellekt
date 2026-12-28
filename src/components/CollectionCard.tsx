import { ArrowUpRight, Folder, Pencil, Trash2 } from 'lucide-react';
import type { UserCollection } from '../types/asset';
import { getAssetById } from '../data/mockAssets';
import { cn } from '../lib/utils';

interface CollectionCardProps {
  collection: UserCollection;
  isSelected?: boolean;
  onSelect: (id: string) => void;
  onRename: (id: string) => void;
  onDelete: (id: string) => void;
}

export function CollectionCard({
  collection,
  isSelected = false,
  onSelect,
  onRename,
  onDelete,
}: CollectionCardProps) {
  const coverAssets = collection.assetIds
    .slice(0, 3)
    .map((id) => getAssetById(id))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <div
      className={cn(
        'group flex flex-col overflow-hidden rounded-2xl border bg-[#111111] transition-all duration-300',
        isSelected
          ? 'border-[#C6FF35]'
          : 'border-white/[0.12] hover:border-white/30'
      )}
    >
      {/* Collage Cover */}
      <button
        type="button"
        onClick={() => onSelect(collection.id)}
        className="relative grid h-44 w-full cursor-pointer grid-cols-3 gap-px overflow-hidden bg-white/[0.08]"
      >
        {coverAssets.length === 0 ? (
          <div className="dot-matrix-bg col-span-3 flex flex-col items-center justify-center bg-[#0C0C0C] text-[#737373]">
            <Folder className="h-7 w-7 opacity-60" strokeWidth={1.5} />
            <span className="font-[var(--font-dot)] mt-2 text-[10px] uppercase tracking-[0.1em]">
              Empty folder
            </span>
          </div>
        ) : coverAssets.length === 1 ? (
          <img
            src={coverAssets[0].thumbnail}
            alt={collection.name}
            className="col-span-3 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : coverAssets.length === 2 ? (
          <>
            <img
              src={coverAssets[0].thumbnail}
              alt=""
              className="col-span-2 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <img
              src={coverAssets[1].thumbnail}
              alt=""
              className="col-span-1 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </>
        ) : (
          <>
            <img
              src={coverAssets[0].thumbnail}
              alt=""
              className="col-span-2 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="col-span-1 grid grid-rows-2 gap-px">
              <img src={coverAssets[1].thumbnail} alt="" className="h-full w-full object-cover" />
              <img src={coverAssets[2].thumbnail} alt="" className="h-full w-full object-cover" />
            </div>
          </>
        )}

        <div className="pointer-events-none absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-[#080808]/80 text-[#F5F5F0] opacity-0 transition-opacity group-hover:opacity-100">
          <ArrowUpRight className="h-3.5 w-3.5 text-[#C6FF35]" />
        </div>
      </button>

      {/* Meta Row */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <button
            type="button"
            onClick={() => onSelect(collection.id)}
            className="cursor-pointer text-left font-[var(--font-display)] text-base font-semibold tracking-[-0.02em] text-[#F5F5F0] transition-colors group-hover:text-[#C6FF35]"
          >
            {collection.name}
          </button>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#929292]">
            {collection.description}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3">
          <span className="font-[var(--font-dot)] text-[10px] uppercase tracking-[0.08em] text-[#929292]">
            {collection.assetIds.length} {collection.assetIds.length === 1 ? 'ASSET' : 'ASSETS'}
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onRename(collection.id)}
              aria-label={`Rename ${collection.name}`}
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#929292] hover:bg-white/[0.08] hover:text-[#F5F5F0]"
            >
              <Pencil className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onDelete(collection.id)}
              aria-label={`Delete ${collection.name}`}
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#929292] hover:bg-red-500/15 hover:text-red-400"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
