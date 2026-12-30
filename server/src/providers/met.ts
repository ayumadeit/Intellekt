import type { Asset, ProviderStatus } from '../types/api.js';
import { fetchJsonWithTimeout, type ProviderAdapter, type ProviderSearchInput } from './base.js';

interface MetSearchResponse {
  total: number;
  objectIDs?: number[] | null;
}

interface MetObject {
  objectID: number;
  title: string;
  artistDisplayName?: string;
  primaryImage?: string;
  primaryImageSmall?: string;
  objectURL?: string;
  medium?: string;
  objectDate?: string;
  isPublicDomain?: boolean;
}

export const metProvider: ProviderAdapter = {
  getStatus(): ProviderStatus {
    return {
      id: 'met',
      name: 'The Met Open Access',
      status: 'active',
      requiresApiKey: false,
      description: 'Public Domain (CC0) high-resolution photography, design objects, and fine art.',
    };
  },
  isEnabled() {
    return true;
  },
  async search({ query, limit }: ProviderSearchInput): Promise<Asset[]> {
    const q = query.trim();
    if (!q) return [];
    const params = new URLSearchParams({
      hasImages: 'true',
      isPublicDomain: 'true',
      q,
    });
    const searchUrl = `https://collectionapi.metmuseum.org/public/collection/v1/search?${params.toString()}`;
    const data = await fetchJsonWithTimeout<MetSearchResponse>(searchUrl, {}, 5000);
    const ids = (data.objectIDs ?? []).slice(0, Math.min(limit, 5));
    if (ids.length === 0) return [];

    const objects = await Promise.allSettled(
      ids.map((id) =>
        fetchJsonWithTimeout<MetObject>(
          `https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`,
          {},
          4500
        )
      )
    );

    const assets: Asset[] = [];
    for (const res of objects) {
      if (res.status !== 'fulfilled') continue;
      const obj = res.value;
      if (!obj.primaryImageSmall) continue;
      const artist = obj.artistDisplayName || 'The Met Open Access';
      const sourceUrl = obj.objectURL || `https://www.metmuseum.org/art/collection/search/${obj.objectID}`;

      assets.push({
        id: `met-${obj.objectID}`,
        title: (obj.title || `Met Object ${obj.objectID}`).slice(0, 64),
        description: [obj.medium, obj.objectDate].filter(Boolean).join(' · ') || 'CC0 Open Access object from The Met.',
        type: 'illustrations',
        categoryLabel: 'CC0 Met',
        provider: 'met',
        providerLabel: 'The Met',
        isDemo: false,
        author: artist,
        thumbnail: obj.primaryImageSmall,
        previewUrl: obj.primaryImage || obj.primaryImageSmall,
        aspectRatio: 'portrait',
        orientation: 'portrait',
        resolution: '2K',
        dimensions: 'CC0 Archive',
        format: 'JPG',
        fileSize: 'CC0 Free',
        license: 'free-commercial',
        licenseLabel: 'CC0 Public Domain',
        attributionText: `"${obj.title}" by ${artist} — The Metropolitan Museum of Art (${sourceUrl})`,
        directDownloadAllowed: true,
        sourceUrl,
        colors: [],
        tags: q.toLowerCase().split(/\s+/).filter(Boolean),
        collections: [],
        popularity: 77,
        addedAt: new Date().toISOString(),
      });
    }

    return assets;
  },
};
