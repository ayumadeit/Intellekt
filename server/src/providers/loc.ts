import type { Asset, ProviderStatus } from '../types/api.js';
import { fetchJsonWithTimeout, type ProviderAdapter, type ProviderSearchInput } from './base.js';

interface LocResult {
  id: string;
  title?: string;
  description?: string[];
  image_url?: string[];
  url?: string;
  contributor?: string[];
  date?: string;
}

interface LocResponse {
  results?: LocResult[];
}

export const locProvider: ProviderAdapter = {
  getStatus(): ProviderStatus {
    return {
      id: 'loc',
      name: 'Library of Congress',
      status: 'active',
      requiresApiKey: false,
      description: 'Public domain historical photography, posters, maps, and architectural plates.',
    };
  },
  isEnabled() {
    return true;
  },
  async search({ query, limit }: ProviderSearchInput): Promise<Asset[]> {
    const q = query.trim();
    if (!q) return [];
    const params = new URLSearchParams({
      q,
      fo: 'json',
      c: String(Math.min(limit, 8)),
    });
    const url = `https://www.loc.gov/photos/?${params.toString()}`;
    const data = await fetchJsonWithTimeout<LocResponse>(url, {}, 6000);

    return (data.results ?? [])
      .filter((item) => Array.isArray(item.image_url) && item.image_url.length > 0)
      .map((item, idx) => {
        const thumb = item.image_url![item.image_url!.length - 1];
        const sourceUrl = item.url || item.id;
        const author = item.contributor?.[0] || 'Library of Congress';
        const title = (item.title || `LOC Archive ${idx}`).slice(0, 64);

        return {
          id: `loc-${encodeURIComponent(item.id).slice(-20)}`,
          title,
          description: item.description?.[0]?.slice(0, 220) || 'Public domain archive print from Library of Congress.',
          type: 'photos',
          categoryLabel: 'Archive',
          provider: 'loc',
          providerLabel: 'Lib. of Congress',
          isDemo: false,
          author: author.slice(0, 60),
          thumbnail: thumb,
          previewUrl: thumb,
          aspectRatio: 'landscape',
          orientation: 'landscape',
          resolution: 'Full HD',
          dimensions: 'Archive Scan',
          format: 'JPG',
          fileSize: 'Public Domain',
          license: 'free-commercial',
          licenseLabel: 'Public Domain (LOC)',
          attributionText: `"${title}" — ${author} via Library of Congress (${sourceUrl})`,
          directDownloadAllowed: true,
          sourceUrl,
          colors: [],
          tags: q.toLowerCase().split(/\s+/).filter(Boolean),
          collections: [],
          popularity: 76,
          addedAt: new Date().toISOString(),
        };
      });
  },
};
