import type { Asset, ProviderStatus } from '../types/api.js';
import {
  fetchJsonWithTimeout,
  inferAspectRatio,
  inferOrientation,
  inferResolution,
  type ProviderAdapter,
  type ProviderSearchInput,
} from './base.js';

interface ClevelandItem {
  id: number;
  title: string;
  creators?: { description?: string }[];
  images?: {
    web?: { url: string; width?: number; height?: number };
    print?: { url: string; width?: number; height?: number };
  };
  url?: string;
  technique?: string;
  creation_date?: string;
  share_license_status?: string;
}

interface ClevelandResponse {
  data?: ClevelandItem[];
}

export const clevelandProvider: ProviderAdapter = {
  getStatus(): ProviderStatus {
    return {
      id: 'cleveland',
      name: 'Cleveland Museum of Art',
      status: 'active',
      requiresApiKey: false,
      description: 'Open Access CC0 photography, prints, textiles, and fine-art textures.',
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
      has_image: '1',
      cc0: '1',
      limit: String(Math.min(limit, 8)),
    });
    const url = `https://openaccess-api.clevelandart.org/api/artworks/?${params.toString()}`;
    const data = await fetchJsonWithTimeout<ClevelandResponse>(url, {}, 6500);

    return (data.data ?? [])
      .filter((item) => Boolean(item.images?.web?.url))
      .map((item) => {
        const web = item.images!.web!;
        const full = item.images?.print?.url || web.url;
        const w = item.images?.print?.width || web.width || 1200;
        const h = item.images?.print?.height || web.height || 1200;
        const author = item.creators?.[0]?.description || 'Cleveland Museum Archive';
        const sourceUrl = item.url || `https://www.clevelandart.org/art/${item.id}`;

        return {
          id: `cma-${item.id}`,
          title: item.title.slice(0, 64),
          description: [item.technique, item.creation_date].filter(Boolean).join(' · ') || 'CC0 Open Access artwork.',
          type: 'textures',
          categoryLabel: 'CC0 Archive',
          provider: 'cleveland',
          providerLabel: 'Cleveland Art',
          isDemo: false,
          author: author.slice(0, 60),
          thumbnail: web.url,
          previewUrl: full,
          aspectRatio: inferAspectRatio(w, h),
          orientation: inferOrientation(w, h),
          resolution: inferResolution(w, h),
          dimensions: `${w} × ${h}`,
          format: 'JPG',
          fileSize: 'CC0 Free',
          license: 'free-commercial',
          licenseLabel: 'CC0 Public Domain',
          attributionText: `"${item.title}" by ${author} — Cleveland Museum of Art (${sourceUrl})`,
          directDownloadAllowed: true,
          sourceUrl,
          colors: [],
          tags: q.toLowerCase().split(/\s+/).filter(Boolean),
          collections: [],
          popularity: 80,
          addedAt: new Date().toISOString(),
        };
      });
  },
};
