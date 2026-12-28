import type { Asset, ProviderId, SearchFilters } from '../types/asset';

export interface ProviderMeta {
  id: ProviderId;
  name: string;
  status: 'demo' | 'planned';
  description: string;
  apiTermsNote: string;
  website: string;
}

export interface ProviderSearchParams {
  query: string;
  filters: SearchFilters;
}

export interface ProviderSearchResult {
  providerId: ProviderId;
  assets: Asset[];
  total: number;
  isDemo: boolean;
}

export interface AssetProviderAdapter {
  meta: ProviderMeta;
  search(params: ProviderSearchParams): Promise<ProviderSearchResult>;
}

export const PROVIDER_CATALOG: ProviderMeta[] = [
  {
    id: 'superstash-demo',
    name: 'Superstash Studio Demo',
    status: 'demo',
    description: 'Local curated demonstration dataset showcasing the discovery interface and filter architecture.',
    apiTermsNote: 'Demonstration metadata only — not live stock provider licenses or download links.',
    website: '#about',
  },
  {
    id: 'pexels',
    name: 'Pexels API',
    status: 'planned',
    description: 'High-resolution stock photography and motion footage via official REST API.',
    apiTermsNote: 'Requires API key and attribution guidelines compliance in production.',
    website: 'https://www.pexels.com/api/',
  },
  {
    id: 'pixabay',
    name: 'Pixabay API',
    status: 'planned',
    description: 'Photos, illustrations, vectors, and video clips via permitted API endpoints.',
    apiTermsNote: 'Planned integration with caching and rate-limit compliance.',
    website: 'https://pixabay.com/api/docs/',
  },
  {
    id: 'openverse',
    name: 'Openverse API',
    status: 'planned',
    description: 'Openly licensed creative commons imagery and audio from global institutions.',
    apiTermsNote: 'Preserves per-asset CC license strings and direct creator attribution.',
    website: 'https://api.openverse.org/',
  },
  {
    id: 'unsplash',
    name: 'Unsplash API',
    status: 'planned',
    description: 'Editorial photography subject to Unsplash API Terms and download tracking hooks.',
    apiTermsNote: 'Planned integration respecting photographer attribution and hotlink requirements.',
    website: 'https://unsplash.com/developers',
  },
];

export function getProviderMeta(id: ProviderId): ProviderMeta {
  return (
    PROVIDER_CATALOG.find((p) => p.id === id) ?? {
      id: 'superstash-demo',
      name: 'Superstash Demo',
      status: 'demo',
      description: 'Local demonstration dataset.',
      apiTermsNote: 'Demo data only.',
      website: '#about',
    }
  );
}
