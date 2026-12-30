import type { Asset, ProviderStatus } from '../types/api.js';
import { fetchJsonWithTimeout, type ProviderAdapter, type ProviderSearchInput } from './base.js';

interface AicArtwork {
  id: number;
  title: string;
  artist_title?: string | null;
  image_id?: string | null;
  medium_display?: string | null;
  date_display?: string | null;
  thumbnail?: { width?: number; height?: number; alt_text?: string } | null;
  is_public_domain?: boolean;
}

interface AicResponse {
  data?: AicArtwork[];
}

export const aicProvider: ProviderAdapter = {
  getStatus(): ProviderStatus {
    return {
      id: 'aic',
      name: 'Art Institute of Chicago',
      status: 'active',
      requiresApiKey: false,
      description: 'Public Domain (CC0) artworks, prints, textures, and editorial drawings via IIIF.',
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
      limit: String(Math.min(limit, 10)),
      'query[term][is_public_domain]': 'true',
      fields: 'id,title,artist_title,image_id,medium_display,date_display,thumbnail,is_public_domain',
    });
    const url = `https://api.artic.edu/api/v1/artworks/search?${params.toString()}`;
    const data = await fetchJsonWithTimeout<AicResponse>(url, {}, 6000);

    return (data.data ?? [])
      .filter((item) => Boolean(item.image_id))
      .map((item) => {
        const imgUrl = `https://www.artic.edu/iiif/2/${item.image_id}/full/843,/0/default.jpg`;
        const fullUrl = `https://www.artic.edu/iiif/2/${item.image_id}/full/1686,/0/default.jpg`;
        const sourceUrl = `https://www.artic.edu/artworks/${item.id}`;
        const artist = item.artist_title || 'Public Domain Archive';

        return {
          id: `aic-${item.id}`,
          title: item.title.slice(0, 64),
          description: [item.medium_display, item.date_display].filter(Boolean).join(' · ') || 'Public domain artwork from the Art Institute of Chicago.',
          type: 'illustrations',
          categoryLabel: 'CC0 Art',
          provider: 'aic',
          providerLabel: 'Art Institute',
          isDemo: false,
          author: artist,
          thumbnail: imgUrl,
          previewUrl: fullUrl,
          aspectRatio: 'portrait',
          orientation: 'portrait',
          resolution: '2K',
          dimensions: 'IIIF High-Res',
          format: 'JPG',
          fileSize: 'CC0 Free',
          license: 'free-commercial',
          licenseLabel: 'CC0 Public Domain',
          attributionText: `"${item.title}" by ${artist} — Art Institute of Chicago (CC0, ${sourceUrl})`,
          directDownloadAllowed: true,
          sourceUrl,
          colors: [],
          tags: q.toLowerCase().split(/\s+/).filter(Boolean),
          collections: [],
          popularity: 84,
          addedAt: new Date().toISOString(),
        };
      });
  },
};
