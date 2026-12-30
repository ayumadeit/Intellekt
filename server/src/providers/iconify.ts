import type { Asset, ProviderStatus } from '../types/api.js';
import { fetchJsonWithTimeout, type ProviderAdapter, type ProviderSearchInput } from './base.js';

interface IconifySearchResponse {
  icons?: string[];
  total?: number;
}

export const iconifyProvider: ProviderAdapter = {
  getStatus(): ProviderStatus {
    return {
      id: 'iconify',
      name: 'Iconify Open Icons',
      status: 'active',
      requiresApiKey: false,
      description: '200,000+ free open-source SVG icons across Lucide, Tabler, Phosphor, Material, and more.',
    };
  },
  isEnabled() {
    return true;
  },
  async search({ query, limit }: ProviderSearchInput): Promise<Asset[]> {
    const q = query.trim();
    if (!q) return [];
    const params = new URLSearchParams({
      query: q,
      limit: String(Math.min(limit, 8)),
    });
    const url = `https://api.iconify.design/search?${params.toString()}`;
    const data = await fetchJsonWithTimeout<IconifySearchResponse>(url, {}, 5000);

    return (data.icons ?? []).map((fullName) => {
      const [prefix, iconName] = fullName.split(':');
      const svgUrl = `https://api.iconify.design/${prefix}/${iconName}.svg?color=%23F5F5F0&height=256`;
      const downloadUrl = `https://api.iconify.design/${prefix}/${iconName}.svg`;
      const sourceUrl = `https://icon-sets.iconify.design/${prefix}/${iconName}/`;
      const title = iconName.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

      return {
        id: `icon-${prefix}-${iconName}`,
        title: `${title} Icon`,
        description: `Vector SVG icon from the ${prefix} open-source icon set via Iconify.`,
        type: 'icons',
        categoryLabel: 'SVG Icon',
        provider: 'iconify',
        providerLabel: `Iconify (${prefix})`,
        isDemo: false,
        author: `${prefix} contributors`,
        thumbnail: svgUrl,
        previewUrl: svgUrl,
        aspectRatio: 'square',
        orientation: 'square',
        resolution: '4K',
        dimensions: 'Scalable SVG',
        format: 'SVG',
        fileSize: '< 4 KB',
        license: 'free-commercial',
        licenseLabel: 'Open-Source Icon Set',
        attributionText: `"${title}" icon from ${prefix} via Iconify (${sourceUrl})`,
        directDownloadAllowed: true,
        sourceUrl: downloadUrl,
        colors: ['#F5F5F0'],
        tags: [prefix, iconName, 'icon', 'svg', 'vector'],
        collections: [],
        popularity: 79,
        addedAt: new Date().toISOString(),
      };
    });
  },
};
