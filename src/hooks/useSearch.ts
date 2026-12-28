import { useCallback, useEffect, useMemo, useState } from 'react';
import { MOCK_ASSETS } from '../data/mockAssets';
import type { Asset, SearchFilters } from '../types/asset';

const RECENT_KEY = 'superstash.recent_queries.v1';

export const DEFAULT_FILTERS: SearchFilters = {
  type: 'all',
  orientation: 'all',
  resolution: 'all',
  color: null,
  license: 'all',
  provider: 'all',
  sort: 'relevance',
};

function readRecentQueries(): string[] {
  try {
    const raw = window.localStorage.getItem(RECENT_KEY);
    if (!raw) return ['Minimal dark architecture', '3D glass sphere', 'Fluted glass texture'];
    return JSON.parse(raw) as string[];
  } catch {
    return ['Minimal dark architecture', '3D glass sphere'];
  }
}

export function filterAndSortAssets(
  assets: Asset[],
  query: string,
  filters: SearchFilters
): Asset[] {
  const tokens = query
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  const filtered = assets.filter((asset) => {
    if (filters.type !== 'all' && asset.type !== filters.type) return false;
    if (filters.orientation !== 'all' && asset.orientation !== filters.orientation) return false;
    if (filters.resolution !== 'all' && asset.resolution !== filters.resolution) return false;
    if (filters.license !== 'all' && asset.license !== filters.license) return false;
    if (filters.provider !== 'all' && asset.provider !== filters.provider) return false;
    if (
      filters.color &&
      !asset.colors.some((c) => c.toLowerCase() === filters.color?.toLowerCase())
    ) {
      return false;
    }

    if (tokens.length > 0) {
      const haystack = [
        asset.title,
        asset.description,
        asset.categoryLabel,
        asset.type,
        asset.author,
        asset.providerLabel,
        ...asset.tags,
        ...asset.collections,
      ]
        .join(' ')
        .toLowerCase();

      return tokens.some((token) => haystack.includes(token));
    }

    return true;
  });

  const sorted = [...filtered];
  if (filters.sort === 'popular') {
    sorted.sort((a, b) => b.popularity - a.popularity);
  } else if (filters.sort === 'recent') {
    sorted.sort((a, b) => new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime());
  } else if (tokens.length > 0) {
    // Simple relevance scoring
    sorted.sort((a, b) => {
      const score = (item: Asset) => {
        const title = item.title.toLowerCase();
        const tags = item.tags.join(' ').toLowerCase();
        return tokens.reduce(
          (acc, t) =>
            acc + (title.includes(t) ? 10 : 0) + (tags.includes(t) ? 4 : 0) + item.popularity / 100,
          0
        );
      };
      return score(b) - score(a);
    });
  } else {
    sorted.sort((a, b) => b.popularity - a.popularity);
  }

  return sorted;
}

export function useSearch(initialQuery = '', initialFilters?: Partial<SearchFilters>) {
  const [query, setQuery] = useState(initialQuery);
  const [filters, setFilters] = useState<SearchFilters>({
    ...DEFAULT_FILTERS,
    ...initialFilters,
  });
  const [recentQueries, setRecentQueries] = useState<string[]>(readRecentQueries);

  useEffect(() => {
    try {
      window.localStorage.setItem(RECENT_KEY, JSON.stringify(recentQueries.slice(0, 8)));
    } catch {
      // ignore
    }
  }, [recentQueries]);

  const addRecentQuery = useCallback((value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    setRecentQueries((prev) => [trimmed, ...prev.filter((q) => q.toLowerCase() !== trimmed.toLowerCase())].slice(0, 8));
  }, []);

  const updateFilter = useCallback(<K extends keyof SearchFilters>(key: K, value: SearchFilters[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const results = useMemo(
    () => filterAndSortAssets(MOCK_ASSETS, query, filters),
    [query, filters]
  );

  return {
    query,
    setQuery,
    filters,
    setFilters,
    updateFilter,
    resetFilters,
    results,
    recentQueries,
    addRecentQuery,
  };
}
