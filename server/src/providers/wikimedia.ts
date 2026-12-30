import type { Asset, ProviderStatus } from '../types/api.js';
import {
  fetchJsonWithTimeout,
  inferAspectRatio,
  inferOrientation,
  inferResolution,
  type ProviderAdapter,
  type ProviderSearchInput,
} from './base.js';

interface WikiPage {
  pageid: number;
  title: string;
  imageinfo?: {
    url: string;
    thumburl?: string;
    descriptionurl: string;
    width: number;
    height: number;
    size?: number;
    mime?: string;
    extmetadata?: {
      Artist?: { value: string };
      LicenseShortName?: { value: string };
      ImageDescription?: { value: string };
    };
  }[];
}

interface WikiResponse {
  query?: {
    pages?: Record<string, WikiPage>;
  };
}

function stripHtml(raw = ''): string {
  return raw.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
}

export const wikimediaProvider: ProviderAdapter = {
  getStatus(): ProviderStatus {
    return {
      id: 'openverse', // kept compatible with existing ProviderId union in API/UI
      name: 'Wikimedia Commons',
      status: 'active',
      requiresApiKey: false,
      description: 'Free openly licensed media via Wikimedia Commons API (no key required).',
    };
  },
  isEnabled() {
    return true;
  },
  async search({ query, limit }: ProviderSearchInput): Promise<Asset[]> {
    const q = query.trim();
    if (!q) return [];
    const params = new URLSearchParams({
      action: 'query',
      generator: 'search',
      gsrnamespace: '6',
      gsrlimit: String(Math.min(limit, 18)),
      gsrsearch: `${q} filetype:bitmap`,
      prop: 'imageinfo',
      iiprop: 'url|size|mime|extmetadata',
      iiurlwidth: '800',
      format: 'json',
      origin: '*',
    });

    const url = `https://commons.wikimedia.org/w/api.php?${params.toString()}`;
    const data = await fetchJsonWithTimeout<WikiResponse>(
      url,
      {
        headers: {
          'User-Agent': 'SuperstashApp/0.1 (creative-asset-discovery)',
        },
      },
      6500
    );

    const pages = Object.values(data.query?.pages ?? {});
    const assets: Asset[] = [];

    for (const page of pages) {
      const info = page.imageinfo?.[0];
      if (!info) continue;
      if (info.mime && !info.mime.startsWith('image/')) continue;
      if (info.mime === 'image/svg+xml' || info.mime === 'image/tiff') continue;

      const cleanTitle = page.title
        .replace(/^File:/i, '')
        .replace(/\.[^.]+$/, '')
        .replace(/_/g, ' ')
        .trim();

      const author = stripHtml(info.extmetadata?.Artist?.value) || 'Wikimedia Contributor';
      const licenseName = stripHtml(info.extmetadata?.LicenseShortName?.value) || 'Creative Commons';
      const description =
        stripHtml(info.extmetadata?.ImageDescription?.value) ||
        `${cleanTitle} via Wikimedia Commons (${licenseName}).`;
      const format = info.mime?.split('/')[1]?.toUpperCase().replace('JPEG', 'JPG') || 'JPG';

      assets.push({
        id: `wiki-${page.pageid}`,
        title: cleanTitle.slice(0, 64),
        description: description.slice(0, 220),
        type: 'photos',
        categoryLabel: 'Commons',
        provider: 'openverse',
        providerLabel: 'Wikimedia Commons',
        isDemo: false,
        author: author.slice(0, 60),
        thumbnail: info.thumburl || info.url,
        previewUrl: info.url,
        aspectRatio: inferAspectRatio(info.width, info.height),
        orientation: inferOrientation(info.width, info.height),
        resolution: inferResolution(info.width, info.height),
        dimensions: `${info.width} × ${info.height}`,
        format,
        fileSize: info.size ? `${(info.size / (1024 * 1024)).toFixed(1)} MB` : 'Remote',
        license: 'attribution',
        licenseLabel: licenseName,
        attributionText: `"${cleanTitle}" by ${author} — ${licenseName} (${info.descriptionurl})`,
        directDownloadAllowed: true,
        sourceUrl: info.descriptionurl,
        colors: [],
        tags: q.toLowerCase().split(/\s+/).filter(Boolean),
        collections: [],
        popularity: 78,
        addedAt: new Date().toISOString(),
      });
    }

    return assets;
  },
};
