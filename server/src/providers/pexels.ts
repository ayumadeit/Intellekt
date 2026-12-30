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

interface PexelsPhoto {
  id: number;
  width: number;
  height: number;
  url: string;
  photographer: string;
  photographer_url: string;
  avg_color?: string;
  alt?: string;
  src: {
    original: string;
    large2x: string;
    large: string;
    medium: string;
  };
}

interface PexelsSearchResponse {
  photos?: PexelsPhoto[];
}

export const pexelsProvider: ProviderAdapter = {
  getStatus(): ProviderStatus {
    return {
      id: 'pexels',
      name: 'Pexels API',
      status: env.pexelsApiKey ? 'active' : 'unconfigured',
      requiresApiKey: true,
      description: 'High-resolution photography and video via official Pexels REST API.',
    };
  },
  isEnabled() {
    return Boolean(env.pexelsApiKey);
  },
  async search({ query, limit }: ProviderSearchInput): Promise<Asset[]> {
    if (!env.pexelsApiKey || !query.trim()) return [];
    const params = new URLSearchParams({
      query: query.trim(),
      per_page: String(Math.min(limit, 20)),
    });
    const url = `https://api.pexels.com/v1/search?${params.toString()}`;
    const data = await fetchJsonWithTimeout<PexelsSearchResponse>(url, {
      headers: { Authorization: env.pexelsApiKey },
    });
    return (data.photos ?? []).map((photo) => ({
      id: `pexels-${photo.id}`,
      title: photo.alt || `Pexels Photo ${photo.id}`,
      description: `Photo by ${photo.photographer} via Pexels.`,
      type: 'photos',
      categoryLabel: 'Photo',
      provider: 'pexels',
      providerLabel: 'Pexels',
      isDemo: false,
      author: photo.photographer,
      authorHandle: photo.photographer_url,
      thumbnail: photo.src.large,
      previewUrl: photo.src.large2x || photo.src.original,
      aspectRatio: inferAspectRatio(photo.width, photo.height),
      orientation: inferOrientation(photo.width, photo.height),
      resolution: inferResolution(photo.width, photo.height),
      dimensions: `${photo.width} × ${photo.height}`,
      format: 'JPG',
      fileSize: 'Remote',
      license: 'free-commercial',
      licenseLabel: 'Pexels License',
      attributionText: `Photo by ${photo.photographer} from Pexels (${photo.url})`,
      directDownloadAllowed: true,
      sourceUrl: photo.url,
      colors: photo.avg_color ? [photo.avg_color] : [],
      tags: query.toLowerCase().split(/\s+/).filter(Boolean),
      collections: [],
      popularity: 85,
      addedAt: new Date().toISOString(),
    }));
  },
};
