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

interface OpenverseResult {
  id: string;
  title?: string;
  creator?: string;
  creator_url?: string;
  url: string;
  thumbnail?: string;
  foreign_landing_url: string;
  width?: number;
  height?: number;
  license?: string;
  license_version?: string;
  license_url?: string;
  attribution?: string;
  filetype?: string;
  tags?: { name: string }[];
}

interface OpenverseResponse {
  results?: OpenverseResult[];
}

export const openverseProvider: ProviderAdapter = {
  getStatus(): ProviderStatus {
    return {
      id: 'openverse',
      name: 'Openverse API',
      status: env.openverseEnabled ? 'active' : 'unconfigured',
      requiresApiKey: false,
      description: 'Openly licensed Creative Commons imagery via api.openverse.org.',
    };
  },
  isEnabled() {
    return env.openverseEnabled;
  },
  async search({ query, limit }: ProviderSearchInput): Promise<Asset[]> {
    if (!query.trim()) return [];
    const params = new URLSearchParams({
      q: query.trim(),
      page_size: String(Math.min(limit, 20)),
    });
    const url = `https://api.openverse.org/v1/images/?${params.toString()}`;
    const data = await fetchJsonWithTimeout<OpenverseResponse>(url);
    return (data.results ?? []).map((item) => ({
      id: `openverse-${item.id}`,
      title: item.title || 'Openverse Image',
      description: item.attribution || 'Openly licensed image retrieved from Openverse.',
      type: 'photos',
      categoryLabel: 'CC Photo',
      provider: 'openverse',
      providerLabel: 'Openverse',
      isDemo: false,
      author: item.creator || 'Unknown creator',
      thumbnail: item.thumbnail || item.url,
      previewUrl: item.url,
      aspectRatio: inferAspectRatio(item.width, item.height),
      orientation: inferOrientation(item.width, item.height),
      resolution: inferResolution(item.width, item.height),
      dimensions: item.width && item.height ? `${item.width} × ${item.height}` : 'Unknown',
      format: (item.filetype || 'JPG').toUpperCase(),
      fileSize: 'Remote',
      license: 'attribution',
      licenseLabel: `CC ${item.license?.toUpperCase() ?? ''} ${item.license_version ?? ''}`.trim(),
      attributionText: item.attribution || `Source: ${item.foreign_landing_url}`,
      directDownloadAllowed: true,
      sourceUrl: item.foreign_landing_url,
      colors: [],
      tags: (item.tags ?? []).map((t) => t.name).slice(0, 8),
      collections: [],
      popularity: 75,
      addedAt: new Date().toISOString(),
    }));
  },
};
