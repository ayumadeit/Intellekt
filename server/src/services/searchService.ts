import { ALL_PROVIDERS } from '../providers/registry.js';
import { DEMO_ASSETS } from '../providers/demo.js';
import type { Asset, SearchFilters } from '../types/api.js';

interface CacheEntry {
  expiresAt: number;
  assets: Asset[];
  providersUsed: string[];
}

const CACHE_TTL_MS = 60_000;
const searchCache = new Map<string, CacheEntry>();

export async function runAggregatedSearch(
  query: string,
  filters: SearchFilters,
  limit = 24,
  includeLive = true
): Promise<{ assets: Asset[]; total: number; providersUsed: string[]; cached: boolean }> {
  const cacheKey = JSON.stringify({ query: query.toLowerCase().trim(), filters, limit, includeLive });
  const now = Date.now();
  const cached = searchCache.get(cacheKey);
  if (cached && cached.expiresAt > now) {
    return {
      assets: cached.assets,
      total: cached.assets.length,
      providersUsed: cached.providersUsed,
      cached: true,
    };
  }

  const activeProviders = ALL_PROVIDERS.filter((provider) => {
    const status = provider.getStatus();
    if (filters.provider !== 'all' && status.id !== filters.provider) return false;
    if (!includeLive && status.id !== 'superstash-demo') return false;
    return provider.isEnabled();
  });

  const settled = await Promise.allSettled(
    activeProviders.map((provider) => provider.search({ query, filters, limit }))
  );

  const buckets: Asset[][] = [];
  const providersUsed: string[] = [];
  let hadProviderError = false;

  settled.forEach((result, idx) => {
    const id = activeProviders[idx].getStatus().name;
    if (result.status === 'fulfilled') {
      if (result.value.length > 0) {
        buckets.push(result.value);
        providersUsed.push(id);
      }
    } else {
      hadProviderError = true;
      console.warn(`[search] Provider ${id} failed:`, result.reason);
    }
  });

  // Round-robin interleave so results showcase all active providers immediately
  const combined: Asset[] = [];
  const maxLen = buckets.reduce((max, b) => Math.max(max, b.length), 0);
  for (let i = 0; i < maxLen; i++) {
    for (const bucket of buckets) {
      if (i < bucket.length) combined.push(bucket[i]);
    }
  }

  const tokens = query.toLowerCase().trim().split(/\s+/).filter(Boolean);

  const filtered = combined.filter((asset) => {
    if (filters.type !== 'all' && asset.type !== filters.type) return false;
    if (filters.orientation !== 'all' && asset.orientation !== filters.orientation) return false;
    if (filters.resolution !== 'all' && asset.resolution !== filters.resolution) return false;
    if (filters.license !== 'all' && asset.license !== filters.license) return false;
    if (
      filters.color &&
      !asset.colors.some((c) => c.toLowerCase() === filters.color?.toLowerCase())
    ) {
      return false;
    }

    if (tokens.length > 0 && asset.isDemo) {
      const haystack = [
        asset.title,
        asset.description,
        asset.categoryLabel,
        asset.type,
        asset.author,
        ...asset.tags,
        ...asset.collections,
      ]
        .join(' ')
        .toLowerCase();
      return tokens.some((t) => haystack.includes(t));
    }

    return true;
  });

  const sorted = [...filtered];
  if (filters.sort === 'popular') {
    sorted.sort((a, b) => b.popularity - a.popularity);
  } else if (filters.sort === 'recent') {
    sorted.sort((a, b) => new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime());
  }

  const sliced = sorted.slice(0, limit);
  // Only cache when upstream calls succeeded and returned results (never cache transient 429 empties)
  if (!hadProviderError && sliced.length > 0) {
    searchCache.set(cacheKey, {
      expiresAt: now + CACHE_TTL_MS,
      assets: sliced,
      providersUsed,
    });
  }

  return {
    assets: sliced,
    total: sorted.length,
    providersUsed,
    cached: false,
  };
}

export function findDemoAssetById(id: string): Asset | undefined {
  return DEMO_ASSETS.find((a) => a.id === id);
}
