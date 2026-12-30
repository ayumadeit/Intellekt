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

interface UnsplashPhoto {
  id: string;
  width: number;
  height: number;
  color?: string;
  description?: string | null;
  alt_description?: string | null;
  urls: { regular: string; small: string; full: string };
  links: { html: string };
  user: { name: string; username: string };
  likes: number;
  created_at: string;
}

interface UnsplashResponse {
  results?: UnsplashPhoto[];
}

export const unsplashProvider: ProviderAdapter = {
  getStatus(): ProviderStatus {
    return {
      id: 'unsplash',
      name: 'Unsplash API',
      status: env.unsplashAccessKey ? 'active' : 'unconfigured',
      requiresApiKey: true,
      description: 'Editorial photography subject to Unsplash API Terms and attribution.',
    };
  },
  isEnabled() {
    return Boolean(env.unsplashAccessKey);
  },
  async search({ query, limit }: ProviderSearchInput): Promise<Asset[]> {
    if (!env.unsplashAccessKey || !query.trim()) return [];
    const params = new URLSearchParams({
      query: query.trim(),
      per_page: String(Math.min(limit, 20)),
    });
    const url = `https://api.unsplash.com/search/photos?${params.toString()}`;
    const data = await fetchJsonWithTimeout<UnsplashResponse>(url, {
      headers: { Authorization: `Client-ID ${env.unsplashAccessKey}` },
    });
    return (data.results ?? []).map((photo) => ({
      id: `unsplash-${photo.id}`,
      title: photo.alt_description || photo.description || `Unsplash Photo ${photo.id}`,
      description: photo.description || photo.alt_description || `Photo by ${photo.user.name}`,
      type: 'photos',
      categoryLabel: 'Photo',
      provider: 'unsplash',
      providerLabel: 'Unsplash',
      isDemo: false,
      author: photo.user.name,
      authorHandle: `@${photo.user.username}`,
      thumbnail: photo.urls.small,
      previewUrl: photo.urls.regular,
      aspectRatio: inferAspectRatio(photo.width, photo.height),
      orientation: inferOrientation(photo.width, photo.height),
      resolution: inferResolution(photo.width, photo.height),
      dimensions: `${photo.width} × ${photo.height}`,
      format: 'JPG',
      fileSize: 'Remote',
      license: 'attribution',
      licenseLabel: 'Unsplash License (Attribution)',
      attributionText: `Photo by ${photo.user.name} (@${photo.user.username}) on Unsplash (${photo.links.html})`,
      directDownloadAllowed: false,
      sourceUrl: photo.links.html,
      colors: photo.color ? [photo.color] : [],
      tags: query.toLowerCase().split(/\s+/).filter(Boolean),
      collections: [],
      popularity: Math.min(99, Math.round(photo.likes / 10)),
      addedAt: photo.created_at,
    }));
  },
};
