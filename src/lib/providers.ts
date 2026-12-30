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
    id: 'wikimedia',
    name: 'Wikimedia Commons',
    status: 'demo',
    description: 'Live openly licensed CC photography, textures, and diagrams (no API key).',
    apiTermsNote: 'Per-file CC license and creator attribution preserved.',
    website: 'https://commons.wikimedia.org/',
  },
  {
    id: 'aic',
    name: 'Art Institute of Chicago',
    status: 'demo',
    description: 'Live CC0 public domain artworks, prints, and editorial textures via IIIF.',
    apiTermsNote: 'CC0 Public Domain — free commercial & personal use.',
    website: 'https://api.artic.edu/docs/',
  },
  {
    id: 'cleveland',
    name: 'Cleveland Museum of Art',
    status: 'demo',
    description: 'Live CC0 Open Access fine art, textiles, and high-res photography.',
    apiTermsNote: 'CC0 Public Domain — direct download supported.',
    website: 'https://openaccess-api.clevelandart.org/',
  },
  {
    id: 'met',
    name: 'The Met Open Access',
    status: 'demo',
    description: 'Live CC0 design objects, historical typography, and fine art.',
    apiTermsNote: 'CC0 Public Domain via The Met API.',
    website: 'https://metmuseum.github.io/',
  },
  {
    id: 'nasa',
    name: 'NASA Image Library',
    status: 'demo',
    description: 'Live public domain space photography, textures, and earth imagery.',
    apiTermsNote: 'NASA media usage guidelines apply.',
    website: 'https://images.nasa.gov/',
  },
  {
    id: 'iconify',
    name: 'Iconify Open Icons',
    status: 'demo',
    description: 'Live search across 200,000+ open-source SVG icons (Lucide, Tabler, Phosphor).',
    apiTermsNote: 'Each icon set retains its own open-source license.',
    website: 'https://iconify.design/',
  },
  {
    id: 'loc',
    name: 'Library of Congress',
    status: 'demo',
    description: 'Live public domain posters, maps, vintage prints, and architecture plates.',
    apiTermsNote: 'Free to use and reuse public domain collections.',
    website: 'https://www.loc.gov/apis/',
  },
  {
    id: 'openverse',
    name: 'Openverse API',
    status: 'demo',
    description: 'Openly licensed Creative Commons imagery (rate-limited anonymously).',
    apiTermsNote: 'Preserves per-asset CC license strings and direct creator attribution.',
    website: 'https://api.openverse.org/',
  },
  {
    id: 'superstash-demo',
    name: 'Superstash Studio Demo',
    status: 'demo',
    description: 'Local curated demonstration dataset always available offline.',
    apiTermsNote: 'Demonstration metadata only.',
    website: '#about',
  },
  {
    id: 'pexels',
    name: 'Pexels API',
    status: 'planned',
    description: 'High-resolution stock photography and motion footage (set PEXELS_API_KEY).',
    apiTermsNote: 'Requires free API key in server/.env.',
    website: 'https://www.pexels.com/api/',
  },
  {
    id: 'pixabay',
    name: 'Pixabay API',
    status: 'planned',
    description: 'Photos, illustrations, vectors, and video clips (set PIXABAY_API_KEY).',
    apiTermsNote: 'Requires free API key in server/.env.',
    website: 'https://pixabay.com/api/docs/',
  },
  {
    id: 'unsplash',
    name: 'Unsplash API',
    status: 'planned',
    description: 'Editorial photography (set UNSPLASH_ACCESS_KEY).',
    apiTermsNote: 'Requires free API key in server/.env.',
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
