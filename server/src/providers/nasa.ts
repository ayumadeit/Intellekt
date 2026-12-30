import type { Asset, ProviderStatus } from '../types/api.js';
import { fetchJsonWithTimeout, type ProviderAdapter, type ProviderSearchInput } from './base.js';

interface NasaItem {
  data?: {
    nasa_id: string;
    title: string;
    description?: string;
    date_created?: string;
    photographer?: string;
    center?: string;
    media_type?: string;
    keywords?: string[];
  }[];
  links?: { href: string; rel?: string; render?: string }[];
}

interface NasaResponse {
  collection?: {
    items?: NasaItem[];
  };
}

export const nasaProvider: ProviderAdapter = {
  getStatus(): ProviderStatus {
    return {
      id: 'nasa',
      name: 'NASA Image Library',
      status: 'active',
      requiresApiKey: false,
      description: 'Public domain space photography, earth textures, and cosmic motion stills.',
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
      media_type: 'image',
      page_size: String(Math.min(limit, 8)),
    });
    const url = `https://images-api.nasa.gov/search?${params.toString()}`;
    const data = await fetchJsonWithTimeout<NasaResponse>(url, {}, 6000);

    return (data.collection?.items ?? [])
      .filter((item) => Boolean(item.data?.[0]?.nasa_id && item.links?.[0]?.href))
      .map((item) => {
        const meta = item.data![0];
        const thumb = item.links![0].href;
        const sourceUrl = `https://images.nasa.gov/details/${encodeURIComponent(meta.nasa_id)}`;
        const author = meta.photographer || meta.center || 'NASA';

        return {
          id: `nasa-${meta.nasa_id}`,
          title: meta.title.slice(0, 64),
          description: (meta.description || 'Public domain NASA imagery.').replace(/<[^>]+>/g, '').slice(0, 220),
          type: 'photos',
          categoryLabel: 'NASA Photo',
          provider: 'nasa',
          providerLabel: 'NASA Library',
          isDemo: false,
          author,
          thumbnail: thumb,
          previewUrl: thumb,
          aspectRatio: 'landscape',
          orientation: 'landscape',
          resolution: 'Full HD',
          dimensions: 'High-Res NASA',
          format: 'JPG',
          fileSize: 'Public Domain',
          license: 'free-commercial',
          licenseLabel: 'Public Domain (NASA)',
          attributionText: `"${meta.title}" — ${author} via NASA Image Library (${sourceUrl})`,
          directDownloadAllowed: true,
          sourceUrl,
          colors: [],
          tags: (meta.keywords ?? []).slice(0, 8),
          collections: [],
          popularity: 82,
          addedAt: meta.date_created || new Date().toISOString(),
        };
      });
  },
};
