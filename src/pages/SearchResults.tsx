import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { SearchBar } from '../components/SearchBar';
import { FilterSidebar } from '../components/FilterSidebar';
import { AssetGrid } from '../components/AssetGrid';
import { useSearch, DEFAULT_FILTERS } from '../hooks/useSearch';
import { parseNaturalPrompt } from '../lib/queryParser';
import { superstashApi } from '../lib/apiClient';
import type {
  Asset,
  AssetType,
  Orientation,
  ParsedPromptResult,
} from '../types/asset';

interface SearchResultsProps {
  isSaved: (id: string) => boolean;
  onToggleSave: (id: string) => void;
  onPreview: (asset: Asset) => void;
  onAddRecentQuery: (query: string) => void;
  recentQueries: string[];
}

export function SearchResults({
  isSaved,
  onToggleSave,
  onPreview,
  onAddRecentQuery,
  recentQueries,
}: SearchResultsProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const initialQ = searchParams.get('q') ?? '';
  const initialType = (searchParams.get('type') as AssetType) || 'all';
  const initialOrientation = (searchParams.get('orientation') as Orientation) || 'all';
  const initialColor = searchParams.get('color');
  const initialAi = searchParams.get('ai') === '1';

  const {
    query,
    setQuery,
    filters,
    setFilters,
    updateFilter,
    resetFilters,
    results,
  } = useSearch(initialQ, {
    type: initialType,
    orientation: initialOrientation,
    color: initialColor,
  });

  const [parsedResult, setParsedResult] = useState<ParsedPromptResult | null>(() =>
    initialAi && initialQ ? parseNaturalPrompt(initialQ) : null
  );
  const [apiResults, setApiResults] = useState<Asset[] | null>(null);
  const [apiStatus, setApiStatus] = useState<'local' | 'live'>('local');

  // Query backend API when reachable; gracefully fall back to local dataset
  useEffect(() => {
    let active = true;
    superstashApi
      .searchAssets(query, filters, 36)
      .then((res) => {
        if (!active) return;
        setApiResults(res.assets);
        setApiStatus('live');
      })
      .catch(() => {
        if (!active) return;
        setApiResults(null);
        setApiStatus('local');
      });
    return () => {
      active = false;
    };
  }, [query, filters]);

  const displayedResults = apiResults ?? results;

  // Sync URL params on mount / change from Navbar links
  useEffect(() => {
    const q = searchParams.get('q') ?? '';
    const type = (searchParams.get('type') as AssetType) || 'all';
    const orientation = (searchParams.get('orientation') as Orientation) || 'all';
    const color = searchParams.get('color');
    const sort = searchParams.get('sort') === 'popular' ? 'popular' : 'relevance';

    setQuery(q);
    setFilters((prev) => ({
      ...DEFAULT_FILTERS,
      ...prev,
      type,
      orientation,
      color,
      sort,
    }));
  }, [searchParams, setQuery, setFilters]);

  const handleSubmit = (nextQuery: string, parsed?: ParsedPromptResult) => {
    setQuery(nextQuery);
    if (nextQuery) onAddRecentQuery(nextQuery);

    const nextParams = new URLSearchParams();
    if (nextQuery) nextParams.set('q', nextQuery);

    if (parsed) {
      setParsedResult(parsed);
      setFilters((prev) => ({
        ...prev,
        ...parsed.inferredFilters,
      }));
      if (parsed.inferredFilters.type) nextParams.set('type', parsed.inferredFilters.type);
      if (parsed.inferredFilters.orientation)
        nextParams.set('orientation', parsed.inferredFilters.orientation);
      if (parsed.inferredFilters.color) nextParams.set('color', parsed.inferredFilters.color);
      nextParams.set('ai', '1');
    } else {
      setParsedResult(null);
      if (filters.type !== 'all') nextParams.set('type', filters.type);
    }

    setSearchParams(nextParams);
  };

  const activeFilterCount =
    (filters.type !== 'all' ? 1 : 0) +
    (filters.orientation !== 'all' ? 1 : 0) +
    (filters.resolution !== 'all' ? 1 : 0) +
    (filters.color ? 1 : 0) +
    (filters.license !== 'all' ? 1 : 0) +
    (filters.provider !== 'all' ? 1 : 0);

  return (
    <div className="min-h-screen bg-[#050505]">
      {/* Search Header */}
      <div className="border-b border-white/[0.08] bg-[#050505]">
        <div className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="font-[var(--font-dot)] text-[11px] uppercase tracking-[0.14em] text-[#C6FF35]">
                  {apiStatus === 'live' ? 'SEARCH ENGINE · API LIVE' : 'SEARCH ENGINE · DEMO DATASET'}
                </span>
                <h1 className="mt-1 font-[var(--font-display)] text-2xl font-bold tracking-[-0.03em] text-[#F5F5F0] sm:text-3xl">
                  {query ? (
                    <>
                      Results for <span className="text-[#C6FF35]">“{query}”</span>
                    </>
                  ) : (
                    'Explore all creative assets'
                  )}
                </h1>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="font-[var(--font-dot)] rounded-full border border-white/[0.12] bg-[#111111] px-3 py-1.5 text-[11px] uppercase tracking-[0.08em] text-[#F5F5F0]">
                  {displayedResults.length} {displayedResults.length === 1 ? 'ASSET' : 'ASSETS'}
                </span>

                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/[0.15] bg-[#171717] px-3.5 py-1.5 text-xs font-medium text-[#F5F5F0] lg:hidden"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[#C6FF35]" />
                  Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
                </button>
              </div>
            </div>

            <SearchBar
              value={query}
              onChange={setQuery}
              onSubmit={handleSubmit}
              variant="compact"
              initialAiOpen={initialAi}
            />

            {/* Parsed AI Chips Display */}
            {parsedResult && parsedResult.chips.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[#C6FF35]/25 bg-[#C6FF35]/[0.05] px-3.5 py-2.5">
                <span className="inline-flex items-center gap-1.5 font-[var(--font-dot)] text-[10px] uppercase tracking-[0.1em] text-[#C6FF35]">
                  <Sparkles className="h-3 w-3" />
                  Parsed prompt:
                </span>
                {parsedResult.chips.map((chip) => (
                  <span
                    key={chip.id}
                    className="inline-flex items-center gap-1 rounded-full border border-white/[0.14] bg-[#111111] px-2.5 py-0.5 text-[11px] text-[#F5F5F0]"
                  >
                    <span className="text-[10px] uppercase text-[#929292]">{chip.kind}:</span>
                    {chip.label}
                  </span>
                ))}
                <button
                  type="button"
                  onClick={() => setParsedResult(null)}
                  aria-label="Clear parsed chips"
                  className="ml-auto cursor-pointer text-[#929292] hover:text-[#F5F5F0]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {/* Recent Searches */}
            {recentQueries.length > 0 && !query && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-[var(--font-dot)] text-[10px] uppercase tracking-[0.1em] text-[#737373]">
                  RECENT:
                </span>
                {recentQueries.slice(0, 5).map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => handleSubmit(q)}
                    className="cursor-pointer rounded-full border border-white/[0.08] bg-[#111111] px-3 py-1 text-xs text-[#929292] transition-colors hover:border-[#C6FF35]/50 hover:text-[#F5F5F0]"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Layout: Sidebar + Gallery */}
      <div className="mx-auto flex max-w-[1320px] gap-8 px-4 py-10 sm:px-6 lg:px-10">
        <FilterSidebar
          filters={filters}
          onChange={updateFilter}
          onReset={resetFilters}
          mobileOpen={mobileFiltersOpen}
          onMobileClose={() => setMobileFiltersOpen(false)}
        />

        <div className="min-w-0 flex-1">
          {/* Active Filter Pills */}
          {activeFilterCount > 0 && (
            <div className="mb-5 flex flex-wrap items-center gap-2">
              {filters.type !== 'all' && (
                <button
                  type="button"
                  onClick={() => updateFilter('type', 'all')}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C6FF35]/40 bg-[#C6FF35]/10 px-3 py-1 text-xs text-[#C6FF35]"
                >
                  Type: {filters.type} <X className="h-3 w-3" />
                </button>
              )}
              {filters.orientation !== 'all' && (
                <button
                  type="button"
                  onClick={() => updateFilter('orientation', 'all')}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C6FF35]/40 bg-[#C6FF35]/10 px-3 py-1 text-xs text-[#C6FF35]"
                >
                  {filters.orientation} <X className="h-3 w-3" />
                </button>
              )}
              {filters.resolution !== 'all' && (
                <button
                  type="button"
                  onClick={() => updateFilter('resolution', 'all')}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C6FF35]/40 bg-[#C6FF35]/10 px-3 py-1 text-xs text-[#C6FF35]"
                >
                  {filters.resolution} <X className="h-3 w-3" />
                </button>
              )}
              {filters.color && (
                <button
                  type="button"
                  onClick={() => updateFilter('color', null)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C6FF35]/40 bg-[#C6FF35]/10 px-3 py-1 text-xs text-[#C6FF35]"
                >
                  Color: {filters.color} <X className="h-3 w-3" />
                </button>
              )}
              <button
                type="button"
                onClick={resetFilters}
                className="cursor-pointer text-xs text-[#929292] underline underline-offset-4 hover:text-[#F5F5F0]"
              >
                Clear all
              </button>
            </div>
          )}

          <AssetGrid
            assets={displayedResults}
            isSaved={isSaved}
            onToggleSave={onToggleSave}
            onPreview={onPreview}
            showExtendedMeta
          />
        </div>
      </div>
    </div>
  );
}
