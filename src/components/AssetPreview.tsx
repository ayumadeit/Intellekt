import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bookmark,
  Check,
  Copy,
  Download,
  ExternalLink,
  FolderPlus,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { Asset, UserCollection } from '../types/asset';
import { cn, formatAttribution } from '../lib/utils';

interface AssetPreviewProps {
  asset: Asset | null;
  isSaved: boolean;
  collections: UserCollection[];
  onClose: () => void;
  onToggleSave: (assetId: string) => void;
  onToggleCollection: (collectionId: string, assetId: string) => void;
  onCreateCollection: (name: string) => UserCollection | null;
}

export function AssetPreview({
  asset,
  isSaved,
  collections,
  onClose,
  onToggleSave,
  onToggleCollection,
  onCreateCollection,
}: AssetPreviewProps) {
  const [copied, setCopied] = useState(false);
  const [showCollections, setShowCollections] = useState(false);
  const [newColName, setNewColName] = useState('');

  useEffect(() => {
    setCopied(false);
    setShowCollections(false);
  }, [asset?.id]);

  useEffect(() => {
    if (!asset) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [asset, onClose]);

  const handleCopyAttribution = async () => {
    if (!asset) return;
    try {
      await navigator.clipboard.writeText(formatAttribution(asset));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleQuickCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!asset || !newColName.trim()) return;
    const created = onCreateCollection(newColName);
    if (created) {
      onToggleCollection(created.id, asset.id);
      setNewColName('');
    }
  };

  return (
    <AnimatePresence>
      {asset && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center sm:p-6 lg:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={asset.title}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Modal / Full-screen on mobile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-6xl flex-col overflow-hidden bg-[#0C0C0C] sm:h-auto sm:max-h-[90vh] sm:rounded-3xl sm:border sm:border-white/[0.14] lg:flex-row"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#080808]/85 text-[#F5F5F0] backdrop-blur-sm transition-colors hover:border-[#C6FF35] hover:text-[#C6FF35]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left: Large Asset Preview */}
            <div className="dot-matrix-bg relative flex min-h-[280px] flex-1 items-center justify-center overflow-hidden bg-[#080808] p-4 sm:min-h-[380px] sm:p-8">
              <img
                src={asset.previewUrl}
                alt={asset.title}
                className="max-h-[42vh] w-auto max-w-full rounded-xl object-contain shadow-2xl sm:max-h-[68vh]"
              />
              {asset.isDemo && (
                <div className="font-[var(--font-dot)] absolute bottom-4 left-4 rounded-full border border-[#C6FF35]/40 bg-[#080808]/85 px-3 py-1 text-[10px] uppercase tracking-[0.1em] text-[#C6FF35]">
                  Local Demonstration Asset
                </div>
              )}
            </div>

            {/* Right: Metadata & Actions */}
            <div className="flex w-full shrink-0 flex-col overflow-y-auto border-t border-white/[0.12] bg-[#111111] p-6 sm:p-7 lg:w-[400px] lg:border-l lg:border-t-0">
              <div className="flex flex-wrap items-center gap-2 pr-10">
                <span className="font-[var(--font-dot)] rounded-full border border-white/[0.12] bg-[#171717] px-2.5 py-1 text-[10px] uppercase tracking-[0.08em] text-[#F5F5F0]">
                  {asset.categoryLabel}
                </span>
                <span className="font-[var(--font-dot)] text-[10px] uppercase tracking-[0.08em] text-[#929292]">
                  {asset.providerLabel}
                </span>
              </div>

              <h2 className="mt-4 font-[var(--font-display)] text-2xl font-bold tracking-[-0.03em] text-[#F5F5F0]">
                {asset.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#929292]">
                {asset.description}
              </p>

              {/* Spec Sheet */}
              <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.1] bg-white/[0.1]">
                {[
                  { label: 'Creator', value: asset.author },
                  { label: 'Source', value: asset.providerLabel },
                  { label: 'Resolution', value: `${asset.resolution} (${asset.dimensions})` },
                  { label: 'Format', value: `${asset.format} · ${asset.fileSize}` },
                ].map((spec) => (
                  <div key={spec.label} className="bg-[#0D0D0D] p-3">
                    <div className="font-[var(--font-dot)] text-[9px] uppercase tracking-[0.1em] text-[#737373]">
                      {spec.label}
                    </div>
                    <div className="mt-1 truncate text-xs font-medium text-[#F5F5F0]">
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Colors */}
              <div className="mt-5 flex items-center gap-2">
                <span className="font-[var(--font-dot)] text-[10px] uppercase tracking-[0.08em] text-[#737373]">
                  Palette
                </span>
                <div className="flex items-center gap-1.5">
                  {asset.colors.map((hex) => (
                    <span
                      key={hex}
                      title={hex}
                      className="h-4 w-4 rounded-full border border-white/20"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>

              {/* License Notice */}
              <div className="mt-5 rounded-2xl border border-white/[0.08] bg-[#0D0D0D] p-3.5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#F5F5F0]">
                  <ShieldCheck className="h-4 w-4 text-[#C6FF35]" />
                  <span>{asset.licenseLabel}</span>
                </div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-[#929292]">
                  {asset.isDemo
                    ? 'This is a local demonstration preview asset included for frontend showcase purposes. Connect live provider APIs (Pexels, Pixabay, Openverse, Unsplash) for real-time licensing.'
                    : asset.attributionText}
                </p>
              </div>

              {/* Primary Actions */}
              <div className="mt-6 space-y-2.5">
                {asset.directDownloadAllowed ? (
                  <a
                    href={asset.previewUrl}
                    download={`${asset.id}.${asset.format.toLowerCase()}`}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C6FF35] px-5 py-3 text-sm font-semibold text-[#080808] transition-transform hover:scale-[1.01] active:scale-[0.99]"
                  >
                    <Download className="h-4 w-4" strokeWidth={2.2} />
                    Download demo asset
                  </a>
                ) : (
                  <div className="rounded-full border border-white/[0.12] bg-[#171717] px-5 py-3 text-center text-xs font-medium text-[#929292]">
                    Direct download unavailable for this reference
                  </div>
                )}

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleSave(asset.id)}
                    className={cn(
                      'inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border px-3 py-2.5 text-xs font-medium transition-colors',
                      isSaved
                        ? 'border-[#C6FF35] bg-[#C6FF35]/10 text-[#C6FF35]'
                        : 'border-white/[0.14] bg-[#171717] text-[#F5F5F0] hover:border-white/30'
                    )}
                  >
                    <Bookmark className="h-3.5 w-3.5" fill={isSaved ? 'currentColor' : 'none'} />
                    {isSaved ? 'Saved' : 'Save'}
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowCollections((prev) => !prev)}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/[0.14] bg-[#171717] px-3 py-2.5 text-xs font-medium text-[#F5F5F0] transition-colors hover:border-[#C6FF35]/60"
                  >
                    <FolderPlus className="h-3.5 w-3.5" />
                    Collection
                  </button>
                </div>

                {/* Inline Collection Picker */}
                <AnimatePresence>
                  {showCollections && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0B0B0B] p-3"
                    >
                      <div className="space-y-1.5 max-h-36 overflow-y-auto">
                        {collections.map((col) => {
                          const included = col.assetIds.includes(asset.id);
                          return (
                            <button
                              key={col.id}
                              type="button"
                              onClick={() => onToggleCollection(col.id, asset.id)}
                              className={cn(
                                'flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-colors',
                                included
                                  ? 'bg-[#C6FF35]/15 text-[#C6FF35]'
                                  : 'bg-white/[0.03] text-[#F5F5F0] hover:bg-white/[0.08]'
                              )}
                            >
                              <span className="truncate">{col.name}</span>
                              {included && <Check className="h-3.5 w-3.5 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                      <form onSubmit={handleQuickCreate} className="mt-2 flex gap-1.5">
                        <input
                          type="text"
                          value={newColName}
                          onChange={(e) => setNewColName(e.target.value)}
                          placeholder="New collection..."
                          className="min-w-0 flex-1 rounded-lg border border-white/[0.1] bg-[#141414] px-2.5 py-1.5 text-xs text-[#F5F5F0] placeholder:text-[#666666] focus:border-[#C6FF35] focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="cursor-pointer rounded-lg bg-[#C6FF35] px-3 py-1.5 text-[11px] font-semibold text-[#080808]"
                        >
                          Add
                        </button>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleCopyAttribution}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/[0.1] px-3 py-2 text-[11px] font-medium text-[#929292] hover:border-white/25 hover:text-[#F5F5F0]"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-[#C6FF35]" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? 'Copied!' : 'Copy attribution'}
                  </button>

                  <a
                    href={asset.sourceUrl.startsWith('http') ? asset.sourceUrl : '/about#providers'}
                    target={asset.sourceUrl.startsWith('http') ? '_blank' : undefined}
                    rel={asset.sourceUrl.startsWith('http') ? 'noreferrer' : undefined}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/[0.1] px-3 py-2 text-[11px] font-medium text-[#929292] hover:border-white/25 hover:text-[#F5F5F0]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Visit source
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
