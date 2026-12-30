import { useMemo, useState } from 'react';
import { ArrowLeft, Bookmark, FolderPlus, Plus } from 'lucide-react';
import { CollectionCard } from '../components/CollectionCard';
import { AssetGrid } from '../components/AssetGrid';
import { MOCK_ASSETS } from '../data/mockAssets';
import type { Asset, UserCollection } from '../types/asset';

interface CollectionsProps {
  savedIds: string[];
  collections: UserCollection[];
  apiConnected?: boolean;
  isSaved: (id: string) => boolean;
  onToggleSave: (id: string) => void;
  onPreview: (asset: Asset) => void;
  onCreateCollection: (name: string, description?: string) => UserCollection | null;
  onRenameCollection: (id: string, name: string, description?: string) => void;
  onDeleteCollection: (id: string) => void;
}

export function Collections({
  savedIds,
  collections,
  apiConnected = false,
  isSaved,
  onToggleSave,
  onPreview,
  onCreateCollection,
  onRenameCollection,
  onDeleteCollection,
}: CollectionsProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [descInput, setDescInput] = useState('');
  const [renamingId, setRenamingId] = useState<string | null>(null);

  const selectedCollection = useMemo(
    () => collections.find((c) => c.id === selectedId) ?? null,
    [collections, selectedId]
  );

  const savedAssets = useMemo(
    () => MOCK_ASSETS.filter((a) => savedIds.includes(a.id)),
    [savedIds]
  );

  const selectedAssets = useMemo(() => {
    if (!selectedCollection) return [];
    return MOCK_ASSETS.filter((a) => selectedCollection.assetIds.includes(a.id));
  }, [selectedCollection]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    onCreateCollection(nameInput, descInput);
    setNameInput('');
    setDescInput('');
    setShowCreateForm(false);
  };

  const handleStartRename = (id: string) => {
    const col = collections.find((c) => c.id === id);
    if (!col) return;
    setRenamingId(id);
    setNameInput(col.name);
    setDescInput(col.description);
    setShowCreateForm(false);
  };

  const handleConfirmRename = (e: React.FormEvent) => {
    e.preventDefault();
    if (!renamingId || !nameInput.trim()) return;
    onRenameCollection(renamingId, nameInput, descInput);
    setRenamingId(null);
    setNameInput('');
    setDescInput('');
  };

  const handleDelete = (id: string) => {
    if (selectedId === id) setSelectedId(null);
    onDeleteCollection(id);
  };

  return (
    <div className="min-h-screen bg-[#080808]">
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.1] pb-8 sm:flex-row sm:items-end">
          <div>
            <span className="font-[var(--font-dot)] text-[11px] uppercase tracking-[0.14em] text-[#C6FF35]">
              {apiConnected ? 'PERSONAL ARCHIVE · API SYNCED' : 'PERSONAL ARCHIVE · LOCALSTORAGE'}
            </span>
            <h1 className="mt-2 font-[var(--font-display)] text-4xl font-bold tracking-[-0.04em] text-[#F5F5F0] sm:text-5xl">
              Your stash<span className="text-[#C6FF35]">.</span>
            </h1>
            <p className="mt-2 max-w-lg text-sm text-[#929292]">
              {apiConnected
                ? 'Organize bookmarked assets into focused boards. Synced live with the Superstash API.'
                : 'Organize bookmarked assets into focused boards. Everything persists locally in your browser.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setRenamingId(null);
              setNameInput('');
              setDescInput('');
              setShowCreateForm((prev) => !prev);
            }}
            className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-[#C6FF35] px-5 py-2.5 text-sm font-semibold text-[#080808] transition-transform hover:scale-[1.02]"
          >
            <Plus className="h-4 w-4" strokeWidth={2.4} />
            New collection
          </button>
        </div>

        {/* Create / Rename Inline Panel */}
        {(showCreateForm || renamingId) && (
          <form
            onSubmit={renamingId ? handleConfirmRename : handleCreate}
            className="mt-8 rounded-2xl border border-[#C6FF35]/40 bg-[#111111] p-5 sm:p-6"
          >
            <div className="mb-4 flex items-center gap-2">
              <FolderPlus className="h-4 w-4 text-[#C6FF35]" />
              <h2 className="font-[var(--font-display)] text-lg font-semibold text-[#F5F5F0]">
                {renamingId ? 'Rename collection' : 'Create new collection'}
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Collection name (e.g. Dark UI References)"
                required
                className="rounded-xl border border-white/[0.12] bg-[#0B0B0B] px-4 py-2.5 text-sm text-[#F5F5F0] placeholder:text-[#666666] focus:border-[#C6FF35] focus:outline-none"
              />
              <input
                type="text"
                value={descInput}
                onChange={(e) => setDescInput(e.target.value)}
                placeholder="Short description (optional)"
                className="rounded-xl border border-white/[0.12] bg-[#0B0B0B] px-4 py-2.5 text-sm text-[#F5F5F0] placeholder:text-[#666666] focus:border-[#C6FF35] focus:outline-none"
              />
            </div>
            <div className="mt-4 flex items-center gap-2.5">
              <button
                type="submit"
                className="cursor-pointer rounded-full bg-[#C6FF35] px-5 py-2 text-xs font-semibold text-[#080808]"
              >
                {renamingId ? 'Save changes' : 'Create collection'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowCreateForm(false);
                  setRenamingId(null);
                }}
                className="cursor-pointer rounded-full border border-white/[0.12] px-4 py-2 text-xs text-[#929292] hover:text-[#F5F5F0]"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Selected Collection View OR Folders Overview */}
        {selectedCollection ? (
          <div className="mt-10">
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="mb-6 inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#929292] hover:text-[#C6FF35]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to all collections
            </button>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div>
                <h2 className="font-[var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-[#F5F5F0]">
                  {selectedCollection.name}
                </h2>
                <p className="mt-1 text-sm text-[#929292]">{selectedCollection.description}</p>
              </div>
              <span className="font-[var(--font-dot)] text-[11px] uppercase tracking-[0.1em] text-[#C6FF35]">
                {selectedAssets.length} {selectedAssets.length === 1 ? 'ASSET' : 'ASSETS'}
              </span>
            </div>
            <AssetGrid
              assets={selectedAssets}
              isSaved={isSaved}
              onToggleSave={onToggleSave}
              onPreview={onPreview}
              emptyTitle="This collection is empty"
              emptySubtitle="Open any asset preview and click Collection to file it into this folder."
            />
          </div>
        ) : (
          <>
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {collections.map((col) => (
                <CollectionCard
                  key={col.id}
                  collection={col}
                  onSelect={setSelectedId}
                  onRename={handleStartRename}
                  onDelete={handleDelete}
                />
              ))}
            </div>

            {/* All Bookmarked Assets */}
            <section className="mt-20">
              <div className="mb-8 flex items-end justify-between border-b border-white/[0.1] pb-5">
                <div className="flex items-center gap-3">
                  <Bookmark className="h-5 w-5 text-[#C6FF35]" />
                  <h2 className="font-[var(--font-display)] text-2xl font-bold tracking-[-0.03em] text-[#F5F5F0] sm:text-3xl">
                    All saved bookmarks
                  </h2>
                </div>
                <span className="font-[var(--font-dot)] text-[11px] uppercase tracking-[0.1em] text-[#929292]">
                  {savedAssets.length} SAVED
                </span>
              </div>

              <AssetGrid
                assets={savedAssets}
                isSaved={isSaved}
                onToggleSave={onToggleSave}
                onPreview={onPreview}
                emptyTitle="No saved bookmarks yet"
                emptySubtitle="Click the bookmark icon on any asset card to keep it in your stash."
              />
            </section>
          </>
        )}
      </div>
    </div>
  );
}
