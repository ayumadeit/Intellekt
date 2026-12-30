import type {
  Asset,
  ParsedPromptResult,
  SearchFilters,
  UserCollection,
} from '../types/asset';

const API_BASE =
  (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') ??
  'http://localhost:8787/api';

async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`API ${res.status}: ${text || res.statusText}`);
  }
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

export interface SearchApiResponse {
  query: string;
  assets: Asset[];
  total: number;
  providersUsed: string[];
  cached: boolean;
}

export const superstashApi = {
  health: () => apiRequest<{ status: string; activeProviders: string[] }>('/health'),

  searchAssets: (query: string, filters: Partial<SearchFilters> = {}, limit = 24) => {
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (filters.type) params.set('type', filters.type);
    if (filters.orientation) params.set('orientation', filters.orientation);
    if (filters.resolution) params.set('resolution', filters.resolution);
    if (filters.color) params.set('color', filters.color);
    if (filters.license) params.set('license', filters.license);
    if (filters.provider) params.set('provider', filters.provider);
    if (filters.sort) params.set('sort', filters.sort);
    params.set('limit', String(limit));
    return apiRequest<SearchApiResponse>(`/assets?${params.toString()}`);
  },

  parsePrompt: (prompt: string) =>
    apiRequest<ParsedPromptResult>('/ai/parse', {
      method: 'POST',
      body: JSON.stringify({ prompt }),
    }),

  getBookmarks: () => apiRequest<{ bookmarks: string[] }>('/bookmarks'),
  addBookmark: (assetId: string) =>
    apiRequest<{ bookmarks: string[] }>('/bookmarks', {
      method: 'POST',
      body: JSON.stringify({ assetId }),
    }),
  removeBookmark: (assetId: string) =>
    apiRequest<{ bookmarks: string[] }>(`/bookmarks/${encodeURIComponent(assetId)}`, {
      method: 'DELETE',
    }),

  getCollections: () => apiRequest<{ collections: UserCollection[] }>('/collections'),
  createCollection: (name: string, description = '') =>
    apiRequest<{ collection: UserCollection }>('/collections', {
      method: 'POST',
      body: JSON.stringify({ name, description }),
    }),
  updateCollection: (id: string, patch: { name?: string; description?: string }) =>
    apiRequest<{ collection: UserCollection }>(`/collections/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify(patch),
    }),
  deleteCollection: (id: string) =>
    apiRequest<void>(`/collections/${encodeURIComponent(id)}`, { method: 'DELETE' }),
};
