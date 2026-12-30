import type { Asset, ProviderStatus, SearchFilters } from '../types/api.js';

export interface ProviderSearchInput {
  query: string;
  filters: SearchFilters;
  limit: number;
}

export interface ProviderAdapter {
  getStatus(): ProviderStatus;
  isEnabled(): boolean;
  search(input: ProviderSearchInput): Promise<Asset[]>;
}

/**
 * Shared fetch helper with AbortController timeout so slow upstream APIs
 * never stall aggregated search responses.
 */
export async function fetchJsonWithTimeout<T>(
  url: string,
  init: RequestInit = {},
  timeoutMs = 5500
): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...init, signal: controller.signal });
    if (!res.ok) {
      throw new Error(`Upstream HTTP ${res.status} for ${url}`);
    }
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

export function inferOrientation(w?: number, h?: number): 'landscape' | 'portrait' | 'square' {
  if (!w || !h) return 'landscape';
  const ratio = w / h;
  if (ratio > 1.15) return 'landscape';
  if (ratio < 0.87) return 'portrait';
  return 'square';
}

export function inferAspectRatio(
  w?: number,
  h?: number
): 'tall' | 'portrait' | 'square' | 'landscape' | 'wide' {
  if (!w || !h) return 'landscape';
  const ratio = w / h;
  if (ratio >= 1.55) return 'wide';
  if (ratio >= 1.15) return 'landscape';
  if (ratio >= 0.87) return 'square';
  if (ratio >= 0.7) return 'portrait';
  return 'tall';
}

export function inferResolution(w?: number, h?: number): 'HD' | 'Full HD' | '2K' | '4K' {
  const maxDim = Math.max(w ?? 0, h ?? 0);
  if (maxDim >= 3600) return '4K';
  if (maxDim >= 2200) return '2K';
  if (maxDim >= 1800) return 'Full HD';
  return 'HD';
}
