import { env } from '../config/env.js';
import type { Asset, ProviderStatus } from '../types/api.js';
import {
  fetchJsonWithTimeout,
  inferAspectRatio,
  inferOrientation,
  inferResolution,
  type ProviderAdapter,
  type ProviderSearchInput,
} from './base.js';

interface PixabayHit {
  id: number;
  pageURL: string;
  type: string;
  tags: string;
  webformatURL: string;
  largeImageURL: string;
  imageWidth: number;
  imageHeight: number;
  user: string;
  views: number;
}

interface PixabayResponse {
  hits?: PixabayHit[];
}

export const pixabayProvider: ProviderAdapter = {
  getStatus(): ProviderStatus {
    return {
      id: 'pixabay',
      name: 'Pixabay API',
      status: env.pixabayApiKey ? 'active' : 'unconfigured',
      requiresApiKey: true,
      description: 'Photos, illustrations, and vectors via official Pixabay REST API.',
    };
  },
  isEnabled() {
    return Boolean(env.pixabayApiKey);
  },
  async search({ query, limit }: ProviderSearchInput): Promise<Asset[]> {
    if (!env.pixabayApiKey || !query.trim()) return [];
    const params = new URLSearchParams({
      key: env.pixabayApiKey,
      q: query.trim(),
      per_page: String(Math.min(limit, 20)),
      safesearch: 'true',
    });
    const url = `https://pixabay.com/api/?${params.toString()}`;
    const data = await fetchJsonWithTimeout<PixabayResponse>(url);
    return (data.hits ?? []).map((hit) => ({
      id: `pixabay-${hit.id}`,
      title: hit.tags.split(',')[0]?.trim() || `Pixabay Asset ${hit.id}`,
      description: `Tagged: ${hit.tags}`,
      type: hit.type === 'illustration' || hit.type === 'vector' ? 'illustrations' : 'photos',
      categoryLabel: hit.type === 'illustration' ? 'Illustration' : 'Photo',
      provider: 'pixabay',
      providerLabel: 'Pixabay',
      isDemo: false,
      author: hit.user,
      thumbnail: hit.webformatURL,
      previewUrl: hit.largeImageURL || hit.webformatURL,
      aspectRatio: inferAspectRatio(hit.imageWidth, hit.imageHeight),
      orientation: inferOrientation(hit.imageWidth, hit.imageHeight),
      resolution: inferResolution(hit.imageWidth, hit.imageHeight),
      dimensions: `${hit.imageWidth} × ${hit.imageHeight}`,
      format: 'JPG',
      fileSize: 'Remote',
      license: 'free-commercial',
      licenseLabel: 'Pixabay Content License',
      attributionText: `Asset by ${hit.user} via Pixabay (${hit.pageURL})`,
      directDownloadAllowed: true,
      sourceUrl: hit.pageURL,
      colors: [],
      tags: hit.tags.split(',').map((t) => t.trim()).filter(Boolean),
      collections: [],
      popularity: Math.min(99, Math.round(hit.views / 1000)),
      addedAt: new Date().toISOString(),
    }));
  },
};
