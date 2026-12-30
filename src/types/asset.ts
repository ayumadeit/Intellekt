export type AssetType =
  | 'all'
  | 'photos'
  | 'videos'
  | 'illustrations'
  | 'icons'
  | 'fonts'
  | '3d'
  | 'textures';

export type Orientation = 'landscape' | 'portrait' | 'square';

export type ResolutionTier = 'HD' | 'Full HD' | '2K' | '4K';

export type LicenseType =
  | 'free-commercial'
  | 'attribution'
  | 'personal'
  | 'editorial';

export type SortOption = 'relevance' | 'popular' | 'recent';

export type ProviderId =
  | 'superstash-demo'
  | 'wikimedia'
  | 'openverse'
  | 'aic'
  | 'met'
  | 'cleveland'
  | 'nasa'
  | 'iconify'
  | 'loc'
  | 'pexels'
  | 'pixabay'
  | 'unsplash';

export interface Asset {
  id: string;
  title: string;
  description: string;
  type: Exclude<AssetType, 'all'>;
  categoryLabel: string;
  provider: ProviderId;
  providerLabel: string;
  isDemo: boolean;
  author: string;
  authorHandle?: string;
  thumbnail: string;
  previewUrl: string;
  aspectRatio: 'tall' | 'portrait' | 'square' | 'landscape' | 'wide';
  orientation: Orientation;
  resolution: ResolutionTier;
  dimensions: string;
  format: string;
  fileSize: string;
  license: LicenseType;
  licenseLabel: string;
  attributionText: string;
  directDownloadAllowed: boolean;
  sourceUrl: string;
  colors: string[];
  tags: string[];
  collections: string[];
  popularity: number;
  addedAt: string;
}

export interface FeaturedCollection {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  assetCount: number;
  coverImage: string;
  tag: string;
  span: 'hero' | 'tall' | 'wide' | 'standard';
  filterQuery: string;
}

export interface UserCollection {
  id: string;
  name: string;
  description: string;
  assetIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface SearchFilters {
  type: AssetType;
  orientation: Orientation | 'all';
  resolution: ResolutionTier | 'all';
  color: string | null;
  license: LicenseType | 'all';
  provider: ProviderId | 'all';
  sort: SortOption;
}

export interface ParsedPromptChip {
  id: string;
  kind: 'subject' | 'style' | 'color' | 'type' | 'orientation' | 'mood';
  label: string;
  value: string;
}

export interface ParsedPromptResult {
  rawPrompt: string;
  summaryQuery: string;
  chips: ParsedPromptChip[];
  inferredFilters: Partial<SearchFilters>;
  parserMode: 'local-deterministic';
}
